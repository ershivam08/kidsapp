export interface Rhyme {
  id: string;
  art: string;
  lang: 'en' | 'hi';
  title: string;
  lines: string[];
  source: string;
}

// English: traditional public-domain verses (pre-1900). Hindi: original verses written for this project.
// Playback uses the device's offline text-to-speech; no copyrighted recordings are bundled.
export const RHYMES: Rhyme[] = [
  { id: 'r1', art: '⭐', lang: 'en', title: 'Twinkle, Twinkle, Little Star', source: 'Jane Taylor, 1806 (public domain)',
    lines: ['Twinkle, twinkle, little star,', 'How I wonder what you are!', 'Up above the world so high,', 'Like a diamond in the sky.'] },
  { id: 'r2', art: '🐑', lang: 'en', title: 'Mary Had a Little Lamb', source: 'Sarah Josepha Hale, 1830 (public domain)',
    lines: ['Mary had a little lamb,', 'Its fleece was white as snow;', 'And everywhere that Mary went,', 'The lamb was sure to go.'] },
  { id: 'r3', art: '🕷️', lang: 'en', title: 'Incy Wincy Spider', source: 'Traditional (public domain)',
    lines: ['The incy wincy spider', 'Climbed up the water spout.', 'Down came the rain', 'And washed the spider out.'] },
  { id: 'r4', art: '🐱', lang: 'en', title: 'Pat-a-Cake', source: 'Traditional, 1698 (public domain)',
    lines: ['Pat-a-cake, pat-a-cake, baker\'s man,', 'Bake me a cake as fast as you can.', 'Pat it and prick it and mark it with B,', 'And put it in the oven for baby and me.'] },
  { id: 'r5', art: '🐘', lang: 'hi', title: 'हाथी राजा', source: 'Original verse for this app',
    lines: ['हाथी राजा, हाथी राजा,', 'बड़े-बड़े कान हिलाता,', 'लंबी सूँड़ से पानी पीता,', 'झूम-झूम कर चलता जाता।'] },
  { id: 'r6', art: '🌧️', lang: 'hi', title: 'बारिश आई', source: 'Original verse for this app',
    lines: ['बारिश आई, बारिश आई,', 'छप-छप-छप, छप-छप-छप,', 'बूँदें नाचीं आँगन में,', 'हम भी नाचें साथ में।'] },
  { id: 'r7', art: '🌙', lang: 'hi', title: 'चंदा मामा', source: 'Original verse for this app',
    lines: ['चंदा मामा, चंदा मामा,', 'तारों के संग आते हो,', 'रात को चमकते-चमकते,', 'हमें लोरी सुनाते हो।'] },
  { id: 'r8', art: '🐦', lang: 'hi', title: 'चिड़िया रानी', source: 'Original verse for this app',
    lines: ['चिड़िया रानी, चिड़िया रानी,', 'चीं-चीं-चीं गाती है,', 'दाना चुगकर पेड़ पर बैठी,', 'पंख फैला उड़ जाती है।'] },
];
