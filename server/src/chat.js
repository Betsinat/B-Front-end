import { CRISIS_REFERRAL_CATEGORIES } from './messages.js';
import { basicClean } from './normalize.js';
import { scrub } from './scrub.js';
import { detectLang } from './lang.js';
import { buildTurns } from './prompt.js';
import { ChatRequest, MAX_HISTORY_CHARS, MAX_MESSAGE_CHARS } from './validate.js';

/**
 * The /chat pipeline as a plain async function: (body) → { status, body, meta }.
 * Express wraps it (app.js); the safety suite calls it directly.
 *
 * Order (BACKEND.md §2): validate → normalize → crisis check → language → scrub →
 * prompt → global limit + concurrency gate → AI with fallback → output check → risk flag.
 * Nothing reaches an AI provider before the crisis check.
 *
 * meta holds only content-free fields for the request log.
 */
export function createChatHandler(deps) {
  const { config, safety, referrals, messages, router, outputCheck, schema, system, globalLimit, gate, now = () => Date.now(), onProviderTurns } = deps;

  const crisisReply = (category, lang) => {
    const ids = referrals.forCategories(CRISIS_REFERRAL_CATEGORIES[category]);
    return {
      reply: messages.crisis(category, lang),
      kind: 'crisis',
      lang,
      show_referrals: true,
      referral_ids: ids.length ? ids : [...referrals.defaults],
    };
  };

  const fallbackReply = (lang) => ({
    reply: messages.fallback(lang),
    kind: 'fallback',
    lang,
    show_referrals: true,
    referral_ids: [...referrals.defaults],
  });

  return async function handleChat(rawBody, { signal } = {}) {
    const started = now();
    const meta = { provider: null, fallback_reason: null, output_rejected: null };

    // 1. Validate.
    const parsed = ChatRequest.safeParse(rawBody);
    if (!parsed.success) return { status: 400, body: { error: 'bad_request' }, meta };
    const { lang: uiLang } = parsed.data;

    // 2. Normalize; exact length limits apply to the cleaned text.
    const message = basicClean(parsed.data.message);
    if (!message || message.length > MAX_MESSAGE_CHARS) return { status: 400, body: { error: 'bad_request' }, meta };
    const history = [];
    for (const h of parsed.data.history) {
      // History is context only: long turns are shortened, never rejected (our own replies can be up to 1200 chars).
      const t = basicClean(h.text).slice(0, MAX_HISTORY_CHARS);
      if (t) history.push({ role: h.role, text: t });
    }

    // 3. Language (needed for crisis text too).
    let lang = detectLang(message, uiLang);

    // 4. Crisis check on the current message. The AI is never called for a match.
    const crisis = safety.check(message);
    if (crisis) {
      // A match on an Amharic phrase list means the person wrote Amharic, whatever the letters.
      if (crisis.via !== 'en') lang = 'am';
      return { status: 200, body: crisisReply(crisis.category, lang), meta };
    }

    // 5. Remove identifying details before anything leaves the server.
    const safeMessage = scrub(message);
    const safeHistory = history.map((h) => ({ role: h.role, text: scrub(h.text) }));
    const turns = buildTurns({ history: safeHistory, message: safeMessage, replyLang: lang });
    onProviderTurns?.(turns); // test/suite hook only

    // 6. Protect the shared free quota.
    if (!globalLimit.tryTake()) return { status: 503, body: { error: 'busy' }, meta };
    const release = await gate.acquire();
    if (!release) return { status: 503, body: { error: 'busy' }, meta };

    let result;
    try {
      result = await router.generate({
        system,
        turns,
        replyLang: lang,
        maxTokens: config.limits.maxOutputTokens[lang],
        schema,
        deadline: started + config.limits.totalTimeoutMs,
        signal,
      });
    } finally {
      release();
    }

    if (!result.ok) {
      meta.fallback_reason = result.reasons.length ? result.reasons.join('/') : 'no_provider';
      return { status: 503, body: { error: 'unavailable' }, meta };
    }
    meta.provider = result.provider;
    meta.fallback_reason = result.fallbackReason;

    // 7. Output check.
    const checked = outputCheck(result.data);
    if (!checked.ok) {
      meta.output_rejected = checked.tag;
      return { status: 200, body: fallbackReply(lang), meta };
    }

    // 8. The model's own risk flag is the second net for what keywords missed.
    if (checked.risk === 'crisis') return { status: 200, body: crisisReply('danger', lang), meta };

    return {
      status: 200,
      body: {
        reply: checked.reply,
        kind: checked.in_scope ? 'answer' : 'fallback',
        lang,
        show_referrals: checked.show_referrals,
        referral_ids: checked.referral_ids,
      },
      meta,
    };
  };
}
