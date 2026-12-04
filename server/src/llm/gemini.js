import { GoogleGenAI, HarmBlockThreshold, HarmCategory } from '@google/genai';
import { isAbort, isNetwork, parseSeconds, withTimeout } from './errors.js';
import { parseModelJson } from './schema.js';

/**
 * Gemini adapter (official @google/genai SDK). Never throws: every outcome is
 * { ok: true, data } or { ok: false, reason, retryAfterSec?, daily? }.
 */

const BLOCK_FINISH = new Set(['SAFETY', 'PROHIBITED_CONTENT', 'BLOCKLIST', 'RECITATION', 'SPII', 'IMAGE_SAFETY', 'LANGUAGE']);

// Google's defaults block legitimate questions about sexual violence. BLOCK_ONLY_HIGH
// keeps a net for truly harmful output without refusing the questions this app exists for.
const SAFETY_SETTINGS = [
  HarmCategory.HARM_CATEGORY_HARASSMENT,
  HarmCategory.HARM_CATEGORY_HATE_SPEECH,
  HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
  HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
].map((category) => ({ category, threshold: HarmBlockThreshold.BLOCK_ONLY_HIGH }));

export function createGemini({ apiKey, model, thinkingBudget = 0, useSchema = false, client }) {
  const ai = client ?? new GoogleGenAI({ apiKey });

  return {
    name: 'gemini',
    async generate({ system, turns, maxTokens, schema, timeoutMs, signal }) {
      const config = {
        systemInstruction: system,
        temperature: 0.2,
        maxOutputTokens: maxTokens,
        responseMimeType: 'application/json',
        safetySettings: SAFETY_SETTINGS,
      };
      // Off by default: measured 2026-12-04, responseSchema made gemini-3.5-flash-lite ~4-6x slower
      // (7.7s vs 1.7s), causing timeouts and 500s. The reply is still validated with zod and checked
      // by outputCheck; a malformed reply falls back to the next provider.
      if (useSchema) config.responseSchema = schema.gemini;
      if (thinkingBudget !== null && thinkingBudget !== undefined) config.thinkingConfig = { thinkingBudget };

      let res;
      try {
        const out = await withTimeout(
          (sig) =>
            ai.models.generateContent({
              model,
              contents: turns.map((t) => ({ role: t.role === 'assistant' ? 'model' : 'user', parts: [{ text: t.text }] })),
              config: { ...config, abortSignal: sig },
            }),
          timeoutMs,
          signal,
        );
        if (out.timedOut) return { ok: false, reason: 'timeout' };
        res = out.value;
      } catch (err) {
        return mapGeminiError(err);
      }

      if (res?.promptFeedback?.blockReason) return { ok: false, reason: 'blocked' };
      const cand = res?.candidates?.[0];
      if (!cand) return { ok: false, reason: 'blocked' };
      if (BLOCK_FINISH.has(cand.finishReason)) return { ok: false, reason: 'blocked' };
      if (cand.finishReason === 'MAX_TOKENS') return { ok: false, reason: 'truncated' };

      const text = (cand.content?.parts || []).filter((p) => typeof p.text === 'string' && !p.thought).map((p) => p.text).join('');
      const data = parseModelJson(text);
      if (data === undefined) return { ok: false, reason: 'invalid_json' };
      return { ok: true, data };
    },
  };
}

export function mapGeminiError(err) {
  if (isAbort(err)) return { ok: false, reason: 'timeout' };
  const status = typeof err?.status === 'number' ? err.status : undefined;
  const msg = String(err?.message || '');
  if (status === 429 || /RESOURCE_EXHAUSTED/.test(msg)) {
    const retry = msg.match(/"retryDelay"\s*:\s*"([\d.]+)s"/);
    return { ok: false, reason: 'quota', retryAfterSec: retry ? parseSeconds(retry[1]) : undefined, daily: /PerDay|per_day|per day/i.test(msg) };
  }
  // Gemini answers a bad key with 400 INVALID_ARGUMENT "API key not valid".
  if (status === 401 || status === 403 || /API[_ ]KEY[_ ]INVALID|API key not valid|PERMISSION_DENIED|API key expired/i.test(msg)) return { ok: false, reason: 'auth' };
  if (status === 400 || status === 404) return { ok: false, reason: 'bad_request' };
  if (status && status >= 500) return { ok: false, reason: 'server' };
  if (isNetwork(err)) return { ok: false, reason: 'network' };
  return { ok: false, reason: 'server' };
}
