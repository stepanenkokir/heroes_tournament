# Heroes Tournament

Spectator portal for a seeded contest of sixteen literary and legendary heroes. Each meeting is an intellectual dispute: attacking skills (dominants) press, answering skills (appeals) hold, and a deterministic formula turns the exchange into acclaim, retention, and an Elo proof. Nothing is random at read time. Skill order, pots, and the glory lot replay from the dispute seed. Crowd support is drawn once, when the dispute is announced, from fresh OS entropy and then frozen in the vote snapshot.

The UI is localized in English, Spanish, and Russian. The default locale is Russian (`Europe/Moscow` for the schedule). This document is English only; product copy lives in `src/i18n`.

## Stack

- Next.js 15 (App Router) and React 19
- SQLite via `better-sqlite3` and Drizzle ORM
- TypeScript, Vitest
- No external services. The database is a local file.

Node.js 20 or newer is required (`better-sqlite3` ships prebuilds for current Node versions).

## Quick start

```bash
npm install
npm run seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Seeding writes `data/heroes-tournament.db` (gitignored) for today's Moscow date: ten finished cups (`cup-1` .. `cup-10`, alternating open and themed draws from the 50-hero public-domain pool) and one active cup (`cup-11`) in progress. Re-run `npm run seed` any day to rebuild the file from the roster and the edition seeds. The dev server reads that file; restart it after a reseed if a page still shows the previous day.

```bash
npm test
npm run build
npm start
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Next.js dev server |
| `npm run seed` | Wipe and refill `data/heroes-tournament.db` as of today (Moscow) |
| `npm run advance` | Close past disputes and announce today's disputes in `data/heroes-tournament.db` (Moscow date) |
| `npm run bot` | Long-polling Telegram bot for tables, hero cards, crowd ballots, and battle notifications |
| `npm test` | Vitest (`src/**/*.test.ts`) |
| `npm run build` / `npm start` | Production build and server |

## Daily schedule (12:00 Europe/Moscow)

Page requests only read `data/heroes-tournament.db` and never advance the tournament timeline on their own. Run `npm run seed` once to create the initial database, then schedule `npm run advance` to run daily at 12:00 `Europe/Moscow`. Running `npm run advance` multiple times on the same date is a no-op; if a day was missed, one run catches up all elapsed days.

**Linux (cron):**

```cron
CRON_TZ=Europe/Moscow
0 12 * * * cd /path/to/HeroesTournament && npm run advance
```

**Windows (Task Scheduler):**

Create a daily task triggered at `12:00` in the `Russian Standard Time` (`Europe/Moscow`) time zone that runs `npm run advance` in the project directory:

```powershell
schtasks /Create /SC DAILY /TN "HeroesTournamentAdvance" /TR "cmd /c cd /d C:\Projects\games\HeroesTournament && npm run advance" /ST 12:00 /F
```

## Telegram bot

The bot runs as a standalone process against the same `data/heroes-tournament.db` file and uses native `fetch` against the Telegram Bot API (long polling, no webhook required).

1. Copy `.env.example` to `.env` and set `TELEGRAM_BOT_KEY`.
2. Optionally set `TELEGRAM_CHANNEL_ID` (for example `@heroes_cup` or `-100...`) and grant the bot permission to post in that channel.
3. Start the bot:

```bash
npm run bot
```

Features available in direct chat and via persistent menu buttons:

- **Tables (`/tables`)** — switch between Group A–D standings and the knockout bracket of the active cup.
- **Billboard (`/today`)** — today's announced disputes (open dominants and appeals) and upcoming scheduled pairs open for voting.
- **Heroes (`/heroes` or `/hero <name>`)** — paginated catalog of all 50 heroes with full cards (origin, epithet, Elo, record, five dominants, and five appeals).
- **Ratings (`/ratings`)** — top Elo leaderboard and ledger verification status.
- **Vote (`/vote`)** — one-click crowd cheer (`dispute → hero`) written directly via `castDisputeBallot` for the linked Telegram account (`upsertOAuthUser`). The leading hero receives a `+2%..+6%` crowd boost to all strikes and shields.
- **Notifications (`/notify`)** — toggle personal notifications on or off. Every minute the bot runs `syncPortalTimeline`. The channel and subscribed chats receive a short scoreline or a short “today” line, with a button that opens the full protocol in the bot. Group-stage matches of one day go out at 10:00, 13:00, 16:00, and 19:00 Europe/Moscow (one match per slot, previous result together with the new announcement). A single knockout match goes out at 12:00. If several slots are already overdue, only the next one is posted, and the following overdue slot waits 45 minutes. Sent items are stored in `telegram_outbound`. Set `PUBLIC_SITE_URL` to add a site button pointing at `/disputes/<id>`.

## Sign-in

The cabinet does not ask for a password. Each button proves identity with the provider, then `upsertOAuthUser` writes `oauth_accounts` and sets the signed `ht-user-id` cookie. Provider tokens are not stored.

Set `HT_PUBLIC_ORIGIN` to the exact site origin (`http://localhost:3000` or the public `https` origin). A provider stays disabled until its keys are present.

| Provider | What to configure |
| --- | --- |
| Telegram | `TELEGRAM_BOT_KEY`, `TELEGRAM_BOT_USERNAME`, and `/setdomain` in BotFather for that origin. The widget posts a signed payload to `{origin}/api/auth/telegram`. The account id is the numeric Telegram user id, the same id the bot uses, so a vote in chat and a vote on the site belong to one fan. |
| Google | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and redirect URI `{origin}/api/auth/google/callback`. |
| VK ID | `VK_CLIENT_ID` and redirect URI `{origin}/api/auth/vk/callback`. Set `VK_CLIENT_SECRET` only when the VK ID app requires it. |

A provider that is not linked yet is attached to the current session. A provider that already belongs to someone signs in as that fan and does not merge two existing users.

## Pages

| Route | Content |
| --- | --- |
| `/` | Today's card: announced skills, yesterday's closed protocols, Elo leaders, archive |
| `/tournament` | Current cup: groups, schedule, knockout bracket |
| `/tournaments` | Archive of completed cups |
| `/tournaments/[slug]` | One edition: tables and all 31 protocols |
| `/heroes/[slug]` | Hero, five dominants, five appeals, record |
| `/disputes/[id]` | Full protocol: exchanges, acclaim, retention, Elo delta |
| `/ratings` | Running Elo table and the proof ledger |
| `/cabinet` | Telegram, Google, and VK ID sign-in, crowd ballots, reputation, achievements, and seasonal proposal form |
| `/rules` | Formula, domain ring, tournament format, public-domain & legal policy |

Locale is chosen from the `ht-locale` cookie, then `Accept-Language`, then Russian. The language switch posts to `POST /api/locale`.

## How a cup works

Sixteen fairy-tale, mythic, and storybook heroes per cup (drawn from a 50-hero public-domain pool). Each hero has five strikes (`dominant`) and five shields (`appeal`). A skill belongs to one of six suits (`domain`) and carries two stats in the range 30–90:

- Strike (`dominant`): power (primary) and guile (secondary)
- Shield (`appeal`): toughness (primary) and agility (secondary)
- Crowd boost: spectators vote for one of the two heroes before the match day. On top of those ballots, the hall itself is simulated: each hero independently receives 1–123 votes from `crypto.randomInt` when the dispute is announced. A tie or zero votes gives `1.0×` to both; the hero with strictly more votes gets `+2%..+6%` (`1.02×..1.06×`) applied to all of their strikes and shields. The draw is frozen with the snapshot, so reading the protocol does not roll again. A new `npm run seed` draws the hall again and does not have to repeat the scores.

## Public domain & legal policy

All 50 characters, origins, and skill descriptions are original works based strictly on folklore, ancient myth, and classic literature in the public domain worldwide. No studio adaptations, copyrighted screen visuals, or third-party trademarks are used; hero emblems are custom geometric SVGs (`src/domain/emblems.ts`).

Domains form a ring. Each domain beats the next and loses to the previous:

`reason → word → heart → will → luck → honor → reason`

Affinity is `1.2` when the attacker's domain beats the defender's, `0.8` when it loses, and `1` otherwise.

A cup lasts 13 days in `Europe/Moscow`:

1. **Groups (days 1–6).** Four groups of four, drawn by pots from the current Elo (one hero from each pot per group). Round-robin inside the group.
2. **Knockout (days 7–13).** Quarterfinals, semifinals, final. Pairings come from group places.

Each day the portal closes yesterday's protocols at the date boundary and announces today's meetings. Two dominant/appeal pairs per side are public. A third pair stays sealed and is opened only if the open exchanges do not decide the dispute.

Resolution order:

1. **Main exchange.** Four steps: A1→B1, B1→A1, A2→B2, B2→A2. Higher total acclaim wins.
2. **Sealed extra.** The wax-sealed third pair, same shape, if acclaim is tied.
3. **Decisive.** A further exchange; a step counts only when acclaim is at least 12.
4. **Glory lot.** A deterministic coin flip from the dispute seed, if nothing else separates the sides.

One exchange:

```text
press = sharpness * (0.7 + 0.3 * depth / 100) * affinity
hold  = firmness  * (0.7 + 0.3 * resourcefulness / 100)
acclaim   = max(0, round(press * jitter - hold))
retention = round(min(press * jitter, hold))
```

`jitter` is a small deterministic factor from the dispute seed and the step index. Draws of skill order, group pots, and the glory lot use the same seeded RNG (`src/domain/rng.ts`). Given a seed, `simulateDispute` always returns the same protocol.

Elo starts at 1500 and continues across cups. K is 20 in groups, 28 in the quarterfinals and semifinals, and 36 in the final. Expected score is the standard logistic curve with divisor 400. Every update is stored as a rating event so the ledger can be recomputed and checked.

The default seed builds eleven editions relative to today (`src/db/engine.ts`, `buildDefaultTournamentSpecs`): ten completed cups and the current eleventh cup, which is two days in. Each edition draws 16 entrants from the 50-hero pool (open draw or themed draw: Myth & Bylina, Road & Sea, Tricksters, Direct Argument). Edition seeds are fixed strings, so the draw and the skill announcements replay. Hall votes are not part of that seed: closing or announcing a dispute freezes a fresh 1–123 count per hero, and a later seed of the same calendar date does not have to repeat acclaim, group tables, or champions. Pass `{ hallSupport: false }` to `seedFullPortalDatabase` when a run must stay deterministic.

## Layout

```text
src/domain/     roster, domains, exchange formula, Elo, bracket, seeded RNG
src/db/         SQLite schema, bootstrap, seed, queries
src/bot/        Telegram Bot API long-polling client, menus, ballot flow, and notifications
src/i18n/       en / es / ru dictionaries and hero-skill copy
src/app/        App Router pages and the locale route
src/components/ UI
src/theme.ts    light and dark theme
data/           heroes-tournament.db (created by seed, not committed)
```

Domain code does not import the database. `src/db/engine.ts` (`seed` and `advance`) is the only place that walks editions, writes rows, and advances Elo. Pages only read through `src/db/queries.ts`.

Hero names in the database stay in their canonical form. Translated epithets, origins, and skill text are applied at render time from `src/i18n`.

## Tests

`npm test` covers the exchange formula, domain ring, Elo ledger, tournament draw, monograms, seed invariants, hall-vote range, locale negotiation, and Telegram bot handlers, ballot casting, and notification deduplication. The seed test builds an in-memory database twice with hall support off and checks that completed disputes, announcements, and the rating ledger stay consistent. A separate case checks that two seeds with the hall on do not repeat the same vote counts.
