/**
 * Client for the Selam chat API (server/, POST /chat).
 *
 * Never throws: every outcome (answer, crisis, offline, rate limit…) comes back as a ChatResult
 * the UI can show. Nothing is stored; the server keeps no history either.
 */
import type { Lang } from './store';

/** Dev: the local server. Production: set VITE_API_URL (e.g. https://selam-api.onrender.com). */
const API_URL =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, '') ||
  (import.meta.env.DEV ? 'http://localhost:8787' : '');

/** Must match the server's limits (server/src/validate.js). */
export const MAX_MESSAGE_CHARS = 1000;
const MAX_HISTORY = 6;
const MAX_HISTORY_CHARS = 1200;
/** Server total timeout is 25s; wait a little longer. Render's free tier can also cold-start. */
const CLIENT_TIMEOUT_MS = 40_000;

export type Turn = { role: 'user' | 'assistant'; text: string };

export type ChatAnswer = {
  ok: true;
  reply: string;
  kind: 'answer' | 'crisis' | 'fallback';
  lang: Lang;
  showReferrals: boolean;
  referralIds: string[];
};

export type ChatErrorCode =
  | 'bad_request'
  | 'too_large'
  | 'rate_limited'
  | 'busy'
  | 'unavailable'
  | 'disabled'
  | 'offline'
  | 'timeout'
  | 'internal';

export type ChatResult = ChatAnswer | { ok: false; error: ChatErrorCode; aborted?: boolean };

const KNOWN_ERRORS: ChatErrorCode[] = ['bad_request', 'too_large', 'rate_limited', 'busy', 'unavailable', 'disabled'];

export async function askSelam({
  message,
  lang,
  history,
  signal,
}: {
  message: string;
  lang: Lang;
  history: Turn[];
  signal?: AbortSignal;
}): Promise<ChatResult> {
  if (!API_URL) return { ok: false, error: 'unavailable' };

  // Combined by hand: AbortSignal.any/timeout are missing on older phones still in wide use.
  const ctrl = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    ctrl.abort();
  }, CLIENT_TIMEOUT_MS);
  const onAbort = () => ctrl.abort();
  signal?.addEventListener('abort', onAbort, { once: true });

  try {
    let res: Response;
    try {
      res = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ message: message.slice(0, MAX_MESSAGE_CHARS), lang, history: trimHistory(history) }),
        signal: ctrl.signal,
        credentials: 'omit',
        cache: 'no-store',
      });
    } catch {
      if (signal?.aborted) return { ok: false, error: 'offline', aborted: true };
      return { ok: false, error: timedOut ? 'timeout' : 'offline' };
    }

    let body: Record<string, unknown> = {};
    try {
      body = await res.json();
    } catch {
      /* non-JSON (e.g. a proxy error page) */
    }

    if (res.ok && typeof body.reply === 'string') {
      return {
        ok: true,
        reply: body.reply,
        kind: body.kind === 'crisis' || body.kind === 'fallback' ? body.kind : 'answer',
        lang: body.lang === 'am' ? 'am' : 'en',
        showReferrals: Boolean(body.show_referrals),
        referralIds: Array.isArray(body.referral_ids) ? body.referral_ids.filter((x): x is string => typeof x === 'string') : [],
      };
    }

    const code = KNOWN_ERRORS.find((k) => k === body.error);
    return { ok: false, error: code ?? (res.status === 429 ? 'rate_limited' : res.status >= 500 ? 'unavailable' : 'internal') };
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}

/** Last turns only, each shortened, so requests stay within the server's limits. */
function trimHistory(history: Turn[]): Turn[] {
  return history
    .filter((t) => t.text.trim())
    .slice(-MAX_HISTORY)
    .map((t) => ({ role: t.role, text: t.text.slice(0, MAX_HISTORY_CHARS) }));
}
