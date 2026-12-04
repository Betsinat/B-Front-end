# Animations — where to see them

Run `npm run dev` and open http://localhost:5173.

| # | Where to go | What to do | What you'll see |
|---|---|---|---|
| 1 | **Learn → Myth vs Fact → share icon** (top right of the card) | Open it, then close it (✕, tap outside, or Esc) | **Phone:** sheet slides up from the bottom, and slides back down when closed. **Tablet/desktop:** box fades in from slightly smaller (96% → 100%) in the middle, and shrinks + fades out when closed. Background dims in and out. |
| 2 | **Myth vs Fact card** | Swipe or drag the card left/right | Card follows your finger and tilts. Past ~120px it gets "heavy" (slows down). A quick flick counts even if short. On release it flies off the side you pushed (→ off screen) and the next card slides in from the other side (24px → 0). A small drag springs back to the middle. Prev/Next buttons and arrow keys also slide in from the right direction. |
| 3a | **Myth vs Fact** — flip all 4 cards to the fact side | Flip the last unseen card | The ✓ badge icon under the cards pops in (50% → 108% → 100%). Only the moment you earn it; not on later visits. |
| 3b | **Learn → Healthy relationships → quiz at the bottom** | Answer all 3 and press Finish | The leaf icon on the result pops in the same way, text fades in right after. |
| 4 | **Same quiz** | Pick any answer | The ✓ next to the correct answer grows in (60% → 100%, fading in) instead of just appearing. |
| 5 | **Myth vs Fact → share → Copy text** | Press it | Share icon shrinks and fades out while the ✓ grows in, in the same spot. Swaps back after ~2s. |
| 6 | **Home → Check in with yourself** | Answer a question, then press the ← (Previous) button | Next question slides in from the right (16px → 0). Going back slides it in from the left. |
| 7 | **Ask → What would you do? → pick a choice** | Tap the 3 tabs at the top (Listen / Urge leaving / Trusted ally) | Green highlight slides from tab to tab. The story below just fades. |
| 8 | **Settings** (top-right button, or the tune icon on phone) | Change Language, Text size, Audio speed | Dark highlight slides to the option you pick and resizes to fit it. |
| 9 | **Learn** (play button on Healthy relationships) or **the lesson page** audio bar | Press play, then pause | Play icon shrinks/fades into the pause icon and back. |
| 10 | **EN / አማ buttons** at the top of any page (or Language in Settings) | Switch language | Page content dims briefly (100% → 40% → 100%) while the text changes, so it doesn't jump at you. |
| 11 | **Ask** — the send button next to the text box | Type a letter, then delete it | Send button fades between faded-out (disabled) and full instead of snapping. Same for every disabled button in the app. |
| 12 | **Learn → Healthy relationships → quiz** | Answer, press Next; at the end press Try again | Each new question slides in from the right (16px → 0). After "Try again" the first question slides in from the left. |
| 13 | **Settings → Clear my data** | Open it, then press Cancel | The box smoothly grows to fit the confirm message, and smoothly shrinks back to the button on Cancel. Nothing below jumps. |
| 14 | **Settings → Clear my data → Yes, clear everything** | Confirm | Lessons, Quiz score, Badges and the "Earned" tags fade in from faint (30% → 100%) with their reset values, so you can see what was cleared. |
| 15 | **Settings → High contrast switch** and **lesson page → Explain it simply** | Toggle them | Switch: the ✓ fades in just after the knob slides over, and fades out at once when turned off. Lightbulb: outline bulb crossfades into the filled bulb and back. |
| 16 | **Any page with the bar under the header** (easiest on phone, e.g. Get Help) | Scroll down a little, then back to the top | A soft shadow fades in under the bar once content scrolls beneath it, and fades away at the top. |
| 17 | **Home, first visit only** | Clear your data in Settings (or use a private window), then open Home | Greeting, Start learning, Today's lesson and the 3 cards appear one after another (50ms apart, rising 8px). Later visits load normally. |

If your device has **"Reduce motion"** turned on, these are turned down to near-instant (and the language dim is skipped).
