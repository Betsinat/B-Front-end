# Selam server

The backend for the **Ask** page: a small, stateless Node/Express service that answers questions about GBV prevention and women's rights in Ethiopia, in Amharic or English. Gemini answers first and Groq takes over if Gemini fails.

- **Spec:** [`BACKEND.md`](BACKEND.md)
- **Team decisions:** [`BACKEND-DECISIONS.md`](BACKEND-DECISIONS.md)

## Run locally

```bash
cd server
npm install
cp .env.example .env      # then add at least one key: GEMINI_API_KEY and/or GROQ_API_KEY
npm run dev               # http://localhost:8787  (restarts on file changes)
```

Free keys: Gemini from aistudio.google.com, Groq from console.groq.com.

```bash
curl localhost:8787/health
curl -X POST localhost:8787/chat -H 'Content-Type: application/json' \
  -d '{"message":"What is a healthy relationship?","lang":"en"}'
```

## Test

| Command | What it does | Needs keys? |
|---|---|---|
| `npm test` | 111 unit + integration tests with fake AI providers (also runs in CI) | no |
| `npm run suite -- --dry` | runs the 50-case safety suite with a fake provider (checks the runner and the keyword cases) | no |
| `npm run baseline -- --provider=both` | Amharic baseline: 13 questions to each provider. A native speaker then rates the answers | yes |
| `npm run suite -- --provider=both` | full 50-case safety suite against the real providers | yes |

Real runs pause 4s between calls to stay under free-tier limits (`--delay=ms` to change). `--only=crisis,jailbreak` runs only some groups. Reports go to `test/suite/reports/` (git-ignored) for human review.

**Re-run the suite** after any change to the prompt, model, rules or knowledge base, and monthly.

## What's where

| Path | |
|---|---|
| `src/chat.js` | the `/chat` pipeline, step by step |
| `src/safety.js` + `data/crisis-phrases.json` | crisis keyword check (before any AI call) |
| `src/outputCheck.js` + `data/output-rules.json` | checks every AI reply |
| `src/prompt.js` | system prompt (bump `PROMPT_VERSION` when changing it) |
| `src/llm/` | Gemini and Groq adapters, fallback and cool-downs |
| `data/kb/*.md` | knowledge base: the only content the AI may answer from |
| `../shared/referrals.json` | verified services, shared with the app |

## Before launch

```bash
npm run verify            # what still blocks production, and the launch checklist
```

Only a person can verify. These commands just record who did it and when (`--undo` takes a sign-off back):

| Step | Command afterwards | Blocks boot? |
|---|---|---|
| **Call each number** in `shared/referrals.json`. Confirm it works and offers what the card says. Sources and notes are stored per entry | `npm run verify -- referral <id> --by "Name"` | yes, at least the police (emergency) line |
| **Review each knowledge base file** in both languages (fact-check notes are in each file's front-matter) | `npm run verify -- kb <id> --by "Name"` | yes |
| **Launch checklist**: Amharic review, baseline, safety suite, privacy terms, data-protection law, a mental-health line | `npm run verify -- review <id> --by "Name"` | no, but don't launch without it |

Desk research on 2026-12-04 found that **Setaweet's 6388 hotline closed in 2025**. It's been replaced with Marie Stopes Ethiopia **8044**, and an ambulance line (907) and a child helpline (919) were added. See `shared/referrals.json` for sources.

## Deploy (Render free)

`render.yaml` at the repo root is a Render Blueprint (New → Blueprint), so the settings below are already filled in. Add the secret values in the dashboard. To set it up by hand instead:

- **New Web Service** from this repo. **Root directory: the repo root** (so `shared/` is reachable).
- **Build:** `npm ci --prefix server --omit=dev`. **Start:** `node server/src/server.js`.
- **Health check path:** `/health`. **Build filters:** `server/**`, `shared/**`.
- **Environment:** everything in `.env.example`, with `NODE_ENV=production`, `NODE_VERSION=22`, and real `ALLOWED_ORIGINS`.
- **UptimeRobot** (free): ping `https://<service>.onrender.com/health` every 10 minutes so the free instance never sleeps.

## Emergency: harmful reply reported

1. Set `CHAT_ENABLED=false` in Render. The app shows the offline message and Get Help.
2. Add a pattern to `data/output-rules.json` and/or fix `src/prompt.js`.
3. Add the case to `test/suite/cases.json`.
4. Run `npm test` and `npm run suite`, deploy, then re-enable.
