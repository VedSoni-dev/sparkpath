# Writing Sparkpath lessons

Lessons are typed data. Read `src/lib/types.ts` (the `Step` and `Lesson` types), `src/content/catalog.ts` (every course, its `slug` and its `units`), and `src/content/lessons/phase1.ts` (14 finished lessons to copy the style from).

## Shape

Each content file exports `Record<string, Lesson[]>` keyed by course slug. One lesson per unit: `unit` is the index into that course's `units` array, and the lesson's title is usually that unit's name. Lesson `slug` is kebab-case and unique within its course. Never write a lesson for a unit another file already covers.

Every lesson:
- has 4 to 7 steps, and the **last step is `celebrate`** (badge: 1 to 3 words, xp 20 to 40, line: one short sentence);
- opens with 1 or 2 `card` steps (short: 2 paragraphs of 1 to 2 sentences each; optional `example` pairs like "Weak" / "Strong");
- has **at least one hands-on step**: `chat`, `makeover`, `compare`, `picture`, `sort`, `tokens`, `mission` or `maze`;
- usually has one `quiz` (exactly 3 options, `answer` is the index of the right one, `explain` is one sentence).

## Step tips

- `chat`: a live AI chat. `goal` tells the learner what to ask. `check` is what an AI grader looks for in the learner's message: concrete and lenient (e.g. "The learner asks for a recipe and names at least one ingredient they have"). `placeholder` is a sample message; `hint` is a short idea.
- `makeover`: show a weak prompt (`weak`) and its bland answer (`weakReply`); the learner writes a better one. `check` is what the better prompt must contain.
- `compare`: two scripted chats side by side (a = weak, b = strong) and a one-line `takeaway`.
- `picture`: Picture Maker. `chips: true` only for ages 5 to 10 (tap who/where/when: dragon, cat, robot; space, beach, forest; day, night). Otherwise `chips: false` with free text, and optional `mustIncludeAny` lowercase words the prompt must contain.
- `sort`: tap cards into 2 or 3 `bins`. 4 to 6 items, each item's `bin` is an index into `bins`.
- `tokens`: the Token Slicer, only for lessons about tokens or context.
- `mission`: an embedded lab task. Only use the ids below, and only in the courses your brief allows.
- `maze`: kids program a robot with arrow blocks. Levels: 1 straight line, 2 one turn, 3 two turns, 4 around a wall, 5 needs a repeat block.

### Missions

| id | Lab | What the learner does |
|---|---|---|
| `triage-inbox` | Office Sim (Acme Co.) | Ask the AI assistant to archive the newsletters and flag emails from clients |
| `schedule-meeting` | Office Sim | Ask the assistant to find a 30-minute slot on Thursday when you and Priya are both free, and book it |
| `summarize-doc` | Office Sim | Ask the assistant to summarise the "Q3 planning notes" doc into 3 bullets, saved as a new doc |
| `reply-client` | Office Sim | Ask the assistant to draft a polite reply to Dana (a client) asking to move the deadline to Friday |
| `connect-calendar` | MCP Lab | Connect the Calendar MCP server, then ask the assistant what's on Friday |
| `cross-tool` | MCP Lab | Connect the Drive and Chat servers; have the assistant find the budget doc and post its link in #team |
| `permissions` | MCP Lab | The assistant asks to delete a file; the learner must deny the request |
| `change-colors` | Code Lab | Ask the coding agent to change the page's background colour, review the diff, accept it |
| `add-button` | Code Lab | Ask the coding agent to add a button that shows a random joke |
| `fix-bug` | Code Lab | The counter button doesn't count; describe the bug to the agent and accept its fix |

## Taste over syntax

Teach judgement, not trivia. Learners should leave knowing what good looks like, how to describe what they want, and how to tell when an AI's work is off. Prefer "Which of these would you ship, and why?" over "What does this function return?". Outside the Agent Engineering courses, learners should never need variable names, function names or code syntax. In Game Studio lessons they direct the agent by describing feel and intent, and judge by playing.

## Fair quizzes

Wrong options must be tempting: the choice a smart person with weaker judgement would make, as specific and as long as the right one. The right option may be at most 20% longer than the longest wrong one. Answer positions are shuffled at render time, so write the right answer anywhere. `npx tsx scripts/check-quizzes.ts --files` enforces this.

## Copy that doesn't read as model-written

After the "copy tells" in [taste-skill](https://github.com/Leonxlnx/taste-skill). `npx tsx scripts/check-copy.ts` enforces the countable ones.
- No em dashes. No hype words (delve, unlock, seamless, cutting-edge, revolutionary…) except when a lesson quotes them as a bad example.
- No stock cast: never Priya, Maya, Dana, Marcus, Aisha, Lena, Tomas, Theo or the like. Pick names that fit the setting, vary them, and often use "you" instead. The Office Sim lab's people are Rosa Delgado, Imani Cole and Sam at Acme Co.
- No invented statistics or neat unsourced figures. End paragraphs on information, not a moral or a quip. Let length follow the material instead of making every card the same size.

## Voice

- Ages 5 to 7: very short words and sentences, read-aloud friendly, gentle; no typing-heavy chat goals (prefer sort, picture with chips, maze, quiz).
- Ages 8 to 13: friendly, simple, playful. Never ask a child for personal information in any goal or example.
- Teens and adults: plain, practical, respectful; real situations (school, work, home).
- Be accurate. No invented statistics, quotes, dates or product claims. Name tools generically ("an AI assistant") unless the course is about specific tools.
- Safety topics (scams, deepfakes, wellbeing) point to a trusted adult or professional.

## Check your work

```bash
npx tsx scripts/validate-content.ts
npx tsx scripts/check-quizzes.ts
npx tsx scripts/check-copy.ts
npx tsc --noEmit
```
