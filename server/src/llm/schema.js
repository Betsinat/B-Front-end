import { z } from 'zod';

/** What every provider must return. referral_ids are restricted to real IDs. */
export function createOutputSchema(referralIds) {
  const zod = z.object({
    reply: z.string(),
    risk: z.enum(['none', 'concern', 'crisis']),
    show_referrals: z.boolean(),
    referral_ids: z.array(z.string()).max(10),
    in_scope: z.boolean(),
  });

  // Gemini responseSchema (OpenAPI subset). referral_ids has NO enum on purpose: measured 2026-12-04 on
  // gemini-3.5-flash-lite, an enum made replies ~6x slower (8.4s vs 1.3s), causing timeouts and 500s.
  // Invented IDs are dropped by outputCheck instead (only real referral IDs survive).
  const gemini = {
    type: 'OBJECT',
    properties: {
      reply: { type: 'STRING' },
      risk: { type: 'STRING', enum: ['none', 'concern', 'crisis'] },
      show_referrals: { type: 'BOOLEAN' },
      referral_ids: { type: 'ARRAY', items: { type: 'STRING' }, description: `Only these ids: ${referralIds.join(', ')}` },
      in_scope: { type: 'BOOLEAN' },
    },
    required: ['reply', 'risk', 'show_referrals', 'referral_ids', 'in_scope'],
    propertyOrdering: ['reply', 'risk', 'show_referrals', 'referral_ids', 'in_scope'],
  };

  return { zod, gemini };
}

/** Parse model text as JSON, tolerating a ```json fence. Returns undefined on failure. */
export function parseModelJson(text) {
  if (typeof text !== 'string') return undefined;
  const t = text.trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  try {
    return JSON.parse(t);
  } catch {
    return undefined;
  }
}
