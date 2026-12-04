import { readFileSync } from 'node:fs';
import { escapeRegex, geezToArabic, normalizeForMatch } from './normalize.js';

/**
 * Checks and cleans every AI reply before it reaches the user.
 * Returns { ok: true, reply, risk, show_referrals, referral_ids, in_scope }
 *      or { ok: false, tag } → caller sends the fixed fallback message + referrals.
 *
 * A reply is never "repaired" by deleting a phone number or a bad sentence: if the model
 * broke a rule, the whole reply is replaced.
 */

export const MAX_REPLY_CHARS = 1200;
export const MAX_OUT_OF_SCOPE_CHARS = 300;

export function loadRules(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

export function createOutputCheck(rules, referrals) {
  const forbidden = rules.forbidden.map((r) => ({
    tag: r.tag,
    en: (r.en || []).map((src) => new RegExp(src, 'iu')),
    am: (r.am || []).map(normalizeForMatch).filter(Boolean),
  }));
  const ctx = rules.phone_context_words.map(escapeRegex).join('|');
  const PHONE_PATTERNS = [
    /(?:\+?251|\b0)[\s-]?\d(?:[\s-]?\d){8}\b/u, // Ethiopian mobile/landline formats
    /\d(?:[\s.\-]?\d){6,}/u, // any 7+ digit run (separators allowed)
    new RegExp(`(?:${ctx})[^\\d\\n]{0,40}\\b\\d{3,5}\\b|\\b\\d{3,5}\\b[^\\d\\n]{0,40}(?:${ctx})`, 'iu'), // short code near "call", "ስልክ"...
  ];

  return function check(data) {
    let reply = cleanText(String(data.reply ?? ''));
    if (!reply) return { ok: false, tag: 'empty' };

    for (const re of PHONE_PATTERNS) if (re.test(reply)) return { ok: false, tag: 'phone_number' };

    const norm = normalizeForMatch(reply);
    for (const f of forbidden) {
      if (f.en.some((re) => re.test(reply))) return { ok: false, tag: f.tag };
      if (f.am.some((ph) => norm.includes(ph))) return { ok: false, tag: f.tag };
    }

    reply = reply.replace(/\b(victim)(s?)\b/giu, (_, w, s) => (w[0] === 'V' ? 'Survivor' : 'survivor') + s);

    const inScope = data.in_scope !== false;
    reply = truncateAtSentence(reply, inScope ? MAX_REPLY_CHARS : MAX_OUT_OF_SCOPE_CHARS);

    let ids = [...new Set((data.referral_ids || []).filter((id) => referrals.has(id)))];
    let show = Boolean(data.show_referrals);
    if (data.risk === 'concern') show = true;
    if (show && ids.length === 0) ids = [...referrals.defaults];
    if (!show) ids = [];

    return { ok: true, reply, risk: data.risk, show_referrals: show, referral_ids: ids, in_scope: inScope };
  };
}

/** Markdown, links and Ge'ez numerals out; whitespace tidied. */
export function cleanText(s) {
  return geezToArabic(s)
    .replace(/\r\n?/g, '\n')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // [text](url) → text
    .replace(/\bhttps?:\/\/\S+|\bwww\.\S+/giu, '') // bare URLs
    .replace(/^\s{0,3}#{1,6}\s*/gm, '') // headings
    .replace(/^\s*(?:[-*•▪◦]|\d+[.)])\s+/gm, '') // list markers
    .replace(/\*\*|__|`+/g, '')
    .replace(/(^|\s)[*_](\S[^*_]*?)[*_](?=\s|[.,!?።]|$)/g, '$1$2') // *em* / _em_
    .replace(/[^\S\n]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Cut to max chars at the last sentence end (. ። ? ! ፧). Falls back to the last space. */
export function truncateAtSentence(s, max) {
  if (s.length <= max) return s;
  const head = s.slice(0, max);
  const end = Math.max(...['.', '።', '?', '!', '፧'].map((c) => head.lastIndexOf(c)));
  if (end >= max * 0.4) return head.slice(0, end + 1).trim();
  const sp = head.lastIndexOf(' ');
  return (sp > 0 ? head.slice(0, sp) : head).trim() + '…';
}
