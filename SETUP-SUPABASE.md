# Turning on Element's online features (optional, free)

Element works fully without this. Connecting a free Supabase database adds:

- **Live rarity:** players see "12% of 840 players gave this answer." Once a question has 150 plays, scores come from what real players answer instead of the preset tiers.
- **Friend groups:** players create a group, share an invite link, and see everyone's depth on the daily dig.
- **Missing-answer suggestions:** answers players think should count land in a `suggestions` table you can browse in Supabase (without it, players send them through your feedback form).
- **Class codes and results:** teachers get a short link like `e11ementio.github.io/#class-K7QX2M` and a results page showing every student's depth.

It takes about 10 minutes and needs no coding.

## 1. Create the project

1. Sign up at https://supabase.com (free plan) and click **New project**.
2. Pick any name (e.g. `element`), set a database password, and choose the region closest to your players.
3. Wait a minute or two while it sets up.

## 2. Create the tables

1. In the left sidebar, open **SQL Editor** → **New query**.
2. Paste everything in the box below and click **Run**. You should see "Success. No rows returned."

```sql
-- Groups and classes
create table rooms (
  code text primary key,
  name text not null,
  kind text not null check (kind in ('friends','class')),
  dig jsonb,
  created_at timestamptz default now()
);

-- Who is in each friend group
create table members (
  room text references rooms(code) on delete cascade,
  player text not null,
  name text not null,
  joined_at timestamptz default now(),
  primary key (room, player)
);

-- Final depths: room 'daily' for the daily dig, 'class:CODE' for class digs
create table scores (
  room text not null,
  day date not null,
  player text not null,
  name text not null,
  depth int not null check (depth between 0 and 7000),
  zones text,
  created_at timestamptz default now(),
  primary key (room, day, player)
);

-- Every answer given on the daily dig (powers live rarity)
create table plays (
  id bigserial primary key,
  qid text not null,
  day date not null,
  answer text,
  player text not null,
  created_at timestamptz default now(),
  unique (qid, day, player)
);

alter table rooms   enable row level security;
alter table members enable row level security;
alter table scores  enable row level security;
alter table plays   enable row level security;

-- Beta-level rules: anyone with the site can create and read these.
create policy "read rooms"   on rooms   for select to anon using (true);
create policy "make rooms"   on rooms   for insert to anon with check (true);
create policy "read members" on members for select to anon using (true);
create policy "join"         on members for insert to anon with check (true);
create policy "rename"       on members for update to anon using (true) with check (true);
create policy "read scores"  on scores  for select to anon using (true);
create policy "post score"   on scores  for insert to anon with check (true);
create policy "update score" on scores  for update to anon using (true) with check (true);
create policy "log play"     on plays   for insert to anon with check (true);

-- How many players gave each answer to a question
create function answer_stats(p_qid text)
returns table (answer text, n bigint)
language sql stable security definer set search_path = public as $$
  select answer, count(*) from plays where qid = p_qid and answer is not null group by answer;
$$;

-- A friend group's leaderboard for one day (members who haven't played show as "not yet")
create function group_board(p_code text, p_day date)
returns table (name text, player text, depth int, zones text)
language sql stable security definer set search_path = public as $$
  select m.name, m.player, s.depth, s.zones
  from members m
  left join scores s on s.player = m.player and s.room = 'daily' and s.day = p_day
  where m.room = p_code
  order by s.depth desc nulls last, m.name;
$$;

-- Every student's result for a class dig
create function class_board(p_code text)
returns table (name text, player text, depth int, zones text)
language sql stable security definer set search_path = public as $$
  select name, player, depth, zones from scores
  where room = 'class:' || p_code
  order by depth desc, created_at;
$$;

grant execute on function answer_stats(text), group_board(text, date), class_board(text) to anon;

-- "You dug deeper than X% of players today" (counts other players only)
create function daily_rank(p_day date, p_depth int, p_player text)
returns table (players bigint, below bigint)
language sql stable security definer set search_path = public as $$
  select count(*), count(*) filter (where depth < p_depth)
  from scores where room = 'daily' and day = p_day and player <> p_player;
$$;

-- Every answer given today, with how many players gave it (for "today's rarest answers")
create function day_answers(p_day date)
returns table (qid text, answer text, n bigint)
language sql stable security definer set search_path = public as $$
  select qid, answer, count(*) from plays where day = p_day group by qid, answer;
$$;

grant execute on function daily_rank(date, int, text), day_answers(date) to anon;

-- Answers players think are missing (review them in Table Editor → suggestions)
create table suggestions (
  id bigserial primary key,
  qid text, prompt text, answer text, day date, player text,
  created_at timestamptz default now()
);
alter table suggestions enable row level security;
create policy "suggest" on suggestions for insert to anon with check (true);
```

## 3. Connect the game

1. In Supabase, open **Project Settings → API** (sometimes shown as **Data API** and **API Keys**).
2. Copy the **Project URL** and the **anon / public** key. Never use the `service_role` key, which must stay secret.
3. In your GitHub repository, open `index.html`, click the pencil icon, and search for `SUPABASE_URL`.
4. Paste the two values between the quotes:

```js
const SUPABASE_URL = 'https://abcdefgh.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOi...';
```

5. Commit. Within a minute or two the live site shows a **Friends** button, "% of players" lines after each answer, short class codes, and on the daily summary "You dug deeper than X% of players" plus **Today's rarest answers**.

The anon key is designed to be public, so it's fine in your page. The rules above control what it can do.

## Good to know (beta limits)

- **No accounts:** each device gets a random player ID. Clearing browser data or switching devices makes a new player.
- **Open rules:** anyone who digs into the page code could post fake scores or join any group. That's acceptable for a beta. Before a big launch, add Supabase Auth (anonymous sign-ins) and tighten the rules.
- **Free plan limits:** the free plan pauses a project after a week with no activity. A daily game keeps it active, but check your Supabase dashboard if things stop loading.
- **Tuning live scoring:** change `LIVE_MIN` in `index.html` to make real-player scoring start sooner (e.g. 50) or later.

## Already set up Supabase before version 9?

Run only the two new functions: copy the block from `create function daily_rank` down to the `grant execute on function daily_rank…` line into a new SQL query and click **Run**.
