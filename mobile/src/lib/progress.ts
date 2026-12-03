export interface HistoryEntry { kind: string; id: string; ts: number }
export interface Progress {
  stars: number;
  completed: Record<string, number>;
  history: HistoryEntry[];
  favorites: string[];
}
export const EMPTY_PROGRESS: Progress = { stars: 0, completed: {}, history: [], favorites: [] };
const MAX_HISTORY = 100;

export function recordActivity(p: Progress, kind: string, id: string, stars = 0, ts = Date.now()): Progress {
  const key = `${kind}:${id}`;
  return {
    ...p,
    stars: p.stars + stars,
    completed: { ...p.completed, [key]: (p.completed[key] ?? 0) + 1 },
    history: [{ kind, id, ts }, ...p.history].slice(0, MAX_HISTORY),
  };
}
export function toggleFavorite(p: Progress, key: string): Progress {
  const favorites = p.favorites.includes(key) ? p.favorites.filter((k) => k !== key) : [...p.favorites, key];
  return { ...p, favorites };
}
