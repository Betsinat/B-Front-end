import { rateLimit } from 'express-rate-limit';

/**
 * Per-IP limits (express-rate-limit, in memory) are generous on purpose: Ethio Telecom
 * uses carrier-grade NAT, so many phones share one public IP. The global limit and the
 * concurrency gate are what actually protect the free AI quota.
 */
export function perIpLimiters({ perIpMin, perIpDay }) {
  const handler = (req, res, _next, options) => {
    res.status(429).json({ error: 'rate_limited' });
  };
  const common = { standardHeaders: 'draft-7', legacyHeaders: false, handler };
  return [
    rateLimit({ ...common, windowMs: 60_000, limit: perIpMin }),
    rateLimit({ ...common, windowMs: 24 * 3600_000, limit: perIpDay }),
  ];
}

/** Fixed one-minute window shared by everyone. Checked only right before an AI call, so crisis replies never hit it. */
export function createGlobalLimit(perMinute, now = () => Date.now()) {
  let windowStart = 0;
  let count = 0;
  return {
    tryTake() {
      const t = now();
      if (t - windowStart >= 60_000) {
        windowStart = t;
        count = 0;
      }
      if (count >= perMinute) return false;
      count++;
      return true;
    },
  };
}

/** Limits AI calls in flight; others wait up to maxWaitMs, then get "busy". */
export function createGate(max, maxWaitMs, maxQueue = 50) {
  let active = 0;
  const queue = [];
  const release = () => {
    const next = queue.shift();
    if (next) {
      clearTimeout(next.timer);
      next.resolve(release);
    } else active--;
  };
  return {
    get active() {
      return active;
    },
    get waiting() {
      return queue.length;
    },
    /** Resolves to a release() function, or null if no slot came free in time. */
    acquire() {
      if (active < max) {
        active++;
        return Promise.resolve(release);
      }
      if (queue.length >= maxQueue || maxWaitMs === 0) return Promise.resolve(null);
      return new Promise((resolve) => {
        const entry = { resolve };
        entry.timer = setTimeout(() => {
          const i = queue.indexOf(entry);
          if (i >= 0) queue.splice(i, 1);
          resolve(null);
        }, maxWaitMs);
        queue.push(entry);
      });
    },
  };
}
