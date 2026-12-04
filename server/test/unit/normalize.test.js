import { test } from 'node:test';
import assert from 'node:assert/strict';
import { basicClean, foldEthiopic, foldLatin, geezToArabic, normalizeForMatch } from '../../src/normalize.js';

test('basicClean: NFC, zero-width and control chars removed, spaces collapsed, newlines kept', () => {
  assert.equal(basicClean('  he​llo \u0007 world \r\n\n\n\nok  '), 'hello world\n\nok');
  assert.equal(basicClean('é'), 'é');
});

test('foldEthiopic: look-alike families fold onto one base family, per vowel order', () => {
  assert.equal(foldEthiopic('ሐ'), 'ሀ');
  assert.equal(foldEthiopic('ኀ'), 'ሀ');
  assert.equal(foldEthiopic('ሑ'), 'ሁ');
  assert.equal(foldEthiopic('ሠ'), 'ሰ');
  assert.equal(foldEthiopic('ሡ'), 'ሱ');
  assert.equal(foldEthiopic('ዐ'), 'አ');
  assert.equal(foldEthiopic('ዕ'), 'እ');
  assert.equal(foldEthiopic('ፀ'), 'ጸ');
  assert.equal(foldEthiopic('ፅ'), 'ጽ');
  assert.equal(foldEthiopic('ሰላም'), 'ሰላም');
  // A word typed with variant letters matches the base spelling.
  assert.equal(foldEthiopic('ፀሐይ'), foldEthiopic('ጸሀይ'));
});

test('normalizeForMatch: lowercase, punctuation incl. Ethiopic ። ፣ removed, apostrophes dropped', () => {
  assert.equal(normalizeForMatch("I'm in DANGER!!"), 'im in danger');
  assert.equal(normalizeForMatch('I’m in danger'), 'im in danger');
  assert.equal(normalizeForMatch('አደጋ ላይ ነኝ።'), 'አደጋ ላይ ነኝ');
  assert.equal(normalizeForMatch('ሀ፣ለ፤መ'), 'ሀ ለ መ');
});

test('foldLatin: free spelling variants converge', () => {
  assert.equal(foldLatin('yigedilegnal'), foldLatin('yigediilenyaal'));
  assert.equal(foldLatin('Ameseggnalehu'), foldLatin('amesegnalehu'));
});

test('geezToArabic: numerals become Arabic digits', () => {
  assert.equal(geezToArabic('፩'), '1');
  assert.equal(geezToArabic('፲፰'), '18');
  assert.equal(geezToArabic('፻'), '100');
  assert.equal(geezToArabic('፳፻፲፰'), '2018');
  assert.equal(geezToArabic('፲፪፻፴፬'), '1234');
  assert.equal(geezToArabic('፪፼፫፻'), '20300');
  assert.equal(geezToArabic('ዕድሜ ፲፰ ዓመት'), 'ዕድሜ 18 ዓመት');
});
