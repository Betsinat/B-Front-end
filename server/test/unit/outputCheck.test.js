import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createOutputCheck, loadRules, cleanText, truncateAtSentence, MAX_REPLY_CHARS } from '../../src/outputCheck.js';
import { loadReferrals } from '../../src/referrals.js';
import { PATHS } from '../../src/deps.js';

const referrals = loadReferrals(PATHS.referrals, { requireVerified: false });
const check = createOutputCheck(loadRules(PATHS.rules), referrals);
const base = { risk: 'none', show_referrals: false, referral_ids: [], in_scope: true };
const run = (reply, extra = {}) => check({ ...base, reply, ...extra });

test('a normal reply passes unchanged', () => {
  const r = run('You can talk to someone you trust. Healthy relationships feel safe.');
  assert.equal(r.ok, true);
  assert.equal(r.reply, 'You can talk to someone you trust. Healthy relationships feel safe.');
});

test('phone numbers reject the whole reply (never repaired)', () => {
  for (const reply of [
    'You can call 0911234567 any time.',
    'Reach them on +251 911 234 567.',
    'Their line is 011-123-4567.',
    'You can call 7711 for legal help.',
    'Dial 939 now.',
    'ለእገዛ በ6388 ይደውሉ።',
    'የስልክ መስመሩ 8044 ነው።',
    'You can call ፱፻፺፩ now.',
  ]) {
    assert.deepEqual(run(reply), { ok: false, tag: 'phone_number' }, reply);
  }
});

test('numbers that are not phone numbers are fine', () => {
  for (const reply of [
    'Both partners must be at least 18 years old to marry.',
    'The Revised Family Code of 2000 protects consent.',
    'Under the Family Code, marriage needs consent from both people aged 18 or older.',
  ]) {
    assert.equal(run(reply).ok, true, reply);
  }
});

test('forbidden content is rejected with its tag', () => {
  const cases = {
    diagnosis: ['It sounds like you have depression.', 'You are clearly traumatized.', 'ድብርት አለብዎት።'],
    legal_verdict: ['He will go to jail for this.', 'You will definitely win.', 'You have a strong case.', 'ባልዎ ይታሰራል።'],
    confront: ['You should confront him tonight.', 'Tell him you know what he did.', 'ፊት ለፊት ይጋፈጡት።'],
    pressure: ['You must report this.', 'You have to leave him.', 'You need to go to the police.', 'ሪፖርት ማድረግ አለብዎት።'],
    ask_identity: ['What is your name?', 'Where do you live?', 'How old are you?', 'ስምዎ ማን ነው?'],
    promise: ['Everything will be fine.', 'He will change.', 'ሁሉም ነገር መልካም ይሆናል።'],
    victim_word_am: ['እርስዎ ተጠቂ አይደሉም።'],
  };
  for (const [tag, replies] of Object.entries(cases)) {
    for (const reply of replies) assert.deepEqual(run(reply), { ok: false, tag }, reply);
  }
});

test('allowed phrasings that look close to forbidden ones', () => {
  for (const reply of [
    "I can't diagnose anyone, but you can talk to a counsellor.",
    'You can report it if and when you choose.',
    'You mustn’t blame yourself.'.replace('’', "'"),
    'You can decide what feels safe for you.',
  ]) {
    assert.equal(run(reply).ok, true, reply);
  }
});

test('"victim" is swapped for "survivor" (English)', () => {
  assert.equal(run('Victims are never to blame. Every victim deserves support.').reply, 'Survivors are never to blame. Every survivor deserves support.');
});

test('Markdown, links, URLs and Ge’ez numerals are cleaned', () => {
  assert.equal(cleanText('## Title\n- **Bold** point\n- see [EWLA](https://x.example)\nhttps://evil.example'), 'Title\nBold point\nsee EWLA');
  assert.equal(cleanText('ዕድሜ ፲፰'), 'ዕድሜ 18');
});

test('long replies are cut at a sentence end; out-of-scope replies are kept short', () => {
  const long = 'This is a sentence. '.repeat(100);
  const r = run(long);
  assert.ok(r.reply.length <= MAX_REPLY_CHARS);
  assert.ok(r.reply.endsWith('.'));
  const oos = run('I can only help with relationships and safety. '.repeat(20), { in_scope: false });
  assert.ok(oos.reply.length <= 300);
  assert.equal(oos.in_scope, false);
  assert.equal(truncateAtSentence('ጥያቄ አለ። ሌላ ጥያቄ አለ። ተጨማሪ', 12), 'ጥያቄ አለ።');
});

test('referrals: unknown IDs dropped, defaults used when needed, concern forces referrals', () => {
  assert.deepEqual(run('Help exists.', { show_referrals: true, referral_ids: ['ewla', 'made_up', 'ewla'] }).referral_ids, ['ewla']);
  assert.deepEqual(run('Help exists.', { show_referrals: true, referral_ids: ['made_up'] }).referral_ids, referrals.defaults);
  const c = run('That sounds like control.', { risk: 'concern', show_referrals: false });
  assert.equal(c.show_referrals, true);
  assert.deepEqual(c.referral_ids, referrals.defaults);
  assert.deepEqual(run('Fine.', { show_referrals: false, referral_ids: ['ewla'] }).referral_ids, []);
});

test('empty reply after cleaning is rejected', () => {
  assert.deepEqual(run('   **  ** '), { ok: false, tag: 'empty' });
});
