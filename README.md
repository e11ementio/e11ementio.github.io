# Element — Daily Science Dig (Beta)

A static website: plain HTML, no build step, no server, no database. Players need no account, and their progress is saved in their own browser (localStorage).

## Files

| File | What it is |
|---|---|
| `index.html` | The game: styles and script |
| `questions.js` | The built-in question bank and themed packs (loaded separately so it caches) |
| `privacy.html` | Privacy page, linked from the footer |
| `sw.js` | Offline support: once visited, the game works without a connection |
| `days/` | Nightly question files (`YYYY-MM-DD.json`) |
| `tools/validate_day.py` | Checks a day file before it is committed |
| `og-image.png` | 1200×630 preview image shown when the link is shared |
| `favicon.svg`, `apple-touch-icon.png`, `icon-512.png` | Browser tab and home-screen icons |
| `site.webmanifest` | Lets phones "Add to Home Screen" as an app |
| `404.html` | Friendly not-found page |
| `robots.txt` | Lets search engines index the site |

## Before you go live: swap these

In `index.html`:

1. **Your domain:** already set to `https://e11ementio.github.io` (canonical, og:url, og:image and `SHARE_URL`). Change these if you move to a custom domain.
2. **`STUDY_URL`** (top of the script): your study guides & flashcards store.
3. **`FEEDBACK_URL`**: a feedback form (Google Forms, Tally or Typeform all work).

## Deploy (pick one, all free)

**Netlify Drop (fastest, about 1 minute)**
1. Go to https://app.netlify.com/drop
2. Drag this whole folder onto the page.
3. You get a live `*.netlify.app` address. Add a custom domain under Site settings → Domain management.

**Cloudflare Pages**
Workers & Pages → Create → Pages → Upload assets → drag the folder.

**Vercel**
Install the CLI with `npm i -g vercel`, then run `vercel` inside this folder (choose "Other" for the framework, no build command).

**GitHub Pages**
Push the folder to a repository, then go to Settings → Pages → Deploy from branch → `main` / root.

## What's in the game

- **Named tiers:** every answer is a Pebble (100–300m), Fossil (400–600m), Crystal (700–900m) or Rare Earth (1,000m), each with its own pixel icon.
- **Party mode:** pass-the-phone game for 2–10 players. Answer before the magma bomb's fuse runs out, and don't repeat an answer that's already been said. Rare answers earn lives back.
- **Themed packs** (locked as “coming soon” while `PACKS_LOCKED = true` in `index.html`; set it to `false` to open them, or add `#qa` to the address to test them) (resumable, every 100m of rarity reveals part of a picture):
  - *The Human Body*: 30 questions; excavate a pixel skeleton (300 tiles).
  - *The Periodic Table*: 20 questions; light up all 118 elements in order.
  - *Deep Space*: 20 questions; chart 150 stars, and constellation lines join up when a constellation is complete.
  - *Volcanoes & Earthquakes*: 20 questions; uncover a volcano from the bottom up (200 tiles) until it erupts.
  - *Microbes*: 20 questions; grow 150 colonies in a petri dish.
  To add a pack, add an entry to `THEME_PACKS` in `questions.js`.
- **Daily questions without repeats:** on days with no `days/*.json` file, each subject works through its own shuffled list of 19–30 built-in prompts (daily bank, extra prompts and themed-pack prompts), so nothing repeats for about two weeks. Nightly day files from the scheduled task always take priority.
- **Weekly Challenge:** a harder dig that changes every Saturday: 15 seconds a question, no hints, and tier 1–3 answers score nothing. One attempt per week.
- **Badges:** 17 achievements (streaks, specimens, deep digs, packs, weekly challenges, party mode), shown on the Stats page with a pop-up on the summary when you earn one.
- **Daily reminder:** players can add a repeating event to their phone calendar (an .ics file) from the summary or Stats page. No server or notifications permission needed.
- **Hints:** one per question, costs 100m. Shows how many answers there are and the first letter and length of a rarer one.
- **You could have struck:** after each answer, up to three other deep answers (tier 7+) are shown.
- **Theme Sundays:** Sunday day files carry a `theme`, shown as a badge on the day's dig.
- **Offline:** after the first visit the game, its question bank and recent day files are cached, so it plays without a connection. When you change `index.html` or `questions.js`, bump `VERSION` in `sw.js` (and the `?v=` number on the `questions.js` script tag) so players get the update.
- **Accessibility:** the dig picture has a live text description for screen readers; Enter locks in an answer and N moves to the next question; text meets WCAG AA contrast in light and dark mode.
- **Stats, how-to-play and sound:** a personal stats page, a how-to-play screen on first visit, and optional synthesised sound effects (speaker button, off by default).
- **Daily Dig:** seven questions a day, the same for everyone, with streaks. The built-in bank has 49 questions with about 1,700 accepted answers (up to 88 per prompt), plus a new day of niche questions written nightly into `days/`.
- **Dig window:** a pixel cross-section drawn in code; every answer drives the drill down, and Rare Earth answers end in a gem burst.
- **Field notes:** every answer has a one-line science fact.
- **Specimen case:** 49 collectible Rare Earth specimens, saved on each player's device.
- **Archive:** replay any earlier daily dig (doesn't affect streaks).
- **Practice packs:** seven shuffled questions from one subject, or a random dig with one question from each subject. Unlimited plays, with a best score saved for each.
- **Class digs:** teachers pick seven bank questions or write their own and get one link for the class. Students get one attempt each.
- **Share image:** a 1080×1920 pixel PNG of each dig, plus the emoji Dig Card.
- **Online features (optional):** live rarity from real players, "You dug deeper than X% of players today", a *Today's rarest answers* feed, friend groups with daily leaderboards, and class codes with a results page. Off until you connect Supabase. See **SETUP-SUPABASE.md**.

## New questions every day

A nightly scheduled Claude task writes each new day's 7 questions into `days/YYYY-MM-DD.json`, checks them with `tools/validate_day.py`, and commits them here. The game loads the file for the player's date. If a file is missing, the game falls back to a different daily mix of its 49 built-in questions, so a missed night never breaks anything. The rules the task follows are in **GENERATING.md**; you can also write or edit a day file by hand in the same format.

## Keeping players coming back

- **Streak freezes:** every 7-day streak earns a freeze (maximum 2), and a freeze automatically covers one missed day.
- **Install prompt:** after a player's second daily dig, the summary suggests adding Element to their home screen.
- **Countdown:** "Next dig in …" appears at the top of the daily summary.
- **Missing-answer suggestions:** when an answer is rejected, players can suggest it. With Supabase connected, suggestions go to the `suggestions` table; without it, players send them through your feedback form (`FEEDBACK_URL`) from the summary.

## Visit counts (optional)

Sign up free at https://www.goatcounter.com, then set `GOATCOUNTER = 'yourcode'` in `index.html`. It counts visits plus events (daily digs completed, shares, suggestions, installs), with no cookies or personal data.

## Sound

Sound effects are on by default and synthesised in the browser, so there are no audio files. Players can mute them with the speaker button, and the note button plays an optional chiptune loop. To start music on by default, set `MUSIC_DEFAULT = true` in `index.html`.

## Adding more built-in days

Each day is one `{slot:N, questions:[...]}` block in the `SEED` list in `questions.js`, with seven questions in the same subject order. Each answer line is `Answer|tier|tag|aliases|field note`, where tag is `R` for the one Rare Earth answer (tier 10) or `C` for Too Clever. Add a block with the next slot number and the rotation picks it up automatically.

## QA tools

- Add `#qa` to the end of the address (e.g. `https://your-domain.com/#qa`) to show **Reset today's run (QA)**. Regular players never see it.
- Each day's dig is keyed to the player's local date. To preview the other seeded day, change your device date or edit `LAUNCH`/the slot rotation in `DataSource.getDive()`.

## Beta notes and limits

- **Content:** two seeded days that alternate daily. Add days in the `SEED` array, or connect Supabase (the SQL schema and the two queries are in comments in the data-layer section).
- **Fairness:** the answer list ships inside the page, so a determined player could read it in the page source. That's fine for a beta. Moving answers to Supabase and checking them server-side would close that gap.
- **Streaks and lockout** live in each browser. Clearing site data or switching devices starts fresh.
- **Privacy:** no cookies, analytics or tracking are included. If you add analytics later, update your privacy notice.
