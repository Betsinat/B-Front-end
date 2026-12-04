import { z } from 'zod';

/**
 * Reads and checks every environment variable once, at boot.
 * Invalid config throws, so mistakes show up at deploy time, never mid-chat.
 * Error messages name the variable, never its value (keys must not reach logs).
 */

const bool = (def) =>
  z
    .enum(['true', 'false', '1', '0', 'yes', 'no'])
    .optional()
    .transform((v) => (v === undefined ? def : ['true', '1', 'yes'].includes(v)));

const int = (def, min, max) => z.coerce.number().int().min(min).max(max).default(def);
const optStr = z
  .string()
  .optional()
  .transform((v) => (v && v.trim() ? v.trim() : undefined));

export function loadConfig(env = process.env) {
  const production = env.NODE_ENV === 'production';

  const schema = z.object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: int(8787, 1, 65535),
    ALLOWED_ORIGINS: z
      .string({ error: 'ALLOWED_ORIGINS is required (comma-separated list of app origins)' })
      .min(1, 'ALLOWED_ORIGINS is required'),
    GEMINI_API_KEY: optStr,
    GEMINI_MODEL: optStr,
    GEMINI_THINKING_BUDGET: z
      .string()
      .optional()
      .transform((v) => (v === undefined || v === '' ? 0 : v === 'off' ? null : Number(v)))
      .refine((v) => v === null || (Number.isInteger(v) && v >= 0), 'GEMINI_THINKING_BUDGET must be a whole number or "off"'),
    GEMINI_SCHEMA: bool(false),
    GROQ_API_KEY: optStr,
    GROQ_MODEL: optStr,
    GROQ_LANGS: z.string().default('en,am'),
    // Reasoning models (e.g. openai/gpt-oss-*) spend reply tokens on reasoning; "low" keeps answers fast and within limits.
    GROQ_REASONING_EFFORT: z.enum(['low', 'medium', 'high', '']).optional().transform((v) => v || undefined),
    LLM_ORDER: z.string().default('gemini,groq'),
    CHAT_ENABLED: bool(true),
    RATE_PER_IP_MIN: int(15, 1, 10_000),
    RATE_PER_IP_DAY: int(150, 1, 1_000_000),
    RATE_GLOBAL_MIN: int(12, 1, 100_000),
    AI_CONCURRENCY: int(4, 1, 100),
    AI_QUEUE_WAIT_MS: int(8000, 0, 60_000),
    TIMEOUT_GEMINI_MS: int(12_000, 1000, 120_000),
    TIMEOUT_GROQ_MS: int(10_000, 1000, 120_000),
    TIMEOUT_TOTAL_MS: int(25_000, 2000, 300_000),
    MAX_OUTPUT_TOKENS_EN: int(400, 50, 8192),
    MAX_OUTPUT_TOKENS_AM: int(900, 50, 8192),
    REQUIRE_VERIFIED_REFERRALS: bool(production),
    REQUIRE_VERIFIED_KB: bool(production),
    LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error', 'silent']).default('info'),
  });

  const parsed = schema.safeParse(env);
  if (!parsed.success) {
    const lines = parsed.error.issues.map((i) => `- ${i.path.join('.') || '(env)'}: ${i.message}`);
    throw new ConfigError(`Invalid configuration:\n${lines.join('\n')}`);
  }
  const e = parsed.data;
  const problems = [];

  const origins = e.ALLOWED_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean);
  for (const o of origins) {
    let url;
    try {
      url = new URL(o);
    } catch {
      problems.push(`ALLOWED_ORIGINS: "${o}" is not a valid origin`);
      continue;
    }
    if (url.origin !== o) problems.push(`ALLOWED_ORIGINS: "${o}" must be an origin only (scheme://host[:port], no path or trailing slash)`);
    if (e.NODE_ENV === 'production' && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
      problems.push(`ALLOWED_ORIGINS: "${o}" is a local origin; not allowed in production`);
    }
  }

  const order = e.LLM_ORDER.split(',').map((s) => s.trim()).filter(Boolean);
  for (const p of order) if (!['gemini', 'groq'].includes(p)) problems.push(`LLM_ORDER: unknown provider "${p}"`);
  if (new Set(order).size !== order.length) problems.push('LLM_ORDER: a provider is listed twice');

  const groqLangs = e.GROQ_LANGS.split(',').map((s) => s.trim()).filter(Boolean);
  for (const l of groqLangs) if (!['en', 'am'].includes(l)) problems.push(`GROQ_LANGS: unknown language "${l}"`);

  if (e.GEMINI_API_KEY && !e.GEMINI_MODEL) problems.push('GEMINI_MODEL is required when GEMINI_API_KEY is set');
  if (e.GROQ_API_KEY && !e.GROQ_MODEL) problems.push('GROQ_MODEL is required when GROQ_API_KEY is set');

  const enabled = order.filter((p) => (p === 'gemini' ? e.GEMINI_API_KEY : e.GROQ_API_KEY));
  if (enabled.length === 0) problems.push('No AI provider configured: set GEMINI_API_KEY and/or GROQ_API_KEY (and list it in LLM_ORDER)');

  if (e.TIMEOUT_TOTAL_MS < Math.min(e.TIMEOUT_GEMINI_MS, e.TIMEOUT_GROQ_MS)) {
    problems.push('TIMEOUT_TOTAL_MS must be at least as long as the shortest provider timeout');
  }

  if (problems.length) throw new ConfigError(`Invalid configuration:\n${problems.map((p) => `- ${p}`).join('\n')}`);

  const config = {
    env: e.NODE_ENV,
    production: e.NODE_ENV === 'production',
    port: e.PORT,
    allowedOrigins: origins,
    chatEnabled: e.CHAT_ENABLED,
    providers: {
      order: enabled,
      gemini: { apiKey: e.GEMINI_API_KEY, model: e.GEMINI_MODEL, timeoutMs: e.TIMEOUT_GEMINI_MS, thinkingBudget: e.GEMINI_THINKING_BUDGET, useSchema: e.GEMINI_SCHEMA, langs: ['en', 'am'] },
      groq: { apiKey: e.GROQ_API_KEY, model: e.GROQ_MODEL, timeoutMs: e.TIMEOUT_GROQ_MS, langs: groqLangs, reasoningEffort: e.GROQ_REASONING_EFFORT },
    },
    limits: {
      perIpMin: e.RATE_PER_IP_MIN,
      perIpDay: e.RATE_PER_IP_DAY,
      globalMin: e.RATE_GLOBAL_MIN,
      concurrency: e.AI_CONCURRENCY,
      queueWaitMs: e.AI_QUEUE_WAIT_MS,
      totalTimeoutMs: e.TIMEOUT_TOTAL_MS,
      maxOutputTokens: { en: e.MAX_OUTPUT_TOKENS_EN, am: e.MAX_OUTPUT_TOKENS_AM },
    },
    requireVerifiedReferrals: e.REQUIRE_VERIFIED_REFERRALS,
    requireVerifiedKb: e.REQUIRE_VERIFIED_KB,
    logLevel: e.LOG_LEVEL,
  };

  // Keys must never be printed, even by accident (console.log(config), util.inspect, JSON).
  for (const name of ['gemini', 'groq']) hideKey(config.providers[name]);
  return deepFreeze(config);
}

export class ConfigError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ConfigError';
  }
}

function hideKey(obj) {
  const key = obj.apiKey;
  Object.defineProperty(obj, 'apiKey', { value: key, enumerable: false });
  obj.hasKey = Boolean(key);
}

function deepFreeze(o) {
  for (const v of Object.values(o)) if (v && typeof v === 'object') deepFreeze(v);
  return Object.freeze(o);
}
