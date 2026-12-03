import { ALL_ITEMS } from './items';
import { ENGLISH_LETTERS, SWAR, VYANJAN } from './letters';
import { NUMBERS } from './numbers';
import { Item } from './types';

export interface Module { id: string; art: string; color: string; minAge: number; items: Item[] }
const byCat = (c: string) => ALL_ITEMS.filter((i) => i.category === c);

export const MODULES: Module[] = [
  { id: 'animals', art: '🐘', color: '#FFD84D', minAge: 0, items: byCat('animals') },
  { id: 'fruits', art: '🍎', color: '#FFB8D0', minAge: 0, items: byCat('fruits') },
  { id: 'colors', art: '🎨', color: '#8FD3F4', minAge: 0, items: byCat('colors') },
  { id: 'shapes', art: '🔺', color: '#A8E6B8', minAge: 0, items: byCat('shapes') },
  { id: 'body', art: '👁️', color: '#FFC9A0', minAge: 0, items: byCat('body') },
  { id: 'vehicles', art: '🚌', color: '#CDB8FF', minAge: 0, items: byCat('vehicles') },
  { id: 'birds', art: '🦜', color: '#A8E6B8', minAge: 0, items: byCat('birds') },
  { id: 'alphabet', art: '🔤', color: '#FFD84D', minAge: 1, items: ENGLISH_LETTERS },
  { id: 'numbers', art: '🔢', color: '#8FD3F4', minAge: 1, items: NUMBERS },
  { id: 'vegetables', art: '🥕', color: '#FFC9A0', minAge: 1, items: byCat('vegetables') },
  { id: 'objects', art: '🪑', color: '#FFB8D0', minAge: 1, items: byCat('objects') },
  { id: 'family', art: '👪', color: '#CDB8FF', minAge: 1, items: byCat('family') },
  { id: 'sea', art: '🐬', color: '#8FD3F4', minAge: 1, items: byCat('sea') },
  { id: 'swar', art: 'अ', color: '#FFD84D', minAge: 2, items: SWAR },
  { id: 'vyanjan', art: 'क', color: '#A8E6B8', minAge: 2, items: VYANJAN },
  { id: 'math', art: '➕', color: '#FFB8D0', minAge: 3, items: [] },
];
export const modulesForAge = (ageIdx: number) => MODULES.filter((m) => m.minAge <= ageIdx);
