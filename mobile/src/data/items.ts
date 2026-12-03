import { Item } from './types';

const mk = (category: string, minAge: number) =>
  (id: string, en: string, hi: string, art: string, sound?: [string, string]): Item => ({
    id: `${category}-${id}`, en, hi, art, category, minAge,
    ...(sound ? { sound: { en: sound[0], hi: sound[1] } } : {}),
  });

const A = mk('animals', 0);
export const ANIMALS: Item[] = [
  A('dog','Dog','कुत्ता','🐶',['Woof woof','भौं भौं']), A('cat','Cat','बिल्ली','🐱',['Meow','म्याऊँ']),
  A('cow','Cow','गाय','🐄',['Moo','मूँ मूँ']), A('horse','Horse','घोड़ा','🐴',['Neigh','हिन हिन']),
  A('goat','Goat','बकरी','🐐',['Maa maa','में में']), A('sheep','Sheep','भेड़','🐑',['Baa','बै बै']),
  A('pig','Pig','सूअर','🐷',['Oink','घुर्र घुर्र']), A('rabbit','Rabbit','खरगोश','🐰'),
  A('lion','Lion','शेर','🦁',['Roar','दहाड़']), A('tiger','Tiger','बाघ','🐯',['Grrr','गुर्र']),
  A('elephant','Elephant','हाथी','🐘',['Trumpet','चिंघाड़']), A('monkey','Monkey','बंदर','🐵',['Ooh ooh aah','खी खी']),
  A('bear','Bear','भालू','🐻',['Growl','गुर्र']), A('panda','Panda','पांडा','🐼'),
  A('giraffe','Giraffe','जिराफ़','🦒'), A('zebra','Zebra','ज़ेब्रा','🦓'),
  A('deer','Deer','हिरन','🦌'), A('fox','Fox','लोमड़ी','🦊'), A('wolf','Wolf','भेड़िया','🐺',['Howl','ऊऊऊ']),
  A('camel','Camel','ऊँट','🐪'), A('kangaroo','Kangaroo','कंगारू','🦘'), A('frog','Frog','मेंढक','🐸',['Ribbit','टर्र टर्र']),
  A('mouse','Mouse','चूहा','🐭',['Squeak','चीं चीं']), A('donkey','Donkey','गधा','🫏',['Hee-haw','ढेंचू ढेंचू']),
];

const B = mk('birds', 0);
export const BIRDS: Item[] = [
  B('parrot','Parrot','तोता','🦜',['Squawk','टें टें']), B('peacock','Peacock','मोर','🦚',['Kyaaon','म्याऊँ']),
  B('duck','Duck','बत्तख','🦆',['Quack','क्वैक क्वैक']), B('rooster','Rooster','मुर्गा','🐓',['Cock-a-doodle-doo','कुकड़ूँ कूँ']),
  B('owl','Owl','उल्लू','🦉',['Hoo hoo','हू हू']), B('eagle','Eagle','गरुड़','🦅'), B('swan','Swan','हंस','🦢'),
  B('crow','Crow','कौआ','🐦‍⬛',['Caw caw','काँव काँव']), B('sparrow','Sparrow','गौरैया','🐦',['Tweet','चीं चीं']),
  B('pigeon','Pigeon','कबूतर','🕊️',['Coo','गुटर गूँ']), B('flamingo','Flamingo','राजहंस','🦩'),
  B('penguin','Penguin','पेंगुइन','🐧'), B('chick','Chick','चूज़ा','🐤',['Cheep','चूँ चूँ']),
  B('turkey','Turkey','टर्की','🦃'), B('dodo','Dodo','डोडो','🦤'), B('hen','Hen','मुर्गी','🐔',['Cluck','कुट कुट']),
];

const S = mk('sea', 1);
export const SEA: Item[] = [
  S('fish','Fish','मछली','🐟'), S('whale','Whale','व्हेल','🐳'), S('dolphin','Dolphin','डॉल्फ़िन','🐬'),
  S('octopus','Octopus','ऑक्टोपस','🐙'), S('crab','Crab','केकड़ा','🦀'), S('turtle','Turtle','कछुआ','🐢'),
  S('shark','Shark','शार्क','🦈'), S('shrimp','Shrimp','झींगा','🦐'),
];

const F = mk('fruits', 0);
export const FRUITS: Item[] = [
  F('apple','Apple','सेब','🍎'), F('banana','Banana','केला','🍌'), F('mango','Mango','आम','🥭'),
  F('orange','Orange','संतरा','🍊'), F('grapes','Grapes','अंगूर','🍇'), F('watermelon','Watermelon','तरबूज़','🍉'),
  F('pineapple','Pineapple','अनानास','🍍'), F('strawberry','Strawberry','स्ट्रॉबेरी','🍓'),
  F('pear','Pear','नाशपाती','🍐'), F('peach','Peach','आड़ू','🍑'), F('cherry','Cherry','चेरी','🍒'),
  F('lemon','Lemon','नींबू','🍋'), F('coconut','Coconut','नारियल','🥥'), F('kiwi','Kiwi','कीवी','🥝'),
  F('guava','Guava','अमरूद','🍈'), F('papaya','Papaya','पपीता','🥭'),
];

const V = mk('vegetables', 1);
export const VEGETABLES: Item[] = [
  V('carrot','Carrot','गाजर','🥕'), V('potato','Potato','आलू','🥔'), V('tomato','Tomato','टमाटर','🍅'),
  V('onion','Onion','प्याज़','🧅'), V('corn','Corn','मक्का','🌽'), V('broccoli','Broccoli','ब्रोकली','🥦'),
  V('cucumber','Cucumber','खीरा','🥒'), V('eggplant','Brinjal','बैंगन','🍆'), V('chilli','Chilli','मिर्च','🌶️'),
  V('garlic','Garlic','लहसुन','🧄'), V('peas','Peas','मटर','🫛'), V('pepper','Capsicum','शिमला मिर्च','🫑'),
  V('lettuce','Lettuce','सलाद पत्ता','🥬'), V('mushroom','Mushroom','मशरूम','🍄'), V('pumpkin','Pumpkin','कद्दू','🎃'),
  V('beet','Beetroot','चुकंदर','🫜'),
];

const O = mk('objects', 1);
export const OBJECTS: Item[] = [
  O('ball','Ball','गेंद','⚽'), O('book','Book','किताब','📕'), O('pencil','Pencil','पेंसिल','✏️'),
  O('bag','Bag','बस्ता','🎒'), O('chair','Chair','कुर्सी','🪑'), O('bed','Bed','बिस्तर','🛏️'),
  O('clock','Clock','घड़ी','⏰'), O('lamp','Lamp','दीया','🪔'), O('cup','Cup','कप','☕'),
  O('spoon','Spoon','चम्मच','🥄'), O('key','Key','चाबी','🔑'), O('umbrella','Umbrella','छाता','☂️'),
  O('shoe','Shoe','जूता','👟'), O('hat','Hat','टोपी','👒'), O('door','Door','दरवाज़ा','🚪'),
  O('phone','Phone','फ़ोन','📱'), O('bulb','Bulb','बल्ब','💡'), O('scissors','Scissors','कैंची','✂️'),
  O('bell','Bell','घंटी','🔔'), O('kite','Kite','पतंग','🪁'), O('toothbrush','Toothbrush','ब्रश','🪥'),
  O('soap','Soap','साबुन','🧼'),
];

const Fam = mk('family', 1);
export const FAMILY: Item[] = [
  Fam('mother','Mother','माँ','👩'), Fam('father','Father','पिता','👨'), Fam('baby','Baby','बच्चा','👶'),
  Fam('grandma','Grandmother','दादी','👵'), Fam('grandpa','Grandfather','दादा','👴'),
  Fam('brother','Brother','भाई','👦'), Fam('sister','Sister','बहन','👧'),
];

const Ve = mk('vehicles', 0);
export const VEHICLES: Item[] = [
  Ve('car','Car','कार','🚗'), Ve('bus','Bus','बस','🚌'), Ve('train','Train','रेलगाड़ी','🚂'),
  Ve('bicycle','Bicycle','साइकिल','🚲'), Ve('airplane','Airplane','हवाई जहाज़','✈️'), Ve('boat','Boat','नाव','⛵'),
  Ve('ship','Ship','जहाज़','🚢'), Ve('truck','Truck','ट्रक','🚚'), Ve('rickshaw','Auto-rickshaw','ऑटो रिक्शा','🛺'),
  Ve('helicopter','Helicopter','हेलीकॉप्टर','🚁'), Ve('scooter','Scooter','स्कूटर','🛵'), Ve('tractor','Tractor','ट्रैक्टर','🚜'),
  Ve('rocket','Rocket','रॉकेट','🚀'), Ve('ambulance','Ambulance','एम्बुलेंस','🚑'),
];

const Bd = mk('body', 0);
export const BODY: Item[] = [
  Bd('eye','Eye','आँख','👁️'), Bd('ear','Ear','कान','👂'), Bd('nose','Nose','नाक','👃'),
  Bd('mouth','Mouth','मुँह','👄'), Bd('hand','Hand','हाथ','🖐️'), Bd('foot','Foot','पैर','🦶'),
  Bd('tooth','Tooth','दाँत','🦷'), Bd('tongue','Tongue','जीभ','👅'), Bd('arm','Arm','बाँह','💪'),
  Bd('leg','Leg','टाँग','🦵'), Bd('brain','Brain','दिमाग़','🧠'),
];

export const COLORS: (Item & { hex: string })[] = [
  ['red','Red','लाल','#E53935'], ['blue','Blue','नीला','#1E88E5'], ['green','Green','हरा','#43A047'],
  ['yellow','Yellow','पीला','#FDD835'], ['orange','Orange','नारंगी','#FB8C00'], ['pink','Pink','गुलाबी','#F06292'],
  ['purple','Purple','बैंगनी','#8E24AA'], ['black','Black','काला','#212121'], ['white','White','सफ़ेद','#FFFFFF'],
  ['brown','Brown','भूरा','#6D4C41'],
].map(([id, en, hi, hex]) => ({ id: `colors-${id}`, en, hi, hex, art: '🎨', category: 'colors', minAge: 0 }));

export const SHAPES: Item[] = [
  ['circle','Circle','गोला','⚪'], ['square','Square','वर्ग','⬜'], ['triangle','Triangle','त्रिभुज','🔺'],
  ['rectangle','Rectangle','आयत','▭'], ['star','Star','तारा','⭐'], ['heart','Heart','दिल','❤️'], ['oval','Oval','अंडाकार','🥚'],
].map(([id, en, hi, art]) => ({ id: `shapes-${id}`, en, hi, art, category: 'shapes', minAge: 0 }));

export const ALL_ITEMS: Item[] = [
  ...ANIMALS, ...BIRDS, ...SEA, ...FRUITS, ...VEGETABLES, ...OBJECTS, ...FAMILY, ...VEHICLES, ...BODY, ...COLORS, ...SHAPES,
];
