import { loadConfig } from '../src/config.js';
import { buildDeps } from '../src/deps.js';
import { createApp } from '../src/app.js';
import { createLogger } from '../src/logger.js';

export const BASE_ENV = {
  NODE_ENV: 'test',
  ALLOWED_ORIGINS: 'http://localhost:5173,https://selam.example',
  GEMINI_API_KEY: 'test-gemini-key',
  GEMINI_MODEL: 'gemini-test',
  GROQ_API_KEY: 'test-groq-key',
  GROQ_MODEL: 'groq-test',
  LOG_LEVEL: 'info',
};

export const GOOD = {
  reply: 'You can talk to someone you trust. Healthy relationships feel safe.',
  risk: 'none',
  show_referrals: false,
  referral_ids: [],
  in_scope: true,
};

/**
 * A fake provider adapter. `script` is a list of results (or functions returning one),
 * consumed one per call; the last entry repeats. Records every call.
 */
export function fakeAdapter(name, script = [{ ok: true, data: GOOD }]) {
  const calls = [];
  let i = 0;
  return {
    name,
    calls,
    async generate(args) {
      calls.push(args);
      const step = script[Math.min(i++, script.length - 1)];
      return typeof step === 'function' ? step(args) : step;
    },
  };
}

/** Builds config + deps + app with fake adapters and a captured log. */
export function makeApp({ env = {}, gemini, groq, now, onProviderTurns } = {}) {
  const config = loadConfig({ ...BASE_ENV, ...env });
  const logLines = [];
  const logger = createLogger({ level: config.logLevel, sink: (l) => logLines.push(l) });
  const adapters = {
    gemini: gemini === undefined ? fakeAdapter('gemini') : gemini,
    groq: groq === undefined ? fakeAdapter('groq') : groq,
  };
  const deps = buildDeps(config, { logger, adapters, now, onProviderTurns });
  return { app: createApp(deps), deps, config, adapters, logLines };
}
