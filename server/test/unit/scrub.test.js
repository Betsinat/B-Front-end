import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scrub } from '../../src/scrub.js';

test('removes Ethiopian and international phone numbers in common formats', () => {
  for (const n of ['0911234567', '+251 911 234 567', '+251-911-234-567', '251911234567', '0911 23 45 67', '(011) 123-4567']) {
    assert.equal(scrub(`call me on ${n} please`), 'call me on [number] please', n);
  }
});

test('removes emails and long ID/account numbers', () => {
  assert.equal(scrub('my email is selam.user+1@mail.example.com'), 'my email is [email]');
  assert.equal(scrub('account 1000123456789'), 'account [number]');
});

test('Ge’ez digits are converted then removed if they form a long number', () => {
  assert.equal(scrub('ዕድሜዬ ፲፰ ነው'), 'ዕድሜዬ 18 ነው');
});

test('keeps short, meaningful numbers (ages, years, short codes)', () => {
  assert.equal(scrub('I am 18 years old'), 'I am 18 years old');
  assert.equal(scrub('the Family Code of 2000'), 'the Family Code of 2000');
  assert.equal(scrub('I called 991'), 'I called 991');
});
