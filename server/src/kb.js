import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';

/**
 * Loads the knowledge base (data/kb/*.md) once at boot. The whole knowledge base goes
 * into every prompt (decision 3), so it must stay small and must not contain phone numbers.
 */

const Front = z.object({
  id: z.string().regex(/^[a-z0-9-]{2,60}$/),
  title: z.object({ en: z.string().min(1), am: z.string().min(1) }),
  verified_by: z.string().nullable().optional(),
  verified_on: z.union([z.string(), z.date()]).nullable().optional(),
  sources: z.array(z.string()).min(1),
});

const PHONE_LIKE = /\+?\d(?:[\s.\-]?\d){6,}/;
export const KB_TOKEN_BUDGET = 40_000;

export function loadKb(dir, { requireVerified, logger }) {
  const files = readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_')).sort();
  if (files.length === 0) throw new Error(`knowledge base: no .md files in ${dir}`);
  const topics = [];
  const seen = new Set();

  for (const file of files) {
    const { data, content } = matter(readFileSync(join(dir, file), 'utf8'));
    const fm = Front.safeParse(data);
    if (!fm.success) throw new Error(`knowledge base ${file}: bad front-matter: ${fm.error.issues.map((i) => i.path.join('.') + ' ' + i.message).join('; ')}`);
    const meta = fm.data;
    if (seen.has(meta.id)) throw new Error(`knowledge base ${file}: duplicate id "${meta.id}"`);
    seen.add(meta.id);

    const verified = Boolean(meta.verified_by && meta.verified_on);
    if (!verified) {
      if (requireVerified) throw new Error(`knowledge base ${file}: not verified (verified_by / verified_on missing) — refusing to start`);
      logger?.event('kb_unverified', { files: [file] }, 'warn');
    }

    const en = section(content, 'en');
    const am = section(content, 'am');
    if (!en || !am) throw new Error(`knowledge base ${file}: needs both "## en" and "## am" sections`);
    if (PHONE_LIKE.test(en) || PHONE_LIKE.test(am)) {
      throw new Error(`knowledge base ${file}: contains a phone-like number. Contacts belong in shared/referrals.json`);
    }
    topics.push({ id: meta.id, title: meta.title, en, am });
  }

  const text = topics
    .map((t) => `### ${t.id} — ${t.title.en} / ${t.title.am}\n[English]\n${t.en}\n[Amharic]\n${t.am}`)
    .join('\n\n');
  const tokensEst = estimateTokens(text);
  if (tokensEst > KB_TOKEN_BUDGET) logger?.event('kb_over_budget', { tokens_est: tokensEst }, 'warn');
  return { topics, text, tokensEst };
}

function section(content, lang) {
  const re = new RegExp(`^##\\s+${lang}\\s*$([\\s\\S]*?)(?=^##\\s+\\w+\\s*$|(?![\\s\\S]))`, 'm');
  const m = content.match(re);
  return m ? m[1].trim() : '';
}

/** Rough count: Ge'ez script costs far more tokens per character than Latin. */
export function estimateTokens(s) {
  const eth = (s.match(/[ሀ-፿]/g) || []).length;
  return Math.ceil((s.length - eth) / 3.5 + eth / 1.5);
}
