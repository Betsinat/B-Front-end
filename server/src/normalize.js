/**
 * Text normalization shared by the crisis check, language detection and output check.
 */

const ZERO_WIDTH = /[​-‍⁠﻿­]/g;
// C0/C1 control characters except tab and newline.
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g;

/** NFC, drop control and zero-width characters, collapse runs of spaces, trim. Keeps line breaks (max 2 in a row). */
export function basicClean(s) {
  return String(s)
    .normalize('NFC')
    .replace(ZERO_WIDTH, '')
    .replace(CONTROL, ' ')
    .replace(/\r\n?/g, '\n')
    .replace(/[^\S\n]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/*
 * Ge'ez look-alike letters. People use these families interchangeably when typing,
 * so each is folded onto one base family. Each family is 8 code points long and
 * vowel orders line up, so we map position by position.
 */
const FAMILY_FOLDS = [
  [0x1210, 0x1200, 7], // ሐ → ሀ
  [0x1280, 0x1200, 7], // ኀ → ሀ
  [0x12b8, 0x1200, 7], // ኸ → ሀ
  [0x1220, 0x1230, 8], // ሠ → ሰ (incl. ሧ → ሷ)
  [0x12d0, 0x12a0, 7], // ዐ → አ
  [0x1340, 0x1338, 7], // ፀ → ጸ
];
const ETHIOPIC_FOLD = new Map();
for (const [from, to, len] of FAMILY_FOLDS) {
  for (let i = 0; i < len; i++) ETHIOPIC_FOLD.set(from + i, String.fromCodePoint(to + i));
}

export function foldEthiopic(s) {
  let out = '';
  for (const ch of s) out += ETHIOPIC_FOLD.get(ch.codePointAt(0)) ?? ch;
  return out;
}

/** Normalized form for phrase matching: lowercase, folded, punctuation (incl. Ethiopic ። ፣ ፤) → space. */
export function normalizeForMatch(s) {
  return foldEthiopic(basicClean(s).toLowerCase())
    .replace(/['’‘`´]/g, '')
    .replace(/[\p{P}\p{S}]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Rough folding for Amharic typed in Latin letters, where spelling is free:
 * doubled vowels/consonants collapse, common digraph variants unify.
 * Apply to both phrases and messages.
 */
export function foldLatin(s) {
  return normalizeForMatch(s)
    .replace(/([a-z])\1+/g, '$1')
    .replace(/gn/g, 'ny')
    .replace(/tz/g, 'ts')
    .replace(/x/g, 'ch')
    .replace(/q/g, 'k')
    .replace(/kh/g, 'h')
    .replace(/([a-z])\1+/g, '$1');
}

// ---- Ge'ez numerals → Arabic digits ----------------------------------------

const GEEZ_NUM = /[፩-፼]+/g;

function geezValue(cp) {
  if (cp >= 0x1369 && cp <= 0x1371) return { v: cp - 0x1368 }; // ፩–፱
  if (cp >= 0x1372 && cp <= 0x137a) return { v: (cp - 0x1371) * 10 }; // ፲–፺
  if (cp === 0x137b) return { mul: 100 }; // ፻
  if (cp === 0x137c) return { mul: 10000 }; // ፼
  return null;
}

/** Converts Ge'ez numerals (e.g. ፲፪ → 12, ፳፻፲፰ → 2018) to Arabic digits. */
export function geezToArabic(s) {
  return s.replace(GEEZ_NUM, (run) => {
    let total = 0;
    let current = 0;
    for (const ch of run) {
      const g = geezValue(ch.codePointAt(0));
      if (g.v !== undefined) current += g.v;
      else if (g.mul === 100) current = (current || 1) * 100;
      else {
        total = (total + (current || 1)) * 10000;
        current = 0;
      }
    }
    return String(total + current);
  });
}

/** Escape a string for use inside a RegExp. */
export function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
