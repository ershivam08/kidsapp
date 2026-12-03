import { GAME_LIST, isCorrect, makeMathQuestion, makeMemoryDeck, makeQuestion, GameId } from '../src/games/engine';
import { EMPTY_PROGRESS, recordActivity, toggleFavorite } from '../src/lib/progress';
import { checkGate, makeGate } from '../src/lib/gate';
import { pointsToPath } from '../src/components/Canvas';

const MC: GameId[] = ['animals', 'colors', 'shapes', 'numbers', 'alphabet', 'sounds', 'count', 'missing'];
test.each(MC)('%s: exactly one correct option among unique options, all ages', (g) => {
  for (let age = 0; age < 4; age++) for (let n = 0; n < 40; n++) {
    const q = makeQuestion(g, age);
    const ids = q.options.map((o) => o.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.filter((id) => isCorrect(q, id))).toHaveLength(1);
    expect(q.options.length).toBeGreaterThanOrEqual(2);
  }
});
test('ten games are defined', () => expect(GAME_LIST).toHaveLength(10));
test('memory deck has matching pairs', () => {
  const d = makeMemoryDeck(6);
  expect(d).toHaveLength(12);
  const counts: Record<string, number> = {};
  d.forEach((c) => (counts[c.pairId] = (counts[c.pairId] ?? 0) + 1));
  Object.values(counts).forEach((v) => expect(v).toBe(2));
});
test('math answers are correct and non-negative', () => {
  for (let i = 0; i < 200; i++) {
    const q = makeMathQuestion(3);
    expect(q.ans).toBe(q.add ? q.a + q.b : q.a - q.b);
    expect(q.ans).toBeGreaterThanOrEqual(0);
    expect(q.options).toContain(q.ans);
  }
});
test('progress recording, favorites and history cap', () => {
  let p = recordActivity(EMPTY_PROGRESS, 'game', 'memory', 1, 1);
  expect(p.stars).toBe(1); expect(p.completed['game:memory']).toBe(1);
  for (let i = 0; i < 150; i++) p = recordActivity(p, 'learn', 'x', 0, i);
  expect(p.history).toHaveLength(100);
  p = toggleFavorite(p, 'a'); expect(p.favorites).toEqual(['a']);
  p = toggleFavorite(p, 'a'); expect(p.favorites).toEqual([]);
  expect(EMPTY_PROGRESS.stars).toBe(0); // original not mutated
});
test('parent gate', () => {
  const g = makeGate(() => 0.5);
  expect(checkGate(g, String(g.answer))).toBe(true);
  expect(checkGate(g, String(g.answer + 1))).toBe(false);
  expect(checkGate(g, '')).toBe(false);
});
test('drawing path', () => {
  expect(pointsToPath([])).toBe('');
  expect(pointsToPath([{ x: 1, y: 2 }, { x: 3, y: 4 }])).toBe('M1.0 2.0 L3.0 4.0');
  expect(pointsToPath([{ x: 1, y: 2 }])).toContain('M1 2');
});
