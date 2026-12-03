import { ALL_ITEMS, ANIMALS, BIRDS, COLORS, FRUITS, OBJECTS, SHAPES } from '../data/items';
import { ENGLISH_LETTERS } from '../data/letters';
import { NUMBERS } from '../data/numbers';
import { Item, Lang } from '../data/types';
import { pick, shuffle } from '../lib/rng';

export interface Option { id: string; art?: string; label?: string; hex?: string }
export interface Question {
  promptArt?: string;
  promptText?: string;
  /** Text spoken when the child taps the prompt (never auto-played). */
  speak?: Record<Lang, string>;
  options: Option[];
  correctId: string;
}
export type GameId = 'animals' | 'colors' | 'shapes' | 'numbers' | 'alphabet' | 'sounds' | 'memory' | 'pairs' | 'count' | 'missing';
export const GAME_LIST: { id: GameId; art: string; color: string; minAge: number }[] = [
  { id: 'animals', art: '🦁', color: '#FFD84D', minAge: 0 },
  { id: 'colors', art: '🌈', color: '#8FD3F4', minAge: 0 },
  { id: 'shapes', art: '⭐', color: '#A8E6B8', minAge: 0 },
  { id: 'sounds', art: '🔊', color: '#FFB8D0', minAge: 0 },
  { id: 'memory', art: '🃏', color: '#CDB8FF', minAge: 0 },
  { id: 'pairs', art: '🧩', color: '#FFC9A0', minAge: 0 },
  { id: 'missing', art: '🔍', color: '#8FD3F4', minAge: 1 },
  { id: 'count', art: '🔢', color: '#FFD84D', minAge: 1 },
  { id: 'alphabet', art: '🔤', color: '#A8E6B8', minAge: 1 },
  { id: 'numbers', art: '1️⃣', color: '#FFB8D0', minAge: 1 },
];

const ITEM_OPT = (i: Item): Option => ({ id: i.id, art: i.art });
const sayName = (i: Item): Record<Lang, string> => ({ en: i.en, hi: i.hi });

function withDistractors<T extends { id: string }>(correct: T, pool: T[], n: number, rnd?: () => number): T[] {
  const others = pick(pool.filter((p) => p.id !== correct.id), n - 1, rnd);
  return shuffle([correct, ...others], rnd);
}

export function makeQuestion(game: GameId, ageIdx: number, rnd: () => number = Math.random): Question {
  const choices = ageIdx === 0 ? 2 : ageIdx === 1 ? 3 : 4;
  switch (game) {
    case 'animals': {
      const pool = [...ANIMALS, ...BIRDS].filter((a) => a.minAge <= ageIdx);
      const c = pick(pool, 1, rnd)[0];
      return { promptText: c.en + ' / ' + c.hi, speak: sayName(c), options: withDistractors(c, pool, choices, rnd).map(ITEM_OPT), correctId: c.id };
    }
    case 'colors': {
      const pool = ageIdx === 0 ? COLORS.slice(0, 5) : COLORS;
      const c = pick(pool, 1, rnd)[0];
      return { promptText: c.en + ' / ' + c.hi, speak: sayName(c), options: withDistractors(c, pool, choices, rnd).map((o) => ({ id: o.id, hex: o.hex })), correctId: c.id };
    }
    case 'shapes': {
      const pool = ageIdx === 0 ? SHAPES.slice(0, 4) : SHAPES;
      const c = pick(pool, 1, rnd)[0];
      return { promptText: c.en + ' / ' + c.hi, speak: sayName(c), options: withDistractors(c, pool, choices, rnd).map(ITEM_OPT), correctId: c.id };
    }
    case 'numbers': {
      const max = ageIdx <= 1 ? 10 : ageIdx === 2 ? 50 : 100;
      const pool = NUMBERS.slice(0, max);
      const c = pick(pool, 1, rnd)[0];
      return { promptText: c.en + ' / ' + c.hi, speak: sayName(c), options: withDistractors(c, pool, choices, rnd).map((o) => ({ id: o.id, label: o.art })), correctId: c.id };
    }
    case 'alphabet': {
      const c = pick(ENGLISH_LETTERS, 1, rnd)[0];
      return { promptText: c.en + ' for ' + c.example!.en, promptArt: c.example!.art, speak: { en: `${c.en}. ${c.example!.en}`, hi: `${c.en}. ${c.example!.hi}` },
        options: withDistractors(c, ENGLISH_LETTERS, choices, rnd).map((o) => ({ id: o.id, label: o.en })), correctId: c.id };
    }
    case 'sounds': {
      const pool = [...ANIMALS, ...BIRDS].filter((a) => a.sound);
      const c = pick(pool, 1, rnd)[0];
      return { promptArt: '🔊', speak: { en: c.sound!.en, hi: c.sound!.hi }, options: withDistractors(c, pool, choices, rnd).map(ITEM_OPT), correctId: c.id };
    }
    case 'count': {
      const max = ageIdx <= 1 ? 5 : ageIdx === 2 ? 8 : 10;
      const n = 1 + Math.floor(rnd() * max);
      const obj = pick([...FRUITS, ...ANIMALS, ...OBJECTS], 1, rnd)[0];
      const nums = new Set<number>([n]);
      while (nums.size < choices) nums.add(1 + Math.floor(rnd() * Math.max(max, choices + 1)));
      return { promptArt: obj.art.repeat(n), promptText: '', speak: { en: `${n}`, hi: NUMBERS[n - 1].hi },
        options: shuffle([...nums], rnd).map((x) => ({ id: String(x), label: String(x) })), correctId: String(n) };
    }
    case 'missing': {
      const shown = pick(ALL_ITEMS.filter((i) => i.art.length > 0 && !['colors', 'shapes'].includes(i.category)), 3 + (ageIdx > 1 ? 1 : 0), rnd);
      const missing = shown[0];
      const others = pick(shown.slice(1), shown.length - 1, rnd);
      return { promptArt: others.map((o) => o.art).join('  '), promptText: '', speak: undefined,
        options: shuffle(shown, rnd).map(ITEM_OPT), correctId: missing.id };
    }
    default:
      throw new Error(`Game ${game} does not use multiple-choice questions`);
  }
}
export const isCorrect = (q: Question, id: string) => q.correctId === id;

export interface MemoryCard { key: string; pairId: string; art: string }
export function makeMemoryDeck(pairs: number, rnd: () => number = Math.random): MemoryCard[] {
  const items = pick([...ANIMALS, ...FRUITS, ...OBJECTS], pairs, rnd);
  return shuffle(items.flatMap((i) => [{ key: i.id + 'a', pairId: i.id, art: i.art }, { key: i.id + 'b', pairId: i.id, art: i.art }]), rnd);
}

/** Basic addition/subtraction with answers kept non-negative. */
export function makeMathQuestion(age: number, rnd: () => number = Math.random) {
  const max = age >= 3 ? 10 : 5;
  const add = rnd() < 0.5;
  let a = 1 + Math.floor(rnd() * max), b = 1 + Math.floor(rnd() * max);
  if (!add && b > a) [a, b] = [b, a];
  const ans = add ? a + b : a - b;
  const set = new Set<number>([ans]);
  while (set.size < 3) set.add(Math.max(0, ans + Math.floor(rnd() * 7) - 3));
  return { a, b, add, ans, options: shuffle([...set], rnd) };
}
