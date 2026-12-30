# Codecraft Arena

Codecraft Arena is a coding-practice and 1v1 learning app. The deployable app source lives in this folder. The Canva-imported artwork is a separate visual design; importing HTML into Canva does not preserve this app's JavaScript or backend execution.

## Features in this build

- Scrollable public homepage and gated player dashboard.
- Supabase email/password registration, email confirmation, username-based sign-in, sign-out, and password reset.
- Unique usernames (letters, numbers, underscore; 3–20 characters), case-insensitive.
- Five guided lessons; Python, Lua, and block-coding practice; 30 starter challenges (10 per mode).
- Twelve built-in topic-focused coaching characters (guided hints, not a live AI chatbot).
- Settings, help search, leaderboard, and Socket.IO 1v1 matchmaking.
- Separate DEV permission badge managed through the database role, never inferred from username text.
- DEV console: owner can grant/revoke DEV badges; DEV users can ban/unban players. The owner cannot be banned or lose their DEV badge; a user cannot remove their own badge or ban themselves.
- Basic anti-cheat protections: per-round opaque tokens, replay/stale-token rejection, API/socket throttling, source-code length checks, suspicious-speed/spam flags, server-owned match scoring, and server-only submission of moderation flags.
- Server-side allowlist validation for the 20 fixed Python/Lua starter puzzles; browser-reported stdout is no longer trusted, and the server does not execute submitted code. Suspicion is logged for DEV review; it is not an automatic ban.

## Account and badge security

Supabase Auth stores credentials. The browser only receives the public publishable/anon key. `SUPABASE_SERVICE_ROLE_KEY` is used only by the Node server for privileged profile persistence and must remain a private environment variable. Never paste it into `public/index.html`, Canva, or other browser code.

The `DEV` badge comes only from `public.profiles.role = 'dev'`. A username ending in `_DEV` or containing `DEV` does not grant any permission. Only the protected owner can assign or remove another player's badge. DEV users can ban or unban other players. The protected owner cannot lose their own DEV badge. Another DEV may ban or unban the owner, but nobody can ban their own account.

## Run locally

Requirements: Node.js 20+ and npm.

Run the built-in validation/security tests with `npm test`.

1. Copy `.env.example` to `.env` and fill in the Supabase project URL, publishable/anon key, and server-only service role key.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000`.

Set these variables in your host's environment settings rather than committing `.env`:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only secret)
- `NODE_ENV=production`
- `PORT` (usually supplied by the host)
- `DATA_DIR` only if you need the local JSON fallback or persistent local cache.
- `TRUST_PROXY_HOPS=1` only when the host is behind exactly one trusted reverse proxy.

## Deployment notes

This app server requires a Node.js host that supports WebSockets for live 1v1 matches. Use a single app instance unless a shared Socket.IO adapter and shared state store are added. Player progress, rating, and settings are persisted to Supabase when the server-only service role key is configured. The local JSON file is only a fallback/cache and should not be treated as a multi-instance database.

Set the Supabase Auth Site URL and allowed Redirect URLs to the public website address. Configure the Confirm signup email template to redirect back to the deployed site. Set up custom SMTP separately if you want emails to show the Codecraft Arena sender name.

## Important security limitation

Python and Lua still execute in a browser Web Worker for immediate feedback. The server does **not** trust the browser-reported output: it accepts only a small, known-correct allowlist of source patterns for the 20 fixed Python/Lua starter puzzles, and validates block sequences on the server. This is safer than accepting arbitrary client output and avoids executing untrusted code on the web server. The trade-off is that alternative but valid solutions may be rejected until the validator is expanded. This is not a general-purpose code judge or an unbreakable anti-cheat. For broader competitive play, use a dedicated isolated execution sandbox with CPU, memory, filesystem, and network restrictions plus server-owned test cases.

## Authentication email delivery

Supabase's built-in SMTP is for testing: it currently sends only to addresses belonging to the project organization team and is limited to 2 messages per hour across the project. Public signup confirmation and password-reset emails will not reach arbitrary visitors until custom SMTP or an Auth Send Email Hook is configured. A provider such as Brevo or Resend has a free tier, but sending domains/senders may need verification and each provider has its own limits. Do not disable email confirmation as a workaround.

## Current challenge count

This build contains 30 curated starter challenges, not 826. Marketing copy in this build has been adjusted to avoid advertising challenges that are not actually included yet.
