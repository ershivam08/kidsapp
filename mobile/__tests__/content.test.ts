import { ANIMALS, BIRDS, FRUITS, VEGETABLES, OBJECTS, VEHICLES, BODY, COLORS, SHAPES, ALL_ITEMS } from '../src/data/items';
import { ENGLISH_LETTERS, SWAR, VYANJAN } from '../src/data/letters';
import { NUMBERS } from '../src/data/numbers';
import { STORIES } from '../src/data/stories';
import { RHYMES } from '../src/data/rhymes';
import { STR } from '../src/i18n/strings';
import { MODULES } from '../src/data/modules';

test('minimum content counts', () => {
  expect(ENGLISH_LETTERS).toHaveLength(26);
  expect(NUMBERS).toHaveLength(100);
  expect(SWAR.length).toBeGreaterThanOrEqual(13);
  expect(VYANJAN.length).toBeGreaterThanOrEqual(33);
  expect(ANIMALS.length).toBeGreaterThanOrEqual(20);
  expect(BIRDS.length).toBeGreaterThanOrEqual(15);
  expect(FRUITS.length).toBeGreaterThanOrEqual(15);
  expect(VEGETABLES.length).toBeGreaterThanOrEqual(15);
  expect(OBJECTS.length).toBeGreaterThanOrEqual(20);
  expect(VEHICLES.length).toBeGreaterThanOrEqual(10);
  expect(BODY.length).toBeGreaterThanOrEqual(10);
  expect(COLORS).toHaveLength(10);
  expect(SHAPES).toHaveLength(7);
  expect(STORIES.length).toBeGreaterThanOrEqual(10);
  expect(RHYMES.filter((r) => r.lang === 'hi').length).toBeGreaterThan(0);
  expect(RHYMES.filter((r) => r.lang === 'en').length).toBeGreaterThan(0);
});
test('every item has both languages, art and unique ids', () => {
  const ids = new Set<string>();
  for (const i of [...ALL_ITEMS, ...ENGLISH_LETTERS, ...SWAR, ...VYANJAN, ...NUMBERS]) {
    expect(i.en).toBeTruthy(); expect(i.hi).toBeTruthy(); expect(i.art).toBeTruthy();
    expect(ids.has(i.id)).toBe(false); ids.add(i.id);
  }
});
test('number words', () => {
  expect(NUMBERS[0].en).toBe('one'); expect(NUMBERS[20].en).toBe('twenty-one'); expect(NUMBERS[99].en).toBe('one hundred');
  expect(NUMBERS[99].hi).toBe('सौ');
});
test('every story page and string has English and Hindi', () => {
  STORIES.forEach((s) => { expect(s.pages.length).toBeGreaterThan(2); s.pages.forEach((p) => { expect(p.en).toBeTruthy(); expect(p.hi).toBeTruthy(); }); });
  Object.values(STR).forEach((v) => { expect(v.en).toBeTruthy(); expect(v.hi).toBeTruthy(); });
});
test('every module id has a title string and non-math modules have items', () => {
  MODULES.forEach((m) => { expect(STR['m_' + m.id]).toBeDefined(); if (m.id !== 'math') expect(m.items.length).toBeGreaterThan(0); });
});
