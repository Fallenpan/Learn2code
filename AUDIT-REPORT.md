# Codecraft Arena — launch hardening report

Audit date: 2026-12-30

## Changes in this pass

- Added conservative server-side allowlist validation for all 10 Python and 10 Lua starter challenges. The server no longer awards progress or ranked points solely because the browser reports expected stdout. The web server never executes arbitrary user code.
- Block-coding sequences continue to be checked against server-owned expected sequences.
- Added a global API request limiter and a Socket.IO handshake connection limiter.
- Restricted Socket.IO message size to 16 KB and disabled per-message compression.
- Added timeout bounds to Supabase user/profile lookup requests.
- Anti-cheat incident recording now requires a private server-to-function header equal to the Edge Function service-role secret; a normal browser user cannot directly inflate moderation flags.
- Added best-effort per-IP throttling to username login, in addition to Supabase Auth's own password verification limits.
- Explicitly revoked `anon` and `authenticated` table privileges on moderation event tables.
- Added built-in Node tests for all 20 accepted reference solutions, forged-output attempts, comments, payload/key exposure, and server security guards.

## Local verification

- `node --check server.js`: passed.
- `node --check public/app.js`: passed.
- `npm test`: 7/7 passed (the test suite uses Node built-ins; it does not launch the Express/Socket.IO server).
- `node_modules` dependencies were not installed in this environment, so the full HTTP/Socket.IO app was not launched.

## Live Supabase verification

- Project `Codecraft Arena` is `ACTIVE_HEALTHY` in Singapore region.
- Organization plan is Free.
- `codecraft-username-login` deployed and active, version 5; JWT verification remains disabled by design for pre-login requests. Source was checked after deployment: Unicode username validation and the best-effort IP limiter are present.
- `codecraft-moderation` remains active, version 3; JWT verification enabled.
- `codecraft-anticheat` deployed and active, version 4; JWT verification enabled and additionally requires the private server-to-function header. The bearer token parsing and internal-secret check were verified in deployed source.
- `profiles`, `public.moderation_events`, and `private.moderation_events` all have RLS enabled. `anon` and `authenticated` have no table grants on the moderation logs. `authenticated` has SELECT on profiles; previous checks confirmed own-row-only profile visibility and no player write privileges on role/owner/ban/flags/progress columns.
- Supabase security advisor still reports leaked-password protection disabled. Supabase documents this feature as Pro-plan-and-above, so it cannot be enabled while keeping this project on Free.
- Informational `rls_enabled_no_policy` findings on the moderation log tables are expected with no client privileges; do not add broad read policies just to silence the linter.

## Not production-verified / remaining blockers

- No real signup email was sent or confirmed. Supabase's built-in email provider currently sends only to project organization team addresses and has a 2-emails-per-hour project-wide limit. Public registration by arbitrary visitors requires custom SMTP or an Auth Send Email Hook. Do not disable email confirmation as a workaround.
- No real two-player match was run. The Node app has not been deployed to a WebSocket-capable host.
- No real external account was used for a DEV moderation test.
- Full public website integration with the existing Canva design is not deployed or verified. The Canva design was not modified.
- The validator is intentionally narrow and only accepts a documented safe subset of solutions for the 20 starter Python/Lua tasks. Other valid solution styles may be rejected until the validator is expanded. This is not a general Python/Lua sandbox.
- Full hosting deployment requires user-controlled hosting setup and a private `SUPABASE_SERVICE_ROLE_KEY` environment variable. Never place this key in Canva, the browser, a public repository, or this ZIP.
- Account-level MFA on Canva/GitHub/Supabase must be enabled by the account owner from each provider's security settings.
- No paid services were enabled, and no subscription change was made.
