import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createLogger } from './logger.js';
import { createSafety, loadPhrases } from './safety.js';
import { loadReferrals } from './referrals.js';
import { loadKb } from './kb.js';
import { createMessages } from './messages.js';
import { buildSystem } from './prompt.js';
import { createOutputCheck, loadRules } from './outputCheck.js';
import { createOutputSchema } from './llm/schema.js';
import { createRouter } from './llm/index.js';
import { createGemini } from './llm/gemini.js';
import { createGroq } from './llm/groq.js';
import { createGate, createGlobalLimit } from './limits.js';

const here = dirname(fileURLToPath(import.meta.url));
export const PATHS = {
  referrals: join(here, '../../shared/referrals.json'),
  phrases: join(here, '../data/crisis-phrases.json'),
  rules: join(here, '../data/output-rules.json'),
  kb: join(here, '../data/kb'),
};

/**
 * Builds everything the app needs from config + data files. Throws on any problem,
 * so a bad deploy fails at boot instead of during a user's chat.
 * `overrides` lets tests swap in fakes (e.g. adapters, logger, clock).
 */
export function buildDeps(config, overrides = {}) {
  const logger = overrides.logger ?? createLogger({ level: config.logLevel });
  const referrals = overrides.referrals ?? loadReferrals(PATHS.referrals, { requireVerified: config.requireVerifiedReferrals });
  if (referrals.dropped) logger.event('referrals_unverified_dropped', { count: referrals.dropped }, 'warn');
  const kb = overrides.kb ?? loadKb(PATHS.kb, { requireVerified: config.requireVerifiedKb, logger });
  const safety = overrides.safety ?? createSafety(loadPhrases(PATHS.phrases));
  const outputCheck = createOutputCheck(overrides.rules ?? loadRules(PATHS.rules), referrals);
  const schema = createOutputSchema(referrals.ids);

  const adapters = overrides.adapters ?? {
    gemini: config.providers.gemini.hasKey ? createGemini(config.providers.gemini) : null,
    groq: config.providers.groq.hasKey ? createGroq(config.providers.groq) : null,
  };
  const providers = config.providers.order
    .filter((name) => adapters[name])
    .map((name) => ({ name, adapter: adapters[name], timeoutMs: config.providers[name].timeoutMs, langs: config.providers[name].langs }));

  const now = overrides.now ?? (() => Date.now());
  return {
    config,
    logger,
    referrals,
    kb,
    safety,
    outputCheck,
    schema,
    system: buildSystem({ referrals, kb }),
    messages: createMessages({ emergencyPhone: referrals.emergencyPhone, medicalPhone: referrals.medicalPhone }),
    router: createRouter({ providers, logger, now }),
    globalLimit: createGlobalLimit(config.limits.globalMin, now),
    gate: createGate(config.limits.concurrency, config.limits.queueWaitMs),
    now,
    onProviderTurns: overrides.onProviderTurns,
  };
}
