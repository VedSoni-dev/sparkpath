<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## publik API
- Base URL: https://publikhq.com/api/v1 (OpenAI Chat Completions, Responses, Anthropic Messages)
- Models: publik-fast, publik-balanced, publik-smart or a vendor/model name from GET /models; never a bare model name
- Sign in with publik: the publik module's gate runs at start-up, before the first screen; it also sends usage telemetry. The sign-in runs inside the app (embed_url), never in a browser
- Key: per-install `pk_` from POST /installs, stored at the publik credential path; env PUBLIK_API_KEY / PUBLIK_API_BASE_URL override
- App token: publik-app-token.txt (public by design, committed) or PUBLIK_APP_TOKEN
- 402: show error.message; Get a plan shows error.plan_embed_url (else error.embed_url) inside the app; error.top_up_url only for a command-line app or when neither is there
- Show use: GET /wallet used_percent or prepaid_remaining_percent, never money
- Never print or log a key
- Docs: https://publikhq.com/llms.txt, https://publikhq.com/developers, https://publikhq.com/skills/api.md

### In Sparkpath
- Module: `src/lib/server/publik.server.ts` (hosted web app). Gate: `src/proxy.ts` runs `ensureUser` before every page.
- Each browser's anonymous ID is the user ID; the module's record is a sealed httpOnly cookie (`src/lib/server/publik-session.ts`).
- Server env: `PUBLIK_APP_TOKEN`, `PUBLIK_INSTALL_SECRET` (never in a browser bundle).
- Live classes: `src/app/api/class/route.ts` keeps classes and members in a private Vercel Blob store (`BLOB_READ_WRITE_TOKEN`). Only SHA-256 hashes of the teacher's and members' keys are stored; the keys live in synced browser storage (`sparkpath:class`, `sparkpath:seats`).

## Lesson depth
A full lesson (built server-side in `src/content/lessons/full.ts`) is: goals, first card, deep-dive cards
(`src/content/deep/`), worked examples, activities, practice, recap. Check with `npx tsx scripts/check-deep.ts`,
`npx tsx scripts/check-extras.ts`, and see the thinnest lessons with `npx tsx scripts/audit-depth.ts 30`.
New lessons should have 150+ words of card teaching (kids: 50+) or a deep-dive entry.

## Game Studio

- `/studio` lives in `src/components/studio/` and `src/lib/studio/`. Templates are in `templates.ts`; `bundle.ts` turns files into one page for the sandboxed iframe (`sandbox="allow-scripts allow-pointer-lock"`, no same-origin).
- The iframe talks to the page only through `postMessage` with `{__studio:1}`: console, errors (line numbers corrected per file), saves, and `sparkpath.ai()` calls, which go to `/api/game-ai`. Exported games get a stub that rejects with "In-game AI only works inside Sparkpath Game Studio."
- The agent runs through `/api/studio` with the `code` model tier; its tools are list/read/write/edit/delete file and run_game. Delete always asks first.
- A lesson `build` step stores a mission (`sparkpath:studio-mission`) and opens `/studio?mission=1`. Keep checklists 2 to 6 items and prompts 1 to 4.
