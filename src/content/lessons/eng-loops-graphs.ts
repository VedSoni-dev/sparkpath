import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, trace, graph, cel, lesson } from "./_helpers";

export const ENG_LOOPS_GRAPHS: Record<string, Lesson[]> = {
  "loop-engineering": [
    lesson("anatomy-of-an-agent-loop", "Anatomy of an agent loop", 0, 9, [
      card(
        "The whole loop fits on one screen",
        [
          "An agent loop is small: send the conversation and tool definitions to the model, look at what comes back, and branch. If the reply contains tool calls, run them, append each result to the conversation, and call the model again. If it contains no tool call, that text is the answer and the loop ends.",
          "Everything else you build, budgets, retries, approvals, checkpoints, hangs off this skeleton. The model decides what to do. Your harness decides what is allowed, runs the tools, and keeps the record.",
        ],
        "think",
        [
          {
            label: "The core loop (pseudocode)",
            text: "messages = [system, user]\nwhile true:\n  reply = model(messages, tools)\n  messages.append(reply)\n  if no tool_calls in reply: return reply.text\n  for call in reply.tool_calls:\n    out = run_tool(call.name, call.args)\n    messages.append(tool_result(call.id, out))",
          },
        ],
      ),
      trace(
        "One full turn of the loop, slowed down",
        [
          ["user", "Why is the checkout test failing on main?"],
          ["call", `run_tests({"path": "tests/checkout.test.ts"})`, "The model did not answer yet. It asked for a tool. The harness runs it, not the model."],
          ["result", `FAIL: expected total 107.00, received 107.0000001 (tests/checkout.test.ts:42)`, "The output is appended as a tool_result linked to the call id, so the model knows which call it answers."],
          ["call", `read_file({"path": "src/cart/total.ts"})`],
          ["result", `const total = items.reduce((s, i) => s + i.price * i.qty, 0) * (1 + taxRate)`],
          ["think", "Floating point math on currency. The test compares exact numbers."],
          ["final", "The test fails because total.ts multiplies floats for money. Store cents as integers, or round to 2 decimals before comparing. Line 42 of the test shows the drift.", "No tool call in this reply, so the loop returns this text and stops."],
        ],
        {
          at: 6,
          question: "The model's next reply has text and no tool call. What should the loop do?",
          options: ["Return the text to the user and end the run", "Call the model again to double-check, just in case", "Re-run the tests to confirm before replying"],
          answer: 0,
          explain: "No tool call is the model's natural signal that it is done. Extra checks belong in the model's own process or a separate verifier step, not in a loop that ignores the stop signal.",
        },
      ),
      sort(
        "Who owns each job: the model or your harness?",
        ["The model decides", "Your harness code does"],
        [
          ["Choose which tool to call next", 0],
          ["Write the arguments for a tool call", 0],
          ["Actually execute the tool and enforce permissions", 1],
          ["Append the result to the conversation with the right call id", 1],
          ["Count turns and stop at the budget", 1],
          ["Judge from the results that the question is answered", 0],
        ],
        "The model proposes. The harness disposes. Anything that must always happen, like limits and permission checks, lives in code, not in the prompt.",
      ),
      quiz(
        "In one reply, the model asks for two independent tool calls: get_order and get_customer. What should the harness do?",
        [
            "Run both, in parallel if safe, and return both results before the next model call",
            "Run the first call, send its result, and let the model ask again for the second one",
            "Run only the first, as the model will ask for the second again if it matters",
        ],
        0,
        "Every tool call in a reply needs a matching result before the next model call. Running independent reads in parallel saves time.",
      ),
      cel("Loop Anatomist", 30, "You can now read any agent framework and spot the same ten lines underneath."),
    ]),

    lesson("stop-conditions-and-budgets", "Stop conditions and budgets", 1, 9, [
      card(
        "Every loop needs more than one way out",
        [
          "The natural stop is a reply with no tool call. But a confused model can keep calling tools forever, so you add hard stops in code: max turns, a token or cost budget, a wall-clock limit, and per-tool timeouts.",
          "A good stop is graceful. When a budget trips, return what was done, what was not, and why the run ended. A clear 'stopped at max_turns, here is the partial result' beats a crash or a silent hang.",
        ],
        "think",
      ),
      trace(
        "A research agent that starts going in circles",
        [
          ["user", "Find three peer-reviewed sources on sleep and memory in teenagers."],
          ["call", `web_search({"q": "sleep memory teenagers study"})`],
          ["result", "8 results: 2 journal articles, 6 blog posts"],
          ["call", `web_search({"q": "teenage sleep memory peer reviewed"})`],
          ["result", "8 results: the same 2 journal articles, 6 news stories"],
          ["guard", "Budget check: turn 11 of 12, 9 searches, last 4 searches returned no new sources.", "The harness tracks progress signals, not just a raw count. Repeated calls with no new results are a strong stall signal."],
          ["final", "Stopped early (reason: no progress). Found 2 of 3 sources: [A], [B]. Suggest searching a journal database directly for the third.", "Partial result plus the reason plus a next step. The user can act on this."],
        ],
        {
          at: 6,
          question: "Turn 11 of 12, and the last four searches found nothing new. What should the harness do?",
          options: ["End the run and return the 2 sources found, the stop reason, and a suggested next step", "Quietly raise the limit to 50 turns so it can keep trying", "Kill the process and return an empty error"],
          answer: 0,
          explain: "Budgets exist to bound waste. When one trips, hand back partial progress and an honest reason instead of either burning more money or throwing work away.",
        },
      ),
      sort(
        "Natural stop or hard stop?",
        ["Natural stop (the task logic)", "Hard stop (a limit in code)"],
        [
          ["The model replies with no tool call", 0],
          ["The done criteria in the prompt are met, for example tests pass", 0],
          ["Max 25 turns reached", 1],
          ["Token spend for this run passed its budget", 1],
          ["A single tool call ran longer than its 60 second timeout", 1],
        ],
        "Natural stops come from the task. Hard stops come from you, and they should hold no matter what the model says.",
      ),
      makeover(
        "This system prompt gives the agent no clear finish line. Rewrite it with done criteria the agent can check with its tools.",
        "Fix the bug in the payments module. Finish when you're done.",
        "Done! I updated calculateFee() to handle the edge case. Everything should work now.",
        "Defines done as something verifiable with a tool (for example a specific test command passing), says what to report at the end (changed files, test output), and says when to stop and ask instead of continuing (for example if a fix needs changes outside the module).",
        "Ask yourself: how would the agent prove it is done? Name the command it must run and the result it must see.",
      ),
      quiz(
        "Why set a timeout on each tool call when the run already has a total time budget?",
        [
            "Per-call timeouts make the model reason faster by shortening each step",
            "One hung call can eat the whole budget before the model can react",
            "The total budget only counts model time, so slow tools are never limited",
        ],
        1,
        "A per-call timeout turns a hang into an error the model can see and work around. The total budget is the backstop, not the first line.",
      ),
      cel("Budget Keeper", 35, "Your loops now end on purpose, not by accident."),
    ]),

    lesson("errors-as-feedback", "Errors as feedback", 2, 10, [
      card(
        "An error is just another observation",
        [
          "When a tool fails, do not crash the loop. Return the error to the model as the tool result, marked as an error, and let it adjust. Models are good at fixing a bad argument when the message says what was wrong.",
          "But not every error belongs to the model. Transient failures like timeouts and rate limits are retried by the harness with backoff. Fatal ones, like revoked credentials, stop the run. Only fixable mistakes go back to the model.",
        ],
        "think",
      ),
      compare(
        "Same mistake, two error messages",
        [
          "Vague error",
          `create_event({"start": "2026-13-01T10:00"}) returned: Error 400`,
          "Let me try again. create_event({\"start\": \"2026-13-01T10:00\"})... Error 400. Let me try once more with the same details.",
        ],
        [
          "Error that teaches",
          `create_event({"start": "2026-13-01T10:00"}) returned: Invalid 'start': month 13 does not exist. Use ISO 8601, e.g. 2026-12-01T10:00.`,
          "The month was wrong. The user said 'first of next month', which is 2027-01-01. Calling create_event({\"start\": \"2027-01-01T10:00\"}).",
        ],
        "Write tool errors for the model as the reader: which field, what was wrong, and an example of a valid value. A good error message is a free retry that actually works.",
      ),
      sort(
        "Who should handle each failure?",
        ["Harness retries with backoff", "Return to the model", "Stop and escalate"],
        [
          ["503 Service Unavailable from the search API", 0],
          ["429 Too Many Requests with retry-after: 5", 0],
          ["File not found: src/utlis/date.ts (typo in the path)", 1],
          ["Query returned 0 rows because of a wrong column filter", 1],
          ["Auth token revoked for the production database", 2],
          ["Permission denied: agent tried to write outside its sandbox", 2],
        ],
        "Transient: retry quietly. Fixable by the model: show it. Fatal or a policy boundary: stop and tell a human. Retrying a permission error just looks like an attack.",
      ),
      trace(
        "Spotting an infinite retry before it costs you",
        [
          ["user", "Create an invoice for Acme for the November hours."],
          ["call", `create_invoice({"customer_id": "acme", "month": "2026-11"})`],
          ["error", "422: customer_id must be a UUID", "Fine so far: a model-fixable error."],
          ["call", `create_invoice({"customer_id": "acme-corp", "month": "2026-11"})`],
          ["error", "422: customer_id must be a UUID"],
          ["call", `create_invoice({"customer_id": "ACME", "month": "2026-11"})`],
          ["guard", "Same tool, same error 3 times in a row. Injecting a hint instead of another retry.", "Track (tool, error) pairs. After N repeats, change something: add a hint, offer a lookup tool, or stop."],
          ["call", `find_customer({"name": "Acme"})`],
          ["result", `{"id": "7f3c9a2e-...", "name": "Acme Inc."}`, "The real fix was a missing step, not a better guess."],
        ],
        {
          at: 6,
          question: "The model has hit the same 422 three times with three guesses. What should the harness do now?",
          options: ["Retry the same call with exponential backoff", "Interrupt the pattern: return a hint like 'look up the customer id first' or stop the run", "Let it keep guessing until the turn budget runs out"],
          answer: 1,
          explain: "Backoff only helps transient errors. A repeated logic error means the model is missing information, so the harness should change the situation, not repeat it.",
        },
      ),
      quiz(
        "A create_payment call times out. You do not know if the payment went through. What makes a retry safe?",
        [
            "Reuse the same idempotency key so the provider returns the original if it exists",
            "Retry right away with the same request body, since an identical request is harmless",
            "Wait a short while, then retry with a fresh request so it is not treated as a duplicate",
        ],
        0,
        "Timeouts are ambiguous for writes. An idempotency key lets the server deduplicate, so a retry can never charge twice.",
      ),
      cel("Error Whisperer", 35, "Your agents now learn from failures instead of repeating them."),
    ]),

    lesson("plan-act-reflect", "Plan, act, reflect", 3, 10, [
      card(
        "Write the plan down where the loop can see it",
        [
          "For multi-step work, have the agent write a todo list first and keep it in state, often through a small tool like todo_write. Each item moves from pending to in progress to done as the run goes.",
          "Before finishing, the agent reflects: re-read the original request, compare it to the todo list, and verify claims with tools. 'Tests pass' should mean it ran the tests, not that it feels confident.",
        ],
        "think",
      ),
      trace(
        "A coding agent that almost finishes early",
        [
          ["user", "Add rate limiting to the /login endpoint and document the new limits in the README."],
          ["call", `todo_write([{"task": "Add limiter middleware", "status": "pending"}, {"task": "Apply to /login", "status": "pending"}, {"task": "Add tests", "status": "pending"}, {"task": "Update README", "status": "pending"}])`, "The plan lives in state, visible to the user and safe from being forgotten as context grows."],
          ["call", `edit_file({"path": "src/middleware/rateLimit.ts", ...})`],
          ["call", `run_command({"cmd": "npm test -- login"})`],
          ["result", "14 passed, 0 failed"],
          ["think", "Reflect: re-read the request. It asked for docs too. Todo shows 'Update README' still pending.", "This is the self-check. Without it, the agent would have declared victory at green tests."],
          ["call", `edit_file({"path": "README.md", ...})`],
          ["final", "Added rate limiting (5 attempts per minute per IP) to /login, with tests (14 passing). README has a new 'Rate limits' section. All 4 todos done."],
        ],
        {
          at: 5,
          question: "Tests are green. What should a well-built agent do before replying?",
          options: ["Reply 'Done' since the tests pass", "Re-read the request against its todo list and finish the README item", "Delete the todo list to save context"],
          answer: 1,
          explain: "Green tests prove one part works. The request had two parts. A short reflection step against the original ask catches the gap.",
        },
      ),
      compare(
        "Two endings for the same run",
        ["No self-check", "System prompt: 'Complete the task.'", "Done! Rate limiting is in place and all tests pass."],
        [
          "With a self-check",
          "System prompt: 'Before finishing, re-read the request, confirm every todo is done, run the tests, and list anything you could not do.'",
          "Done: limiter on /login, 14 tests passing, README updated. Not done: I did not add limits to /signup since it was not requested. Want me to?",
        ],
        "A self-check makes the final message honest and complete, and it surfaces what is left instead of hiding it.",
      ),
      chat(
        "Write the 'before you finish' section of a coding agent's system prompt. Make the agent verify, not just feel done.",
        "Tells the agent to re-read the original request, check every todo item is complete, verify with a tool (run tests, build or lint) rather than assume, and report honestly what was done and what was not or could not be done.",
        "Before you send your final reply, ...",
        "Think of three things: what was asked, what proves it works, and what to admit is missing.",
      ),
      quiz(
        "Why keep the plan in a tool or state field instead of just letting the model plan in its head?",
        [
            "Models cannot plan at all without a dedicated todo tool to write into",
            "It survives compaction, shows humans progress, and lets the harness check it",
            "It makes every model call cheaper because the plan is no longer repeated in context",
        ],
        1,
        "An explicit plan is durable and inspectable. That matters most in long runs, where early reasoning gets summarized away.",
      ),
      cel("Reflective Builder", 40, "Plan, act, then check your work. Your agents finish what they start."),
    ]),

    lesson("long-running-agents-and-checkpoints", "Long-running agents and checkpoints", 4, 11, [
      card(
        "Assume the run will be interrupted",
        [
          "Long runs hit walls: the context window fills, a worker restarts during a deploy, a laptop sleeps. If progress lives only in memory and the message list, it is gone.",
          "So persist state outside the model: the goal, the todo list, progress notes, artifacts, and a cursor of what is done. Checkpoint after every step that changes the world. When context gets long, compact: summarize old turns into a progress note and keep recent turns plus key decisions verbatim.",
        ],
        "think",
        [{ label: "A checkpoint file", text: `{"run_id": "mig-0412", "goal": "Migrate 200 files from moment to date-fns", "done": 120, "next": "src/reports/aging.ts", "notes": ["Keep UTC everywhere", "Skip generated/ folder"]}` }],
      ),
      trace(
        "A migration agent survives a crash",
        [
          ["user", "Migrate all 200 files from moment.js to date-fns. Keep behavior identical."],
          ["call", `edit_file({"path": "src/billing/dueDate.ts", ...})`],
          ["call", `save_checkpoint({"done": 120, "next": "src/reports/aging.ts"})`, "Checkpoint after each file. Cheap to write, priceless after a crash."],
          ["error", "Worker restarted (deploy). Process exited."],
          ["think", "New process. Load checkpoint mig-0412: 120 of 200 done, next is src/reports/aging.ts.", "The model does not remember anything. The checkpoint does."],
          ["call", `edit_file({"path": "src/reports/aging.ts", ...})`],
          ["guard", "Context at 80% of window. Compacting: summarized turns 1 to 140 into a progress note, kept goal, todo list, decisions and last 10 turns.", "Compaction keeps the run going without dropping the facts that steer it."],
          ["final", "Migrated 200 of 200 files. 3 files used locale formatting and need a human look: listed in MIGRATION.md."],
        ],
        {
          at: 4,
          question: "The worker restarts after file 120. What should the new process do?",
          options: ["Start again from file 1 to be safe", "Load the checkpoint and continue from file 121", "Ask the model which files it remembers doing"],
          answer: 1,
          explain: "The checkpoint is the source of truth. Restarting wastes work and can double-apply edits. The model's memory does not survive a restart at all.",
        },
      ),
      sort(
        "When compacting context, what happens to each item?",
        ["Keep it verbatim", "Summarize it", "Drop it"],
        [
          ["The original goal and the user's constraints", 0],
          ["The current todo list and decisions with their reasons", 0],
          ["Which files were changed in the first 100 turns", 1],
          ["How the agent found the right config file after some searching", 1],
          ["A 4,000-line test log from a run that was later fixed", 2],
          ["Search results that led nowhere", 2],
        ],
        "Keep what steers the run, summarize what explains the history, drop raw output whose lesson is already captured.",
      ),
      quiz(
        "The agent crashed right after calling send_report_email, before the checkpoint saved. On resume, what prevents a duplicate email?",
        [
            "Lower the model temperature so it decides not to resend the same report again",
            "Checkpoint after every single tool call, so a crash can never land in between",
            "Log the intent with an idempotency key before sending, and check it on resume",
        ],
        2,
        "Crashes land between 'did it' and 'wrote down that I did it'. Make side effects idempotent or checkable so a resume can tell the difference.",
      ),
      cel("Checkpoint Champ", 40, "Your agents can now run for hours and pick up right where they left off."),
    ]),

    lesson("humans-in-the-loop", "Humans in the loop", 5, 10, [
      card(
        "Three ways a human joins the loop",
        [
          "Approval gates pause the run before risky actions, like deleting data, sending messages or spending money. The gate is enforced in code by tool policy, not by asking the model to be careful.",
          "Interrupts let a person stop or redirect a run mid-flight. Escalation is the agent itself asking for help when it is stuck, unsure, or the request conflicts with a rule. A good request tells the human exactly what will happen and how to undo it.",
        ],
        "think",
      ),
      trace(
        "Cleaning up branches with an approval gate",
        [
          ["user", "Clean up stale branches in the web repo."],
          ["call", `list_branches({"repo": "web", "merged": true, "older_than_days": 90})`],
          ["result", "14 branches, including release/2026-q4 and hotfix-login"],
          ["guard", "delete_branch is marked requires_approval. Pausing run and saving state.", "Policy lives in the tool registry. The model cannot talk its way past it."],
          ["human", "Approved 12 of 14. Keep release/2026-q4 and hotfix-login, we still deploy from those."],
          ["call", `delete_branch({"repo": "web", "names": ["feat/old-nav", "..."], "count": 12})`, "The agent acts on exactly what was approved, not the original 14."],
          ["final", "Deleted 12 merged branches older than 90 days. Kept 2 at your request. Deleted branches can be restored from the reflog for 30 days."],
        ],
        {
          at: 3,
          question: "The agent is about to delete 14 branches. What should the harness do?",
          options: ["Delete them, the user asked for a cleanup", "Pause, show the exact list and how to undo it, and wait for an explicit yes", "Delete half now and ask about the rest later"],
          answer: 1,
          explain: "'Clean up' is not approval for a specific destructive list. Show the concrete action and wait. The human caught two branches the agent would have broken.",
        },
      ),
      sort(
        "How should the agent handle each action?",
        ["Run automatically", "Ask for approval first", "Escalate: stop and ask for guidance"],
        [
          ["Read application logs", 0],
          ["Run the test suite in a sandbox", 0],
          ["Send an email to a customer", 1],
          ["Issue a refund", 1],
          ["The user's request conflicts with the data retention policy", 2],
          ["Two tries at a fix failed and the cause is still unclear", 2],
        ],
        "Reads and sandboxed work run freely. Irreversible or outward-facing actions need a yes. Conflicts and dead ends need a human's judgment, not another guess.",
      ),
      makeover(
        "This instruction produces approval requests nobody can judge. Rewrite it so the agent asks well.",
        "Ask the user before doing anything dangerous.",
        "May I proceed with the next step?",
        "Requires the approval request to state the exact action and its arguments (what, which items, how many), why it is needed, what could go wrong and whether it can be undone, and to wait for an explicit yes before acting. Bonus: offer a safer alternative.",
        "Picture a busy on-call engineer reading it on a phone. What do they need to say yes or no in five seconds?",
      ),
      quiz(
        "A user hits Stop while the agent is midway through a multi-file edit. What is the right behavior?",
        [
            "Kill the process immediately and discard state so nothing half-finished is kept",
            "Safely finish or cancel the current call, save state, note the interruption, and wait",
            "Ignore the Stop until the whole multi-file edit is done, then show the user the result",
        ],
        1,
        "Interrupts should be safe and resumable. The model needs to see that it was stopped, so the next instruction lands in the right context.",
      ),
      cel("Trusted Teammate", 40, "Your agents know when to act, when to ask, and when to stop."),
    ]),
  ],

  "graph-engineering": [
    lesson("workflows-vs-agents", "Workflows vs agents", 0, 9, [
      card(
        "Who decides the next step?",
        [
          "In a workflow, your code decides the path: a fixed graph of steps, some of which call a model. In an agent, the model decides the path at run time by picking tools in a loop.",
          "If you can draw the steps on a whiteboard before you see the input, use a workflow. It is cheaper, easier to test, and fails in predictable places. Save free loops for tasks where the path truly depends on what the agent discovers. Many real systems are graphs with a few agent nodes inside.",
        ],
        "think",
      ),
      sort(
        "Fixed workflow or agent loop?",
        ["Fixed workflow", "Agent loop"],
        [
          ["Extract fields from an invoice, validate them, post to the ledger", 0],
          ["Nightly report: query metrics, chart them, email the team", 0],
          ["Translate a doc, check it against a glossary, format it", 0],
          ["Debug a flaky test in an unfamiliar codebase", 1],
          ["Answer a research question across sources you cannot list in advance", 1],
        ],
        "Known steps in a known order: workflow. Steps that depend on what you find along the way: agent.",
      ),
      graph(
        "An invoice workflow: the model fills in boxes, code draws the lines",
        [
          ["in", "Invoice PDF", "start", 0, 1],
          ["extract", "Extract fields", "llm", 1, 1],
          ["validate", "Validate totals", "guard", 2, 1],
          ["review", "Human review", "human", 3, 2],
          ["post", "Post to ledger", "tool", 4, 1],
          ["out", "Done", "end", 5, 1],
        ],
        [
          ["in", "extract"],
          ["extract", "validate"],
          ["validate", "post", "ok"],
          ["validate", "review", "mismatch"],
          ["review", "post", "fixed"],
          ["post", "out"],
        ],
        [
          {
            label: "Clean invoice",
            path: ["in", "extract", "validate", "post", "out"],
            state: ["file=inv-881.pdf", "vendor=Northwind, lines=4, total=1,240.00", "sum(lines)=1,240.00, matches total", "ledger_entry=LE-5521", "status=posted"],
            result: "Posted with one model call. Same path every time, easy to test.",
          },
          {
            label: "Totals do not add up",
            path: ["in", "extract", "validate", "review", "post", "out"],
            state: ["file=inv-882.pdf", "total=980.00, lines sum to 890.00", "mismatch=90.00, route to review", "reviewer fixed a misread line: 180.00", "ledger_entry=LE-5522", "status=posted, reviewed_by=dana"],
            result: "The validator caught a misread number. A human fixed it before money moved.",
          },
        ],
        "Click a run to watch the input flow through. Notice the model never picks the next step.",
      ),
      quiz(
        "Your workflow keeps growing new branches for cases you could not predict, and the router is now a wall of if-statements. What does that suggest?",
        [
            "The router needs a bigger model so it can handle every new case in one place",
            "You should add more branches until every unusual case has its own path",
            "That part of the task may need an agent node that can decide its own steps",
        ],
        2,
        "When you cannot enumerate the paths ahead of time, let a model choose them, inside a bounded node with its own budget.",
      ),
      cel("Path Picker", 30, "You know when to draw the graph and when to let the agent drive."),
    ]),

    lesson("nodes-edges-and-state", "Nodes, edges and state", 1, 10, [
      card(
        "A graph is functions passing one shared object",
        [
          "State is a typed object every node can read. A node is a function: it reads state and returns a partial update. Edges say which node runs next, either always or based on a condition over state.",
          "Reducers decide how updates merge. Most fields overwrite. Lists like messages or docs usually append. Counters add. Pick the wrong reducer and parallel nodes silently erase each other's work.",
        ],
        "think",
        [{ label: "State schema", text: "type State = {\n  question: string        // overwrite\n  query: string           // overwrite\n  docs: Doc[]             // append\n  attempts: number        // add\n  answer?: string         // overwrite\n}" }],
      ),
      graph(
        "A retrieval Q&A graph with a quality check",
        [
          ["in", "Question", "start", 0, 1],
          ["rewrite", "Rewrite query", "llm", 1, 1],
          ["retrieve", "Retrieve docs", "tool", 2, 1],
          ["grade", "Grade relevance", "guard", 3, 1],
          ["answer", "Write answer", "llm", 4, 1],
          ["out", "Answer", "end", 5, 1],
          ["nodocs", "Say I don't know", "llm", 4, 2],
        ],
        [
          ["in", "rewrite"],
          ["rewrite", "retrieve"],
          ["retrieve", "grade"],
          ["grade", "answer", "relevant"],
          ["grade", "rewrite", "weak, attempts<2"],
          ["grade", "nodocs", "weak, attempts=2"],
          ["answer", "out"],
          ["nodocs", "out"],
        ],
        [
          {
            label: "Good docs on the first try",
            path: ["in", "rewrite", "retrieve", "grade", "answer", "out"],
            state: ["question='What is our parental leave policy?'", "query='parental leave policy HR handbook', attempts=1", "docs += [hr-handbook#4, benefits-faq#2]", "2 of 2 docs relevant", "answer set, cites hr-handbook#4", "returned answer with 1 citation"],
            result: "One pass. The append reducer collected the docs, the grade edge sent it to the writer.",
          },
          {
            label: "Weak docs, one retry",
            path: ["in", "rewrite", "retrieve", "grade", "rewrite", "retrieve", "grade", "answer", "out"],
            state: ["question='Can I expense a standing desk?'", "query='standing desk', attempts=1", "docs += [office-tour#1]", "0 of 1 relevant, attempts<2", "query='ergonomic equipment reimbursement policy', attempts=2", "docs += [expenses-policy#7]", "1 of 2 relevant", "answer set, cites expenses-policy#7", "returned answer with 1 citation"],
            result: "The conditional edge looped back once with a better query, then moved on.",
          },
          {
            label: "Nothing relevant exists",
            path: ["in", "rewrite", "retrieve", "grade", "rewrite", "retrieve", "grade", "nodocs", "out"],
            state: ["question='What is the CEO's favorite color?'", "query='CEO favorite color', attempts=1", "docs += []", "0 relevant, attempts<2", "query='CEO biography profile', attempts=2", "docs += [leadership-page#1]", "0 relevant, attempts=2", "answer='I couldn't find this in our docs.'", "returned honest no-answer"],
            result: "The attempts counter in state guaranteed an exit instead of an endless search.",
          },
        ],
        "Each run shows how state changes at every node. Watch the attempts counter.",
      ),
      quiz(
        "Two parallel nodes both return { docs: [...] }. The docs field uses a plain overwrite reducer. What happens?",
        [
            "The graph merges both lists, since each node returned a list of docs",
            "Whichever node finishes last wins, and the other node's docs are lost",
            "The first node to finish is kept, and the later result is dropped to protect it",
        ],
        1,
        "Overwrite means last write wins. For fields that parallel branches contribute to, use an append (or merge-by-key) reducer.",
      ),
      sort(
        "What belongs in graph state?",
        ["Put it in state", "Keep it out of state"],
        [
          ["The user's question", 0],
          ["Retrieved document ids and snippets", 0],
          ["The attempts counter", 0],
          ["An API key", 1],
          ["A live database connection object", 1],
        ],
        "State gets checkpointed and logged, so keep it serializable and secret-free. Pass credentials and clients through config or context instead.",
      ),
      cel("State Shaper", 35, "Typed state and the right reducers: the backbone of every reliable graph."),
    ]),

    lesson("routing-and-branches", "Routing and branches", 2, 10, [
      card(
        "Routers turn one input into the right path",
        [
          "A router node classifies the input and a conditional edge maps each label to a branch. Use cheap rules first (an order id regex, a keyword) and a model classifier for the rest, with structured output limited to a fixed set of labels.",
          "Always include an 'unclear' label and a fallback branch, usually a human or a clarifying question. A router that must pick a branch will confidently pick a wrong one.",
        ],
        "think",
      ),
      graph(
        "A support router with three very different paths",
        [
          ["in", "Ticket", "start", 0, 1],
          ["route", "Classify intent", "router", 1, 1],
          ["policy", "Refund policy", "guard", 2, 0],
          ["triage", "Bug triage", "llm", 2, 1],
          ["human", "Human agent", "human", 2, 2],
          ["refund", "Issue refund", "tool", 3, 0],
          ["issue", "File issue", "tool", 3, 1],
          ["reply", "Draft reply", "llm", 4, 1],
          ["out", "Send", "end", 5, 1],
        ],
        [
          ["in", "route"],
          ["route", "policy", "refund"],
          ["route", "triage", "bug"],
          ["route", "human", "unclear"],
          ["policy", "refund", "within limit"],
          ["policy", "human", "over limit"],
          ["refund", "reply"],
          ["triage", "issue"],
          ["issue", "reply"],
          ["human", "reply"],
          ["reply", "out"],
        ],
        [
          {
            label: "Small refund",
            path: ["in", "route", "policy", "refund", "reply", "out"],
            state: ["text='Charged twice for order 4471'", "intent=refund, confidence=high", "amount=29.00 under auto limit", "refund_id=rf_9012", "reply cites rf_9012 and 5 to 10 day timeline", "sent"],
            result: "Fully automated, with the policy guard checking the amount before any money moved.",
          },
          {
            label: "Bug report",
            path: ["in", "route", "triage", "issue", "reply", "out"],
            state: ["text='Export button does nothing on Safari'", "intent=bug", "severity=medium, area=export, browser=Safari", "issue=WEB-2210", "reply thanks user, links WEB-2210", "sent"],
            result: "Same entry point, totally different tools. Neither branch knows the other exists.",
          },
          {
            label: "Large refund goes to a person",
            path: ["in", "route", "policy", "human", "reply", "out"],
            state: ["text='Cancel my annual plan and refund the year'", "intent=refund", "amount=1,188.00 over auto limit", "agent Sam approved a prorated refund", "reply explains prorated amount", "sent"],
            result: "The router got the intent right, and the guard still sent it to a human. Routing and policy are separate jobs.",
          },
        ],
        "Run all three and compare which nodes light up.",
      ),
      makeover(
        "This router prompt returns prose your code cannot branch on. Rewrite it so the output drives a conditional edge.",
        "Classify this support ticket.",
        "This looks like a frustrated customer who was charged twice, though it could also be a bug in the billing system. I'd suggest looking into both.",
        "Gives a fixed set of labels (for example refund, bug, account, unclear), a one-line definition or example for each, asks for output as JSON with just the label (optionally a confidence), and says to use unclear rather than guess when it does not fit.",
        "Your code will do a switch on the output. What exact shape does it need?",
      ),
      quiz(
        "Why is it worth adding a few rule-based checks before the model classifier?",
        [
            "Obvious cases route instantly and cheaply, leaving the model only the ambiguous ones",
            "Rules are more accurate than a model on every kind of input, so the model is optional",
            "Models cannot classify text reliably, so rules should make the final call",
        ],
        0,
        "Layered routing is faster, cheaper and easier to debug. Rules for the obvious, a model for the fuzzy, a human for the unclear.",
      ),
      cel("Route Master", 35, "Your graphs now send every input down the path it deserves."),
    ]),

    lesson("fan-out-and-fan-in", "Fan-out and fan-in", 3, 11, [
      card(
        "Split independent work, then join it carefully",
        [
          "Fan-out sends independent work down parallel branches: a fixed set (security review, style review, tests) or a dynamic map over a list (one branch per file or document). Fan-in is the join: wait for the branches, then merge results with a reducer.",
          "The hard parts are at the join. Decide up front: wait for all or for a quorum, what to do on timeout, how to retry a single failed branch, and how to keep merged output in a stable order. Cap concurrency so you do not trip rate limits.",
        ],
        "think",
      ),
      graph(
        "Parallel pull request review",
        [
          ["in", "Pull request", "start", 0, 1],
          ["split", "Fan out", "router", 1, 1],
          ["sec", "Security review", "llm", 2, 0],
          ["style", "Review each file", "llm", 2, 1],
          ["tests", "Run tests", "tool", 2, 2],
          ["join", "Join results", "state", 3, 1],
          ["sum", "Rank and summarize", "llm", 4, 1],
          ["out", "Post review", "end", 5, 1],
        ],
        [
          ["in", "split"],
          ["split", "sec"],
          ["split", "style"],
          ["split", "tests"],
          ["sec", "join"],
          ["style", "join"],
          ["tests", "join"],
          ["join", "sum"],
          ["sum", "out"],
        ],
        [
          {
            label: "Fixed fan-out: three reviews",
            path: ["in", "split", "sec+style+tests", "join", "sum", "out"],
            state: ["pr=#812, 14 files changed", "3 branches started in parallel", "security: SQL string concat in orders.ts:88 · style: 7 notes · tests: pass", "3 of 3 branches done, findings=9", "deduped to 6, ranked: 1 high, 5 low", "posted 6 comments, high first"],
            result: "All three branches ran at the same time. The join waited for every one before ranking.",
          },
          {
            label: "Follow the per-file map",
            path: ["in", "split", "style", "join", "sum", "out"],
            state: ["pr=#813, 40 files changed", "map: 40 file reviews, max 5 at a time", "38 ok, 2 hit 429, retried only those 2", "40 of 40 done, results sorted by file path", "merged duplicates across files", "posted 11 comments"],
            result: "Dynamic fan-out with a concurrency cap. Only the failed items were retried, not the whole batch.",
          },
          {
            label: "A branch times out",
            path: ["in", "split", "sec+style+tests", "join", "sum", "out"],
            state: ["pr=#814", "3 branches started", "security and style done; tests still running at the 10 min branch timeout", "joined 2 of 3, tests=unknown", "summary says 'tests did not finish, re-run before merging'", "posted review with a warning"],
            result: "The join used a timeout and was honest about the missing branch instead of waiting forever or hiding it.",
          },
        ],
        "Watch the branches light up together, then meet at the join. The per-file run follows the map branch on its own.",
      ),
      trace(
        "Map-reduce over 30 customer interviews",
        [
          ["user", "Summarize the top themes across these 30 interview transcripts."],
          ["think", "Transcripts are independent. Map: summarize each one. Reduce: cluster themes across the summaries."],
          ["call", `map(summarize_transcript, items=30, max_concurrency=6)`, "A concurrency cap protects your rate limits and your bill."],
          ["result", "27 summaries ok, 3 failed: 429 Too Many Requests"],
          ["call", `retry(summarize_transcript, items=[t07, t19, t23], backoff="exponential")`],
          ["result", "30 of 30 summaries ok"],
          ["call", `reduce(cluster_themes, inputs=30 summaries)`, "The reduce step sees short summaries, not 30 full transcripts, so it fits comfortably in context."],
          ["final", "Top themes: onboarding confusion (18 of 30), export limits (11), pricing clarity (7). Quotes attached per theme."],
        ],
        {
          at: 4,
          question: "27 of 30 map branches succeeded and 3 hit rate limits. What should the join do?",
          options: ["Retry only the 3 failed items with backoff, then reduce", "Rerun all 30 to be safe", "Reduce over the 27 and say nothing about the missing 3"],
          answer: 0,
          explain: "Retry the failures, not the successes. If they still fail, reduce anyway but report the gap, because silent partial results skew the themes.",
        },
      ),
      quiz(
        "Parallel branches finish in random order. How do you keep the merged output stable between runs?",
        [
            "Add a short delay to the slower branches so they tend to finish in the same order",
            "Tag each result with its item id and sort by id in the reducer",
            "Keep results in arrival order, since the model can cope with any order",
        ],
        1,
        "Deterministic joins make outputs diffable and tests reliable, without giving up the speed of parallel work.",
      ),
      cel("Fan-out Fanatic", 40, "Parallel work, careful joins. Your graphs are fast and honest."),
    ]),

    lesson("loops-with-exits", "Loops with exits", 4, 10, [
      card(
        "Evaluator-optimizer: draft, judge, revise, stop",
        [
          "One node generates, another evaluates against a rubric or a real check like tests, and the feedback flows back for a revision. It is a loop in the graph, so it must have exits: pass, max iterations, no improvement, or budget spent.",
          "When the loop hits its limit, return the best attempt so far with a clear flag, not just the last one. The last draft is not always the best draft.",
        ],
        "think",
      ),
      graph(
        "A fix-and-test loop that always ends",
        [
          ["in", "Failing test", "start", 0, 1],
          ["draft", "Draft patch", "llm", 1, 1],
          ["test", "Run tests", "tool", 2, 1],
          ["eval", "Evaluate", "guard", 3, 1],
          ["ship", "Open PR", "end", 4, 0],
          ["flag", "Escalate best", "human", 4, 2],
        ],
        [
          ["in", "draft"],
          ["draft", "test"],
          ["test", "eval"],
          ["eval", "ship", "pass"],
          ["eval", "draft", "fail, tries<3"],
          ["eval", "flag", "fail, tries=3"],
        ],
        [
          {
            label: "Passes first try",
            path: ["in", "draft", "test", "eval", "ship"],
            state: ["test=parseDate handles leap years", "patch v1, tries=1", "42 passed, 0 failed", "pass", "PR #915 opened"],
            result: "Exit by passing. One trip around the graph.",
          },
          {
            label: "Fixed on the second try",
            path: ["in", "draft", "test", "eval", "draft", "test", "eval", "ship"],
            state: ["test=currency rounding", "patch v1, tries=1", "41 passed, 1 failed: rounds 0.005 down", "fail, feedback='use banker's rounding? spec says half up'", "patch v2 uses half-up, tries=2", "42 passed", "pass", "PR #916 opened"],
            result: "Specific feedback from the evaluator made the second draft better, not just different.",
          },
          {
            label: "Three strikes",
            path: ["in", "draft", "test", "eval", "draft", "test", "eval", "draft", "test", "eval", "flag"],
            state: ["test=timezone DST edge", "patch v1, tries=1", "3 failed", "fail, best=v1 (3 failing)", "patch v2, tries=2", "1 failed", "fail, best=v2 (1 failing)", "patch v3, tries=3", "2 failed", "tries=3, exit with best=v2", "engineer gets v2 + test output + 3 attempt notes"],
            result: "The loop stopped at its cap and handed over v2, the best attempt, not v3, the latest one.",
          },
        ],
        "The arrow from Evaluate back to Draft is the loop. Count the trips in each run.",
      ),
      compare(
        "Two evaluator prompts",
        [
          "Vague judge",
          "Is this product description good? Give feedback.",
          "It's pretty good! Maybe make it a bit more engaging.",
        ],
        [
          "Rubric judge",
          "Score this description 1 to 5 on each: mentions all 3 key specs, under 80 words, no claims missing from the spec sheet. Return JSON with scores, pass (all 4 or more), and one concrete fix per failing item.",
          `{"specs": 3, "length": 5, "accuracy": 5, "pass": false, "fixes": ["Battery life is missing. Add: 'up to 12 hours'."]}`,
        ],
        "The loop can only exit on 'pass' if pass is defined. A rubric with a structured verdict gives a clear exit and feedback the generator can act on.",
      ),
      quiz(
        "Scores across iterations go 3, 4, 4, 4. Max iterations is 8. What is a sensible exit rule here?",
        [
            "Keep going until all 8 iterations are used, in case the score jumps later",
            "Stop at the first score of 4 and return it, since it matches the best so far",
            "Stop when the score has not improved for 2 rounds and return the best version",
        ],
        2,
        "A plateau means more loops cost money without progress. Add a no-improvement exit alongside the hard cap.",
      ),
      cel("Loop Closer", 40, "Every loop you build now has a door out."),
    ]),

    lesson("durable-resumable-runs", "Durable, resumable runs", 5, 12, [
      card(
        "Make the graph outlive the process",
        [
          "Durable execution means a run survives crashes, deploys and long waits. The engine saves state after each node, keyed by a run or thread id. On restart it loads the last checkpoint and continues. Failed nodes retry under a policy. A human interrupt pauses the run, possibly for days, and resumes it with their input.",
          "LangGraph does this with checkpointers and interrupts. Temporal does it by recording an event history and replaying workflow code, with model and tool calls running as retried activities. Either way, one rule follows: a node may run more than once, so side effects must be idempotent.",
        ],
        "think",
      ),
      graph(
        "An expense approval that can wait, crash and resume",
        [
          ["in", "Expense claim", "start", 0, 1],
          ["extract", "Read receipt", "llm", 1, 1],
          ["policy", "Policy check", "guard", 2, 1],
          ["approve", "Manager approval", "human", 3, 2],
          ["pay", "Reimburse", "tool", 4, 1],
          ["notify", "Notify employee", "tool", 5, 1],
          ["out", "Closed", "end", 5, 2],
        ],
        [
          ["in", "extract"],
          ["extract", "policy"],
          ["policy", "pay", "under limit"],
          ["policy", "approve", "over limit"],
          ["approve", "pay", "approved"],
          ["approve", "out", "rejected"],
          ["pay", "notify"],
          ["notify", "out"],
        ],
        [
          {
            label: "Small claim, straight through",
            path: ["in", "extract", "policy", "pay", "notify", "out"],
            state: ["run_id=exp-301, checkpoint 1", "amount=42.50, category=meals, checkpoint 2", "under limit, checkpoint 3", "payout_id=po_771 (idempotency key exp-301-pay), checkpoint 4", "email sent, checkpoint 5", "status=closed"],
            result: "Five checkpoints, one per node. Any crash would resume from the last one.",
          },
          {
            label: "Over limit: pause for two days",
            path: ["in", "extract", "policy", "approve", "pay", "notify", "out"],
            state: ["run_id=exp-302", "amount=1,450.00, category=travel", "over limit, route to manager", "interrupt: run paused and saved. No worker held. 2 days later manager approves, run resumes from checkpoint", "payout_id=po_802", "email sent", "status=closed"],
            result: "The run waited two days without a process sitting idle. The approval resumed it exactly where it paused.",
          },
          {
            label: "Crash mid-payment",
            path: ["in", "extract", "policy", "pay", "notify", "out"],
            state: ["run_id=exp-303", "amount=88.00", "under limit, checkpoint 3", "worker crashed during pay. Resumed from checkpoint 3, pay re-ran with the same key exp-303-pay, provider returned existing po_815", "email sent once", "status=closed"],
            result: "The pay node ran twice but the employee was paid once. Idempotency keys turn retries from risky into routine.",
          },
        ],
        "Watch the third run closely: the same node runs twice, and that is fine.",
      ),
      sort(
        "Can this node simply re-run after a crash?",
        ["Safe to re-run as is", "Needs an idempotency key or an 'already done?' check"],
        [
          ["Read and parse the receipt PDF", 0],
          ["Classify the expense category with a model", 0],
          ["Compute the total from line items", 0],
          ["Send money to the employee", 1],
          ["Email the employee", 1],
          ["Create a ticket in the finance tracker", 1],
        ],
        "Reads and pure computations are safe to repeat. Anything that changes the outside world needs a key or a check, because durable engines retry by design.",
      ),
      quiz(
        "In a Temporal-style workflow, where does the model call belong?",
        [
            "In an activity, so its result is recorded and replay reuses it instead of calling again",
            "In the workflow code itself, since a model call is just another function call",
            "In workflow code with a retry, so replay re-asks the model and confirms the same answer",
        ],
        0,
        "Workflow code is replayed and must be deterministic. Model calls are not, so they run as activities whose results get recorded.",
      ),
      trace(
        "Resuming an interrupted run",
        [
          ["user", "Submit expense claim exp-302 for 1,450.00 (conference travel)."],
          ["call", `policy_check({"amount": 1450, "category": "travel"})`],
          ["result", `{"auto_approve": false, "reason": "over 500.00 limit"}`],
          ["human", "Run interrupted: waiting for manager approval. State saved to checkpoint exp-302/3.", "Nothing runs while waiting. The checkpoint is the run."],
          ["human", "Manager (2 days later): approved."],
          ["think", "Load checkpoint exp-302/3. Next node: pay. Resume input: approved=true."],
          ["call", `reimburse({"claim": "exp-302", "amount": 1450, "idempotency_key": "exp-302-pay"})`],
          ["final", "Claim exp-302 reimbursed (po_802). Employee notified."],
        ],
        {
          at: 5,
          question: "The approval arrives two days later on a different server. What should that server do?",
          options: ["Load checkpoint exp-302/3 and resume at the pay node with approved=true", "Re-run the whole graph from the start", "Ask the model to recall what it was doing"],
          answer: 0,
          explain: "Resume is keyed by run id. Any worker can pick it up, because all the state lives in the checkpoint, not in memory.",
        },
      ),
      cel("Durable Designer", 45, "Your graphs now survive crashes, deploys and very slow managers."),
    ]),
  ],
};
