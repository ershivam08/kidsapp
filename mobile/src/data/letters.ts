import { Item } from './types';

const ex = (en: string, hi: string, art: string) => ({ en, hi, art });
const E: [string, string, string, string][] = [
  ['A','Apple','सेब','🍎'],['B','Ball','गेंद','⚽'],['C','Cat','बिल्ली','🐱'],['D','Dog','कुत्ता','🐶'],
  ['E','Elephant','हाथी','🐘'],['F','Fish','मछली','🐟'],['G','Grapes','अंगूर','🍇'],['H','House','घर','🏠'],
  ['I','Ice cream','आइसक्रीम','🍦'],['J','Juice','जूस','🧃'],['K','Kite','पतंग','🪁'],['L','Lion','शेर','🦁'],
  ['M','Mango','आम','🥭'],['N','Nest','घोंसला','🪺'],['O','Orange','संतरा','🍊'],['P','Parrot','तोता','🦜'],
  ['Q','Queen','रानी','👸'],['R','Rabbit','खरगोश','🐰'],['S','Sun','सूरज','☀️'],['T','Tiger','बाघ','🐯'],
  ['U','Umbrella','छाता','☂️'],['V','Van','वैन','🚐'],['W','Watch','घड़ी','⌚'],['X','Xylophone','ज़ाइलोफ़ोन','🎶'],
  ['Y','Yo-yo','योयो','🪀'],['Z','Zebra','ज़ेब्रा','🦓'],
];
export const ENGLISH_LETTERS: Item[] = E.map(([l, w, h, art]) => ({
  id: `alpha-${l}`, en: l, hi: l, art, category: 'alphabet', minAge: 1, example: ex(w, h, art),
}));

// [letter, roman name, example word hi, example en, art]
const SW: [string, string, string, string][] = [
  ['अ','अनार','Pomegranate','🍎'],['आ','आम','Mango','🥭'],['इ','इमली','Tamarind','🌿'],['ई','ईख','Sugarcane','🎋'],
  ['उ','उल्लू','Owl','🦉'],['ऊ','ऊन','Wool','🧶'],['ऋ','ऋषि','Sage','🧘'],['ए','एड़ी','Heel','🦶'],
  ['ऐ','ऐनक','Spectacles','👓'],['ओ','ओखली','Mortar','🥣'],['औ','औरत','Woman','👩'],['अं','अंगूर','Grapes','🍇'],
  ['अः','अः','Visarga sound','🔊'],
];
export const SWAR: Item[] = SW.map(([l, w, e, art], i) => ({
  id: `swar-${i}`, en: l, hi: l, art, category: 'swar', minAge: 2, example: ex(e, w, art),
}));

const VY: [string, string, string, string][] = [
  ['क','कबूतर','Pigeon','🕊️'],['ख','खरगोश','Rabbit','🐰'],['ग','गाय','Cow','🐄'],['घ','घर','House','🏠'],['ङ','','',''],
  ['च','चम्मच','Spoon','🥄'],['छ','छतरी','Umbrella','☂️'],['ज','जहाज़','Ship','🚢'],['झ','झंडा','Flag','🚩'],['ञ','','',''],
  ['ट','टमाटर','Tomato','🍅'],['ठ','ठेला','Cart','🛒'],['ड','डाकिया','Postman','📮'],['ढ','ढोल','Drum','🥁'],['ण','','',''],
  ['त','तरबूज़','Watermelon','🍉'],['थ','थाली','Plate','🍽️'],['द','दीया','Lamp','🪔'],['ध','धनुष','Bow','🏹'],['न','नल','Tap','🚰'],
  ['प','पतंग','Kite','🪁'],['फ','फल','Fruit','🍎'],['ब','बतख','Duck','🦆'],['भ','भालू','Bear','🐻'],['म','मछली','Fish','🐟'],
  ['य','यान','Vehicle','🚀'],['र','रेल','Train','🚂'],['ल','लड्डू','Laddoo','🟠'],['व','वृक्ष','Tree','🌳'],
  ['श','शेर','Lion','🦁'],['ष','षट्कोण','Hexagon','⬡'],['स','सेब','Apple','🍎'],['ह','हाथी','Elephant','🐘'],
  ['क्ष','क्षेत्र','Region','🗺️'],['त्र','त्रिशूल','Trident','🔱'],['ज्ञ','ज्ञान','Knowledge','🧠'],
];
export const VYANJAN: Item[] = VY.map(([l, w, e, art], i) => ({
  id: `vyanjan-${i}`, en: l, hi: l, art: art || '🔤', category: 'vyanjan', minAge: 2,
  ...(w ? { example: ex(e, w, art) } : {}),
}));
