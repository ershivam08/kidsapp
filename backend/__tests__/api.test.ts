import request from 'supertest';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// Models are mocked: these tests cover routing, validation and auth logic, NOT real MongoDB behaviour.
jest.mock('../src/models', () => ({
  Admin: { countDocuments: jest.fn(), create: jest.fn(), findOne: jest.fn() },
  Category: { find: jest.fn(), create: jest.fn(), findByIdAndUpdate: jest.fn(), findByIdAndDelete: jest.fn() },
  Content: { find: jest.fn(), create: jest.fn(), countDocuments: jest.fn(), findByIdAndUpdate: jest.fn(), findByIdAndDelete: jest.fn() },
}));
import { Admin, Category, Content } from '../src/models';
import { createApp } from '../src/app';

const SECRET = 's'.repeat(40);
const app = createApp({ jwtSecret: SECRET, setupToken: 'setup-secret', corsOrigins: ['http://localhost:3000'] });
const tok = jwt.sign({ sub: 'a1', role: 'admin' }, SECRET);
const auth = { Authorization: `Bearer ${tok}` };
const m = (x: unknown) => x as jest.Mock;
beforeEach(() => jest.clearAllMocks());

test('health works without auth', async () => { expect((await request(app).get('/api/health')).body).toEqual({ ok: true }); });

describe('first-admin setup', () => {
  const body = { email: 'a@b.com', password: 'longenoughpw', setupToken: 'setup-secret' };
  test('rejects wrong token', async () => { expect((await request(app).post('/api/auth/setup').send({ ...body, setupToken: 'nope' })).status).toBe(403); });
  test('rejects when admin exists', async () => { m(Admin.countDocuments).mockResolvedValue(1); expect((await request(app).post('/api/auth/setup').send(body)).status).toBe(409); });
  test('rejects weak password', async () => { expect((await request(app).post('/api/auth/setup').send({ ...body, password: 'short' })).status).toBe(400); });
  test('creates first admin and returns token', async () => {
    m(Admin.countDocuments).mockResolvedValue(0); m(Admin.create).mockResolvedValue({ _id: 'id1' });
    const r = await request(app).post('/api/auth/setup').send(body);
    expect(r.status).toBe(201); expect(jwt.verify(r.body.token, SECRET)).toMatchObject({ role: 'admin' });
    expect(m(Admin.create).mock.calls[0][0].passwordHash).not.toBe(body.password);
  });
});

describe('login', () => {
  test('wrong password -> 401', async () => {
    m(Admin.findOne).mockResolvedValue({ _id: 'x', passwordHash: await bcrypt.hash('rightpassword1', 4) });
    expect((await request(app).post('/api/auth/login').send({ email: 'a@b.com', password: 'wrongpassword1' })).status).toBe(401);
  });
  test('unknown user -> 401', async () => { m(Admin.findOne).mockResolvedValue(null); expect((await request(app).post('/api/auth/login').send({ email: 'a@b.com', password: 'whateverpassword' })).status).toBe(401); });
  test('right password -> token', async () => {
    m(Admin.findOne).mockResolvedValue({ _id: 'x', passwordHash: await bcrypt.hash('rightpassword1', 4) });
    const r = await request(app).post('/api/auth/login').send({ email: 'a@b.com', password: 'rightpassword1' });
    expect(r.status).toBe(200); expect(r.body.token).toBeTruthy();
  });
});

describe('authorization', () => {
  test.each(['/api/admin/categories', '/api/admin/contents'])('%s requires a token', async (p) => { expect((await request(app).get(p)).status).toBe(401); });
  test('rejects tokens signed with another secret', async () => {
    const bad = jwt.sign({ sub: 'a', role: 'admin' }, 'x'.repeat(40));
    expect((await request(app).get('/api/admin/categories').set('Authorization', `Bearer ${bad}`)).status).toBe(401);
  });
  test('rejects non-admin role', async () => {
    const t = jwt.sign({ sub: 'a', role: 'user' }, SECRET);
    expect((await request(app).get('/api/admin/categories').set('Authorization', `Bearer ${t}`)).status).toBe(403);
  });
  test('upload requires a token', async () => { expect((await request(app).post('/api/admin/upload')).status).toBe(401); });
});

describe('categories and content', () => {
  const cat = { slug: 'animals-2', title: { en: 'Animals', hi: 'जानवर' } };
  test('create validates body', async () => { expect((await request(app).post('/api/admin/categories').set(auth).send({ slug: 'BAD SLUG' })).status).toBe(400); });
  test('create category', async () => { m(Category.create).mockResolvedValue({ ...cat, _id: '1' }); expect((await request(app).post('/api/admin/categories').set(auth).send(cat)).status).toBe(201); });
  test('update with invalid id -> 400', async () => { expect((await request(app).put('/api/admin/categories/xyz').set(auth).send({})).status).toBe(400); });
  test('update missing -> 404', async () => { m(Category.findByIdAndUpdate).mockResolvedValue(null); expect((await request(app).put('/api/admin/categories/' + 'a'.repeat(24)).set(auth).send({ published: true })).status).toBe(404); });
  test('delete category with content is blocked', async () => { m(Content.countDocuments).mockResolvedValue(3); expect((await request(app).delete('/api/admin/categories/' + 'a'.repeat(24)).set(auth)).status).toBe(409); });
  test('content rejects external image URLs', async () => {
    const r = await request(app).post('/api/admin/contents').set(auth).send({ category: 'a'.repeat(24), title: { en: 'x', hi: 'य' }, imageUrl: 'https://evil.example/x.png' });
    expect(r.status).toBe(400);
  });
  test('content create ok', async () => { m(Content.create).mockResolvedValue({ _id: 'c' }); expect((await request(app).post('/api/admin/contents').set(auth).send({ category: 'a'.repeat(24), title: { en: 'x', hi: 'य' }, imageUrl: '/uploads/a.png' })).status).toBe(201); });
});

test('public endpoint only queries published content and needs no auth', async () => {
  const lean = (v: unknown) => ({ lean: () => Promise.resolve(v) });
  m(Category.find).mockReturnValue(lean([])); m(Content.find).mockReturnValue(lean([{ _id: '1' }]));
  const r = await request(app).get('/api/public/content?since=2026-01-01');
  expect(r.status).toBe(200); expect(r.body.contents).toHaveLength(1);
  expect(m(Content.find).mock.calls[0][0]).toMatchObject({ published: true });
  expect(m(Category.find).mock.calls[0][0]).toMatchObject({ published: true });
});
test('unknown route -> 404 JSON', async () => { expect((await request(app).get('/nope')).status).toBe(404); });
