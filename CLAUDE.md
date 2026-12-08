@AGENTS.md

# Sparkpath: start here

Sparkpath is a Code.org-style AI learning site: project-based lessons with a talking buddy (Sparky),
AI chat steps, coding-agent labs and a browser Game Studio.

## Where it lives
- GitHub: https://github.com/VedSoni-dev/sparkpath (branch `main`). Several Claude sessions work on it,
  each in its own clone, so pull before you start and push small commits.
- Vercel project `vedsoni-tamuedus-projects/sparkpath`, prod https://sparkpath-flax.vercel.app.
  Deploy with `vercel --prod --yes` only when the user asks. `/play` and `/studio` need sign-in on prod.
- Shared-key mode: when Vercel has `PUBLIK_API_KEY` set, that one key powers all AI and `src/proxy.ts` lets
  everyone into lessons and labs without signing in. It is meant to be temporary; remove the variable and
  redeploy to go back to Sign in with publik.
- Own key (for now): on `/signin` anyone can paste their own publik `pk_` key instead of signing in.
  `/api/publik/key` checks it with publik and keeps it in the sealed httpOnly cookie `sp_key`; `personKey()`
  falls back to it, so AI, sync and classes run on it, and the proxy lets that browser in. Sign out removes it.

## Stack
- Next.js 16.5 (App Router, Turbopack, cacheComponents), React 19.3, TypeScript. Read
  `node_modules/next/dist/docs/` before using a Next API you are unsure of (see AGENTS.md).
- Styling: the design system lives in `src/styles/` (base tokens, shell, site, lesson, labs, studio, kids),
  imported in that order from `app/layout.tsx`; `globals.css` only loads Tailwind v4 utilities. It follows
  the taste skill (Leonxlnx/taste-skill): warm neutral ground, near-black ink, one magenta accent
  (`--route`), Funnel Display / Funnel Sans / Geist Mono, a 4px spacing scale (`--s-1`..`--s-10`), soft
  radius, hairline borders, no violet, no gradient text, no glows, no emoji icons. Use the tokens in
  `src/styles/base.css` and the components in `src/components/ui/` instead of one-off styles.
- CodeMirror 6 for the studio editor.
- AI goes through the publik API, server-side only: `src/app/api/{chat,agent,studio,game-ai,image,check,publik}`.
- Dev: `npm run dev -- -p 3124`. With `PUBLIK_APP_TOKEN` empty the sign-in gate is off locally and AI
  replies are placeholder text.

## Where things are (under `src/`)
- Lessons: route `app/play/[course]/[lesson]/page.tsx`, player `components/LessonPlayer.tsx`, steps in
  `components/steps*.tsx`, `MakeStep.tsx`, `ProjectStep.tsx` (capstones), `BuildStep.tsx` (game builds),
  `Toolbox.tsx` (reading drawer), `ProjectFolder.tsx`. Step types in `lib/types.ts`.
  Content in `content/lessons` (`studio.ts`, server-only `full.ts`), `extras`, `deep`, `capstones`, `makes`.
- Buddy: `components/Sparky.tsx` (moods happy, wave, think, cheer, oops) and `components/Buddy.tsx`
  (Sparky plus a speech bubble that types out its line). `Coach` in `steps.tsx` uses it.
- Chatbot: `ChatStep` in `components/steps.tsx`, backed by `/api/chat`.
- Coding agent labs: `app/(site)/labs/[lab]/page.tsx`, `components/labs/` (AgentBuilder, AgentPanel,
  CodeLab, McpLab, OfficeSim, LabShell), APIs `/api/agent` and `/api/publik`.
- Game Studio: `app/studio/page.tsx`, `components/studio/Studio.tsx` and `CodeEditor.tsx`, APIs
  `/api/studio` and `/api/game-ai`. Missions open via `/studio?mission=1`.
- Site pages: `app/(site)/` (home `HomeClient.tsx`, learn, course pages `CourseUnits.tsx`, me, teach,
  parents, create). Nav: `TopNav.tsx`.

## Rules
- Never read `.env*` files. Never print a secret or put one on a command line (`pat_`, `pk_`, `pbt_`).
  Never commit a `pk_` key.
- Never import the publik module into a client component.
- Models: tier names (`publik-fast` etc.) or `vendor/model`, never a bare model name. Keep the user's
  own-key path working.
- Show usage as percentages only, never money.
- Teach product sense and taste, not syntax. Project-based, little lecturing.
- Lesson flow is a deliberate decision: brief, hands-on steps, make a piece, with the Toolbox drawer and
  the project folder feeding the capstones. Restyle freely, but keep that flow and the step/data shapes.
- Kids mode is `html[data-mode="kids"]`. Parents can turn off live chat and pictures; LessonPlayer and
  MakeStep respect that.
- Copy: no em dashes, no slop words (`npx tsx scripts/check-copy.ts`).
- Before shipping: `npx tsc --noEmit -p .`, `npx eslint src scripts`, `npm run build`, and the content
  checks in `scripts/` (validate-content, check-makes, check-capstones, check-copy, ...).
- Commit trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
