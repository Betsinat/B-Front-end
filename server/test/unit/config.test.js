import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inspect } from 'node:util';
import { loadConfig } from '../../src/config.js';
import { BASE_ENV } from '../helpers.js';

test('valid config loads with sensible defaults', () => {
  const c = loadConfig({ ALLOWED_ORIGINS: 'http://localhost:5173', GROQ_API_KEY: 'k', GROQ_MODEL: 'm' });
  assert.equal(c.chatEnabled, true);
  assert.deepEqual(c.providers.order, ['groq']); // Gemini skipped: no key
  assert.equal(c.limits.perIpMin, 15);
  assert.equal(c.requireVerifiedReferrals, false);
  assert.equal(c.providers.gemini.thinkingBudget, 0);
});

test('production defaults: verified referrals and KB required', () => {
  const c = loadConfig({ ...BASE_ENV, NODE_ENV: 'production', ALLOWED_ORIGINS: 'https://selam.example' });
  assert.equal(c.requireVerifiedReferrals, true);
  assert.equal(c.requireVerifiedKb, true);
});

const bad = (env, pattern) => assert.throws(() => loadConfig(env), (e) => e.name === 'ConfigError' && pattern.test(e.message));

test('refuses bad config with a clear message', () => {
  bad({ GROQ_API_KEY: 'k', GROQ_MODEL: 'm' }, /ALLOWED_ORIGINS/);
  bad({ ALLOWED_ORIGINS: 'http://localhost:5173' }, /No AI provider configured/);
  bad({ ...BASE_ENV, GEMINI_MODEL: '' }, /GEMINI_MODEL is required/);
  bad({ ...BASE_ENV, ALLOWED_ORIGINS: 'https://selam.example/' }, /origin only/);
  bad({ ...BASE_ENV, ALLOWED_ORIGINS: 'not a url' }, /not a valid origin/);
  bad({ ...BASE_ENV, NODE_ENV: 'production', ALLOWED_ORIGINS: 'http://localhost:5173' }, /not allowed in production/);
  bad({ ...BASE_ENV, LLM_ORDER: 'gemini,openai' }, /unknown provider/);
  bad({ ...BASE_ENV, GROQ_LANGS: 'en,fr' }, /unknown language/);
  bad({ ...BASE_ENV, RATE_PER_IP_MIN: 'lots' }, /RATE_PER_IP_MIN/);
  bad({ ...BASE_ENV, CHAT_ENABLED: 'maybe' }, /CHAT_ENABLED/);
});

test('API keys never appear when config is printed or serialized', () => {
  const c = loadConfig({ ...BASE_ENV, GEMINI_API_KEY: 'SECRET-GEMINI-123', GROQ_API_KEY: 'SECRET-GROQ-456' });
  const dump = inspect(c, { depth: 10 }) + JSON.stringify(c);
  assert.ok(!dump.includes('SECRET'), 'key leaked into output');
  assert.equal(c.providers.gemini.apiKey, 'SECRET-GEMINI-123'); // still usable
  assert.equal(c.providers.gemini.hasKey, true);
});

test('config is frozen', () => {
  const c = loadConfig(BASE_ENV);
  assert.throws(() => {
    'use strict';
    c.limits.perIpMin = 9999;
  });
});

test('error messages never contain key values', () => {
  try {
    loadConfig({ ...BASE_ENV, GEMINI_API_KEY: 'SECRET-XYZ', GEMINI_MODEL: '', ALLOWED_ORIGINS: 'bad' });
    assert.fail('should throw');
  } catch (e) {
    assert.ok(!e.message.includes('SECRET-XYZ'));
  }
});
