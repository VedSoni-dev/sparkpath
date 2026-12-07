# Sparkpath

Free, hands-on lessons on using AI: chatbots, image makers, agents, MCP and AI at work, for ages 5 to grown-up. Every lesson has something live to try, and everything runs in the browser. AI features run on [publik API](https://publikhq.com/developers).

Live: https://sparkpath-flax.vercel.app

## What's in it

- **108 courses, 522 lessons, every unit playable** across 12 subjects: Kids (Sprouts 5–7, Explorers 8–10, Makers 11–13, Teens), AI Fluency, AI at Work, Creative Studio, AI for Life, Educators and Parents, Builders, **Agent Engineering** (context, tools, loop engineering, graph engineering, memory, sandboxes, guardrails, multi-agent, evals and observability, computer use, protocols, production), How AI Works, AI and Society, **AI in Your Field** (finance, coding agents for Excel, accounting, data analysis, marketing, sales, consulting, product, law, healthcare, science, biotech, engineering, journalism, HR, operations, real estate, economics, startups, design and architecture), **Game Studio** (your first real game, a platformer built with an agent, AI-powered games, Game Studio Jr for kids).
- **Lesson widgets** (`src/components/steps.tsx`, `steps2.tsx`): cards, quizzes, live chat with an AI grader, side-by-side compare, Prompt Makeover, Picture Maker, sort games, Token Slicer, lab missions, a robot maze with a repeat block, **Agent Trace** (step through a real-looking agent run with "what happens next?" checks) and **Graph Runner** (an agent workflow drawn as nodes and edges; run inputs and watch the path, including parallel fan-out) in `src/components/steps3.tsx`.
- **Labs** (`src/components/labs/`), all on pretend data:
  - **Office Sim (Acme Co.):** inbox, calendar, docs and drafts, with an assistant that uses 11 tools.
  - **MCP Lab:** connect Calendar, Drive, Chat and Files servers, watch the protocol log, approve or deny risky calls.
  - **Code Lab:** a tiny web page with a sandboxed live preview and a coding agent whose edits arrive as diffs to accept or reject.
  - **Agent Builder:** pick a goal, tools and rules, then replay the agent's plan step by step and review what went wrong.
  - Ten missions (`src/content/missions.ts`) are embedded in lessons and checked against the lab's state.
- **Game Studio** (`/studio`): an in-browser game IDE. Pick a template (blank, dodge, platformer, shooter, AI character, AI trivia), edit HTML/CSS/JS in CodeMirror, run it in a sandboxed preview with a console and `// @tweak` sliders, and work with a coding agent that reads, edits and runs the files with diffs, checkpoints and undo. Games can call `sparkpath.ai()` for in-game AI (only inside the studio) and download as one HTML file. Lessons hand off missions to it with the `build` step.
- **Teachers** (`/teach`): class, join code, assignments, progress grid (sample learners are labelled), join link that carries the assigned courses.
- **Parents** (`/parents`): live chat and Picture Maker switches, a daily time limit, an age-band filter and a PIN.
- **Lesson creator** (`/create`): build a lesson, preview it in the real player, copy the JSON.
- **Certificates** on `/me` when every lesson in a course is done (print or save as PDF).

## Run it

```bash
npm install
cp .env.example .env.local   # add PUBLIK_API_KEY for real AI; leave it empty for practice mode
npm run dev
```

With no key, chat, grading, pictures and the lab assistants use scripted practice answers, so everything still works end to end.

## How the AI parts work

- `src/lib/server/publik.ts` calls publik's OpenAI-compatible API with tier models (`publik-fast`, `publik-balanced`), and turns `402` into a "Get a plan" link.
- `/api/chat` and `/api/check` power live chat and grading; `/api/image` makes pictures; `/api/agent` relays tool-calling turns for the labs. The labs' tools run in the browser on pretend data (`src/lib/agent.ts`).
- Kids' safety (`src/lib/server/safety.ts`): a locked kid-safe system prompt, personal-info redaction, a word list plus a model check before any kids' picture, and per-IP rate limits.

## Add lessons

See [CONTENT_GUIDE.md](CONTENT_GUIDE.md). Lessons are typed data in `src/content/lessons/`. Check them with:

```bash
npx tsx scripts/validate-content.ts          # everything
npx tsx scripts/check-file.ts <lesson file>  # one file, before wiring it into index.ts
npx tsc --noEmit
```

## Still to do

- publik listing: https://publikhq.com/sparkpath (in review until the first sign-in). Every page opens with Sign in with publik; each person's AI use runs on their own publik key.
- Decide how kids sign in: under-13s need parent-made accounts (COPPA) and shouldn't see plan offers.
- Move rate limits to Redis, and progress, classes and parent settings to real accounts.

## Launch

See [LAUNCH_CHECKLIST.md](LAUNCH_CHECKLIST.md) for what is done and what still needs the owner. Icons and the share card are built from one SVG with `node scripts/make-icons.mjs`.
