import { foldLatin } from './normalize.js';

/**
 * Decides which language to reply in.
 *  - mostly Ge'ez script → Amharic
 *  - Latin letters that look like Amharic typed in Latin → Amharic (reply in Ge'ez script)
 *  - other Latin text → English
 *  - can't tell (digits, emoji, very short) → the app's language
 */

const ETHIOPIC_LETTER = /[ሀ-ፚᎀ-᎙ⶀ-ⷞ꬀-ꬮ]/gu;
const LATIN_LETTER = /[a-z]/gi;

// Words that are clearly Amharic and not English words. Folded with foldLatin at load.
const LATIN_AMHARIC_WORDS = [
  'selam', 'salam', 'malet', 'tenama', 'tenamaa', 'gingnunet', 'ginignunet', 'fikir', 'silke', 'silken', 'yiferatshal', 'bale', 'balie', 'mistie', 'endet', 'indet', 'neh', 'nesh', 'nachu', 'alehu', 'yelem', 'ishi', 'eshi', 'ena', 'bal', 'baley', 'balie', 'mist', 'mistie',
  'lij', 'lije', 'lijen', 'lijoch', 'yimetagnal', 'yemetagnal', 'yidebedbegnal', 'efera', 'ferahu', 'alchilm', 'alchilim', 'lemin', 'lemn', 'yihe', 'yih',
  'esu', 'esua', 'egna', 'anchi', 'ersu', 'ersiwo', 'ebakih', 'ebakish', 'ebakachu', 'amesegnalehu', 'betam', 'aydelem', 'aydel', 'nachew', 'new',
  'min', 'mn', 'yet', 'man', 'gize', 'tinish', 'tilik', 'bet', 'ina', 'kalu', 'yalew', 'alew', 'alech', 'yelegnim', 'mindin', 'mindnew', 'yemiyaskefa',
  'abat', 'enat', 'wendim', 'ehit', 'gwadegna', 'gwadenya', 'kifu', 'chigir', 'hig', 'mebt', 'mebte', 'rasen', 'efelgalehu', 'ifeligalehu', 'alfelgim',
];
// Ambiguous with English, so they only count alongside a clearly-Amharic word.
const AMBIGUOUS = new Set(['new', 'min', 'yet', 'man', 'bet', 'bal', 'ina', 'mist', 'ena', 'hig', 'neh']);
const WORDS = new Map(LATIN_AMHARIC_WORDS.map((w) => [foldLatin(w), AMBIGUOUS.has(w)]));
// Typical Amharic verb endings in Latin spelling, AFTER foldLatin (so "-egnal" is "-enyal").
// Endings that collide with English words ("signal" → "sinyal", "renewal", "company") are left out.
const SUFFIX = /(?:alehu|anyal|enyal|achew|alech|achu)$/;

export function detectLang(message, uiLang) {
  const eth = (message.match(ETHIOPIC_LETTER) || []).length;
  const lat = (message.match(LATIN_LETTER) || []).length;
  const letters = eth + lat;
  if (letters < 3) return uiLang;
  if (eth / letters >= 0.3) return 'am';
  const latin = latinAmharicScore(message);
  if (latin === 'yes') return 'am';
  if (latin === 'maybe') return uiLang;
  return 'en';
}

/** 'yes' | 'maybe' (one Amharic-looking word in a very short message) | 'no' */
export function latinAmharicScore(message) {
  const tokens = foldLatin(message).split(' ').filter((t) => /^[a-z]+$/.test(t));
  if (tokens.length === 0) return 'no';
  let strong = 0;
  let weak = 0;
  for (const t of tokens) {
    if (WORDS.has(t)) WORDS.get(t) ? weak++ : strong++;
    else if (t.length >= 5 && SUFFIX.test(t)) strong++;
  }
  if (strong >= 2 || (strong >= 1 && weak >= 1)) return 'yes';
  if (strong === 1 && tokens.length <= 3) return 'maybe';
  return 'no';
}
