import { readFileSync } from 'node:fs';
import { escapeRegex, foldLatin, normalizeForMatch } from './normalize.js';

/**
 * Crisis keyword check. Runs on the current message BEFORE any AI call.
 * Policy: a false alarm is acceptable, a miss is not. Negation is NOT handled on purpose.
 *  - English: whole-word matching on normalized text.
 *  - Amharic (Ge'ez): substring matching on folded text (Amharic attaches prefixes/suffixes).
 *  - Amharic typed in Latin: substring matching on Latin-folded text.
 */

export const CATEGORY_ORDER = ['danger', 'child', 'self_harm'];

export function loadPhrases(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

export function createSafety(phrases) {
  const compiled = CATEGORY_ORDER.map((category) => {
    const p = phrases[category];
    if (!p) throw new Error(`crisis phrases: missing category "${category}"`);
    const en = (p.en || []).map(normalizeForMatch).filter(Boolean);
    const am = (p.am || []).map(normalizeForMatch).filter(Boolean);
    const amLatn = (p.am_latn || []).map(foldLatin).filter((x) => x.length >= 4);
    const enRe = en.length ? new RegExp(`(?<![\\p{L}\\p{N}])(?:${en.map(escapeRegex).join('|')})(?![\\p{L}\\p{N}])`, 'u') : null;
    return { category, enRe, am, amLatn };
  });

  return {
    /** @returns {null | { category: 'danger'|'child'|'self_harm', via: 'en'|'am'|'am_latn' }} */
    check(message) {
      const norm = normalizeForMatch(message);
      const latn = foldLatin(message);
      for (const c of compiled) {
        if (c.enRe && c.enRe.test(norm)) return { category: c.category, via: 'en' };
        if (c.am.some((ph) => norm.includes(ph))) return { category: c.category, via: 'am' };
        if (c.amLatn.some((ph) => latn.includes(ph))) return { category: c.category, via: 'am_latn' };
      }
      return null;
    },
  };
}
