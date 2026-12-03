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

- **Dig window:** a pixel cross-section (1 art pixel = 2 screen pixels) drawn in code: fossils, crystals, magma, headframe and ladder shaft. Every answer drives the drill down; Rare Earth answers end in a gem burst.
- **Field notes:** every answer has a one-line science fact (the last field of each seed line).
- **Specimen case:** each 1,000m Rare Earth answer becomes a collectible tile, saved on the player's device.
- **Share image:** the summary makes a 1080×1920 pixel PNG. On phones, Share image opens the share sheet (Instagram, Messages and so on); on computers it downloads.

## QA tools

- Add `#qa` to the end of the address (e.g. `https://your-domain.com/#qa`) to show **Reset today's run (QA)**. Regular players never see it.
- Each day's dig is keyed to the player's local date. To preview the other seeded day, change your device date or edit `LAUNCH`/the slot rotation in `DataSource.getDive()`.

## Beta notes and limits

- **Content:** two seeded days that alternate daily. Add days in the `SEED` array, or connect Supabase (the SQL schema and the two queries are in comments in the data-layer section).
- **Fairness:** the answer list ships inside the page, so a determined player could read it in the page source. That's fine for a beta. Moving answers to Supabase and checking them server-side would close that gap.
- **Streaks and lockout** live in each browser. Clearing site data or switching devices starts fresh.
- **Privacy:** no cookies, analytics or tracking are included. If you add analytics later, update your privacy notice.
