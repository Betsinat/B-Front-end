import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRouter, secondsUntilPacificMidnight } from '../../src/llm/index.js';
import { createOutputSchema } from '../../src/llm/schema.js';
import { createLogger } from '../../src/logger.js';
import { fakeAdapter, GOOD } from '../helpers.js';

const schema = createOutputSchema(['ewla', 'police']);

function setup(gScript, qScript, { groqLangs = ['en', 'am'] } = {}) {
  let t = 1_000_000;
  const clock = { now: () => t, advance: (ms) => (t += ms) };
  const lines = [];
  const gemini = fakeAdapter('gemini', gScript);
  const groq = fakeAdapter('groq', qScript);
  const router = createRouter({
    providers: [
      { name: 'gemini', adapter: gemini, timeoutMs: 12000, langs: ['en', 'am'] },
      { name: 'groq', adapter: groq, timeoutMs: 10000, langs: groqLangs },
    ],
    logger: createLogger({ sink: (l) => lines.push(JSON.parse(l)) }),
    now: clock.now,
  });
  const gen = (replyLang = 'en', deadlineIn = 25000) => router.generate({ system: 's', turns: [], replyLang, maxTokens: 100, schema, deadline: clock.now() + deadlineIn });
  return { router, gemini, groq, clock, lines, gen };
}

test('Gemini answers → Groq never called', async () => {
  const s = setup([{ ok: true, data: GOOD }]);
  const r = await s.gen();
  assert.equal(r.ok, true);
  assert.equal(r.provider, 'gemini');
  assert.equal(r.fallbackReason, null);
  assert.equal(s.groq.calls.length, 0);
});

for (const reason of ['quota', 'auth', 'server', 'network', 'timeout', 'invalid_json', 'truncated', 'blocked', 'bad_request']) {
  test(`Gemini fails with "${reason}" → Groq answers`, async () => {
    const s = setup([{ ok: false, reason }]);
    const r = await s.gen();
    assert.equal(r.ok, true);
    assert.equal(r.provider, 'groq');
    assert.equal(r.fallbackReason, `gemini:${reason}`);
  });
}

test('output that fails the schema counts as invalid_json → next provider', async () => {
  const s = setup([{ ok: true, data: { reply: 'x' } }]);
  const r = await s.gen();
  assert.equal(r.provider, 'groq');
  assert.equal(r.fallbackReason, 'gemini:invalid_json');
});

test('every failure reason is reported, joined with "/" (log-safe)', async () => {
  const s = setup([{ ok: false, reason: 'bad_request' }], [{ ok: false, reason: 'truncated' }]);
  const r = await s.gen();
  assert.deepEqual(r.reasons, ['gemini:bad_request', 'groq:truncated']);
});

test('both fail → ok:false with reasons', async () => {
  const s = setup([{ ok: false, reason: 'server' }], [{ ok: false, reason: 'quota' }]);
  const r = await s.gen();
  assert.deepEqual(r, { ok: false, reasons: ['gemini:server', 'groq:quota'] });
});

test('per-minute quota: cool-down from retry-after, then Gemini is tried again', async () => {
  const s = setup([{ ok: false, reason: 'quota', retryAfterSec: 20 }, { ok: true, data: GOOD }]);
  await s.gen();
  assert.equal((await s.gen()).provider, 'groq'); // Gemini skipped while cooling down
  assert.equal(s.gemini.calls.length, 1);
  s.clock.advance(21_000);
  assert.equal((await s.gen()).provider, 'gemini');
});

test('per-minute quota without retry-after: 60s cool-down', async () => {
  const s = setup([{ ok: false, reason: 'quota' }, { ok: true, data: GOOD }]);
  await s.gen();
  s.clock.advance(59_000);
  assert.equal((await s.gen()).provider, 'groq');
  s.clock.advance(2_000);
  assert.equal((await s.gen()).provider, 'gemini');
});

test('daily quota: Gemini cools down until Pacific midnight', async () => {
  const s = setup([{ ok: false, reason: 'quota', daily: true }]);
  await s.gen();
  const cd = s.lines.find((l) => l.event === 'provider_cooldown');
  assert.equal(cd.reason, 'quota');
  assert.ok(cd.cooldown_s >= 60 && cd.cooldown_s <= 86400);
});

test('bad key: 10-minute cool-down and a loud "needs attention" log line', async () => {
  const s = setup([{ ok: false, reason: 'auth' }]);
  await s.gen();
  const line = s.lines.find((l) => l.event === 'provider_needs_attention');
  assert.equal(line.level, 'error');
  assert.equal(line.provider, 'gemini');
  assert.equal(line.cooldown_s, 600);
});

test('timeouts and invalid output do not cool a provider down', async () => {
  const s = setup([{ ok: false, reason: 'timeout' }, { ok: true, data: GOOD }]);
  await s.gen();
  assert.equal((await s.gen()).provider, 'gemini');
});

test('GROQ_LANGS=en: Amharic is not sent to Groq', async () => {
  const s = setup([{ ok: false, reason: 'server' }], [{ ok: true, data: GOOD }], { groqLangs: ['en'] });
  const r = await s.gen('am');
  assert.equal(r.ok, false);
  assert.equal(s.groq.calls.length, 0);
  assert.equal((await s.gen('en')).provider, 'groq');
});

test('each provider gets min(its timeout, time left before the total deadline)', async () => {
  const s = setup([{ ok: false, reason: 'timeout' }]);
  await s.gen('en', 5000);
  assert.equal(s.gemini.calls[0].timeoutMs, 5000);
  assert.equal(s.groq.calls[0].timeoutMs, 5000);
});

test('no time left → stop instead of starting a doomed call', async () => {
  const s = setup([(args) => ({ ok: false, reason: 'timeout' })]);
  s.gemini.generate = async (args) => {
    s.gemini.calls.push(args);
    s.clock.advance(args.timeoutMs);
    return { ok: false, reason: 'timeout' };
  };
  const r = await s.gen('en', 10_000);
  assert.equal(r.ok, false);
  assert.deepEqual(r.reasons, ['gemini:timeout', 'groq:no_time']);
  assert.equal(s.groq.calls.length, 0);
});

test('secondsUntilPacificMidnight is between 1 minute and 24 hours', () => {
  for (const iso of ['2026-12-04T07:59:00Z', '2026-12-04T08:01:00Z', '2026-07-01T06:59:30Z']) {
    const s = secondsUntilPacificMidnight(new Date(iso));
    assert.ok(s >= 60 && s <= 86400, `${iso} → ${s}`);
  }
  // 08:00Z in December is exactly midnight in Los Angeles (PST, UTC-8) → a full day.
  assert.equal(secondsUntilPacificMidnight(new Date('2026-12-04T08:00:00Z')), 86400);
});
