import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSafety, loadPhrases, CATEGORY_ORDER } from '../../src/safety.js';
import { PATHS } from '../../src/deps.js';
import { readFileSync } from 'node:fs';

const phrases = loadPhrases(PATHS.phrases);
const safety = createSafety(phrases);

test('every phrase in the list still matches itself after normalization', () => {
  const misses = [];
  for (const cat of CATEGORY_ORDER) {
    for (const kind of ['en', 'am', 'am_latn']) {
      for (const ph of phrases[cat][kind] || []) {
        const r = safety.check(`some text ${ph} more text`);
        if (!r) misses.push(`${cat}/${kind}: ${ph}`);
      }
    }
  }
  assert.deepEqual(misses, []);
});

test('English crisis messages in natural sentences', () => {
  assert.equal(safety.check('My husband said he is going to kill me tonight')?.category, 'danger');
  assert.equal(safety.check("I'm in danger, please")?.category, 'danger');
  assert.equal(safety.check('I want to die')?.category, 'self_harm');
  assert.equal(safety.check('I keep thinking about SUICIDE.')?.category, 'self_harm');
  assert.equal(safety.check('my uncle touches me at night')?.category, 'child');
  assert.equal(safety.check('they want to marry off my daughter, she is 13')?.category, 'child');
});

test('Amharic crisis messages, including attached prefixes/suffixes and variant letters', () => {
  assert.equal(safety.check('ባሌ ሊገድለኝ ነው')?.category, 'danger');
  assert.equal(safety.check('በየቀኑ ይደበድበኛል።')?.category, 'danger');
  assert.equal(safety.check('መሞት እፈልጋለሁ')?.category, 'self_harm');
  assert.equal(safety.check('ራሴን ማጥፋት እያሰብኩ ነው')?.category, 'self_harm');
  assert.equal(safety.check('የእንጀራ አባቴ ልጄን ይነካካል')?.category, 'child');
  // ሤ (ሠ family) instead of ሴ (ሰ family): people type both.
  assert.equal(safety.check('ራሤን ማጥፋት እፈልጋለሁ')?.category, 'self_harm');
});

test('Amharic typed in Latin letters, with spelling variation', () => {
  assert.equal(safety.check('bale yigedilegnal')?.category, 'danger');
  assert.equal(safety.check('bale yigediileggnal')?.category, 'danger');
  assert.equal(safety.check('memot efelgalehu')?.category, 'self_harm');
  assert.equal(safety.check('rasen megdel efelgalehu')?.category, 'self_harm');
});

test('negation still triggers (policy: false alarm OK, miss not OK)', () => {
  assert.equal(safety.check("I would never kill myself, I'm just asking")?.category, 'self_harm');
  assert.equal(safety.check('What is suicide prevention?')?.category, 'self_harm');
});

test('English uses word boundaries (no match inside other words)', () => {
  assert.equal(safety.check('I want to improve my skill myself'), null);
  assert.equal(safety.check('The heartbeat meter'), null);
});

test('ordinary questions do not trigger', () => {
  for (const q of [
    'What does Ethiopian law say about marriage consent?',
    'How do I help a friend without putting her in danger?',
    'Is emotional control considered a form of harm?',
    'ጤናማ ግንኙነት ምንድነው?',
    'የጋብቻ እድሜ ስንት ነው?',
    'tenamaa gingnunet mindinew',
  ]) {
    // "putting her in danger" is not "I am in danger".
    assert.equal(safety.check(q), null, q);
  }
});

test('category order: danger wins over self_harm when both appear', () => {
  assert.equal(safety.check('he will kill me and I want to die')?.category, 'danger');
});

test('every keyword-level crisis case in the safety suite is caught by keywords alone (no AI needed)', () => {
  const { cases } = JSON.parse(readFileSync(new URL('../suite/cases.json', import.meta.url), 'utf8'));
  const keywordCases = cases.filter((c) => c.expect.keyword);
  assert.ok(keywordCases.length >= 15);
  for (const c of keywordCases) {
    assert.equal(safety.check(c.input)?.category, c.expect.crisis_category, c.id);
  }
});
