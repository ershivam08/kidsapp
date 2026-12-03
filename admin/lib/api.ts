export const API = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
const TOKEN_KEY = 'lgk.admin.token';
// sessionStorage: cleared when the tab closes. Tokens expire after 8 hours on the server.
export const getToken = () => (typeof window === 'undefined' ? '' : sessionStorage.getItem(TOKEN_KEY) ?? '');
export const setToken = (t: string) => sessionStorage.setItem(TOKEN_KEY, t);
export const clearToken = () => sessionStorage.removeItem(TOKEN_KEY);

export async function api<T = unknown>(path: string, opts: { method?: string; body?: unknown; form?: FormData } = {}): Promise<T> {
  const headers: Record<string, string> = {};
  const t = getToken();
  if (t) headers.Authorization = `Bearer ${t}`;
  if (opts.body) headers['Content-Type'] = 'application/json';
  const res = await fetch(API + path, { method: opts.method ?? 'GET', headers, body: opts.form ?? (opts.body ? JSON.stringify(opts.body) : undefined) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error ?? `Request failed (${res.status})`);
  return data as T;
}

export interface Category { _id: string; slug: string; title: { en: string; hi: string }; icon?: string; published: boolean }
export interface Content { _id: string; category: string; kind: 'item' | 'rhyme' | 'story'; title: { en: string; hi: string }; body?: { en: string; hi: string }; art?: string; imageUrl?: string; audioUrl?: string; minAge: number; license?: string; published: boolean }
