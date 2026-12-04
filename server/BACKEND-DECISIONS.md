# Backend decisions — for team discussion

Based on *Backend & AI Specification.pdf*. **Ticked boxes [x] are my recommendations.** Change any tick the team disagrees with, then we write the tech spec and start building.

---

## Part A — Design choices

### 1. How referral contacts reach the user
- [x] **A. Referral IDs (recommended).** Gemini never writes phone numbers. It returns IDs such as `["hotline_7711"]`, and the app shows the contacts from our own checked list. The server also deletes any phone-like number in the reply, just in case.
- [ ] **B. As in the PDF.** Gemini may write numbers, and `outputCheck.js` blocks any that aren't on the allowlist.

**Why A:** a made-up hotline becomes impossible instead of something we have to catch. Numbers written in words, with spaces or in Ge'ez numerals easily slip past a pattern check. The allowlist and the Get Help page also become one shared file.

### 2. Crisis detection
- [x] **A. Two layers (recommended).** First the keyword lists, which now:
  - clean up Amharic look-alike letters (ሀ/ሐ/ኀ, ሰ/ሠ, አ/ዐ, ጸ/ፀ);
  - also match Amharic typed in English letters (e.g. "rasen megdel").

  Then Gemini returns a `risk` flag. **Either layer** triggers the safety message and referrals.
- [ ] **B. Keywords only, as in the PDF.**

**Why A:** keywords alone miss misspellings, letter variants, Amharic typed in English letters, and negation ("I'd never hurt myself"). The keyword layer stays as the fast, predictable floor; Gemini's flag is the second net.

### 3. How lesson content gets into the prompt
- [x] **A. Send the whole knowledge base in every request (recommended while it's small).** Simpler and better grounded, and the prompt can be cached to keep costs down.
- [ ] **B. Keyword lookup, as in the PDF.**

**Why A:** Amharic words change a lot with prefixes and suffixes, so keyword lookup misses often. A curated knowledge base is likely tens of thousands of tokens, well within Gemini's limit. We switch to lookup only if the content outgrows that.

### 4. Gemini tier
- [ ] **A. Paid tier, billing enabled.** Not affordable right now.
- [x] **B. Free tier, from a Google AI Studio key (chosen: no budget).**

**What the free tier means for us:**
- **Privacy.** Google may use free-tier prompts to improve its products, and people at Google may read them. So we **can't** say "your conversations stay private from Google". The ethics statement has to be honest, for example: *"Your questions are sent to an AI service (Google Gemini, or Groq as a backup) to create an answer and may be used by those companies to improve their services. We never store them, and we never ask for your name or location."* The Ask page shows this before the first question.
- **Remove identifying details before sending.** The server deletes phone numbers, email addresses and long digit runs from the message before it goes to Gemini. Names and places can't be removed reliably, so the Ask page also says "Don't include names or places."
- **Quota limits.** The free tier caps requests per minute and per day. We use a Flash or Flash-Lite model, which has the highest free limits. When the cap is hit, the server returns 503 and the app shows the offline message.
- **Upgrade later.** If funding or a grant comes in, we move to the paid tier and the ethics statement gets stronger. No code changes needed.

*(Check Google's current free-tier terms and limits before launch.)*

---

## Part B — Project setup

### 5. Where the backend code lives
- [x] **A. A `server/` folder in this repo (recommended).** One repo, and the app and server share `referrals.json` directly.
- [ ] **B. A separate repo.** Cleaner separation, but the referral list has to be kept in sync across two repos.

### 6. Content source
- [x] **A. Start from what the app already has (recommended).** I pull the lessons, myths and Get Help contacts into structured files and mark everything unverified. **The team checks every contact before launch.**
- [ ] **B. The team supplies vetted content.** I build the structure and wait for it.

Who checks the contacts? Name: ____________

### 7. Hosting
- [ ] **A. Render paid starter, about $7/month.** Not affordable right now.
- [x] **B. Render free tier, kept awake (chosen: no budget).** On its own, the free tier sleeps after about 15 minutes idle and takes about 30–50s to wake up. We work around that:
  - A free uptime monitor (e.g. UptimeRobot) calls `/health` every 10 minutes, so the server never sleeps. One always-on service fits inside Render's 750 free hours a month.
  - The app also calls `/health` as soon as the Ask page opens, as a backup.
  - The app waits up to about 60s on the first reply ("Waking up the assistant…") before showing the offline message.
- [ ] **C. Railway.** No longer has a free tier, only a one-time trial credit.

### 8. Conversation memory
- [x] **A. The phone sends the last 6 messages with each question (recommended).** The server stays stateless, and follow-up questions ("what about at work?") make sense.
- [ ] **B. No memory.** Every question is answered on its own. Simplest and most private, but follow-ups break.

### 9. AI provider: Gemini first, Groq as backup
- [x] **A. Gemini first, and automatically switch to Groq when Gemini fails (recommended).**
- [ ] **B. Gemini only.**
- [ ] **C. Groq only.**

Both have free tiers. Groq runs open models (e.g. Llama) through an OpenAI-style API.

**How it works:**
- All the AI calls go through one small module, `llm.js`. It has a Gemini adapter and a Groq adapter that take the same input and return the same JSON (`reply`, `referral_ids`, `risk`).
- Everything that keeps users safe runs **outside** the providers, so it works the same whichever one answers:
  - the keyword crisis check;
  - the system prompt and knowledge base;
  - the output check.
- **When to switch to Groq:**
  - Gemini's quota runs out (429);
  - the key is invalid or missing (401/403);
  - a server error (5xx);
  - Gemini takes longer than about 15s;
  - a reply that isn't valid JSON;
  - Gemini blocks a legitimate question with its own filter. Our own checks still run on Groq's answer.
- **Cool-down:** after a quota error, the server skips Gemini until its quota resets (using the `retry-after` header, or 60s), so users don't wait on a request that's sure to fail.
- **If both fail:** return 503, and the app shows the offline message.
- **Logs:** they record which provider answered, but never the text.

**Things to check:**
- **Amharic quality.** Open models on Groq are likely weaker in Amharic than Gemini. The early Amharic test runs on **both**. If Groq's Amharic is poor, it answers English only, and Amharic users get the fixed offline message plus referrals instead of a bad answer.
- **Safety filters differ.** Groq has no equivalent of Gemini's safety settings, so our output check and test suite matter more there. The 30+ test cases run against both providers.
- **Privacy.** The ethics statement must name both companies. Check Groq's data terms (retention and training) before launch.
- **Keys.** Both live in `.env` as `GEMINI_API_KEY` and `GROQ_API_KEY`. If only one is set, the server uses just that one.

---

## Part C — Included regardless (fixes, not choices)

| Item | Why |
|---|---|
| Tune Gemini's own safety filters, and treat a blocked reply as "safe fallback + referrals" | By default Gemini may refuse questions about abuse or violence, which are exactly what this app is for |
| `trust proxy` set on the server | Without it, every user behind Render or Railway appears to have the same IP, and the rate limit locks everyone out at once |
| No IP addresses or request bodies in any log, including error traces | For a GBV app, IPs and message text are sensitive |
| A fixed `/chat` contract (below) | So the app and the server agree from day one |
| Limits on message length, number of history messages, and request rate | Abuse control, and keeping us inside Gemini's free quota |
| Remove phone numbers, emails and long digit runs before calling Gemini | Free-tier prompts may be read by Google |
| A clear notice on the Ask page about where questions go | Required for an honest privacy statement on the free tier |
| Extra test cases: Amharic typed in English letters, mixed language, negated crisis phrases, messages that trip Gemini's filters | These are the likely failures and the PDF's 30 cases don't cover them |

Draft contract:

```
POST /chat
→ { "message": "...", "lang": "am" | "en", "history": [ { "role": "user" | "assistant", "text": "..." } ] }
← { "reply": "...", "show_referrals": true, "referral_ids": ["..."], "risk": "none" | "crisis" }
Errors: 400 bad input · 429 rate limited · 503 assistant unavailable → app shows the offline message
```

---

## Part D — Needed from the team

- [ ] Free Gemini API key from Google AI Studio (put it in `.env`, never commit it)
- [ ] Free Groq API key from console.groq.com (same: `.env` only)
- [ ] A free UptimeRobot (or similar) account to keep the server awake
- [ ] The person who checks the referral contacts (decision 6)
- [ ] 10 real Amharic questions for the early Amharic test
- [ ] A hosting account (decision 7)

## Next steps once decided

1. Tech spec (`server/BACKEND.md`): the contract, the safety flow, the system prompt text, the data files, the 30+ test cases
2. Amharic test: about 10 real questions against Gemini, before building the rest
3. Build: server → safety → knowledge base and Gemini → output check → tests → deploy
4. Connect the Ask page to the API, with the offline fallback
