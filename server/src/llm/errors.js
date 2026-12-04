/** Shared helpers to turn SDK errors into a provider-neutral `reason`. */

// SDK error classes keep name "Error", so check the class name too.
const kind = (err) => [err?.name, err?.constructor?.name];

export function isAbort(err) {
  return kind(err).some((k) => ['AbortError', 'APIUserAbortError', 'TimeoutError', 'APIConnectionTimeoutError'].includes(k)) || err?.code === 'ETIMEDOUT';
}

export function isNetwork(err) {
  return kind(err).includes('APIConnectionError') || (err instanceof TypeError && /fetch failed|network/i.test(String(err.message))) || ['ECONNRESET', 'ECONNREFUSED', 'ENOTFOUND', 'EAI_AGAIN'].includes(err?.code || err?.cause?.code);
}

/** "37s" / "37.5s" → 37.5 ; number-like header → number ; otherwise undefined */
export function parseSeconds(v) {
  if (v === undefined || v === null) return undefined;
  const m = String(v).match(/^\s*(\d+(?:\.\d+)?)\s*s?\s*$/);
  return m ? Number(m[1]) : undefined;
}

/** Run fn(signal) with a timeout; resolves to { timedOut: true } instead of hanging. */
export async function withTimeout(fn, ms, outerSignal) {
  const ctrl = new AbortController();
  const onOuter = () => ctrl.abort(outerSignal.reason);
  if (outerSignal) {
    if (outerSignal.aborted) ctrl.abort(outerSignal.reason);
    else outerSignal.addEventListener('abort', onOuter, { once: true });
  }
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => {
      ctrl.abort(new DOMException('timeout', 'TimeoutError'));
      resolve({ timedOut: true });
    }, ms);
  });
  try {
    return await Promise.race([fn(ctrl.signal).then((value) => ({ value })), timeout]);
  } finally {
    clearTimeout(timer);
    outerSignal?.removeEventListener('abort', onOuter);
  }
}
