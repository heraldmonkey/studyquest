# Study & Quest

A gamified study app: pick a subject, run a focus session with Mochi, earn XP and coins, and unlock a random mini-game.
Built with **Vue 3 + Bootstrap 5** (Vite). Everything is saved on the device (localStorage), no account needed.

## Run it

```bash
npm install
npm run dev        # open the URL it prints (use the Network URL to try it on your phone)
npm run build      # production build in dist/
npm run build:single   # one self-contained index.html in dist-single/
```

Tip: turn on **Profile → Test mode** to shorten sessions while trying things out (15 seconds for free study, 90 seconds for lessons).

## Guided lessons (new)

Grades 7–9 get 16 built-in mini-lessons (4 per subject). Each one runs **inside the focus timer**:

1. **Learn**: 4 short explainer cards with examples and Mochi tips
2. **Practice**: 3 unscored questions with hints and explanations
3. **Quiz**: 5 scored questions → bonus XP (+2 per correct answer, +5 for a perfect score) and 1–3 mastery stars
4. **Review**: the lesson's flashcards are saved to **My flashcards**. If time is left, the student reviews or starts the next lesson.

If the timer runs out mid-lesson, the student isn't pulled out mid-question: a banner lets them finish the quiz for the bonus, or claim rewards right away. Answer choices are shuffled, but each question keeps the same order every time.
Students can still pick **My own homework** for a plain timer session.

**Adding lessons** (including for other grades): add objects to the files in `src/data/lessons/` with `band: 'little' | 'middle' | 'teen' | 'senior'`. The format is documented at the top of `math.js`. Subjects with lessons for a student's grade show them automatically; others show "coming soon" and the free timer.

## What's in it

- **Setup:** name + grade (1–12).
- **Personalized studying:** grade decides the session lengths (e.g. 10 min for grades 1–3, 25 min for 7–9), the topic suggestions per subject, and which mini-games unlock.
- **Study timer:** circular timer, pause/resume, switch subject, keeps running if you leave the screen or reload, keeps the screen awake where supported.
- **XP, levels, coins, streak:** 25 min = +45 XP, +30 coins. Level L needs 100 × (L+1) XP.
- **Random mini-games:**
  - Grades 1–6 (learning): Bubble Pop (grade-adapted math), Mochi Memory.
  - Grades 7–12 (ASMR): Label Peeler, Window Wipe, Coin Restore, with crackly/scrubby sound and haptics.
- **Rewards:** unplayed games, bonus play for 50 coins, sticker album (every finished game gives a sticker).
- **Profile:** stats, time by subject, sound and test-mode toggles, reset.

## Where to change things

| What | File |
|---|---|
| Lesson content (cards, practice, quiz, flashcards) | `src/data/lessons/*.js` |
| Topics, session lengths, games per grade, stickers, reward rates | `src/data/content.js` |
| Saved data, XP/level/streak logic | `src/store.js` |
| Colors, fonts, buttons | `src/styles/theme.css` |
| Mochi the cat (SVG, moods) | `src/components/Mochi.vue` |
| Screens | `src/views/` |
| Mini-games (add one: create a component, register it in `src/games/index.js` and `GAMES`) | `src/games/` |

## Putting it on phones

- **Quickest:** host the `dist/` folder (Netlify, Vercel, GitHub Pages) and use "Add to Home Screen". It has a web manifest so it opens full-screen like an app.
- **App Store / Google Play:** wrap it with Capacitor (`npm i @capacitor/core @capacitor/cli && npx cap init`, then `npx cap add ios` / `android`).
