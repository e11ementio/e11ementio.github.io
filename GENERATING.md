# Writing Element's daily questions

Every night a scheduled Claude task writes the next days' questions into `days/YYYY-MM-DD.json`. The game loads that file on that date (in the player's own time zone). If a file is missing, the game falls back to a daily mix of its built-in questions, so a failed night never breaks the game.

## The job, step by step

1. Work out "today" in **Europe/Zurich**. Make sure files exist for **tomorrow, the day after and the day after that** (3 days ahead, so one failed night is covered). Check the weekday: a Sunday file needs a `theme` (see below). Write only the missing ones, oldest first.
2. For each missing date, write `days/YYYY-MM-DD.json` in the format below.
3. Run `python3 tools/validate_day.py days/YYYY-MM-DD.json`. Fix every error it reports and run it again until it prints `OK`.
4. Commit each file with the message `Add questions for YYYY-MM-DD` and push to `main`. Never edit `index.html`, `questions.js` or any existing day file. Never delete anything.

## File format

```json
{
  "date": "2026-12-06",
  "theme": "The Ocean",
  "questions": [
    {
      "category": "Chemistry",
      "prompt": "Name a metal that is liquid near room temperature or melts in your hand.",
      "answers": [
        {"answer": "Mercury", "tier": 1, "tag": null, "aliases": ["Hg", "Quicksilver"], "note": "The only metal that is liquid at standard room temperature."},
        {"answer": "Gallium", "tier": 6, "tag": "R", "aliases": ["Ga"], "note": "Melts at about 30 °C — it turns liquid in your hand."}
      ]
    }
  ]
}
```

- `theme` (**Sundays only, required**): a short theme of 3–40 characters, such as `"The Ocean"`, `"Extreme Life"` or `"Light"`. On a Sunday every one of the 7 prompts must fit the theme while keeping its subject slot (for "The Ocean": ocean chemistry, diving physiology, reef ecology, ocean-world moons, plankton cells, wave physics, seafloor geology). Use a different theme each Sunday. Other days leave `theme` out, **except holidays**: give 24, 25 and 26 December the theme `"Christmas Science"` (the science of snow, ice, evergreen trees, reindeer, cooking, candles, stars and winter weather), and 31 December and 1 January the theme `"Year of Science"`. December Sundays should have wintry themes such as `"Winter & Ice"` or `"Light in the Dark"`.
- `questions`: exactly **7**, in this subject order: Chemistry, Human Biology, Ecology, Astronomy, Cell Biology, Physics, Earth Science.
- `prompt`: one sentence that starts with "Name a…" (or similar), at most 120 characters, ends with a full stop. It must be new: not used by the built-in bank, the themed packs or any earlier day file (the validator checks this).
- `answers`: **20–40** accepted answers. Aim high: include every answer a well-read enthusiast might type, not just the famous ones.
  - `tier` (1–10) reflects how few people would think of it: 1 = the first thing most people say, 10 = the single deepest answer.
  - Use the whole range: at least 4 answers at tiers 1–3, at least 5 at tiers 4–6, and at least 4 at tiers 7–9.
  - Exactly **one** answer is tier 10 with `"tag": "R"` (Rare Earth). It becomes a collectible specimen, so its name must not repeat an earlier specimen.
  - Up to 2 answers may have `"tag": "C"` (Too Clever) for especially sly correct picks. All others use `"tag": null`.
  - `aliases`: other spellings, symbols, plurals and common names players might type. Don't add an alias that is really a different answer.
  - `note`: a true, specific, one-line field note (20–160 characters) for **every** answer — players read these after each question.

## Make prompts niche

Players want prompts that reward real knowledge and curiosity, not the first thing anyone would say. Prefer a **specific, specialist angle** on a subject over a broad one:

| Too broad | Better (niche) |
|---|---|
| Name a metal. | Name an element named after a place. |
| Name a bird. | Name a bird that can't fly. |
| Name a muscle. | Name a muscle of the face or head. |
| Name a space object. | Name a nebula or a star cluster. |
| Name a protein. | Name a protein that helps cells move or hold their shape. |
| Name a particle. | Name a composite particle — one made of smaller particles. |
| Name a mineral. | Name a mineral whose name ends in "-ite". |

Good niche prompts have a **natural boundary** (a category, a place, a property, a naming rule, a time period) and **20–40 correct answers**, from a few well-known ones down to deep cuts only enthusiasts know. Mix the shapes from day to day: categories, naming rules ("named after…", "ends in…"), properties ("that glows", "that can't…"), people, places, history ("discovered in the 1800s"), and processes.

## Quality rules

- **Correctness first.** Every answer must be clearly correct for the prompt, and every note must be accurate. If you're not sure of a fact, look it up or leave that answer out.
- **Fair prompts.** Choose prompts with a natural, mostly closed set of answers, so a player who knows the subject won't type a valid answer that's missing. Include all the common answers; leaving out an obvious one is the worst mistake.
- **Reasonable difficulty.** A curious 14-year-old should be able to get tiers 1–3. Tiers 7–10 are for enthusiasts.
- **Variety.** Don't reuse a prompt's topic from the last 14 days of files, and vary question shapes (lists, people, places, processes, units, phenomena).
- **Tone.** British/American spelling is fine (add the other as an alias). Notes should be friendly and plain, with no jokes that could date badly.
- Avoid gore, politics, religion and anything unsuitable for school use.
