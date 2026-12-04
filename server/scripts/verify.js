/**
 * Production readiness: shows what still blocks launch, and records human sign-offs.
 *
 *   npm run verify                                         what's left (exit 1 if anything blocks production boot)
 *   npm run verify -- referral <id> --by "Name"            after CALLING the number and confirming it works
 *   npm run verify -- kb <topic-id> --by "Name"            after reviewing a knowledge base file (both languages)
 *   npm run verify -- review <item-id> --by "Name"         after doing an item in data/reviews.json
 *   add --undo to any of the above to take a sign-off back
 *
 * Only a person can verify. This script just writes down who did it and when.
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { PATHS } from '../src/deps.js';
import { loadReferrals } from '../src/referrals.js';
import { loadKb } from '../src/kb.js';

const REVIEWS = new URL('../data/reviews.json', import.meta.url);
const today = new Date().toISOString().slice(0, 10);
const [kind, id] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const flag = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : undefined;
};
const undo = process.argv.includes('--undo');
const by = flag('by');

const readJson = (p) => JSON.parse(readFileSync(p, 'utf8'));
const writeJson = (p, v) => writeFileSync(p, JSON.stringify(v, null, 2) + '\n');
const die = (msg) => {
  console.error(msg);
  process.exit(1);
};

function needBy() {
  if (!undo && (!by || by.trim().length < 2)) die('Say who verified it: --by "Full name"');
}

if (kind === 'referral') {
  needBy();
  const data = readJson(PATHS.referrals);
  const s = data.services.find((x) => x.id === id);
  if (!s) die(`No referral "${id}". IDs: ${data.services.map((x) => x.id).join(', ')}`);
  Object.assign(s, undo ? { verified: false, verified_by: null, verified_on: null } : { verified: true, verified_by: by.trim(), verified_on: today });
  const dates = data.services.filter((x) => x.verified).map((x) => x.verified_on).sort();
  data.verified_on = dates.length === data.services.length ? dates[0] : null; // oldest check, only when all are verified
  writeJson(PATHS.referrals, data);
  console.log(undo ? `Referral ${id} marked unverified.` : `Referral ${id} (${s.phone}) verified by ${by.trim()} on ${today}.`);
} else if (kind === 'kb') {
  needBy();
  const file = readdirSync(PATHS.kb).find((f) => f.endsWith('.md') && !f.startsWith('_') && matter(readFileSync(join(PATHS.kb, f), 'utf8')).data.id === id);
  if (!file) die(`No knowledge base topic "${id}".`);
  const path = join(PATHS.kb, file);
  const text = readFileSync(path, 'utf8')
    .replace(/^verified_by:.*$/m, `verified_by: ${undo ? 'null' : JSON.stringify(by.trim())}`)
    .replace(/^verified_on:.*$/m, `verified_on: ${undo ? 'null' : today}`);
  writeFileSync(path, text);
  console.log(undo ? `Knowledge base ${id} marked unverified.` : `Knowledge base ${id} verified by ${by.trim()} on ${today}.`);
} else if (kind === 'review') {
  needBy();
  const data = readJson(REVIEWS);
  const item = data.items[id];
  if (!item) die(`No review item "${id}". Items: ${Object.keys(data.items).join(', ')}`);
  Object.assign(item, undo ? { reviewed_by: null, reviewed_on: null } : { reviewed_by: by.trim(), reviewed_on: today });
  writeJson(REVIEWS, data);
  console.log(undo ? `Review ${id} reopened.` : `Review ${id} signed off by ${by.trim()} on ${today}.`);
} else if (kind === undefined) {
  status();
} else {
  die('Unknown command. Use: npm run verify [-- referral|kb|review <id> --by "Name" [--undo]]');
}

function status() {
  let bootBlockers = 0;
  console.log('\nPRODUCTION READINESS\n');

  // 1. Referrals (block boot: no verified emergency contact → refuse to start)
  const refs = readJson(PATHS.referrals).services;
  console.log('Referral numbers — call each one, then: npm run verify -- referral <id> --by "Name"');
  for (const s of refs) {
    console.log(`  ${s.verified ? '✓' : '✗'} ${s.id.padEnd(15)} ${s.phone.padEnd(6)} ${s.verified ? `verified by ${s.verified_by} on ${s.verified_on}` : `NOT verified${s.note ? ' — ' + s.note : ''}`}`);
  }
  try {
    const r = loadReferrals(PATHS.referrals, { requireVerified: true });
    if (r.dropped) console.log(`  → production will hide ${r.dropped} unverified service(s).`);
  } catch (e) {
    bootBlockers++;
    console.log(`  → BLOCKS PRODUCTION: ${e.message}`);
  }

  // 2. Knowledge base (blocks boot)
  console.log('\nKnowledge base — review each file in both languages, then: npm run verify -- kb <id> --by "Name"');
  const files = readdirSync(PATHS.kb).filter((f) => f.endsWith('.md') && !f.startsWith('_')).sort();
  for (const f of files) {
    const { data } = matter(readFileSync(join(PATHS.kb, f), 'utf8'));
    const ok = data.verified_by && data.verified_on;
    if (!ok) bootBlockers++;
    console.log(`  ${ok ? '✓' : '✗'} ${String(data.id).padEnd(24)} ${ok ? `verified by ${data.verified_by}` : 'NOT verified — BLOCKS PRODUCTION'}`);
  }
  try {
    loadKb(PATHS.kb, { requireVerified: false });
  } catch (e) {
    bootBlockers++;
    console.log(`  → invalid: ${e.message}`);
  }

  // 3. Human reviews (launch checklist; not enforced at boot)
  const reviews = readJson(REVIEWS).items;
  const open = Object.entries(reviews).filter(([, v]) => !v.reviewed_by);
  console.log('\nLaunch checklist — do it, then: npm run verify -- review <id> --by "Name"');
  for (const [k, v] of Object.entries(reviews)) {
    console.log(`  ${v.reviewed_by ? '✓' : '✗'} ${k.padEnd(24)} ${v.reviewed_by ? `by ${v.reviewed_by} on ${v.reviewed_on}` : v.what}`);
  }

  console.log(`\n${bootBlockers ? `✗ ${bootBlockers} item(s) stop the server from starting in production.` : '✓ The server can start in production.'}`);
  console.log(`${open.length ? `✗ ${open.length} launch checklist item(s) still open.` : '✓ Launch checklist complete.'}\n`);
  process.exit(bootBlockers ? 1 : 0);
}
