/**
 * The only logger. Content-free by construction:
 * - only allowlisted field names are written;
 * - string values must be short machine tokens (letters, digits, _ - . : /);
 *   anything else is replaced with "[redacted]", so a message, reply, IP or
 *   error text can never slip into a log line even if a caller passes one.
 * Request bodies, conversation text, model output, IPs and user agents are never logged.
 */

const LEVELS = { debug: 10, info: 20, warn: 30, error: 40, silent: 100 };

const ALLOWED_FIELDS = new Set([
  'method', 'path', 'status', 'ms',
  'provider', 'fallback_reason', 'output_rejected',
  'event', 'code', 'error_name', 'reason', 'cooldown_s', 'port', 'count', 'files', 'tokens_est', 'level_name',
]);

const TOKEN = /^[A-Za-z0-9_\-.:/]{0,64}$/;

function clean(fields) {
  const out = {};
  for (const [k, v] of Object.entries(fields)) {
    if (!ALLOWED_FIELDS.has(k) || v === undefined) continue;
    if (v === null || typeof v === 'number' || typeof v === 'boolean') out[k] = v;
    else if (typeof v === 'string') out[k] = TOKEN.test(v) ? v : '[redacted]';
    else if (Array.isArray(v) && v.every((x) => typeof x === 'string' && TOKEN.test(x))) out[k] = v.slice(0, 20);
    else out[k] = '[redacted]';
  }
  return out;
}

export function createLogger({ level = 'info', sink = (line) => process.stdout.write(line + '\n'), now = () => new Date() } = {}) {
  const min = LEVELS[level] ?? LEVELS.info;
  const write = (lvl, fields) => {
    if (LEVELS[lvl] < min) return;
    sink(JSON.stringify({ t: now().toISOString(), level: lvl, ...clean(fields) }));
  };
  return {
    /** One line per finished request. */
    request: (fields) => write('info', fields),
    /** Operational events (boot, provider cool-down, key rejected...). */
    event: (event, fields = {}, lvl = 'info') => write(lvl, { ...fields, event }),
    /** Errors: name + fixed code only. Never err.message or stack (may contain user text). */
    error: (code, err) => write('error', { event: 'error', code, error_name: err?.name || typeof err }),
  };
}
