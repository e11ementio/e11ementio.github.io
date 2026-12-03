# Element — Daily Science Dig (Beta)

A static website: plain HTML, no build step, no server, no database. Players need no account, and their progress is saved in their own browser (localStorage).

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game: styles, script and both seeded days of questions |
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

- **Daily Dig:** seven questions a day, the same for everyone, with streaks. There are seven days of questions (49 questions, 832 answers), and they rotate weekly.
- **Dig window:** a pixel cross-section drawn in code; every answer drives the drill down, and Rare Earth answers end in a gem burst.
- **Field notes:** every answer has a one-line science fact.
- **Specimen case:** 49 collectible Rare Earth specimens, saved on each player's device.
- **Archive:** replay any earlier daily dig (doesn't affect streaks).
- **Practice packs:** seven shuffled questions from one subject, or a random dig with one question from each subject. Unlimited plays, with a best score saved for each.
- **Class digs:** teachers pick seven bank questions or write their own and get one link for the class. Students get one attempt each.
- **Share image:** a 1080×1920 pixel PNG of each dig, plus the emoji Dig Card.
- **Online features (optional):** live rarity from real players, friend groups with daily leaderboards, and class codes with a results page. Off until you connect Supabase. See **SETUP-SUPABASE.md**.

## Adding more days

Each day is one `{slot:N, questions:[...]}` block in the `SEED` list in `index.html`, with seven questions in the same subject order. Each answer line is `Answer|tier|tag|aliases|field note`, where tag is `R` for the one Rare Earth answer (tier 10) or `C` for Too Clever. Add a block with the next slot number and the rotation picks it up automatically.

## QA tools

- Add `#qa` to the end of the address (e.g. `https://your-domain.com/#qa`) to show **Reset today's run (QA)**. Regular players never see it.
- Each day's dig is keyed to the player's local date. To preview the other seeded day, change your device date or edit `LAUNCH`/the slot rotation in `DataSource.getDive()`.

## Beta notes and limits

- **Content:** two seeded days that alternate daily. Add days in the `SEED` array, or connect Supabase (the SQL schema and the two queries are in comments in the data-layer section).
- **Fairness:** the answer list ships inside the page, so a determined player could read it in the page source. That's fine for a beta. Moving answers to Supabase and checking them server-side would close that gap.
- **Streaks and lockout** live in each browser. Clearing site data or switching devices starts fresh.
- **Privacy:** no cookies, analytics or tracking are included. If you add analytics later, update your privacy notice.
