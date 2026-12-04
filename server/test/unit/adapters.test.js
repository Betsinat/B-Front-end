import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiError } from '@google/genai';
import Groq from 'groq-sdk';
import { createGemini, mapGeminiError } from '../../src/llm/gemini.js';
import { createGroq, mapGroqError } from '../../src/llm/groq.js';
import { createOutputSchema } from '../../src/llm/schema.js';
import { GOOD } from '../helpers.js';

const schema = createOutputSchema(['ewla']);
const args = { system: 'sys', turns: [{ role: 'user', text: 'hi' }, { role: 'assistant', text: 'hello' }, { role: 'user', text: 'q' }], maxTokens: 100, schema, timeoutMs: 2000 };

// ---- Gemini ----------------------------------------------------------------

const geminiClient = (impl) => ({ models: { generateContent: impl } });
const geminiOk = (text, finishReason = 'STOP') => async () => ({ candidates: [{ finishReason, content: { parts: [{ text }] } }] });

test('Gemini: sends system prompt, JSON mode (no schema by default), low temperature, safety settings, roles mapped', async () => {
  let req;
  const g = createGemini({ model: 'm', client: geminiClient(async (r) => ((req = r), (await geminiOk(JSON.stringify(GOOD))()))) });
  const r = await g.generate(args);
  assert.deepEqual(r, { ok: true, data: GOOD });
  assert.equal(req.model, 'm');
  assert.equal(req.config.systemInstruction, 'sys');
  assert.equal(req.config.temperature, 0.2);
  assert.equal(req.config.maxOutputTokens, 100);
  assert.equal(req.config.responseMimeType, 'application/json');
  assert.equal(req.config.responseSchema, undefined, 'schema off by default: it makes Gemini much slower');
  assert.ok(req.config.safetySettings.every((s) => s.threshold === 'BLOCK_ONLY_HIGH'));
  assert.deepEqual(req.config.thinkingConfig, { thinkingBudget: 0 });
  assert.deepEqual(req.contents.map((c) => c.role), ['user', 'model', 'user']);
  assert.ok(req.config.abortSignal instanceof AbortSignal);
});

test('Gemini: thinking setting can be turned off for models that reject it', async () => {
  let req;
  const g = createGemini({ model: 'm', thinkingBudget: null, client: geminiClient(async (r) => ((req = r), (await geminiOk(JSON.stringify(GOOD))()))) });
  await g.generate(args);
  assert.equal(req.config.thinkingConfig, undefined);
});

test('Gemini: blocked, truncated, thought-only and invalid JSON responses', async () => {
  const run = (impl) => createGemini({ model: 'm', client: geminiClient(impl) }).generate(args);
  assert.equal((await run(async () => ({ promptFeedback: { blockReason: 'SAFETY' } }))).reason, 'blocked');
  assert.equal((await run(async () => ({ candidates: [] }))).reason, 'blocked');
  assert.equal((await run(geminiOk('{}', 'SAFETY'))).reason, 'blocked');
  assert.equal((await run(geminiOk('{}', 'PROHIBITED_CONTENT'))).reason, 'blocked');
  assert.equal((await run(geminiOk('{"reply": "cut', 'MAX_TOKENS'))).reason, 'truncated');
  assert.equal((await run(geminiOk('not json'))).reason, 'invalid_json');
  // "thought" parts are ignored; a ```json fence is tolerated.
  const r = await run(async () => ({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: 'thinking…', thought: true }, { text: '```json\n' + JSON.stringify(GOOD) + '\n```' }] } }] }));
  assert.deepEqual(r, { ok: true, data: GOOD });
});

test('Gemini: a hung request times out instead of hanging the user', async () => {
  const g = createGemini({ model: 'm', client: geminiClient(() => new Promise(() => {})) });
  const t = Date.now();
  const r = await g.generate({ ...args, timeoutMs: 50 });
  assert.equal(r.reason, 'timeout');
  assert.ok(Date.now() - t < 1000);
});

test('Gemini: SDK errors map to reasons', () => {
  const e = (status, message) => new ApiError({ status, message });
  assert.deepEqual(mapGeminiError(e(429, '{"error":{"status":"RESOURCE_EXHAUSTED","details":[{"retryDelay":"37s"}]}}')), { ok: false, reason: 'quota', retryAfterSec: 37, daily: false });
  assert.equal(mapGeminiError(e(429, 'Quota exceeded for metric: GenerateRequestsPerDayPerProjectPerModel-FreeTier')).daily, true);
  assert.equal(mapGeminiError(e(400, 'API key not valid. Please pass a valid API key.')).reason, 'auth');
  assert.equal(mapGeminiError(e(403, 'PERMISSION_DENIED')).reason, 'auth');
  assert.equal(mapGeminiError(e(400, 'Invalid JSON payload')).reason, 'bad_request');
  assert.equal(mapGeminiError(e(404, 'model not found')).reason, 'bad_request');
  assert.equal(mapGeminiError(e(503, 'overloaded')).reason, 'server');
  assert.equal(mapGeminiError(Object.assign(new Error('x'), { name: 'AbortError' })).reason, 'timeout');
  assert.equal(mapGeminiError(new TypeError('fetch failed')).reason, 'network');
});

// ---- Groq ------------------------------------------------------------------

const groqClient = (impl) => ({ chat: { completions: { create: impl } } });
const groqOk = (content, finish_reason = 'stop') => async () => ({ choices: [{ finish_reason, message: { content } }] });

test('Groq: system message first, JSON mode, low temperature, no retries in the SDK', async () => {
  let body, opts;
  const g = createGroq({ model: 'm', client: groqClient(async (b, o) => ((body = b), (opts = o), (await groqOk(JSON.stringify(GOOD))()))) });
  assert.deepEqual(await g.generate(args), { ok: true, data: GOOD });
  assert.equal(body.model, 'm');
  assert.equal(body.temperature, 0.2);
  assert.equal(body.max_tokens, 100);
  assert.deepEqual(body.response_format, { type: 'json_object' });
  assert.deepEqual(body.messages.map((m) => m.role), ['system', 'user', 'assistant', 'user']);
  assert.ok(opts.signal instanceof AbortSignal);
});

test('Groq: reasoning_effort is sent only when configured', async () => {
  let body;
  const client = groqClient(async (b) => ((body = b), (await groqOk(JSON.stringify(GOOD))())));
  await createGroq({ model: 'm', client, reasoningEffort: 'low' }).generate(args);
  assert.equal(body.reasoning_effort, 'low');
  await createGroq({ model: 'm', client }).generate(args);
  assert.equal('reasoning_effort' in body, false);
});

test('Groq: truncated and invalid JSON responses', async () => {
  const run = (impl) => createGroq({ model: 'm', client: groqClient(impl) }).generate(args);
  assert.equal((await run(groqOk('{"reply":', 'length'))).reason, 'truncated');
  assert.equal((await run(groqOk('nope'))).reason, 'invalid_json');
  assert.equal((await run(async () => ({ choices: [] }))).reason, 'server');
});

test('Groq: SDK errors map to reasons (incl. retry-after and daily limits)', () => {
  const e = (status, message, headers = {}) => Groq.APIError.generate(status, { error: { message } }, message, new Headers(headers));
  assert.deepEqual(mapGroqError(e(429, 'Rate limit reached on requests per minute (RPM)', { 'retry-after': '7' })), { ok: false, reason: 'quota', retryAfterSec: 7, daily: false });
  assert.equal(mapGroqError(e(429, 'Rate limit reached on tokens per day (TPD)')).daily, true);
  assert.equal(mapGroqError(e(401, 'Invalid API Key')).reason, 'auth');
  assert.equal(mapGroqError(e(400, 'json_validate_failed: Failed to generate JSON')).reason, 'invalid_json');
  // Real Groq response when a reasoning model used every token on reasoning (seen 2026-12-04 with gpt-oss-120b).
  const empty = Groq.APIError.generate(400, { error: { message: 'Failed to validate JSON.', code: 'json_validate_failed', failed_generation: '' } }, undefined, new Headers());
  assert.equal(mapGroqError(empty).reason, 'truncated', empty.message);
  assert.equal(mapGroqError(e(400, 'model_decommissioned')).reason, 'bad_request');
  assert.equal(mapGroqError(e(500, 'oops')).reason, 'server');
  assert.equal(mapGroqError(new Groq.APIConnectionError({ message: 'down' })).reason, 'network');
  assert.equal(mapGroqError(new Groq.APIConnectionTimeoutError()).reason, 'timeout');
});
