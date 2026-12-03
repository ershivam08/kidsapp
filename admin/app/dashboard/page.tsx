'use client';
import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { API, Category, Content, api, clearToken, getToken } from '../../lib/api';

type Tab = 'overview' | 'categories' | 'content';
const emptyCat = { slug: '', titleEn: '', titleHi: '', icon: '📚' };
const emptyContent = { category: '', kind: 'item' as Content['kind'], titleEn: '', titleHi: '', bodyEn: '', bodyHi: '', art: '', imageUrl: '', audioUrl: '', minAge: 0, license: '' };

export default function Dashboard() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('overview');
  const [cats, setCats] = useState<Category[]>([]);
  const [items, setItems] = useState<Content[]>([]);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [cf, setCf] = useState(emptyCat);
  const [cEdit, setCEdit] = useState<string | null>(null);
  const [xf, setXf] = useState(emptyContent);
  const [xEdit, setXEdit] = useState<string | null>(null);
  const [preview, setPreview] = useState<Content | null>(null);

  const load = useCallback(async () => {
    try { setCats(await api<Category[]>('/api/admin/categories')); setItems(await api<Content[]>('/api/admin/contents')); }
    catch (e) { const m = (e as Error).message; if (/token|Authentication/i.test(m)) { clearToken(); router.push('/'); } else setMsg({ ok: false, text: m }); }
  }, [router]);
  useEffect(() => { if (!getToken()) router.push('/'); else load(); }, [load, router]);

  const run = async (fn: () => Promise<unknown>, done: string) => {
    try { await fn(); setMsg({ ok: true, text: done }); await load(); } catch (e) { setMsg({ ok: false, text: (e as Error).message }); }
  };
  const saveCat = () => run(async () => {
    const body = { slug: cf.slug, title: { en: cf.titleEn, hi: cf.titleHi }, icon: cf.icon };
    await api(cEdit ? `/api/admin/categories/${cEdit}` : '/api/admin/categories', { method: cEdit ? 'PUT' : 'POST', body });
    setCf(emptyCat); setCEdit(null);
  }, 'Category saved');
  const saveContent = () => run(async () => {
    const body = { category: xf.category, kind: xf.kind, title: { en: xf.titleEn, hi: xf.titleHi }, body: { en: xf.bodyEn, hi: xf.bodyHi }, art: xf.art, imageUrl: xf.imageUrl, audioUrl: xf.audioUrl, minAge: xf.minAge, license: xf.license };
    await api(xEdit ? `/api/admin/contents/${xEdit}` : '/api/admin/contents', { method: xEdit ? 'PUT' : 'POST', body });
    setXf(emptyContent); setXEdit(null);
  }, 'Content saved');
  const upload = async (file: File, field: 'imageUrl' | 'audioUrl') => {
    const form = new FormData(); form.append('file', file);
    try { const r = await api<{ url: string }>('/api/admin/upload', { method: 'POST', form }); setXf((f) => ({ ...f, [field]: r.url })); setMsg({ ok: true, text: 'File uploaded' }); }
    catch (e) { setMsg({ ok: false, text: (e as Error).message }); }
  };
  const catName = (id: string) => cats.find((c) => c._id === id)?.title.en ?? '—';

  return (
    <>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h1>Content manager</h1>
        <button className="alt" onClick={() => { clearToken(); router.push('/'); }}>Sign out</button>
      </div>
      <div className="row">
        {(['overview', 'categories', 'content'] as Tab[]).map((t) => <button key={t} className={tab === t ? '' : 'alt'} onClick={() => setTab(t)}>{t[0].toUpperCase() + t.slice(1)}</button>)}
      </div>
      {msg && <p role="status" className={msg.ok ? 'ok' : 'err'}>{msg.text}</p>}

      {tab === 'overview' && (
        <div className="card">
          <h2>Overview</h2>
          <p>{cats.length} categories ({cats.filter((c) => c.published).length} published) · {items.length} content items ({items.filter((i) => i.published).length} published)</p>
          <p>The mobile app ships with all core lessons built in and works without this server. Published content here is an optional update.</p>
        </div>
      )}

      {tab === 'categories' && (<>
        <div className="card">
          <h2>{cEdit ? 'Edit category' : 'Add category'}</h2>
          <div className="row">
            <label>Slug (a-z, 0-9, -)<input value={cf.slug} onChange={(e) => setCf({ ...cf, slug: e.target.value })} /></label>
            <label>Title (English)<input value={cf.titleEn} onChange={(e) => setCf({ ...cf, titleEn: e.target.value })} /></label>
            <label>शीर्षक (हिन्दी)<input value={cf.titleHi} onChange={(e) => setCf({ ...cf, titleHi: e.target.value })} /></label>
            <label>Icon (emoji)<input value={cf.icon} maxLength={8} onChange={(e) => setCf({ ...cf, icon: e.target.value })} /></label>
          </div>
          <div className="row"><button onClick={saveCat}>Save category</button>{cEdit && <button className="alt" onClick={() => { setCEdit(null); setCf(emptyCat); }}>Cancel</button>}</div>
        </div>
        {cats.map((c) => (
          <div className="card row" key={c._id}>
            <strong style={{ flex: 1 }}>{c.icon} {c.title.en} / {c.title.hi} <span className={`tag ${c.published ? '' : 'draft'}`}>{c.published ? 'Published' : 'Draft'}</span></strong>
            <button className="alt" onClick={() => run(() => api(`/api/admin/categories/${c._id}`, { method: 'PUT', body: { published: !c.published } }), c.published ? 'Unpublished' : 'Published')}>{c.published ? 'Unpublish' : 'Publish'}</button>
            <button className="alt" onClick={() => { setCEdit(c._id); setCf({ slug: c.slug, titleEn: c.title.en, titleHi: c.title.hi, icon: c.icon ?? '' }); }}>Edit</button>
            <button className="danger" onClick={() => confirm(`Delete "${c.title.en}"?`) && run(() => api(`/api/admin/categories/${c._id}`, { method: 'DELETE' }), 'Category deleted')}>Delete</button>
          </div>
        ))}
      </>)}

      {tab === 'content' && (<>
        <div className="card">
          <h2>{xEdit ? 'Edit content' : 'Add content'}</h2>
          <div className="row">
            <label>Category<select value={xf.category} onChange={(e) => setXf({ ...xf, category: e.target.value })}><option value="">Choose…</option>{cats.map((c) => <option key={c._id} value={c._id}>{c.title.en}</option>)}</select></label>
            <label>Type<select value={xf.kind} onChange={(e) => setXf({ ...xf, kind: e.target.value as Content['kind'] })}><option value="item">Learning item</option><option value="rhyme">Rhyme</option><option value="story">Story</option></select></label>
            <label>Minimum age group<select value={xf.minAge} onChange={(e) => setXf({ ...xf, minAge: Number(e.target.value) })}><option value={0}>1–2</option><option value={1}>2–3</option><option value={2}>3–4</option><option value={3}>4–5</option></select></label>
          </div>
          <div className="row">
            <label>Title (English)<input value={xf.titleEn} onChange={(e) => setXf({ ...xf, titleEn: e.target.value })} /></label>
            <label>शीर्षक (हिन्दी)<input value={xf.titleHi} onChange={(e) => setXf({ ...xf, titleHi: e.target.value })} /></label>
            <label>Emoji art (fallback)<input value={xf.art} maxLength={16} onChange={(e) => setXf({ ...xf, art: e.target.value })} /></label>
          </div>
          <label>Text (English)<textarea value={xf.bodyEn} onChange={(e) => setXf({ ...xf, bodyEn: e.target.value })} /></label>
          <label>पाठ (हिन्दी)<textarea value={xf.bodyHi} onChange={(e) => setXf({ ...xf, bodyHi: e.target.value })} /></label>
          <div className="row">
            <label>Image (PNG/JPG/WebP, 5 MB)<input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], 'imageUrl')} /><small>{xf.imageUrl || 'none'}</small></label>
            <label>Audio (MP3/OGG/WAV, 5 MB)<input type="file" accept="audio/mpeg,audio/ogg,audio/wav" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0], 'audioUrl')} /><small>{xf.audioUrl || 'none'}</small></label>
            <label>License / source of assets<input value={xf.license} onChange={(e) => setXf({ ...xf, license: e.target.value })} placeholder="e.g. Original, CC0, public domain" /></label>
          </div>
          <div className="row"><button onClick={saveContent}>Save content</button>{xEdit && <button className="alt" onClick={() => { setXEdit(null); setXf(emptyContent); }}>Cancel</button>}</div>
        </div>
        {items.map((c) => (
          <div className="card row" key={c._id}>
            <strong style={{ flex: 1 }}>{c.art} {c.title.en} / {c.title.hi} <small>({c.kind}, {catName(c.category)})</small> <span className={`tag ${c.published ? '' : 'draft'}`}>{c.published ? 'Published' : 'Draft'}</span></strong>
            <button className="alt" onClick={() => setPreview(c)}>Preview</button>
            <button className="alt" onClick={() => run(() => api(`/api/admin/contents/${c._id}`, { method: 'PUT', body: { published: !c.published } }), c.published ? 'Unpublished' : 'Published')}>{c.published ? 'Unpublish' : 'Publish'}</button>
            <button className="alt" onClick={() => { setXEdit(c._id); setXf({ category: c.category, kind: c.kind, titleEn: c.title.en, titleHi: c.title.hi, bodyEn: c.body?.en ?? '', bodyHi: c.body?.hi ?? '', art: c.art ?? '', imageUrl: c.imageUrl ?? '', audioUrl: c.audioUrl ?? '', minAge: c.minAge, license: c.license ?? '' }); window.scrollTo(0, 0); }}>Edit</button>
            <button className="danger" onClick={() => confirm(`Delete "${c.title.en}"?`) && run(() => api(`/api/admin/contents/${c._id}`, { method: 'DELETE' }), 'Content deleted')}>Delete</button>
          </div>
        ))}
        {preview && (
          <div className="card preview" role="dialog" aria-label="Preview">
            <div className="big">{preview.imageUrl ? <img src={API + preview.imageUrl} alt="" style={{ maxHeight: 120 }} /> : preview.art || '🖼️'}</div>
            <h2>{preview.title.en}</h2><h2>{preview.title.hi}</h2>
            {preview.body?.en && <p>{preview.body.en}</p>}{preview.body?.hi && <p>{preview.body.hi}</p>}
            {preview.audioUrl ? <audio controls src={API + preview.audioUrl} /> : <p><small>No audio attached.</small></p>}
            <button onClick={() => setPreview(null)}>Close preview</button>
          </div>
        )}
      </>)}
    </>
  );
}
