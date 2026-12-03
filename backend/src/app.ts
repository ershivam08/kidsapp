import cors from 'cors';
import crypto from 'crypto';
import express, { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import path from 'path';
import { ZodSchema } from 'zod';
import { AuthedRequest, requireAdmin, signToken } from './middleware/auth';
import { Admin, Category, Content } from './models';
import { categorySchema, contentSchema, credentialsSchema, objectIdSchema, setupSchema } from './validation';

export interface AppConfig { jwtSecret: string; setupToken: string; corsOrigins: string[]; uploadDir?: string }

const parse = <T,>(schema: ZodSchema<T>, body: unknown, res: Response): T | null => {
  const r = schema.safeParse(body);
  if (!r.success) { res.status(400).json({ error: 'Validation failed', details: r.error.flatten().fieldErrors }); return null; }
  return r.data;
};
const safeEqual = (a: string, b: string) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && crypto.timingSafeEqual(x, y); };

export function createApp(cfg: AppConfig) {
  const app = express();
  const uploadDir = cfg.uploadDir ?? path.join(process.cwd(), 'uploads');
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(cors({ origin: cfg.corsOrigins }));
  app.use(express.json({ limit: '100kb' }));
  const auth = requireAdmin(cfg.jwtSecret);
  const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false });

  app.get('/api/health', (_req, res) => res.json({ ok: true }));

  // ---- Public, read-only, optional content updates for the mobile app (published content only) ----
  app.get('/api/public/content', async (req, res, next) => {
    try {
      const since = req.query.since ? new Date(String(req.query.since)) : new Date(0);
      const q = Number.isNaN(since.getTime()) ? new Date(0) : since;
      const categories = await Category.find({ published: true, updatedAt: { $gte: q } }).lean();
      const contents = await Content.find({ published: true, updatedAt: { $gte: q } }).lean();
      res.json({ generatedAt: new Date().toISOString(), categories, contents });
    } catch (e) { next(e); }
  });
  app.use('/uploads', express.static(uploadDir, { fallthrough: false, index: false }));

  // ---- Auth ----
  app.post('/api/auth/setup', loginLimiter, async (req, res, next) => {
    try {
      const b = parse(setupSchema, req.body, res); if (!b) return;
      if (!cfg.setupToken || !safeEqual(b.setupToken, cfg.setupToken)) return res.status(403).json({ error: 'Invalid setup token' });
      if (await Admin.countDocuments() > 0) return res.status(409).json({ error: 'An admin already exists' });
      const admin = await Admin.create({ email: b.email, passwordHash: await bcrypt.hash(b.password, 12) });
      res.status(201).json({ token: signToken(String(admin._id), cfg.jwtSecret) });
    } catch (e) { next(e); }
  });
  app.post('/api/auth/login', loginLimiter, async (req, res, next) => {
    try {
      const b = parse(credentialsSchema, req.body, res); if (!b) return;
      const admin = await Admin.findOne({ email: b.email.toLowerCase() });
      const ok = admin ? await bcrypt.compare(b.password, admin.passwordHash) : false;
      if (!admin || !ok) return res.status(401).json({ error: 'Incorrect email or password' });
      res.json({ token: signToken(String(admin._id), cfg.jwtSecret) });
    } catch (e) { next(e); }
  });

  // ---- Admin: categories ----
  app.get('/api/admin/categories', auth, async (_req, res, next) => { try { res.json(await Category.find().sort({ createdAt: 1 }).lean()); } catch (e) { next(e); } });
  app.post('/api/admin/categories', auth, async (req, res, next) => {
    try { const b = parse(categorySchema, req.body, res); if (!b) return; res.status(201).json(await Category.create(b)); }
    catch (e) { next(e); }
  });
  app.put('/api/admin/categories/:id', auth, async (req, res, next) => {
    try {
      if (!objectIdSchema.safeParse(req.params.id).success) return res.status(400).json({ error: 'Invalid id' });
      const b = parse(categorySchema.partial(), req.body, res); if (!b) return;
      const doc = await Category.findByIdAndUpdate(req.params.id, { $set: b }, { new: true });
      doc ? res.json(doc) : res.status(404).json({ error: 'Not found' });
    } catch (e) { next(e); }
  });
  app.delete('/api/admin/categories/:id', auth, async (req, res, next) => {
    try {
      if (!objectIdSchema.safeParse(req.params.id).success) return res.status(400).json({ error: 'Invalid id' });
      if (await Content.countDocuments({ category: req.params.id }) > 0) return res.status(409).json({ error: 'Delete or move the category\'s content first' });
      const doc = await Category.findByIdAndDelete(req.params.id);
      doc ? res.json({ deleted: true }) : res.status(404).json({ error: 'Not found' });
    } catch (e) { next(e); }
  });

  // ---- Admin: content ----
  app.get('/api/admin/contents', auth, async (req, res, next) => {
    try { const f = req.query.category && objectIdSchema.safeParse(req.query.category).success ? { category: req.query.category } : {}; res.json(await Content.find(f).sort({ createdAt: -1 }).lean()); }
    catch (e) { next(e); }
  });
  app.post('/api/admin/contents', auth, async (req, res, next) => {
    try { const b = parse(contentSchema, req.body, res); if (!b) return; res.status(201).json(await Content.create(b)); } catch (e) { next(e); }
  });
  app.put('/api/admin/contents/:id', auth, async (req, res, next) => {
    try {
      if (!objectIdSchema.safeParse(req.params.id).success) return res.status(400).json({ error: 'Invalid id' });
      const b = parse(contentSchema.partial(), req.body, res); if (!b) return;
      const doc = await Content.findByIdAndUpdate(req.params.id, { $set: b }, { new: true });
      doc ? res.json(doc) : res.status(404).json({ error: 'Not found' });
    } catch (e) { next(e); }
  });
  app.delete('/api/admin/contents/:id', auth, async (req, res, next) => {
    try {
      if (!objectIdSchema.safeParse(req.params.id).success) return res.status(400).json({ error: 'Invalid id' });
      const doc = await Content.findByIdAndDelete(req.params.id);
      doc ? res.json({ deleted: true }) : res.status(404).json({ error: 'Not found' });
    } catch (e) { next(e); }
  });

  // ---- Admin: asset upload (images and audio only, 5 MB) ----
  const ALLOWED: Record<string, string> = { 'image/png': '.png', 'image/jpeg': '.jpg', 'image/webp': '.webp', 'audio/mpeg': '.mp3', 'audio/ogg': '.ogg', 'audio/wav': '.wav' };
  const upload = multer({
    storage: multer.diskStorage({ destination: uploadDir, filename: (_r, f, cb) => cb(null, crypto.randomBytes(12).toString('hex') + ALLOWED[f.mimetype]) }),
    limits: { fileSize: 5 * 1024 * 1024, files: 1 },
    fileFilter: (_r, f, cb) => cb(null, f.mimetype in ALLOWED),
  });
  app.post('/api/admin/upload', auth, upload.single('file'), (req: AuthedRequest & { file?: Express.Multer.File }, res) => {
    if (!req.file) return res.status(400).json({ error: 'Upload a PNG, JPG, WebP, MP3, OGG or WAV file up to 5 MB' });
    res.status(201).json({ url: `/uploads/${req.file.filename}` });
  });

  app.use((_req, res) => res.status(404).json({ error: 'Not found' }));
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof multer.MulterError) return res.status(400).json({ error: err.message });
    console.error(err.message);
    res.status(500).json({ error: 'Something went wrong' });
  });
  return app;
}
