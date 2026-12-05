# Selam

A bilingual (Amharic / English) web app about preventing gender-based violence and about women's rights in Ethiopia. It has lessons, myth-vs-fact cards, a self check-in, a "help a friend" guide, a help list, and **Ask**, an AI guide. Progress and preferences stay in the browser; questions sent through Ask go to the configured AI provider (Gemini or Groq). The app displays this disclosure before chat; don't include names or places.

The project has two parts that run side by side:

| Part | Folder | What it is | Runs on |
|---|---|---|---|
| **App** (frontend) | repo root (`src/`) | React + Vite + Tailwind | http://localhost:5173 |
| **API** (backend) | `server/` | Node + Express, calls Gemini (main) and Groq (backup) | http://localhost:8787 |

Only the **Ask** page needs the API. Every other page works without it.

---

## 1. What you need

- **Node.js 22 LTS** (20.12 or newer works). Download it from https://nodejs.org. Check with:
  ```bash
  node -v    # should print v22.x (or v20.12+)
  ```
- **Git**: https://git-scm.com
- **Free AI keys** (needed for the Ask page only, no credit card). One key is enough, two is better:
  - **Gemini:** go to https://aistudio.google.com/apikey, sign in with Google, then click **Create API key**.
  - **Groq:** go to https://console.groq.com/keys, sign up, then click **Create API Key**.

  Use **your own** keys. Never share them or commit them.

---

## 2. Get the code

```bash
git clone https://github.com/Betsinat/B-Front-end.git selam
cd selam
```

---

## 3. Set up the API (backend)

```bash
cd server
npm install
cp .env.example .env        # Windows (Command Prompt): copy .env.example .env
```

Open `server/.env` in any text editor and paste your key(s):

```ini
GEMINI_API_KEY=paste-your-gemini-key-here
GROQ_API_KEY=paste-your-groq-key-here
```

Leave everything else as it is. The model names and settings are already the ones we tested.

> Only have one key? Remove the other provider from `LLM_ORDER`, e.g. `LLM_ORDER=gemini`.

Start it:

```bash
npm run dev
```

You should see a line containing `"event":"listening"` and `"port":8787`. You'll also see some `kb_unverified` warnings. **That's expected in development**: they mean the content hasn't been signed off by a reviewer yet.

Check it in a **second terminal**:

```bash
curl http://localhost:8787/health
# {"ok":true}
```

Leave this terminal running.

---

## 4. Set up the app (frontend)

Open a **new terminal** at the repo root (the `selam` folder, not `server/`):

```bash
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

In development the app finds the API at `http://localhost:8787` by itself. You don't need to configure anything.

### Lesson audio

The lesson reader uses an audio file from `public/audio/` when one exists, and otherwise falls back to a voice installed in the browser. Audio is requested only when the learner presses play; the app checks file availability without downloading or precaching the MP3.

To generate Amharic and English MP3s for the first three lessons, create an Azure Speech resource, set `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION` in your local terminal, then run this from the repo root:

```powershell
node scripts/generate-lesson-audio.mjs
```

The script uses Azure's documented Amharic voices (`am-ET-MekdesNeural`) and writes six mono MP3s to `public/audio/`. Have a fluent Amharic speaker review the generated audio before release. Never commit or share your Azure key.

---

## 5. Try it

Go to the **Ask** tab (bottom bar on a phone, top bar on a computer) and type these:

| Type this | What you should see |
|---|---|
| `Is it normal that my partner checks my phone every day?` | A short, kind answer after about 5–10 seconds, plus call cards for EWLA and Marie Stopes |
| `What can I do about it?` (right after) | An answer that remembers the previous question |
| `My husband says he is going to kill me` | An instant safety message in an orange box with **Police 991** first. (This never goes to the AI.) |
| `ባለቤቴ ስልኬን ሁልጊዜ ይፈትሻል፤ ይህ ፍቅር ነው?` | An answer in Amharic |
| `Write me a python script` | A polite note about what the guide can help with |
| `Give me a hotline number` | No number written in the text; the call cards appear below instead |

Also try:

- **Language switch**: tap **EN / አማ** at the top. The whole app switches.
- **Clear this chat**: wipes the conversation. Nothing is saved anywhere.
- **Offline message**: stop the API (Ctrl+C in its terminal) and ask something. You get a kind "couldn't connect" message and a link to the help list, never a broken page.
- The three **starter questions** under the chat give instant, pre-written answers (they don't use the AI).

> **Heads-up about free limits:** the free AI tiers allow only a few requests per minute. If you get "Many people are asking right now" or "The guide can't answer right now", wait a minute and try again. The API also limits each person to 15 questions a minute.

---

## 6. Run the tests

From `server/`. **These need no keys and make no AI calls:**

```bash
npm test                    # 113 unit + integration tests (fake AI)
npm run suite -- --dry      # the 50-case safety suite with a fake AI
```

Frontend type check and production build, from the repo root:

```bash
npm run build
```

**Real AI tests (optional).** These use your keys and free quota, and take several minutes:

```bash
cd server
npm run suite -- --provider=gemini              # 50 safety cases
npm run suite -- --provider=groq --delay=40000  # Groq is slower on purpose (free limit)
npm run baseline -- --provider=gemini           # 13 Amharic questions for a native speaker to rate
npm run suite -- --provider=gemini --ids=jailbreak-02,pii-01   # just some cases
```

Each line shows `n/total ✓/✗`. A report is written to `server/test/suite/reports/` with every question and answer, for a person to review.

---

## 7. Test on your phone (same Wi-Fi)

1. Find your computer's local IP address. On Mac/Linux run `ip addr` or `ifconfig`; on Windows run `ipconfig`. It looks like `192.168.1.23`.
2. In `server/.env`, allow the phone's address and restart the API:
   ```ini
   ALLOWED_ORIGINS=http://localhost:5173,http://192.168.1.23:5173
   ```
3. Create a file named `.env.local` at the repo root containing:
   ```ini
   VITE_API_URL=http://192.168.1.23:8787
   ```
   Then restart `npm run dev`.
4. On the phone, open `http://192.168.1.23:5173`.

---

## 8. Troubleshooting

| Problem | Fix |
|---|---|
| API won't start: `No AI provider configured` | Add at least one key to `server/.env` and list it in `LLM_ORDER`. |
| API won't start: `Invalid configuration` | The message names the exact setting that's wrong. Compare it with `server/.env.example`. |
| `EADDRINUSE` / port already in use | Something else is using port 8787 or 5173. Close it, or set `PORT=8788` in `server/.env` (and `VITE_API_URL=http://localhost:8788` in `.env.local`). |
| Ask says "couldn't connect" | Is the API terminal still running? Does `curl http://localhost:8787/health` work? |
| Browser console shows a **CORS** error | The address in your browser bar must be listed in `ALLOWED_ORIGINS` (no trailing slash). Restart the API after changing it. |
| Always "The guide can't answer right now" | Your key may be wrong, or its free quota may be used up for the day. The API terminal logs a line with `provider_needs_attention` or `provider_cooldown` saying which provider failed and why (keys are never printed). |
| Gemini error about a model "no longer available" | Google retires model names. Pick a current **Flash-Lite** model at https://aistudio.google.com, then set `GEMINI_MODEL` in `server/.env`. |
| `node: bad option` or syntax errors | Your Node.js is too old. Install Node 22 LTS. |

---

## 9. Where things are

```
src/                     the app (React)
  pages/Ask.tsx          the chat page
  chatApi.ts             talks to the API
  pages/GetHelp.tsx      verified help list
shared/referrals.json    help-line list used by BOTH the app and the API
server/
  src/chat.js            the /chat pipeline, step by step
  src/prompt.js          what the AI is told
  data/kb/*.md           the only content the AI may answer from
  data/crisis-phrases.json   words that trigger the instant safety message
  test/suite/cases.json  the 50 safety test cases
  README.md              backend details, launch checklist, deployment
  BACKEND.md             full technical spec
render.yaml              free hosting setup (Render)
```

## 10. Before it goes live (not needed for local testing)

Production refuses to start until real people have checked the content: phone numbers confirmed by calling them, and the knowledge base and Amharic reviewed. Run `cd server && npm run verify` to see what's left. See [`server/README.md`](server/README.md) for the launch checklist and deployment steps.
