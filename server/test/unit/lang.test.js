import { test } from 'node:test';
import assert from 'node:assert/strict';
import { detectLang } from '../../src/lang.js';

test('Ge’ez script → am, even when the app is in English', () => {
  assert.equal(detectLang('ጤናማ ግንኙነት ምንድነው?', 'en'), 'am');
});

test('English → en, even when the app is in Amharic', () => {
  assert.equal(detectLang('What is a healthy relationship?', 'am'), 'en');
});

test('mixed: an Ethiopic share of 30%+ → am', () => {
  assert.equal(detectLang('my husband ይመታኛል ምን ላድርግ', 'en'), 'am');
});

test('Amharic typed in Latin letters → am', () => {
  assert.equal(detectLang('selam, bale betam yimetagnal min ladirg', 'en'), 'am');
  assert.equal(detectLang('ebakish lemin yihe yihonal', 'en'), 'am');
  assert.equal(detectLang('tenamaa gingnunet min malet new?', 'en'), 'am');
});

test('English words that look like Latin Amharic do not flip the language', () => {
  assert.equal(detectLang('Is it a new bet or a signal of control by the man?', 'am'), 'en');
  assert.equal(detectLang('My company has a renewal policy', 'am'), 'en');
});

test('cannot tell → the app language', () => {
  assert.equal(detectLang('?? 123', 'am'), 'am');
  assert.equal(detectLang('🙂', 'en'), 'en');
  assert.equal(detectLang('selam', 'en'), 'en');
  assert.equal(detectLang('selam', 'am'), 'am');
});
