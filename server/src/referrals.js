import { readFileSync } from 'node:fs';
import { z } from 'zod';

/**
 * Loads shared/referrals.json: the ONE list of verified services, used by both the
 * app (Get Help page, referral cards) and the server (allowed referral IDs, crisis texts).
 * The AI never sees phone numbers, only IDs and descriptions.
 */

const CATEGORIES = ['emergency', 'gbv', 'legal', 'health', 'mental_health', 'child'];
const bi = z.object({ en: z.string().min(1), am: z.string().min(1) });

const Service = z.object({
  id: z.string().regex(/^[a-z0-9_]{2,40}$/, 'id must be lowercase letters, digits or _'),
  name: bi,
  desc: bi,
  tag: bi.optional(),
  phone: z.string().regex(/^\+?[0-9]{3,15}$/, 'phone must be digits only'),
  regions: z.array(z.string()).min(1),
  categories: z.array(z.enum(CATEGORIES)).min(1),
  languages: z.array(z.string()).optional(),
  cost: z.string().optional(),
  default: z.boolean().default(false),
  source_checked_on: z.string().nullable().optional(),
  sources: z.array(z.string()).optional(),
  verified: z.boolean(),
  verified_by: z.string().nullable().optional(),
  verified_on: z.string().nullable().optional(),
  note: z.string().optional(),
});

const File = z.object({
  version: z.number(),
  verified_on: z.string().nullable().optional(),
  services: z.array(Service).min(1),
});

export function loadReferrals(path, { requireVerified }) {
  const parsed = File.safeParse(JSON.parse(readFileSync(path, 'utf8')));
  if (!parsed.success) {
    throw new Error(`referrals.json is invalid:\n${parsed.error.issues.map((i) => `- ${i.path.join('.')}: ${i.message}`).join('\n')}`);
  }
  const all = parsed.data.services;
  const ids = new Set();
  for (const s of all) {
    if (ids.has(s.id)) throw new Error(`referrals.json: duplicate id "${s.id}"`);
    ids.add(s.id);
  }
  const services = requireVerified ? all.filter((s) => s.verified && s.verified_by) : all;
  return createReferrals(services, { dropped: all.length - services.length });
}

export function createReferrals(services, { dropped = 0 } = {}) {
  const byId = new Map(services.map((s) => [s.id, s]));
  const emergency = services.find((s) => s.categories.includes('emergency'));
  // We'd rather not run than run a crisis feature with no emergency contact.
  if (!emergency) throw new Error('referrals: no (verified) service with category "emergency" — refusing to start');
  const defaults = services.filter((s) => s.default).map((s) => s.id);
  // For self-harm, a medical emergency line (ambulance) fits better than police, if we have one.
  const medical = services.find((s) => s.categories.includes('emergency') && s.categories.includes('health')) ?? emergency;

  return {
    ids: [...byId.keys()],
    dropped,
    emergencyPhone: emergency.phone,
    medicalPhone: medical.phone,
    defaults: defaults.length ? defaults : [...byId.keys()].slice(0, 3),
    has: (id) => byId.has(id),
    /** IDs whose categories overlap the given list, ordered by the first category they match (e.g. emergency first). */
    forCategories(cats) {
      const rank = (s) => Math.min(...s.categories.map((c) => (cats.includes(c) ? cats.indexOf(c) : Infinity)));
      return services
        .map((s, i) => ({ s, i, r: rank(s) }))
        .filter((x) => x.r !== Infinity)
        .sort((a, b) => a.r - b.r || a.i - b.i)
        .map((x) => x.s.id);
    },
    /** One line per service for the system prompt. No phone numbers, ever. */
    catalogue() {
      return services.map((s) => `${s.id}: ${s.desc.en} (${s.name.en}; categories: ${s.categories.join(', ')})`).join('\n');
    },
  };
}
