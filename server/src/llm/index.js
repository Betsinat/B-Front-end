/**
 * Provider order, fallback and cool-downs.
 *
 * Tries providers in order. A failed provider is skipped for a while (cool-down) so
 * users don't wait on a request that is sure to fail. No retry of the same provider:
 * the next provider IS the retry. Cool-down state lives in memory (resets on restart).
 */

const COOLDOWN_S = {
  auth: 600, // revoked or mistyped key: loud log, retry in 10 min
  bad_request: 300, // our request is malformed for this model (e.g. unsupported option): loud log
  server: 10, // overload blips (Gemini 503) are usually brief; a long pause turned one blip into many failures
  network: 10,
  quota: 60, // per-minute quota without retry-after
};

/** Seconds until the next midnight in America/Los_Angeles (Gemini daily quota reset). */
export function secondsUntilPacificMidnight(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const elapsed = (Number(parts.hour) % 24) * 3600 + Number(parts.minute) * 60 + Number(parts.second);
  return Math.max(60, 86400 - elapsed);
}

/**
 * @param {object} opts
 * @param {{ name: string, adapter: { generate: Function }, timeoutMs: number, langs: string[] }[]} opts.providers
 */
export function createRouter({ providers, logger, now = () => Date.now() }) {
  const cooldownUntil = new Map();

  function cooldownFor(name, result) {
    let seconds;
    if (result.reason === 'quota') {
      if (result.daily) seconds = name === 'gemini' ? secondsUntilPacificMidnight(new Date(now())) : (result.retryAfterSec ?? 3600);
      else seconds = result.retryAfterSec ?? COOLDOWN_S.quota;
    } else {
      seconds = COOLDOWN_S[result.reason];
    }
    if (!seconds) return;
    seconds = Math.ceil(seconds);
    cooldownUntil.set(name, now() + seconds * 1000);
    const loud = result.reason === 'auth' || result.reason === 'bad_request';
    logger?.event(loud ? 'provider_needs_attention' : 'provider_cooldown', { provider: name, reason: result.reason, cooldown_s: seconds }, loud ? 'error' : 'warn');
  }

  return {
    /** Names of providers that could serve this language right now (for tests/diagnostics). */
    available(lang) {
      return providers.filter((p) => p.langs.includes(lang) && !(cooldownUntil.get(p.name) > now())).map((p) => p.name);
    },

    /**
     * @returns {Promise<{ ok: true, data: object, provider: string, fallbackReason: string|null }
     *                  | { ok: false, reasons: string[] }>}
     */
    async generate({ system, turns, replyLang, maxTokens, schema, deadline, signal }) {
      const reasons = [];
      for (const p of providers) {
        if (!p.langs.includes(replyLang)) continue;
        if (cooldownUntil.get(p.name) > now()) {
          reasons.push(`${p.name}:cooldown`);
          continue;
        }
        const left = deadline - now();
        if (left < 1000) {
          reasons.push(`${p.name}:no_time`);
          break;
        }
        const result = await p.adapter.generate({ system, turns, maxTokens, schema, timeoutMs: Math.min(p.timeoutMs, left), signal });
        if (result.ok) {
          const parsed = schema.zod.safeParse(result.data);
          if (parsed.success) {
            cooldownUntil.delete(p.name);
            return { ok: true, data: parsed.data, provider: p.name, fallbackReason: reasons.length ? reasons.join('/') : null };
          }
          reasons.push(`${p.name}:invalid_json`);
          continue;
        }
        reasons.push(`${p.name}:${result.reason}`);
        cooldownFor(p.name, result);
      }
      return { ok: false, reasons };
    },
  };
}
