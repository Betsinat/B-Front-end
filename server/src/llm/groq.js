import Groq from 'groq-sdk';
import { isAbort, isNetwork, parseSeconds, withTimeout } from './errors.js';
import { parseModelJson } from './schema.js';

/**
 * Groq adapter (OpenAI-style chat completions, JSON mode). Never throws.
 * Groq has no equivalent of Gemini's safety settings: our output check carries more weight.
 */
export function createGroq({ apiKey, model, reasoningEffort, client }) {
  const groq = client ?? new Groq({ apiKey, maxRetries: 0 });

  return {
    name: 'groq',
    async generate({ system, turns, maxTokens, timeoutMs, signal }) {
      let res;
      try {
        const out = await withTimeout(
          (sig) =>
            groq.chat.completions.create(
              {
                model,
                temperature: 0.2,
                max_tokens: maxTokens,
                response_format: { type: 'json_object' },
                ...(reasoningEffort ? { reasoning_effort: reasoningEffort } : {}),
                messages: [{ role: 'system', content: system }, ...turns.map((t) => ({ role: t.role, content: t.text }))],
              },
              { signal: sig, timeout: timeoutMs },
            ),
          timeoutMs,
          signal,
        );
        if (out.timedOut) return { ok: false, reason: 'timeout' };
        res = out.value;
      } catch (err) {
        return mapGroqError(err);
      }

      const choice = res?.choices?.[0];
      if (!choice) return { ok: false, reason: 'server' };
      if (choice.finish_reason === 'length') return { ok: false, reason: 'truncated' };
      if (choice.finish_reason === 'content_filter') return { ok: false, reason: 'blocked' };
      const data = parseModelJson(choice.message?.content);
      if (data === undefined) return { ok: false, reason: 'invalid_json' };
      return { ok: true, data };
    },
  };
}

export function mapGroqError(err) {
  if (isAbort(err)) return { ok: false, reason: 'timeout' };
  const status = typeof err?.status === 'number' ? err.status : undefined;
  const msg = String(err?.message || '');
  const header = (name) => (typeof err?.headers?.get === 'function' ? err.headers.get(name) : err?.headers?.[name]);
  if (status === 429) {
    return { ok: false, reason: 'quota', retryAfterSec: parseSeconds(header('retry-after')), daily: /per day|\(RPD\)|\(TPD\)/i.test(msg) };
  }
  if (status === 401 || status === 403) return { ok: false, reason: 'auth' };
  // JSON mode: the model produced something that isn't valid JSON. An EMPTY failed_generation means a
  // reasoning model spent every reply token on reasoning: that is a truncation, not bad JSON.
  if (status === 400 && /json_validate_failed|valid JSON/i.test(msg)) {
    return { ok: false, reason: /"failed_generation"\s*:\s*""/.test(msg) ? 'truncated' : 'invalid_json' };
  }
  if (status === 400 || status === 404 || status === 413 || status === 422) return { ok: false, reason: 'bad_request' };
  if (status && status >= 500) return { ok: false, reason: 'server' };
  if (isNetwork(err)) return { ok: false, reason: 'network' };
  return { ok: false, reason: 'server' };
}
