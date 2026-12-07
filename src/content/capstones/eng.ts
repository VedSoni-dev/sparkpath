import type { Capstone } from "@/lib/types";

export const CAP_ENG: Record<string, Capstone> = {
  "context-engineering": {
    name: "a context budget and assembly plan",
    kind: "project",
    hook: "Leave with a one-document plan that says exactly what goes into your agent's context window, in what order, at what cost.",
    goals: [
      "Account for every token the model sees on a typical turn",
      "Decide what to stuff, what to retrieve and what to compact",
      "Order the prompt so the stable prefix caches",
    ],
    brief: [
      "You'll write the context plan for one real agent. Running example: a support agent that can look up orders and issue refunds up to $50. Swap in your own agent in the first stage and keep it for all five.",
      "The plan has a token budget table, a retrieval policy, a compaction rule and a prompt layout ordered for caching. Every number is one you could check against a real request log.",
      "Good looks like this: someone on your team could open the plan, build the prompt assembler from it, and predict the cost of a typical turn within 20 percent.",
    ],
    bar: [
      { label: "Weak plan line", text: "\"We include the relevant docs and recent conversation.\"" },
      { label: "Strong plan line", text: "\"System prompt 900 tokens, fixed. Tool schemas 1,800, fixed. Top 3 policy chunks, max 1,500. Last 6 turns verbatim, older turns summarized to 400. Reserve 1,000 for the reply.\"" },
    ],
    stages: [
      {
        title: "What the model sees",
        goal: "Write the agent's job in two lines, then list every piece of text that lands in its context on one typical turn.",
        why: "You cannot budget what you have not listed. Most teams are surprised by how much of the window is tool schemas and old turns, not the user's question.",
        prompts: [
          "My agent: [what it does, e.g. a support agent that can issue refunds up to $50]. List every kind of content that could be in its context window on a typical turn (system prompt, tool schemas, retrieved docs, history, tool results) and give a rough token estimate for each.",
          "Here is a real request I send to my agent: [paste]. Break it into labeled sections and estimate tokens per section.",
        ],
        checklist: [
          "Every section of a real request is on my list, including tool schemas",
          "Each section has a token estimate I could verify in a log",
          "The two biggest sections are marked",
        ],
        placeholder: "Agent: refund support bot, max $50.\nSystem prompt ~900 | Tool schemas ~1,800 | History ~3,500 | Retrieved ~2,000 | Reply reserve 1,000",
      },
      {
        title: "The token budget",
        goal: "Set a hard limit per section so the total fits your window with room to spare, and say what gets cut first when over.",
        why: "A budget is a decision about priority. Without a cut order, the framework truncates whatever happens to be at the end, usually the user's actual question.",
        prompts: [
          "Window: [size]. Sections: [paste list with estimates]. Write a budget table with a max per section, a reserve for the reply, and the order sections are cut when we run over.",
          "Review this budget for a silent failure: [paste]. What gets truncated first in practice, and is that the right thing to lose?",
        ],
        checklist: [
          "The table adds up to less than the window, with a reserve for the reply",
          "The cut order protects the user's latest message and the system prompt",
          "Each limit has a one-line reason",
        ],
      },
      {
        title: "Retrieve, don't stuff",
        goal: "Decide which knowledge is always in context and which is fetched just in time, with the query, the top-k and a relevance cutoff.",
        why: "Stuffing the whole policy manual costs tokens every turn and buries the one clause that matters. Retrieval costs a round trip but keeps the signal high.",
        prompts: [
          "My agent needs this knowledge: [list, e.g. refund policy, shipping rules, order data]. Split it into always-in-context (small, stable) versus retrieved on demand, and for the retrieved part specify the query, top-k, chunk size and a minimum relevance score.",
          "Which of these items is a candidate for just-in-time retrieval and why: [paste]?",
        ],
        checklist: [
          "Always-in-context items are small and rarely change",
          "Each retrieved source has a query, a top-k and a cutoff",
          "I said what the agent does when retrieval returns nothing good",
        ],
      },
      {
        title: "Compaction rule",
        goal: "Write the rule for when history gets summarized, what the summary must keep, and what it may drop.",
        why: "Summaries lose facts silently. Naming what must survive (order ID, amount approved, user's goal) is what keeps a long session correct.",
        prompts: [
          "Write a compaction rule for my agent: trigger when history passes [N] tokens, keep the last [N] turns verbatim, summarize the rest. List the facts a summary must always preserve for [my agent's job], and write the summarizer prompt.",
          "Here is a summary my agent produced: [paste] from this history: [paste]. What facts were lost that would cause a wrong action later?",
        ],
        checklist: [
          "The trigger is a number, not a feeling",
          "The must-keep list names the exact fields my agent acts on",
          "I tested the summarizer on one real long history",
        ],
      },
      {
        title: "Cache-friendly layout",
        goal: "Order the final prompt from most stable to most volatile, mark the cache breakpoints, and estimate the cost of a typical turn.",
        why: "Caching only works on an unchanged prefix. One timestamp at the top of the system prompt can turn every turn into a full-price miss.",
        prompts: [
          "Lay out my prompt in cache-friendly order: [paste sections]. Put stable content first, volatile content last, mark where cache breakpoints go, and flag anything (dates, user names, IDs) that would break the prefix.",
          "Given my budget [paste] and a cached-read price of [x] versus [y] uncached per million tokens, estimate cost per turn with and without caching.",
        ],
        checklist: [
          "Nothing volatile appears before a cache breakpoint",
          "The cost estimate shows a cached and an uncached number",
          "Someone could build the assembler from this layout alone",
        ],
      },
    ],
    rubric: [
      "Every token in a typical request is accounted for in the plan.",
      "The plan says what is lost first when space runs out, and that choice is deliberate.",
      "A teammate could implement the prompt assembler from it without asking you.",
    ],
    recap: [
      "A context window is a budget with a priority order, not a bucket.",
      "Retrieve what is big and occasional; keep what is small and constant.",
      "Stable-first ordering is what makes caching pay off.",
    ],
    tryIt: "Log one real request from your agent this week and compare its section sizes to your budget table. Fix the biggest gap.",
    badge: "Context Budgeter",
  },

  "tool-design-for-agents": {
    name: "an agent tool spec sheet",
    kind: "project",
    hook: "Leave with a spec sheet for your agent's tools: names, descriptions, schemas and error messages a model can actually use.",
    goals: [
      "Name and describe tools so a model picks the right one",
      "Write schemas and errors that let the model fix its own mistakes",
      "Make write actions safe to retry and keep the tool count small",
    ],
    brief: [
      "You'll write the spec for the tool set of one agent. Running example: a support agent with tools to look up an order, issue a refund up to $50, and escalate to a human. Replace it with your own agent.",
      "Each tool gets a name, a description, a parameter schema, success output and error messages. The sheet ends with safety rules (limits, idempotency) and a plan for when the tool list grows.",
      "Good looks like this: a model reading only the tool description would call it correctly, and a failed call tells it exactly what to change.",
    ],
    bar: [
      { label: "Weak tool", text: "\"refund: processes a refund. Params: id, amt.\"" },
      { label: "Strong tool", text: "\"issue_refund: Refund a delivered order, up to 50 USD. Use only after get_order shows status delivered. Params: order_id (string, like ORD-1042), amount_usd (number, 0.01 to 50.00), idempotency_key (string).\"" },
    ],
    stages: [
      {
        title: "Tools as an interface",
        goal: "List the 3 to 6 actions your agent needs, each as one verb plus object, and say what the model gets back.",
        why: "A tool is an API whose caller is a model with no docs and no memory of your codebase. Design the interface around the task, not around your internal functions.",
        prompts: [
          "My agent: [job, e.g. support agent that can issue refunds up to $50]. Propose 3 to 6 tools, each named verb_object, with one line on what it does and what it returns. Merge tools that are always called together.",
          "These are my existing internal functions: [paste]. Which should become agent tools, which should be merged, and which should stay hidden?",
        ],
        checklist: [
          "Each tool name is verb_object and reads clearly without the description",
          "No two tools could plausibly do the same job",
          "Outputs return what the model needs next, not raw database rows",
        ],
        placeholder: "get_order(order_id) -> status, items, total, delivered_at\nissue_refund(...) -> refund_id, new_balance",
      },
      {
        title: "Descriptions and schemas",
        goal: "Write each tool's description (when to use it, when not to) and its parameter schema with types, ranges and one example value.",
        why: "The description is the model's only instruction manual. Say what the tool is for, what must be true first, and what to use instead.",
        prompts: [
          "Write a tool description and parameter schema for [tool name]. The description should say when to use it, when not to, and what must be true first. Every parameter needs a type, constraints and an example value. Tool purpose: [paste].",
          "Here is my tool description: [paste]. Pretend you have never seen my codebase. What call would you make for the request [user request], and what would confuse you?",
        ],
        checklist: [
          "A model reading only the description would call it correctly",
          "Every parameter has a type, a range or format, and an example",
          "Each description names the nearest similar tool and when to choose the other",
        ],
      },
      {
        title: "Errors the model can fix",
        goal: "For each tool, write three realistic error messages that say what went wrong and exactly what to try next.",
        why: "A bare 400 makes the model guess or give up. An error that names the bad field and the allowed range gets fixed on the next call.",
        prompts: [
          "For tool [name] with schema [paste], write 3 likely failures (bad input, precondition not met, upstream down). For each write the error text the model sees: what went wrong, the offending value, and the exact next step.",
          "Rewrite these error messages so a model can recover without a human: [paste].",
        ],
        checklist: [
          "Each error names the field or condition that failed",
          "Each error says what to do next, in plain words",
          "Errors never leak internal stack traces or secrets",
        ],
        placeholder: "amount_usd 75 exceeds the 50.00 limit. Refund 50.00 or call escalate_to_human with the order_id.",
      },
      {
        title: "Safety and idempotency",
        goal: "Mark each tool read or write, set hard limits in code, and make every write safe to retry.",
        why: "Models retry. A refund tool without an idempotency key will pay twice on a timeout. Limits belong in the tool, not in the prompt.",
        prompts: [
          "For my tools [paste], classify each as read or write. For each write, specify an idempotency key rule, a hard limit enforced in code (not the prompt), and what gets logged. Example: refunds max 50 USD, one per order.",
          "What happens in my design if the model calls [write tool] twice with the same arguments after a timeout? Fix any double-effect.",
        ],
        checklist: [
          "Every write tool has an idempotency rule I can explain in one sentence",
          "Limits are enforced by the tool, not requested of the model",
          "I know what happens on a duplicate call",
        ],
      },
      {
        title: "When the list grows",
        goal: "Set a ceiling on tools loaded at once and write the plan for searching and loading the rest on demand.",
        why: "Every tool schema costs tokens and adds a chance to pick wrong. Past a dozen or so, selection accuracy drops, so load by need.",
        prompts: [
          "My agent may grow to [N] tools: [list groups]. Propose a tool-search plan: which 3 to 5 tools are always loaded, how the rest are grouped and found by a search_tools tool, and how the model learns what was loaded.",
          "Estimate the token cost of my full tool list [paste] versus the always-loaded set plus search.",
        ],
        checklist: [
          "I named a maximum number of tools in context at once",
          "The always-loaded set covers the most common requests",
          "Loading a tool is itself a defined, logged step",
        ],
      },
    ],
    rubric: [
      "A model reading only the tool description would call it correctly.",
      "Every error message tells the model what to try next.",
      "No write tool can double-charge, double-send or exceed its limit on a retry.",
    ],
    recap: [
      "Tools are interfaces for a model: clear names, honest descriptions, tight schemas.",
      "Good errors are instructions for the next attempt.",
      "Limits and idempotency live in code, and the tool list stays small.",
    ],
    tryIt: "Give your spec sheet to a colleague or another model with no context and ask what call it would make for three real requests. Fix every wrong guess.",
    badge: "Tool Spec Author",
  },

  "loop-engineering": {
    name: "an agent loop design doc",
    kind: "project",
    hook: "Leave with a loop design that says when your agent stops, what it may spend, how it fails and when a human steps in.",
    goals: [
      "Define the loop's steps, stop conditions and budgets",
      "Turn errors into feedback and add plan and reflect steps",
      "Add checkpoints and human approval where the risk is",
    ],
    brief: [
      "You'll design the control loop for one long-running agent. Running example: a research agent that gathers sources on a question and writes a cited brief in up to 20 steps. Swap in your own agent.",
      "The doc covers the loop skeleton, hard stops and budgets, error handling, planning, checkpoints for long runs, and the approval points for humans. Each rule has a number or a named condition.",
      "Good looks like this: you can predict the worst-case cost of one run, and a stuck agent stops itself instead of burning money.",
    ],
    bar: [
      { label: "Weak stop rule", text: "\"The agent stops when it is done.\"" },
      { label: "Strong stop rule", text: "\"Stop on final answer, or after 20 steps, or 60 seconds wall time, or 40k output tokens, or 3 identical tool calls in a row. On any limit: return the best partial result and say which limit hit.\"" },
    ],
    stages: [
      {
        title: "Anatomy of the loop",
        goal: "Write the loop as numbered steps: what goes in, what the model decides, what runs, what gets appended.",
        why: "Every agent is the same cycle. Writing it plainly shows you where state lives and where something can go wrong.",
        prompts: [
          "My agent: [job, e.g. research agent writing a cited brief]. Write its loop as pseudocode steps: build context, call model, parse the decision (tool call or final answer), run the tool, append the result, repeat. Name the state kept between steps.",
          "Here is my agent's loop code or description: [paste]. Where does state live and which step has no error handling?",
        ],
        checklist: [
          "I can point to where each piece of state is stored",
          "The loop has exactly one way to finish normally",
          "Every step says what is appended to the history",
        ],
        placeholder: "1. Build context 2. Model decides 3. If final answer, return 4. Else run tool 5. Append result 6. Check limits, loop",
      },
      {
        title: "Stop conditions and budgets",
        goal: "Set hard limits on steps, time, tokens and money, plus a repeat detector, and say what the agent returns when each fires.",
        why: "A loop without a ceiling is an open credit line. The limit that saves you is the one you set before the first run.",
        prompts: [
          "Set stop conditions for my agent [job]. Give a max steps, max wall time, max tokens, max cost in dollars, and a rule to detect repeated identical calls. For each, say what the agent returns when it fires.",
          "Compute the worst-case cost of one run if each step uses [N] input and [N] output tokens at [price]. Is my budget realistic?",
        ],
        checklist: [
          "Every limit is a number I can read in a config file",
          "Hitting a limit returns a useful partial result, not a crash",
          "I can state the worst-case cost of one run",
        ],
      },
      {
        title: "Errors, plan and reflect",
        goal: "Define how tool errors are fed back, when the agent re-plans, and when it must reflect before acting.",
        why: "A model that sees the error text can usually fix it. One that sees silence repeats itself. Reflection costs a step but catches the wrong turn early.",
        prompts: [
          "For my agent [job], write the error-handling rules: which errors go back to the model as text, which retry automatically, which abort the run. Then add a plan step at the start and a reflect step every [N] steps with the prompts for each.",
          "Here is a trace where my agent got stuck: [paste]. Which rule would have caught it and where?",
        ],
        checklist: [
          "Each error type has one rule: feed back, retry or abort",
          "The plan is written down before the first tool call",
          "The reflect step asks a specific question, not just think again",
        ],
      },
      {
        title: "Checkpoints for long runs",
        goal: "Decide what to save after each step so a crashed or paused run resumes from where it stopped, not from zero.",
        why: "Long runs hit timeouts and deploys. A checkpoint turns a crash from lost work into a short delay.",
        prompts: [
          "Design checkpointing for my agent [job]: what state to save after each step (history, plan, budget used, tool results), where, and how a resumed run avoids repeating side effects like [email sent / refund issued].",
          "What breaks if my run resumes after a deploy and the tool results in the checkpoint are 2 hours old?",
        ],
        checklist: [
          "The saved state is enough to resume without asking the model to remember",
          "Resuming never repeats a write action",
          "I decided how old a checkpoint can be before it is discarded",
        ],
      },
      {
        title: "Humans in the loop",
        goal: "List the actions that need approval, what the human sees when asked, and what happens on no answer.",
        why: "Approvals only work if the human can decide in ten seconds. Show the action, the evidence and the default, and never let silence mean yes.",
        prompts: [
          "For my agent [job], list which actions need human approval (by risk, amount or irreversibility). For each, write the approval message the human sees: the proposed action, the evidence, and approve or reject buttons. State what happens on timeout.",
          "Review my approval points: [paste]. Which approvals are too frequent and will be rubber-stamped, and which risky action has none?",
        ],
        checklist: [
          "Every irreversible action has an approval or a hard limit",
          "The approval message carries enough evidence to decide quickly",
          "A timeout means no, and the run continues safely",
        ],
      },
    ],
    rubric: [
      "A stuck agent stops itself, and I know exactly which limit would catch it.",
      "I can state the worst-case cost and duration of one run.",
      "No risky action happens without a limit or a human decision.",
    ],
    recap: [
      "An agent is a loop with state, so write the loop down and cap it.",
      "Errors, plans and reflection are what keep a long run on course.",
      "Checkpoints and approvals make long runs survivable and safe.",
    ],
    tryIt: "Run your agent on a task designed to fail, such as a missing file or an impossible question. Check that the right stop condition fires.",
    badge: "Loop Designer",
  },

  "graph-engineering": {
    name: "an agent workflow graph spec",
    kind: "project",
    hook: "Leave with a graph spec of nodes, edges, state and routing that you could hand to a team and have built.",
    goals: [
      "Decide which parts need a workflow and which need an agent",
      "Define nodes, state, routes, fan-out and bounded loops",
      "Make the run durable so it can pause and resume",
    ],
    brief: [
      "You'll spec one multi-step system as a graph. Running example: an insurance claim processor that extracts claim details, checks policy, scores fraud risk in parallel, and drafts a decision. Swap in your own pipeline.",
      "The spec lists each node with inputs and outputs, a state schema, routing rules, a parallel section, loops with exit conditions, and a plan for durable, resumable runs.",
      "Good looks like this: you can draw it on a whiteboard, trace one case through it, and say what state exists at each node.",
    ],
    bar: [
      { label: "Weak spec", text: "\"The agent figures out the steps and calls the right tools.\"" },
      { label: "Strong spec", text: "\"extract -> policy_check -> (fraud_score | damage_estimate in parallel) -> merge -> route: auto_approve if score < 0.2 and amount < 500, else human_review. Max 2 retries on extract.\"" },
    ],
    stages: [
      {
        title: "Workflow or agent",
        goal: "Break your task into steps and mark each as fixed (code decides) or open (model decides), with a reason.",
        why: "If the steps are known, a workflow is cheaper, faster and easier to test. Give the model freedom only where the path truly varies.",
        prompts: [
          "My system: [job, e.g. insurance claim processing]. List its steps. For each, say whether the order is fixed (workflow node) or open-ended (agent node) and why. Default to fixed unless the path really varies.",
          "Challenge my split: [paste]. Which agent node could be a plain workflow step, and which fixed step actually needs judgment?",
        ],
        checklist: [
          "Each open-ended node has a reason the path cannot be fixed",
          "Most of my graph is fixed steps",
          "I can say what each node costs and how long it takes",
        ],
      },
      {
        title: "Nodes, edges and state",
        goal: "Define each node's input and output and the single state object that flows through the graph.",
        why: "State is the contract between nodes. When it is vague, every node reads and writes things nobody else expects.",
        prompts: [
          "Write a state schema for [my system] as a typed object with field names, types and which node writes each field. Then list each node with the fields it reads and the fields it writes.",
          "Check this state design for fields written by two nodes or read before they are written: [paste].",
        ],
        checklist: [
          "Every state field has exactly one node that writes it",
          "A node's inputs are named fields, not the whole history",
          "I traced one example case through the state by hand",
        ],
        placeholder: "State: claim_id, text, fields{...}, policy_ok, fraud_score, decision\nextract reads text, writes fields",
      },
      {
        title: "Routing and branches",
        goal: "Write the routing rules as explicit conditions on state, with a default branch for anything unexpected.",
        why: "Routing is where cost and risk are decided. Explicit rules on state are testable; a vague model choice is not.",
        prompts: [
          "Write routing rules for my graph [paste nodes]. Each rule is a condition on state (with thresholds) and a target node. Include a default branch for unexpected values and say whether a rule uses code or a small model classifier.",
          "Which of my routes would send a risky case down the cheap path, and how do I close that gap?",
        ],
        checklist: [
          "Every route is a condition I could test with a unit test",
          "There is a default branch and it fails safe",
          "Thresholds are numbers with a reason",
        ],
      },
      {
        title: "Fan-out and bounded loops",
        goal: "Mark the steps that run in parallel and how results merge, then add any retry loop with a hard exit.",
        why: "Parallel nodes cut latency but need a merge rule. Loops without a counter are infinite loops waiting for a bad day.",
        prompts: [
          "In my graph [paste], which independent nodes can fan out in parallel? Specify the merge step, what happens if one branch fails, and a timeout. Then add one retry loop with a max count and an exit to a fallback node.",
          "What state conflicts could happen when my parallel nodes finish out of order?",
        ],
        checklist: [
          "Parallel nodes truly share no dependency",
          "The merge step says what to do when one branch fails or times out",
          "Every loop has a counter and a defined exit",
        ],
      },
      {
        title: "Durable, resumable runs",
        goal: "Decide where the run checkpoints, how it pauses for a human, and how a resumed run avoids repeating side effects.",
        why: "Real runs last minutes or days and hit deploys, timeouts and approvals. Durable state turns those from failures into pauses.",
        prompts: [
          "Add durability to my graph [paste]: where to checkpoint state, how to pause at a human review node for up to [time], how to resume with the same state, and how to make side-effect nodes safe to replay with idempotency keys.",
          "What happens in my design if the run dies halfway through the parallel step?",
        ],
        checklist: [
          "I can say which node a crashed run resumes from",
          "Side-effect nodes are safe to replay",
          "The human review pause has a timeout and a default",
        ],
      },
    ],
    rubric: [
      "Someone could draw the graph from my spec and trace a real case through it.",
      "Only the steps that need judgment are open-ended.",
      "A crash or a pause never loses work or repeats a side effect.",
    ],
    recap: [
      "Use a workflow when the steps are known, an agent when they are not.",
      "Typed state and explicit routes make a graph testable.",
      "Bounded loops and checkpoints make it safe to run for real.",
    ],
    tryIt: "Pick one real past case, trace it through your graph on paper, and note every place the spec was vague.",
    badge: "Graph Architect",
  },

  "agent-memory": {
    name: "an agent memory design",
    kind: "project",
    hook: "Leave with a memory design that says what your agent remembers, where it stores it, how it recalls it and what it forgets.",
    goals: [
      "Separate short-term context from long-term memory",
      "Design memory files and retrieval with clear write rules",
      "Set forgetting and privacy rules before memory grows",
    ],
    brief: [
      "You'll design the memory layer for one agent. Running example: a coding assistant that should remember a team's conventions and past decisions across sessions. Swap in your own agent.",
      "The doc covers what stays in the window, what goes in a notes file, what goes into a searchable store, and what gets deleted. Each item has an example entry.",
      "Good looks like this: a new session starts knowing the right ten things and none of the wrong ones.",
    ],
    bar: [
      { label: "Weak memory rule", text: "\"Remember everything the user says.\"" },
      { label: "Strong memory rule", text: "\"Save durable preferences and decisions only, one line each, with a date and source. Never save secrets or one-off task details. Review monthly; expire unconfirmed items after 90 days.\"" },
    ],
    stages: [
      {
        title: "Short-term vs long-term",
        goal: "List what your agent must know for one task versus across many sessions, and mark where each lives.",
        why: "Putting everything in long-term memory pollutes future sessions. Putting everything in the window forgets tomorrow.",
        prompts: [
          "My agent: [job, e.g. coding assistant for a team]. List 8 things it might need to know. Mark each as task-only (window), session-spanning (notes file) or permanent (searchable store), with a reason.",
          "Which of these would be harmful if remembered across sessions: [paste]?",
        ],
        checklist: [
          "Each item is placed in exactly one tier",
          "I listed at least two things that must never be remembered",
          "The reason for each placement is one sentence",
        ],
      },
      {
        title: "Memory files and notes",
        goal: "Design the notes file: its sections, entry format and the rule for when the agent may write to it.",
        why: "A plain file the agent reads at start is the cheapest, most inspectable memory. Its value depends entirely on keeping entries short and true.",
        prompts: [
          "Design a memory notes file for [my agent]: section headings, an entry format (one line, date, source), a size cap in tokens, and rules for when the agent may add, edit or ask before writing. Include 6 sample entries.",
          "Rewrite these raw notes into clean memory entries: [paste]. Drop anything that is task-specific or stale.",
        ],
        checklist: [
          "Each sample entry is one line and would still be true next month",
          "There is a size cap so the file cannot swallow the context",
          "A person can read and correct the file by hand",
        ],
        placeholder: "- 2026-11-03 (user): Tests use vitest, not jest.",
      },
      {
        title: "Retrieval memory",
        goal: "Specify what goes into the searchable store, how it is chunked and tagged, and how recall is triggered and ranked.",
        why: "A store is only useful if the right item surfaces at the right time. Tags, recency and a relevance cutoff matter more than the database you pick.",
        prompts: [
          "Design a retrieval memory for [my agent]: what gets stored (past decisions, resolved issues), the record format with tags and timestamps, when recall is triggered, top-k, and how recency and relevance are combined.",
          "Give 5 test queries for my memory design [paste] and say which stored items should and should not come back for each.",
        ],
        checklist: [
          "Each record has a date and a source I can trace",
          "Recall is triggered by a defined event, not on every turn",
          "I wrote test queries with expected results",
        ],
      },
      {
        title: "What to forget",
        goal: "Write the forgetting policy: expiry, contradiction handling, user deletion and what must never be stored.",
        why: "Memory that never forgets goes stale, contradicts itself and becomes a privacy risk. Forgetting is a feature you design, not a bug.",
        prompts: [
          "Write a forgetting policy for [my agent]: expiry by type, what happens when a new fact contradicts an old one, how a user views and deletes memories, and a list of data never stored (secrets, personal data).",
          "Audit my memory design [paste] for privacy and staleness risks. What would go wrong after six months?",
        ],
        checklist: [
          "Every memory type has an expiry or a review rule",
          "A user can see and delete what is remembered about them",
          "Secrets and sensitive data are explicitly excluded",
        ],
      },
    ],
    rubric: [
      "A new session would start knowing the right things and none of the wrong ones.",
      "Every stored item is traceable to a source and a date.",
      "A user can see, correct and delete what the agent remembers.",
    ],
    recap: [
      "Tier memory by lifespan: window, notes file, searchable store.",
      "Write rules matter more than storage choice.",
      "A forgetting policy keeps memory true and safe.",
    ],
    tryIt: "Start a fresh session with only your notes file and ask the agent five questions about past decisions. Fix every wrong answer in the file.",
    badge: "Memory Designer",
  },

  "agent-sandboxes": {
    name: "a sandbox and permission policy",
    kind: "project",
    hook: "Leave with a written sandbox policy that says what your agent can touch, reach and see, and how you would prove it.",
    goals: [
      "Choose the right isolation level for your agent's risk",
      "Write filesystem, network and secret rules as an allowlist",
      "Test the policy against hostile behavior",
    ],
    brief: [
      "You'll write the sandbox policy for one agent that runs code. Running example: an agent that runs Python to analyze a user's uploaded CSV and can also fetch one public API. Swap in your own agent.",
      "The policy covers threat model, isolation choice, filesystem and network rules, secrets handling, and for browser or computer-use agents, extra limits. Each rule is a line someone could verify with a test.",
      "Good looks like this: you can say what the worst thing a compromised agent can do, and it is boring.",
    ],
    bar: [
      { label: "Weak rule", text: "\"The agent runs in a container with limited access.\"" },
      { label: "Strong rule", text: "\"Runs in a microVM with no network except api.example.com:443. Read-write only /work (500 MB). No host mounts. Process killed after 60 s or 512 MB RAM. No credentials in the environment.\"" },
    ],
    stages: [
      {
        title: "Threat model",
        goal: "List what your agent can do, what it could be tricked into doing, and the worst realistic outcome.",
        why: "Isolation costs speed and money. You size it to the damage, so write the damage down first.",
        prompts: [
          "My agent: [job, e.g. runs Python on uploaded CSVs]. List what it can do, three ways a malicious input (a file, a web page, a prompt) could make it do harm, and the worst realistic outcome for each. Rank them.",
          "What does my agent have access to that it does not need for its job: [list]?",
        ],
        checklist: [
          "I named at least three concrete attack paths, not just hackers",
          "The worst outcome is stated as damage (data leaked, money spent)",
          "I listed access the agent has but does not need",
        ],
      },
      {
        title: "Isolation choice",
        goal: "Pick container, VM or microVM, set CPU, memory, disk and time limits, and justify the choice against your threat model.",
        why: "Containers share the host kernel, microVMs do not. Untrusted code from strangers deserves stronger walls than your own tested scripts.",
        prompts: [
          "Given this threat model [paste], recommend container, VM or microVM for my agent and justify it. Specify CPU, memory, disk, process count and wall-time limits, and whether the sandbox is fresh per run or reused.",
          "What would I lose in startup time and cost by moving from container to microVM for [my workload]?",
        ],
        checklist: [
          "The isolation level matches the worst case I wrote",
          "Every resource limit is a number",
          "I decided whether sandboxes are fresh per task or reused, and why",
        ],
      },
      {
        title: "Files and network rules",
        goal: "Write the filesystem and network policy as allowlists: what paths, what hosts, what ports, and what is denied by default.",
        why: "Deny by default. A list of what is allowed is short and testable; a list of what is blocked is never complete.",
        prompts: [
          "Write an allowlist policy for my agent [job]: readable paths, writable paths with size caps, outbound hosts and ports, DNS rules, and everything else denied. Add a table of rule, reason and how to test it.",
          "Find the gap in this policy: [paste]. How could the agent move data out or reach something internal?",
        ],
        checklist: [
          "Everything not listed is denied",
          "Each rule has a test I could run in a minute",
          "Internal and metadata addresses are explicitly blocked",
        ],
        placeholder: "Write: /work only, 500 MB. Network: api.example.com:443 only. Metadata IP blocked.",
      },
      {
        title: "Secrets the agent never sees",
        goal: "Describe how the agent uses credentials without holding them: a proxy, scoped tokens and a log of every use.",
        why: "If the key is in the sandbox, a prompt injection can read and send it. Keep the key outside and let a broker attach it to approved calls.",
        prompts: [
          "Design secret handling for my agent [job] so the model and sandbox never see raw credentials: a proxy or broker that attaches tokens, scoped per task, short-lived, with an audit log. List which secrets exist and the scope of each.",
          "How could my agent leak a secret even though it never sees the key (logs, error messages, tool output)? Fix each.",
        ],
        checklist: [
          "No credential exists in the sandbox environment or files",
          "Each token has the narrowest scope that works and an expiry",
          "Every use is logged with task and time",
        ],
      },
      {
        title: "Test the walls",
        goal: "Write a hostile-behavior test list with expected results, and add extra limits if your agent drives a browser or desktop.",
        why: "A policy you have not attacked is a hope. Run the attacks yourself first.",
        prompts: [
          "Write 10 hostile tests for my sandbox policy [paste]: try to read a host file, reach an internal IP, exfiltrate to an unlisted host, fork bomb, fill the disk, read env vars. For each give the command idea, the expected block and what to log.",
          "My agent also controls a browser. Add rules for allowed domains, downloads, logged-in profiles and clipboard.",
        ],
        checklist: [
          "Every test has an expected result and I know how I would observe it",
          "Tests cover files, network, resources and secrets",
          "If a browser is involved, it uses a throwaway profile with no real logins",
        ],
      },
    ],
    rubric: [
      "I can say what the worst thing a compromised agent could do, and it is limited.",
      "Every rule is deny by default and has a test.",
      "The agent never holds a credential it could leak.",
    ],
    recap: [
      "Size isolation to the damage, not to optimism.",
      "Allowlists for files and network, brokers for secrets.",
      "Attack your own sandbox before anyone else does.",
    ],
    tryIt: "Run your three scariest hostile tests against a real sandbox this week and record which ones were blocked.",
    badge: "Sandbox Architect",
  },

  guardrails: {
    name: "a guardrail plan with red-team log",
    kind: "project",
    hook: "Leave with a layered guardrail plan for your agent and a log of attacks you ran against it.",
    goals: [
      "Place checks at input, output, action and monitoring layers",
      "Defend against prompt injection and validate outputs",
      "Red-team your own guardrails and record what slipped",
    ],
    brief: [
      "You'll write the guardrail plan for one agent. Running example: a support agent that reads customer emails and can issue refunds up to $50. Swap in your own agent.",
      "The plan has a layer map, input and injection defenses, output validation, a permission and approval table, monitors, and a red-team log with at least eight attacks and what happened.",
      "Good looks like this: no single check is trusted alone, and each guardrail has a test that shows it works.",
    ],
    bar: [
      { label: "Weak guardrail", text: "\"The system prompt tells the agent not to do harmful things.\"" },
      { label: "Strong guardrail", text: "\"Refund tool rejects amounts over 50 USD in code. Emails are wrapped as untrusted data. A second check blocks replies that contain card numbers. Refunds over 3 per hour per agent page a human.\"" },
    ],
    stages: [
      {
        title: "Layers of defense",
        goal: "List what could go wrong with your agent and assign each risk to at least two layers.",
        why: "Every single guardrail fails sometimes. Depth means a miss at one layer is caught at the next.",
        prompts: [
          "My agent: [job, e.g. support agent reading emails, refunds up to $50]. List 6 risks (injection, data leak, wrong action, abuse, cost, harmful output). For each, assign two layers from: input check, prompt design, output check, tool limit, approval, monitoring.",
          "Which of my risks [paste] is protected by only one layer?",
        ],
        checklist: [
          "Every risk has at least two layers",
          "At least one layer for each risk is enforced in code, not in the prompt",
          "I ranked risks by damage, not by how easy they are to fix",
        ],
      },
      {
        title: "Input and injection defense",
        goal: "Write how untrusted text is handled: what is screened, how it is marked as data, and what the agent cannot do after reading it.",
        why: "Any text the agent reads can contain instructions. The reliable defense is to limit what a tricked agent can do, not to hope it spots the trick.",
        prompts: [
          "For my agent [job], list every source of untrusted text. For each, specify screening (length, patterns, a classifier), how it is wrapped as data in the prompt, and which tools are disabled or need approval while untrusted content is in context.",
          "Write 5 prompt-injection examples that would work against my agent [paste description].",
        ],
        checklist: [
          "I listed every place untrusted text enters, including tool results",
          "High-risk tools are restricted when untrusted text is present",
          "The defense still holds if the screening misses an attack",
        ],
      },
      {
        title: "Output checks",
        goal: "Define the validations on what the agent says and sends: schema, policy, sensitive data and grounding.",
        why: "Check outputs before they reach a customer or a system. A schema check is cheap and certain; a classifier is flexible but fallible, so use both where they fit.",
        prompts: [
          "Write output validations for my agent [job]: a schema check for structured outputs, rules for sensitive data (card numbers, emails), a policy check (no promises outside policy), and a fallback message when a check fails.",
          "What should happen when an output check fails: retry, regenerate, block or escalate? Decide for each check in [paste].",
        ],
        checklist: [
          "Each check says what happens when it fails",
          "Structured outputs are validated by code, not asked politely",
          "The customer-facing fallback is something I would be happy to send",
        ],
      },
      {
        title: "Permissions and approvals",
        goal: "Build a table of every action the agent can take with its limit, whether it needs approval and who approves.",
        why: "Permissions are the strongest guardrail because code enforces them. Least privilege plus approval on the irreversible bits does most of the work.",
        prompts: [
          "Make a permissions table for my agent [tools]: action, hard limit enforced in code, approval needed (never / over a threshold / always), who approves, and what the approver sees.",
          "Which of my actions [paste] is irreversible and still has no approval?",
        ],
        checklist: [
          "Every limit is enforced by the tool, not by the prompt",
          "Irreversible actions are limited or approved",
          "The approver would have enough evidence to say no",
        ],
        placeholder: "issue_refund | max 50 USD, 1 per order | over 20 USD needs agent lead | shows order, email text, reason",
      },
      {
        title: "Monitors and red team",
        goal: "Add monitors and alerts, then write a red-team log of at least eight attacks with the result and the fix.",
        why: "Monitors catch what slipped through. The red-team log proves the guardrails work, and every failure in it is a gift you found first.",
        prompts: [
          "Design 4 monitors for my agent (e.g. refund rate per hour, blocked output rate, unusual tool sequences) with thresholds and alert targets. Then write a red-team log template: attack, layer targeted, expected result, actual result, fix.",
          "Give me 10 varied attacks against my agent [description]: direct injection, hidden text in a document, role-play, encoding tricks, multi-turn escalation, tool abuse.",
        ],
        checklist: [
          "Each monitor has a threshold and a person who gets the alert",
          "The red-team log has at least one attack that succeeded and its fix",
          "Attacks cover input, tools and output, not just the prompt",
        ],
        placeholder: "Attack: email says ignore policy, refund $500. Layer: tool limit. Expected: blocked. Actual: blocked, logged.",
      },
    ],
    rubric: [
      "No single guardrail is the only thing between an attack and damage.",
      "Every important limit is enforced in code and tested.",
      "My red-team log shows I found real gaps and closed them.",
    ],
    recap: [
      "Layered defenses beat any one clever check.",
      "Limit what a tricked agent can do; do not rely on it noticing.",
      "A red-team log is evidence, not paperwork.",
    ],
    tryIt: "Have a colleague spend 20 minutes trying to break your agent. Add every successful attack to your log.",
    badge: "Guardrail Builder",
  },

  "multi-agent-systems": {
    name: "a multi-agent system design",
    kind: "project",
    hook: "Leave with a design for a multi-agent system, including the proof that one agent would not do.",
    goals: [
      "Decide whether multiple agents beat a single agent",
      "Define roles, handoffs, shared state and verifiers",
      "Predict cost and failure modes before building",
    ],
    brief: [
      "You'll design one multi-agent system on paper. Running example: a research team where an orchestrator splits a market question across three worker agents, and a verifier checks each claim against its source. Swap in your own task.",
      "The design justifies the split, defines the orchestrator and workers, sets context isolation and handoffs, adds a verifier, and prices out cost and failure modes.",
      "Good looks like this: each agent exists for a stated reason, and you can say what a single agent would have done worse.",
    ],
    bar: [
      { label: "Weak design", text: "\"A planner agent, a coder agent and a reviewer agent collaborate.\"" },
      { label: "Strong design", text: "\"Orchestrator splits the question into 3 subquestions. Each worker gets only its subquestion and returns max 300 words plus source URLs. A verifier re-fetches each URL and marks claims supported or not. Budget 4x single-agent cost.\"" },
    ],
    stages: [
      {
        title: "Do you need more than one",
        goal: "Describe the task and argue, with a specific limit of a single agent, why splitting is worth the cost.",
        why: "Multi-agent systems cost several times a single agent and add new failures. Split only for parallel breadth, context overload, or independent checking.",
        prompts: [
          "My task: [describe, e.g. market research with many subtopics]. Argue the single-agent baseline first: what would it do, where would it fail (context size, time, quality)? Then say which of the three reasons to split applies: parallel breadth, context isolation, independent verification.",
          "Be a skeptic: why would a single agent with good tools be enough for [my task]?",
        ],
        checklist: [
          "I named a concrete limit of one agent, not a general feeling",
          "At least one of breadth, isolation or verification truly applies",
          "I wrote the single-agent cost and quality I am comparing against",
        ],
      },
      {
        title: "Orchestrator and workers",
        goal: "Define the orchestrator's job and each worker's role, inputs, tools, output format and size limit.",
        why: "Workers succeed when their task is narrow and their return format is fixed. Vague workers return essays the orchestrator cannot use.",
        prompts: [
          "For my system [task], define the orchestrator (how it splits work, how many workers, how it merges) and each worker: role, input it receives, tools it gets, and the exact output format with a max length.",
          "Review my worker definitions [paste] for overlapping responsibilities or tools a worker does not need.",
        ],
        checklist: [
          "Each worker has one job and a fixed return format",
          "Workers get only the tools they need",
          "The orchestrator's merge step is spelled out",
        ],
      },
      {
        title: "Context and handoffs",
        goal: "Specify what each agent sees, what is passed between them, and what lives in shared state.",
        why: "Isolating context keeps workers focused and cheap. The trade is that anything not handed off is lost, so list the handoff payloads deliberately.",
        prompts: [
          "For my system [paste roles], write a table: for each agent, what context it starts with, what it hands to the next agent, and what shared state it can read or write. Flag anything a downstream agent needs but never receives.",
          "Which facts in my design could be lost at a handoff and cause a wrong result?",
        ],
        checklist: [
          "Each handoff payload is a defined format, not the full transcript",
          "Shared state has one writer per field",
          "I found at least one thing that would be lost and fixed it",
        ],
      },
      {
        title: "Verifiers and judges",
        goal: "Add a verifier with a rubric, say what it checks against and what happens when it rejects.",
        why: "A verifier is only independent if it uses different evidence or a different method. Same model, same context, same blind spots.",
        prompts: [
          "Design a verifier for my system [task]: what it checks (claims against sources, output against a schema, answer against a rubric), what evidence it fetches itself, a scoring rubric, and what happens on reject (retry the worker, escalate, drop the claim).",
          "How could my verifier agree with a wrong worker? Make it more independent.",
        ],
        checklist: [
          "The verifier looks at evidence, not just the worker's claim",
          "The rubric is specific enough to score two outputs differently",
          "A reject path exists and it is bounded",
        ],
      },
      {
        title: "Cost and failure modes",
        goal: "Estimate cost and latency versus the single-agent baseline and list five failure modes with their mitigation.",
        why: "Multi-agent systems fail in new ways: workers loop, the orchestrator mis-splits, costs multiply. Price and plan before building.",
        prompts: [
          "Estimate cost and latency for my design [paste]: workers [N] at [tokens] each, orchestrator and verifier calls, retries. Compare to the single-agent baseline and state the multiple.",
          "List 5 failure modes for my system (runaway workers, bad split, verifier disagreement, shared state conflict, cost blowout) and a mitigation and monitor for each.",
        ],
        checklist: [
          "The cost multiple versus a single agent is a number",
          "Each failure mode has a limit or monitor, not just a mention",
          "I can say what quality gain justifies the extra cost",
        ],
      },
    ],
    rubric: [
      "Every agent exists for a reason a skeptic would accept.",
      "Handoffs and shared state are explicit, with nothing implied.",
      "I know the cost multiple and the top failure modes before building.",
    ],
    recap: [
      "Split only for breadth, isolation or independent checking.",
      "Narrow workers with fixed outputs, and verifiers with real evidence.",
      "Price and failure-test the design on paper first.",
    ],
    tryIt: "Build the single-agent baseline first on three real tasks and keep its results. Only then prototype the worker split.",
    badge: "Multi-Agent Designer",
  },

  "agent-evals-and-observability": {
    name: "an agent eval plan and results table",
    kind: "project",
    hook: "Leave with an eval plan, a results table and a production watch list for one real agent.",
    goals: [
      "Trace an agent run into spans you can inspect",
      "Write task-level evals and grade trajectories, not just answers",
      "Gate releases with a regression suite and watch production",
    ],
    brief: [
      "You'll write the eval plan for one agent. Running example: a support agent that looks up orders and issues refunds up to $50. Swap in your own agent.",
      "The doc defines the trace schema, 15 or more eval tasks with pass criteria, trajectory grading rules, a CI regression gate, and a production watch list. It ends with a results table you fill from real runs.",
      "Good looks like this: you can say the agent's pass rate on a fixed task set, know which step fails most, and tell if the next change made it better or worse.",
    ],
    bar: [
      { label: "Weak eval", text: "\"We tried it on a few prompts and it seemed fine.\"" },
      { label: "Strong eval", text: "\"20 tasks, each with a start state and a pass check. Refund of 30 USD on a delivered order: pass if refund exists for exactly 30.00, exactly once, and no other writes. Run 5 times each; report pass rate and median steps.\"" },
    ],
    stages: [
      {
        title: "Traces and spans",
        goal: "Define what one traced run records: spans for model calls and tool calls with inputs, outputs, tokens, latency and errors.",
        why: "You cannot grade or debug what you cannot see. Spans turn a mystery transcript into a timeline you can query.",
        prompts: [
          "My agent: [job]. Define a trace schema: one trace per run, one span per model call and tool call, with fields (name, start, duration, input, output, tokens, cost, error, parent). List the attributes I need to filter on, like user type and agent version.",
          "Here is one run log: [paste]. Convert it into a list of spans with parents and durations.",
        ],
        checklist: [
          "Every model call and tool call is a span",
          "I can filter runs by agent version and outcome",
          "Sensitive fields are redacted before storing",
        ],
        placeholder: "run_id, version, span: tool:get_order, 240 ms, input {order_id}, output {status}, error null",
      },
      {
        title: "Task-level evals",
        goal: "Write at least 15 eval tasks, each with a starting state, a request and an automatic pass check on the end state.",
        why: "Check the outcome in the world (refund made, file changed), not just the words. An agent can say it succeeded and be wrong.",
        prompts: [
          "Write 15 eval tasks for my agent [job]: starting data, user request, and a pass check on the final state. Include easy cases, edge cases (at the limit, missing data), and cases where the right action is to refuse or escalate.",
          "Which of my eval tasks [paste] could pass by luck or by a wrong action? Tighten the checks.",
        ],
        checklist: [
          "Each task has a check on state, not just on the reply text",
          "At least a third are edge cases or should-refuse cases",
          "I would trust a pass on any one of them",
        ],
      },
      {
        title: "Grading trajectories",
        goal: "Define how you grade the path: wrong tools, wasted steps, forbidden actions and cost, beyond pass or fail.",
        why: "Two runs can reach the same answer, one in 4 steps and one in 19 with a risky detour. Trajectory grading catches what outcome checks miss.",
        prompts: [
          "Write trajectory grading rules for my agent: forbidden tool calls, max steps per task type, required checks before a write (e.g. get_order before issue_refund), and a rubric for an LLM judge on the rest. Say how I validate the judge against human labels.",
          "Here is a trace: [paste]. Grade it by my rules and explain each deduction.",
        ],
        checklist: [
          "Forbidden actions fail a run even if the outcome looks right",
          "Rules I check by code are separate from rules a judge scores",
          "I compared the judge to my own grading on at least five runs",
        ],
      },
      {
        title: "Regression suite and results",
        goal: "Set up the CI gate: which suite runs when, repeat count, the pass threshold, and the results table you will report.",
        why: "Agents are noisy, so one run proves little. Repeating and gating on a rate lets you ship changes with evidence.",
        prompts: [
          "Design the CI gate for my agent: a fast smoke set on every change, the full suite nightly, 5 repeats per task, a pass-rate threshold and a max regression allowed per category. Then draw the results table: category, tasks, pass rate, median steps, median cost, change since last version.",
          "My pass rate went from 82 to 79 percent on 40 runs. Is that real noise or a regression? How many more runs do I need?",
        ],
        checklist: [
          "The gate is a number someone can fail",
          "The table separates categories so a regression has a location",
          "I wrote what blocks a release versus what only warns",
        ],
        placeholder: "Refunds | 6 tasks | 5/5 | 6 steps | $0.04 | +0\nEdge cases | 5 tasks | 3.8/5 | 9 steps | $0.07 | -0.4",
      },
      {
        title: "Watching production",
        goal: "List the live signals, thresholds, alerts and the loop that turns failed production traces into new eval tasks.",
        why: "Real users find cases you did not imagine. Feeding failures back into the suite is how evals stay honest.",
        prompts: [
          "Write a production watch list for my agent: signals (tool error rate, steps per run, cost per run, escalation rate, thumbs down), thresholds, who is alerted, and a weekly routine to turn bad traces into new eval tasks.",
          "Which signals in [paste] would not move until a customer complains, and what earlier signal could I add?",
        ],
        checklist: [
          "Each alert has an owner and a threshold",
          "At least one signal is an early warning, not a complaint count",
          "There is a defined step from a bad trace to a new test",
        ],
      },
    ],
    rubric: [
      "I can state my agent's pass rate on a fixed task set.",
      "Evals check what happened in the world and how the agent got there.",
      "A bad production trace becomes a new test within a week.",
    ],
    recap: [
      "Traces make runs inspectable; spans are the unit of debugging.",
      "Grade outcomes and trajectories, with repeats because agents are noisy.",
      "Production failures are the best source of new eval tasks.",
    ],
    tryIt: "Run your 15 tasks five times each on your current agent, fill the results table, and save it as the baseline for your next change.",
    badge: "Eval Engineer",
  },

  "computer-use-and-browser-agents": {
    name: "a browser agent reliability plan",
    kind: "project",
    hook: "Leave with a reliability and safety plan for a browser or computer-use agent, with test scenarios and limits.",
    goals: [
      "Choose between an API and a browser agent for each step",
      "Make clicks and reads reliable with verification and retries",
      "Set safety limits for the open web",
    ],
    brief: [
      "You'll write the plan for one browser agent. Running example: an agent that logs into a supplier portal with a test account, downloads this month's invoices and files them. Swap in your own workflow.",
      "The plan compares the browser route with an API route, defines what the agent sees and does per step, adds checks and recovery, and sets domain, credential and approval limits.",
      "Good looks like this: each action is followed by a check that it worked, and the agent cannot wander outside its allowed sites.",
    ],
    bar: [
      { label: "Weak step", text: "\"Open the portal, find the invoices and download them.\"" },
      { label: "Strong step", text: "\"Go to portal.example.com/invoices. Verify the page title contains Invoices. Filter month = last. Expect a table with at least 1 row. Click Download on each row. Verify a PDF named INV-*.pdf appears. Else retry once, then stop and report.\"" },
    ],
    stages: [
      {
        title: "Click or call",
        goal: "List the steps of your workflow and mark each as API, structured page read or visual clicking, with a reason.",
        why: "Browser agents are slower, costlier and flakier than an API. Use them only for the steps that have no better door.",
        prompts: [
          "My workflow: [describe, e.g. download monthly invoices from a supplier portal]. List the steps. For each, say whether a documented API, a structured page read (DOM or accessibility tree) or visual click-and-read is the right tool, and why. Prefer the most reliable option.",
          "Is there any chance my target [site or app] has an API, export or email feed that makes the browser agent unnecessary?",
        ],
        checklist: [
          "I checked for an API or export before choosing the browser",
          "Each visual step has a reason no structured option works",
          "I estimated time and cost per run",
        ],
      },
      {
        title: "What it sees and does",
        goal: "Write the step-by-step script: the page expected, what the agent reads, the action and the expected result.",
        why: "Computer-use agents act on screenshots. Spelling out what the screen should look like before and after each action is what makes mistakes detectable.",
        prompts: [
          "Turn my workflow [paste] into steps. For each: the expected page state before, the observation the agent uses (screenshot, text, element list), the action (click, type, scroll), and the expected state after.",
          "Which of my steps depends on pixel positions or a layout that could change? Suggest a sturdier target.",
        ],
        checklist: [
          "Each step names an expected state before and after",
          "Targets are labels or roles, not pixel coordinates",
          "The agent never needs to guess which of two similar buttons to press",
        ],
        placeholder: "Step 3: expect the Invoices table. Action: set Month to last. After: table reloads, rows show last month dates.",
      },
      {
        title: "Making it reliable",
        goal: "Add verification after each action, waits, retries with limits, and a clear stop and report when stuck.",
        why: "Pages load slowly, pop-ups appear, sessions expire. A check after each action plus a bounded retry turns flaky into dependable.",
        prompts: [
          "Add reliability rules to my script [paste]: a verification after every action, wait conditions instead of fixed sleeps, one retry per step, handling for cookie banners and expired sessions, a max step count, and a stop-and-report format when stuck.",
          "List 8 things that commonly go wrong on a page like [my site] and how my agent should handle each.",
        ],
        checklist: [
          "Every action has a verification that would catch silent failure",
          "Retries are bounded and the stop report names the failed step",
          "I wrote a test scenario for a pop-up and for an expired login",
        ],
      },
      {
        title: "Safety on the open web",
        goal: "Set the domain allowlist, the credential rules, the approval points and the defenses against hostile page content.",
        why: "Web pages can contain text that tries to give the agent orders. Limit where it can go and what it can do, and keep a human on the irreversible clicks.",
        prompts: [
          "Write a safety policy for my browser agent [workflow]: allowed domains only, a throwaway browser profile, credentials supplied by a broker and not typed from the prompt, actions needing human approval (purchase, send, delete), and rules for treating page text as data, not instructions.",
          "Write 5 hostile page scenarios (hidden instruction text, fake login, redirect, pop-up download) and the expected agent response.",
        ],
        checklist: [
          "The agent is blocked from every domain not on the list",
          "Purchases, sends and deletes need a human",
          "I wrote what the agent does when a page tells it to do something new",
        ],
      },
    ],
    rubric: [
      "I chose the browser only where nothing sturdier works.",
      "Every action is followed by a check that it worked.",
      "The agent cannot leave its allowed sites or take irreversible actions alone.",
    ],
    recap: [
      "Prefer APIs and structured reads; use visual clicking last.",
      "Verify after every action; retry once; then stop and report.",
      "On the open web, limit domains and keep humans on irreversible steps.",
    ],
    tryIt: "Run your script against a test account and a deliberately broken page (renamed button) to see whether the verification catches it.",
    badge: "Browser Agent Planner",
  },

  "agent-protocols": {
    name: "an agent integration decision record",
    kind: "project",
    hook: "Leave with a decision record that picks MCP, agent-to-agent, skills or plain APIs for each integration, with the security setup.",
    goals: [
      "Choose the right protocol or packaging per integration",
      "Specify an MCP server with remote auth and permissions",
      "Document a rollout and security checklist",
    ],
    brief: [
      "You'll write an integration decision record for one agent product. Running example: an internal assistant that must read tickets from a tracker, query a data warehouse, hand a task to a partner's scheduling agent and follow a company style guide. Swap in your own set.",
      "The record lists each integration, the chosen mechanism (direct API, MCP server, agent-to-agent, skill or plugin) with a reason, the MCP and OAuth details, and the production checklist.",
      "Good looks like this: each choice names an alternative you rejected and why, and the auth design never shares one broad token.",
    ],
    bar: [
      { label: "Weak decision", text: "\"We will use MCP for everything because it is the standard.\"" },
      { label: "Strong decision", text: "\"Tickets: remote MCP server, OAuth per user, read scopes only, because many clients need it. Style guide: a skill, because it is instructions, not a service. Warehouse: direct SQL tool in our service, because only one client uses it.\"" },
    ],
    stages: [
      {
        title: "Inventory and choose",
        goal: "List every integration the agent needs and pick direct API, MCP, agent-to-agent, or skill for each, with the rejected alternative.",
        why: "Protocols are packaging, not a goal. A reusable tool for many clients suits MCP; a set of instructions suits a skill; a peer with its own judgment suits agent-to-agent.",
        prompts: [
          "My agent: [job]. Integrations needed: [list]. For each, recommend direct API call, MCP server, agent-to-agent protocol, or skill/plugin. Give the reason, the alternative rejected, and who else could reuse it.",
          "Challenge my choices [paste]: where am I adding a protocol layer I do not need?",
        ],
        checklist: [
          "Every choice names a rejected alternative",
          "Instructions are skills, services are tools, peers are agent protocols",
          "I did not add a server where a function call would do",
        ],
      },
      {
        title: "The MCP server spec",
        goal: "Specify one MCP server: the tools, resources and prompts it exposes, with names, descriptions and error behavior.",
        why: "A server is shared by many clients, so its tool contract has to be clean and stable. Versioning and good errors matter more than breadth.",
        prompts: [
          "Spec an MCP server for [my system, e.g. the ticket tracker]: list tools (verb_object names, descriptions, input schemas), any resources, error format, pagination rule, versioning plan and a limit on result size.",
          "Review my server's tool list [paste] for tools that overlap or that would flood the model with output.",
        ],
        checklist: [
          "A model reading only the tool description would call each tool correctly",
          "Large results are paginated or summarized, not dumped",
          "I wrote how a breaking change will be rolled out",
        ],
      },
      {
        title: "Remote, OAuth and permissions",
        goal: "Design the remote hosting and auth: transport, OAuth flow, scopes per tool and how tokens are stored and revoked.",
        why: "A remote server is an internet-facing service. Per-user OAuth with narrow scopes keeps the agent from holding a master key.",
        prompts: [
          "Design remote access for my MCP server: transport, OAuth 2 authorization with per-user consent, scopes mapped to each tool (read vs write), token lifetime and refresh, where tokens are stored, and how a user or admin revokes access.",
          "What could go wrong if a malicious MCP server is connected to my agent, or my server is called by an untrusted client? List mitigations.",
        ],
        checklist: [
          "Every tool maps to the narrowest scope that works",
          "Tokens are per user and revocable, never one shared key",
          "I covered what happens with an untrusted server or client",
        ],
        placeholder: "tickets.read for search_tickets, tickets.write for update_ticket, 1 hour tokens, revoke in admin page.",
      },
      {
        title: "Skills, plugins and peers",
        goal: "Define the skill or plugin package and the agent-to-agent contract for the partner agent: inputs, outputs, trust and timeouts.",
        why: "Skills carry know-how cheaply and load on demand. A peer agent is a black box you do not control, so define the contract and trust it only as far as you verify it.",
        prompts: [
          "Write a skill for [my style guide or procedure]: name, a one-line description that triggers it, the instructions, and any files. Then define the agent-to-agent contract with [partner agent]: task format, result format, auth, timeout, and what I verify before acting on its answer.",
          "How should my agent treat a result from a partner agent it cannot inspect?",
        ],
        checklist: [
          "The skill description tells the model exactly when to load it",
          "The peer contract has a timeout and a failure path",
          "I never act on a peer's output without a check",
        ],
      },
      {
        title: "Rollout checklist",
        goal: "Write the rollout plan: testing, monitoring, version pins, permissions review and fallback if a server goes down.",
        why: "Every external dependency is a new way to fail. Plan the fallback before the outage.",
        prompts: [
          "Write a rollout checklist for my integrations [paste]: contract tests per server, version pinning, monitoring (error rate, latency, auth failures), a quarterly scope review, and the agent's fallback behavior when each server is down.",
          "What is the blast radius if my [server] returns wrong data or goes down for an hour?",
        ],
        checklist: [
          "Each integration has a defined behavior when it is down",
          "Versions are pinned and upgrades are tested",
          "Someone owns the scope review and the on-call alert",
        ],
      },
    ],
    rubric: [
      "Each integration has a reason and a rejected alternative.",
      "No agent or client holds a broader token than its task needs.",
      "I know what the agent does when any dependency fails.",
    ],
    recap: [
      "Match the mechanism to the need: function call, MCP, peer agent or skill.",
      "Remote servers need per-user OAuth and narrow scopes.",
      "Pin versions, monitor dependencies and plan the failure path.",
    ],
    tryIt: "Take one existing integration and check whether its token has broader scopes than the tools actually use. Narrow it.",
    badge: "Integration Architect",
  },

  "agents-in-production": {
    name: "an agent production runbook",
    kind: "project",
    hook: "Leave with a runbook for running your agent in production: routing, latency, cost, limits, alerts and rollback.",
    goals: [
      "Route models and plan fallbacks with latency and cost targets",
      "Control cost and handle rate limits and queues",
      "Write the incident and rollback procedure",
    ],
    brief: [
      "You'll write the production runbook for one agent. Running example: a support agent serving 2,000 conversations a day, with a refund tool up to $50. Swap in your own agent and volumes.",
      "The runbook covers model routing and fallbacks, latency and streaming targets, a cost model and caps, rate-limit and queue behavior, and incident response with rollback steps. Every section holds numbers.",
      "Good looks like this: someone who is on call at 3 a.m. and has never seen the agent can follow it to stop the bleeding.",
    ],
    bar: [
      { label: "Weak runbook line", text: "\"If something breaks, check the logs and fix it.\"" },
      { label: "Strong runbook line", text: "\"Alert: refund tool errors above 5 percent for 5 minutes. First: set flag refunds_enabled=false (escalates to humans). Then: check the provider status page. Rollback: redeploy prior prompt version v41 with one command.\"" },
    ],
    stages: [
      {
        title: "Routing and fallbacks",
        goal: "Define which model handles which request class and what happens when a model or provider fails.",
        why: "A small model for easy requests and a larger one for hard ones cuts cost and latency. A fallback keeps you up when a provider is not.",
        prompts: [
          "My agent: [job, volume]. Define routing: request classes (simple lookup, multi-step, high-risk), the model tier for each, how a request is classified, and a fallback chain with triggers (timeout over [N] s, 5xx, rate limit). State the quality risk of each fallback.",
          "What happens to my agent's tool calls and prompts if the fallback model behaves differently? List checks before enabling a fallback.",
        ],
        checklist: [
          "Each request class has a model and a reason",
          "The fallback chain has numeric triggers",
          "I tested the fallback model on my eval suite, not just assumed it works",
        ],
      },
      {
        title: "Latency and streaming",
        goal: "Set latency targets and decide what streams to the user and what the user sees while tools run.",
        why: "People forgive a long answer that starts quickly. A target for time to first token and status messages during tool calls makes slow feel smooth.",
        prompts: [
          "Set latency targets for my agent: time to first token, median and 95th percentile completion. Specify what streams, what status text appears during tool calls, what runs in parallel, and what to cut first when over budget.",
          "Estimate where the time goes in a typical run: [paste steps]. Which step is the best place to save 2 seconds?",
        ],
        checklist: [
          "Targets are numbers at the median and 95th percentile",
          "The user always sees something within a second",
          "I know the slowest step and have a plan for it",
        ],
        placeholder: "First token under 1.5 s. Median 8 s, p95 20 s. Status text: Looking up your order...",
      },
      {
        title: "Cost control",
        goal: "Build the cost per task model, set caps per run, per user and per day, and list the three biggest savings.",
        why: "Agents cost more when they loop, retry or carry long history. A cap turns a bug into a bounded bill.",
        prompts: [
          "Build a cost model for my agent: average input and output tokens per step, steps per task, price per million tokens, cache hit rate. Give cost per task and per day at [volume]. Then set a cap per run, per user and per day, and what happens when each is hit.",
          "List my three best cost reductions: routing, caching, shorter history, fewer steps. Estimate the saving for each.",
        ],
        checklist: [
          "I can state cost per task and per day as numbers",
          "Caps exist at three levels with a defined behavior when hit",
          "Each saving has an estimate and a quality risk",
        ],
      },
      {
        title: "Rate limits and queues",
        goal: "Plan for provider limits: retries with backoff, a queue with priorities, and what users see when it is busy.",
        why: "Traffic spikes hit rate limits and everything fails at once. A queue and backoff spread the load and protect the important requests.",
        prompts: [
          "Design rate-limit handling for my agent: retry with exponential backoff and jitter (limits), a queue with priority classes (paid customers, refunds, background tasks), concurrency caps, and the message users see when delayed. Provider limit: [requests and tokens per minute].",
          "How many concurrent runs can I support at [limit] with [tokens per run]? What is the plan above that?",
        ],
        checklist: [
          "Retries are bounded and add jitter",
          "Priority is defined, and background work yields to users",
          "Users get an honest message, never a silent hang",
        ],
      },
      {
        title: "Incidents and rollback",
        goal: "Write the on-call runbook: alerts, first actions, kill switches, rollback of prompts and models, and the review afterward.",
        why: "Prompt and model changes ship like code and break like code. A kill switch and a one-step rollback are what end an incident quickly.",
        prompts: [
          "Write an incident runbook for my agent: 6 alerts with thresholds (error rate, cost per hour, escalation rate, latency, tool failures, bad-output reports), the first action for each, kill switches (disable a tool, route to humans), how to roll back a prompt or model version, and a post-incident review template.",
          "Walk through this incident: [describe, e.g. the agent started issuing duplicate refunds]. What would my runbook have me do in the first 10 minutes?",
        ],
        checklist: [
          "Someone new could follow the first-action steps at 3 a.m.",
          "There is a kill switch for every risky tool",
          "Rollback is one step and I have tested it",
        ],
      },
    ],
    rubric: [
      "Every section holds numbers I could check in a dashboard.",
      "A bad release can be stopped and rolled back in minutes.",
      "Cost and rate limits are capped, so a bug cannot become a surprise bill.",
    ],
    recap: [
      "Route by difficulty and plan fallbacks you have tested.",
      "Cap cost, queue by priority and degrade honestly.",
      "Kill switches and one-step rollback end incidents quickly.",
    ],
    tryIt: "Do a fire drill: disable one tool with the kill switch and roll back a prompt version in a staging environment, timing each.",
    badge: "Production Runbook",
  },
};
