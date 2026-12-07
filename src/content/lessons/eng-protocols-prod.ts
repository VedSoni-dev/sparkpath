import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, trace, graph, mission, cel, lesson } from "./_helpers";

export const ENG_PROTOCOLS_PROD: Record<string, Lesson[]> = {
  "agent-protocols": [
    lesson("mcp-in-production", "MCP in production", 0, 10, [
      card(
        "One protocol, three kinds of things",
        [
          "An MCP server offers three primitives. Tools are actions the model can choose to call. Resources are data the app can read and attach as context. Prompts are reusable templates a user picks, often as a slash command.",
          "Two transports cover most setups. stdio runs the server as a local child process, great for desktop and CLI tools. Streamable HTTP runs it as a web service many clients can reach, which is what you want for shared, remote servers.",
          "Client and server agree on a protocol version and declare their capabilities during the opening handshake. Treat that like any API contract: pin it, test upgrades, and never assume a feature the other side did not advertise.",
        ],
        "think",
      ),
      sort(
        "Tool, resource or prompt?",
        ["Tool", "Resource", "Prompt"],
        [
          ["create_ticket(title, priority) that opens a support ticket", 0],
          ["The current on-call runbook, exposed at a URI", 1],
          ["A '/summarize-incident' template the user picks from a menu", 2],
          ["search_orders(customer_id) that queries the order system", 0],
          ["A read-only database schema the app attaches as context", 1],
        ],
        "Tools are model-chosen actions, resources are app-attached data, prompts are user-chosen templates.",
      ),
      makeover(
        "Your tool description is the API the model reads. Rewrite this one so the model calls it at the right time with the right input.",
        'name: "query"  description: "Runs a query."',
        "The model calls `query` for every question, sometimes with raw SQL, sometimes with plain English, and once tried to DELETE rows.",
        "The improved description says what data it queries, when to use it (and when not to), the exact input format with an example, that it is read-only, and what it returns.",
        "Name the data source, say read-only, give an input example, and state what comes back and any row limit.",
      ),
      quiz(
        "A team runs one internal MCP server that 40 engineers' agents should share. Which transport fits best?",
        [
          "Streamable HTTP behind the company's auth, so every client reaches one deployed service",
          "stdio, with each engineer copying the server code and its database password locally",
          "stdio, piped over SSH from each laptop to a shared box",
        ],
        0,
        "Shared servers belong on HTTP with real auth. stdio is for local, per-user processes, and copying secrets to every laptop is a leak waiting to happen.",
      ),
      quiz(
        "You rename a tool's argument from `cust` to `customer_id`. What is the safest rollout?",
        [
            "Change it in place, since models read the schema fresh each time",
            "Keep the old name forever and document the new one in a comment",
            "Accept both names for a while, log which is used, then drop the old one",
        ],
        2,
        "Clients, cached prompts and eval suites may still send the old shape. A deprecation window with logging turns a breaking change into a boring one.",
      ),
      cel("Protocol Pro", 35, "You treat MCP servers like real APIs, because they are."),
    ]),
    lesson("remote-mcp-servers-and-oauth", "Remote MCP servers and OAuth", 1, 11, [
      card(
        "Whose permissions is the agent using?",
        [
          "A remote MCP server usually acts on behalf of a specific person. MCP's authorization model builds on OAuth: the server is a protected resource, an authorization server issues tokens, and the client gets a token for that user with only the scopes it needs.",
          "Two rules matter most. Tokens must be issued for your server (check the audience), and you must never pass a client's token straight through to some other API. Get a separate, properly scoped token for each downstream service.",
          "And the model itself never sees a token. Credentials live in the client and server plumbing, not in the prompt, the context window or tool results.",
        ],
        "think",
      ),
      trace(
        "Connecting a calendar MCP server for one user",
        [
          ["user", "Connect my work calendar so you can find a free slot next week."],
          ["call", "POST https://cal-mcp.example.com/mcp  initialize  (no Authorization header)"],
          ["error", "401 Unauthorized  WWW-Authenticate: Bearer resource_metadata=\".../.well-known/oauth-protected-resource\"", "The 401 tells the client where to discover which authorization server protects this resource."],
          ["call", "GET /.well-known/oauth-protected-resource  ->  authorization server: https://auth.example.com"],
          ["human", "Browser opens auth.example.com consent screen: 'Calendar Agent wants: calendar.read, calendar.events.write'. User approves.", "The user, not the model, grants access. Authorization code flow with PKCE keeps the code useless if intercepted."],
          ["result", "Token issued: audience=cal-mcp.example.com, scopes=[calendar.read, calendar.events.write], expires in 1h. Stored by the client, never shown to the model."],
          ["call", "tools/call find_free_slots {\"week\": \"next\", \"duration_min\": 30}  (Authorization: Bearer ***)"],
          ["result", "{\"slots\": [\"Tue 10:00\", \"Wed 14:30\", \"Thu 09:00\"]}", "The model sees results only. The token stays in the transport layer."],
          ["final", "You're free Tue 10:00, Wed 14:30 or Thu 09:00. Want me to hold one?"],
        ],
        {
          at: 6,
          question: "The calendar server also needs to call a separate room-booking API. What should it use?",
          options: [
            "Forward the user's calendar token to the room-booking API",
            "Obtain its own token scoped to the room-booking API for this user",
            "Ask the model to include the token in its next tool call",
          ],
          answer: 1,
          explain: "Token passthrough is explicitly a bad pattern: it breaks audience checks and audit trails. Each hop gets its own token for its own audience.",
        },
      ),
      sort(
        "Safe pattern or red flag?",
        ["Safe pattern", "Red flag"],
        [
          ["Request only calendar.read when the agent only finds slots", 0],
          ["Server rejects tokens whose audience is a different service", 0],
          ["One shared admin token used for every user's requests", 1],
          ["Put the access token in the system prompt so tools can use it", 1],
          ["Refresh tokens stored encrypted, revocable per user", 0],
          ["Forward the incoming token to a downstream API unchanged", 1],
        ],
        "Per-user, least-privilege, audience-checked tokens that never enter the model's context.",
      ),
      mission("permissions"),
      cel("Token Keeper", 40, "You keep credentials where they belong: far from the prompt."),
    ]),
    lesson("agent-to-agent-protocols", "Agent-to-agent protocols", 2, 9, [
      card(
        "When the other side is also an agent",
        [
          "MCP connects an agent to tools and data. Agent-to-agent protocols, such as A2A (started by Google and now an open project), connect one agent to another agent that may be built by a different team, on a different framework, with its own model and tools.",
          "The core ideas are simple. An agent publishes an Agent Card: a JSON description of who it is, what skills it offers, its endpoint and how to authenticate. A client agent sends it a task, and the task moves through states like working, input-required, completed or failed, producing messages and artifacts along the way.",
        ],
        "think",
      ),
      trace(
        "A travel agent delegates to a partner's visa agent",
        [
          ["user", "Book me a trip to Japan in March and sort out anything I need to enter."],
          ["call", "GET https://visa-partner.example/.well-known/agent-card.json"],
          ["result", "{\"name\": \"VisaCheck\", \"skills\": [\"entry-requirements\", \"visa-application\"], \"auth\": \"oauth2\"}", "The card is discovery: what it can do and how to talk to it. You still decide whether to trust it."],
          ["call", "send task  {\"skill\": \"entry-requirements\", \"message\": \"US passport holder, 10-day tourist trip to Japan in March\"}"],
          ["result", "task t-81  state=working"],
          ["result", "task t-81  state=input-required  \"Is the passport valid for the full stay?\"", "The remote agent can pause and ask. Your agent may answer from context or bubble it up to the user."],
          ["human", "User: Yes, it expires in 2029."],
          ["result", "task t-81  state=completed  artifact: requirements.md (entry rules summary, links to official sources)"],
          ["final", "Flights held for your approval. Entry requirements summarized from VisaCheck, with official links to confirm."],
        ],
        {
          at: 6,
          question: "The remote agent asked about passport validity. What should your agent do?",
          options: [
            "Guess 'yes' so the task completes faster",
            "Answer only if it already knows, otherwise ask the user",
            "Cancel the task, since input-required means it failed",
          ],
          answer: 1,
          explain: "input-required is a normal state. Never invent personal facts to unblock a remote agent; ask the person who knows.",
        },
      ),
      quiz(
        "What does a remote agent typically hide from you that an MCP tool server does not?",
        [
            "Its inner reasoning, tools and model: you see tasks, messages and artifacts only",
            "Its endpoint URL and skills list, which are kept secret from other clients",
            "Nothing: an A2A agent exposes each tool call it makes so you can audit them",
        ],
        0,
        "Agents are opaque collaborators. That is the point, and also why you verify their outputs and scope what you share with them.",
      ),
      quiz(
        "A partner's Agent Card says it can 'process refunds'. Before letting your agent delegate refunds to it, what matters most?",
        [
            "That the card lists a refund skill with clear inputs and example requests",
            "Authentication, what data you share, and a policy check before money moves",
            "That the agent is hosted by a well-known company with a polished website",
        ],
        1,
        "A card is a claim, not a guarantee. Treat remote agents like any third-party service: authenticate, minimize data shared, and guard risky actions.",
      ),
      cel("Agent Diplomat", 35, "You can get agents from different teams working together safely."),
    ]),
    lesson("skills-and-plugins", "Skills and plugins", 3, 9, [
      card(
        "Knowledge that loads only when needed",
        [
          "A skill is a packaged folder: a short instruction file with a name and a description, plus optional scripts, templates and reference docs. The agent sees only the name and description at first, and loads the rest when a task actually calls for it.",
          "That progressive loading is the trick. You can install dozens of skills without stuffing every instruction into every context window. A plugin goes one level up, bundling skills with things like commands, hooks and MCP server configs so a team can install a whole workflow at once.",
        ],
        "think",
        [
          { label: "pdf-forms/SKILL.md", text: "name: pdf-forms\ndescription: Fill and validate PDF forms. Use when the user asks to fill, inspect or extract fields from a PDF form.\n\n1. Run scripts/list_fields.py on the file...\n2. ..." },
        ],
      ),
      compare(
        "Same knowledge, two ways to ship it",
        [
          "Everything in the system prompt",
          "System prompt: 4,000 words covering PDF forms, brand style, SQL conventions, release checklist, invoice rules...",
          "Every request pays for all of it. The model sometimes applies invoice rules to a SQL question, and editing one section risks breaking another.",
        ],
        [
          "Packaged as skills",
          "Five skills, each with a one-line description. The release-checklist skill loads only when someone says 'cut a release'.",
          "Small default context, focused instructions when relevant, and each skill can be versioned, tested and owned separately.",
        ],
        "Skills keep context lean and knowledge modular. The description is the trigger, so write it as carefully as a tool description.",
      ),
      makeover(
        "This skill never triggers when it should. Rewrite its description.",
        "description: Helpful stuff for data.",
        "Users ask 'clean up this CSV of sales leads' and the agent never loads the skill.",
        "The new description names the specific task (cleaning or deduplicating CSV or spreadsheet data), lists trigger phrases or situations, and says when not to use it.",
        "Say what it does, the words users actually type, and what it is not for.",
      ),
      sort(
        "Fine in a skill, or needs extra care?",
        ["Fine in a skill", "Needs extra care"],
        [
          ["Your team's code review checklist", 0],
          ["A script that formats changelog entries", 0],
          ["A skill downloaded from an unknown site that runs shell scripts", 1],
          ["An API key pasted into SKILL.md", 1],
          ["Brand voice examples and a style guide", 0],
        ],
        "Skills can run code, so review third-party ones like any dependency, and keep secrets out of them entirely.",
      ),
      cel("Skill Smith", 35, "You can package know-how so agents load it just in time."),
    ]),
    lesson("choosing-what-to-use", "Choosing what to use", 4, 10, [
      card(
        "Four tools for four jobs",
        [
          "Plain API tools: functions you define in your own agent code. Simplest when one app needs a few capabilities. MCP: a standard way to expose tools and data so many different clients can reuse them. Skills: packaged instructions and scripts that teach how to do a task. A2A: delegating work to another agent that owns its own reasoning.",
          "They stack rather than compete. One agent might use a skill for the procedure, MCP for company systems, and A2A for a partner's agent. Start with the simplest thing that works and add a layer only when it pays for itself.",
        ],
        "think",
      ),
      sort(
        "Pick the best fit",
        ["Plain API tool", "MCP server", "Skill", "A2A"],
        [
          ["Your single chatbot needs one get_weather call", 0],
          ["Ten internal agents and two IDEs all need Jira access", 1],
          ["Teach agents your 12-step release procedure", 2],
          ["Hand insurance claims to a partner's claims agent", 3],
          ["Expose your design system docs to any assistant users choose", 1],
        ],
        "Ask: is it a capability (tool), shared capability (MCP), know-how (skill), or a whole other agent (A2A)?",
      ),
      quiz(
        "A startup has one agent and needs to call its own billing API in two places. A teammate proposes building an MCP server first. Your call?",
        [
            "Build the MCP server now, since it is the standard and saves a rewrite later",
            "Write a skill describing the billing API in place of building any tool at all",
            "Use plain function tools now; add MCP later if other clients need it",
        ],
        2,
        "MCP shines when reuse across clients is real. For one app and two calls, a function tool is less to run and debug, and easy to promote later.",
      ),
      chat(
        "Describe a real or imagined product and ask the AI to help you choose between plain tools, MCP, skills and A2A for it. Push back on at least one suggestion.",
        "The learner describes a concrete system (who uses it, what it connects to) and asks for a recommendation across the options, or challenges a choice with a reason such as reuse, ownership, security or cost.",
        "We run a support desk with one agent that reads Zendesk and our order DB. Marketing wants their assistant to read orders too. What should we use?",
        "Mention how many clients need the capability, who owns the systems, and whether any part is really another team's agent.",
      ),
      mission("cross-tool"),
      cel("Architect's Eye", 40, "You pick the lightest layer that solves the real problem."),
    ]),
  ],

  "agents-in-production": [
    lesson("model-routing-and-fallbacks", "Model routing and fallbacks", 0, 11, [
      card(
        "Not every request needs the biggest model",
        [
          "Routing sends each request to the cheapest model that can handle it, and escalates when it cannot. A fast classifier or rule picks the lane; a validator checks the answer; failures climb to a stronger model.",
          "Fallbacks are the other half: when a provider times out, returns errors or is overloaded, a second model or provider takes over. Both need the same thing to work well: a clear signal for 'this answer is not good enough' or 'this call failed'.",
        ],
        "think",
      ),
      graph(
        "A router with escalation and provider fallback",
        [
          ["in", "Request", "start", 0, 1],
          ["route", "Router", "router", 1, 1],
          ["small", "Small model", "llm", 2, 0],
          ["check", "Validate output", "guard", 3, 0],
          ["large", "Large model", "llm", 3, 1],
          ["backup", "Backup provider", "llm", 3, 2],
          ["out", "Response", "end", 4, 1],
        ],
        [
          ["in", "route"],
          ["route", "small", "simple"],
          ["route", "large", "complex"],
          ["small", "check"],
          ["check", "out", "pass"],
          ["check", "large", "fail"],
          ["large", "out", "ok"],
          ["large", "backup", "5xx / timeout"],
          ["backup", "out"],
        ],
        [
          {
            label: "Simple FAQ, handled cheap",
            path: ["in", "route", "small", "check", "out"],
            state: [
              "q='How do I reset my password?'",
              "intent=faq, confidence high -> small",
              "draft answer with help-center link",
              "schema ok, cites a real doc -> pass",
              "served by small model",
            ],
            result: "Fast and cheap. Most traffic should look like this.",
          },
          {
            label: "Small model fails validation, escalates",
            path: ["in", "route", "small", "check", "large", "out"],
            state: [
              "q='Why was I double-charged in March?'",
              "intent=billing, looked simple -> small",
              "answer invents a refund policy",
              "no source for policy claim -> fail",
              "large model calls billing tools, grounded answer",
              "served by large model, escalation logged",
            ],
            result: "Escalation caught a bad answer before the user saw it. Log escalation rate per route to tune the router.",
          },
          {
            label: "Primary provider down, fallback takes over",
            path: ["in", "route", "large", "backup", "out"],
            state: [
              "q='Draft a migration plan for our schema'",
              "intent=complex -> large",
              "503 twice within timeout budget",
              "same prompt on backup provider, tested in evals",
              "served by backup, flagged in metrics",
            ],
            result: "Users get an answer. Only fall back to models you have evaluated on the same prompts, or the fallback becomes a quality incident.",
          },
        ],
        "Step through three requests and watch where each one ends up.",
      ),
      quiz(
        "What is the best signal for escalating from a small model to a large one?",
        [
            "A computable check failing: invalid schema, missing citation, or tool error",
            "The small model saying it is not very sure of its own answer",
            "The question being long, since long questions are nearly always the hard ones",
        ],
        0,
        "Self-reported confidence is unreliable. Use checks you can compute, then measure how often each route escalates.",
      ),
      sort(
        "Good fallback practice or trap?",
        ["Good practice", "Trap"],
        [
          ["Run the eval suite against the fallback model too", 0],
          ["Prompts tuned for one model, sent unchanged to a very different one", 1],
          ["A circuit breaker that stops hammering a failing provider", 0],
          ["Retrying the primary forever before trying the fallback", 1],
          ["Tag every response with the model that actually served it", 0],
        ],
        "A fallback is only as good as its testing and observability.",
      ),
      cel("Traffic Director", 40, "You can send each request down the right lane."),
    ]),
    lesson("latency-and-streaming", "Latency and streaming", 1, 9, [
      card(
        "Users feel the first token, not the last",
        [
          "Time to first token (TTFT) is how long before anything appears. Total time is how long until it is done. Streaming tokens as they arrive makes a 10-second answer feel responsive, while a blank screen for 10 seconds feels broken.",
          "Agents add a twist: long gaps while tools run. Stream progress events ('Searching orders...', 'Reading 3 files...') and run independent tool calls in parallel instead of one after another.",
        ],
        "think",
      ),
      trace(
        "One agent turn, before and after tuning",
        [
          ["user", "Compare our Q3 churn to Q2 and list the top three reasons customers gave."],
          ["think", "Need churn numbers for two quarters and the exit survey text. These three lookups do not depend on each other."],
          ["call", "parallel: get_churn{q:\"Q2\"} | get_churn{q:\"Q3\"} | search_exit_surveys{q:\"Q3\", limit:200}", "One turn, three calls at once. Sequential would take the sum of their times; parallel takes roughly the slowest one."],
          ["result", "UI stream: 'Fetching churn for Q2 and Q3... searching 200 exit surveys...'", "Progress events fill the wait so users know work is happening."],
          ["result", "Q2 churn 4.1%, Q3 churn 5.0%, 200 survey snippets returned"],
          ["think", "Summarizing 200 snippets with the large model is slow. A small model can cluster reasons first."],
          ["call", "small_model.cluster_reasons{snippets: 200}  ->  [pricing, missing SSO, slow support]"],
          ["final", "Streamed: 'Q3 churn rose from 4.1% to 5.0%. Top reasons: pricing, missing SSO, slow support...'"],
        ],
        {
          at: 2,
          question: "The three lookups are independent. How should the agent issue them?",
          options: [
            "One at a time, so results come back in order",
            "In parallel in a single turn, then continue when all return",
            "Skip the surveys to save time",
          ],
          answer: 1,
          explain: "Independent calls should run together. It cuts wall-clock time and model round trips.",
        },
      ),
      sort(
        "Mostly helps TTFT, or total time?",
        ["Time to first token", "Total completion time"],
        [
          ["Shorter prompt prefix or cached prefix", 0],
          ["Streaming the response to the UI", 0],
          ["Running independent tool calls in parallel", 1],
          ["Using a smaller model for a summarizing subtask", 1],
          ["Capping max output length for a chat reply", 1],
        ],
        "TTFT is about how quickly generation starts. Total time is about how much work happens after.",
      ),
      quiz(
        "Your p50 latency is fine but p99 is terrible. What do you look at first?",
        [
            "The average token count per request, since longer outputs mean slower responses",
            "Traces of the slowest requests: long tool calls, retries, or runaway loops",
            "Moving the whole app to a smaller, faster model to cut every request's time",
        ],
        1,
        "Tail latency usually hides in a few bad paths. Look at the slow traces before changing anything global.",
      ),
      cel("Speed Tuner", 35, "Your agents feel fast because they show their work."),
    ]),
    lesson("cost-control", "Cost control", 2, 10, [
      card(
        "Count tokens like money, because they are",
        [
          "Agent cost is mostly input tokens resent every turn: system prompt, tool definitions, conversation history, tool results. A 20-step run can pay for the same 10,000-token prefix 20 times.",
          "The main levers: prompt caching for a stable prefix, smaller models for subtasks, trimming tool results before they enter context, batch processing for work that can wait, and hard budgets per run so a stuck loop cannot burn money all night.",
        ],
        "think",
      ),
      compare(
        "Same agent, two layouts",
        [
          "Volatile content first",
          "[timestamp + user name] [system prompt] [40 tool definitions] [history]",
          "Cache misses every turn because the first bytes change each request. Full price for the whole prefix, every time.",
        ],
        [
          "Stable prefix first",
          "[system prompt] [40 tool definitions] [history] [timestamp + user name in the latest message]",
          "The long, unchanging prefix is reusable across turns and users, so cached input is billed at a reduced rate and starts faster.",
        ],
        "Caching usually matches on an exact prefix. Put stable things first and changing things last.",
      ),
      trace(
        "A run that hits its budget",
        [
          ["user", "Find every TODO in the monorepo and open issues for the important ones."],
          ["guard", "Run budget: max 40 steps, max 400k tokens, max $3.00 equivalent. Current: 0 / 0 / 0.", "Budgets are enforced by your code, not by asking the model to be frugal."],
          ["call", "grep_repo{pattern:\"TODO\"}  ->  2,314 matches"],
          ["think", "Too many to read with the large model. Use a small model to rate each TODO, keep only the top ones."],
          ["call", "small_model.batch_classify{items: 2314, labels:[important, minor]}  ->  61 important"],
          ["guard", "Tokens used 380k of 400k. Steps 22 of 40.", "Near the limit, the run should wrap up, not keep exploring."],
          ["human", "Budget nearly spent. Open 61 issues now, or review the list first?"],
          ["final", "Posted a list of 61 important TODOs for review. Token accounting: 380k tokens, 70% on the small model."],
        ],
        {
          at: 6,
          question: "The run is near its token budget with 61 issues still to file. What is the best move?",
          options: [
            "Raise the budget automatically and keep going",
            "Stop, summarize progress, and hand off to a person to approve the next step",
            "Silently drop the remaining work and report success",
          ],
          answer: 1,
          explain: "Budgets should end in a clean handoff with honest accounting, not a silent stop or a quiet override.",
        },
      ),
      quiz(
        "Which metric best tells you whether cost work is paying off?",
        [
            "Total monthly spend, since it is the bill that finance actually sees",
            "Average tokens per request, since fewer tokens means a cheaper app",
            "Cost per successful task, alongside its quality score",
        ],
        2,
        "Spend can drop because usage dropped, and tokens can drop while answers get worse. Cost per successful outcome keeps you honest.",
      ),
      cel("Budget Boss", 40, "You make agents both smart and affordable."),
    ]),
    lesson("rate-limits-and-queues", "Rate limits and queues", 3, 10, [
      card(
        "429 means slow down, not give up",
        [
          "Providers limit requests and tokens per minute. When you go over, you get HTTP 429, often with a Retry-After header. Overload errors (often 503 or similar) are also worth retrying. Most 4xx errors, like a bad request, are not.",
          "Retry with exponential backoff plus random jitter so a thousand clients do not all retry at the same instant. For long agent runs, do not hold a web request open: put the job on a queue, let workers pull at a pace your limits allow, and report progress.",
        ],
        "think",
      ),
      trace(
        "A worker hits the rate limit",
        [
          ["call", "POST /v1/messages  job=report-118  attempt=1"],
          ["error", "429 Too Many Requests  retry-after: 2", "Respect Retry-After when present. It is the provider telling you exactly how long to wait."],
          ["think", "Wait 2s per header, then retry."],
          ["call", "POST /v1/messages  attempt=2  (after 2.0s)"],
          ["error", "429 Too Many Requests  (no retry-after)"],
          ["think", "No header. Backoff = min(cap, base * 2^attempt) with full jitter -> random between 0 and 4s. Chose 2.7s.", "Jitter spreads retries out. Without it, synchronized clients create retry storms."],
          ["call", "POST /v1/messages  attempt=3  (after 2.7s)"],
          ["result", "200 OK  job=report-118 step 4/9 complete"],
          ["final", "Worker continues. Metrics: 2 retries, 4.7s added latency, job still within its deadline."],
        ],
        {
          at: 5,
          question: "The second 429 has no Retry-After. What should the worker do?",
          options: [
            "Retry immediately, the limit has probably reset",
            "Back off exponentially with random jitter, up to a max attempts cap",
            "Fail the whole job and alert on-call",
          ],
          answer: 1,
          explain: "Exponential backoff with jitter and a cap is the standard. Immediate retries make limits worse; failing on one 429 is too fragile.",
        },
      ),
      sort(
        "Retry, or fail fast?",
        ["Retry with backoff", "Do not retry"],
        [
          ["429 Too Many Requests", 0],
          ["503 / overloaded", 0],
          ["Network timeout on an idempotent call", 0],
          ["400 Bad Request: invalid JSON in body", 1],
          ["401 Unauthorized: key revoked", 1],
          ["Timeout on 'charge_card' with no idempotency key", 1],
        ],
        "Retry transient failures. Never blindly retry a side effect that might already have happened; use idempotency keys.",
      ),
      quiz(
        "Users submit 'research this company' jobs that take 5 to 15 minutes each. Best architecture?",
        [
            "Queue the job, return a job ID, and have workers process it and notify when done",
            "Keep the HTTP request open until done, with a long timeout and a loading spinner",
            "Run every job at once on separate threads, so each finishes as fast as possible",
        ],
        0,
        "A queue absorbs bursts, keeps you under limits, survives restarts with checkpoints, and decouples users from provider hiccups.",
      ),
      cel("Queue Master", 40, "Your agents bend under load instead of breaking."),
    ]),
    lesson("incidents-and-rollbacks", "Incidents and rollbacks", 4, 11, [
      card(
        "Prompts are code. Ship them like code.",
        [
          "In an agent, behavior lives in the prompt, the model version, the tool definitions and the config. Change any one and behavior changes. Version all of them together, and record in every trace which versions served it.",
          "Roll out changes to a small canary slice first, watch quality and error metrics, then widen. Keep a kill switch: a flag that disables a tool, a feature or the whole agent instantly without a deploy. Rolling back should be one config change, rehearsed before you need it.",
        ],
        "think",
      ),
      trace(
        "A bad prompt change hits production",
        [
          ["result", "09:00  prompt support-v42 rolled out to 5% canary (v41 serves 95%)", "Canary first. The old version is still live for most users."],
          ["guard", "09:20  Alert: canary refund_tool calls up 6x vs control; eval spot-check flags 'refund offered without eligibility check'"],
          ["think", "Only the canary changed. The diff in v42 removed the line 'Check eligibility before offering refunds'."],
          ["human", "On-call: is this real or noise? Sample of 20 canary traces: 9 offered refunds to ineligible users."],
          ["call", "flags.set{\"refund_tool_enabled\": false}", "Kill switch first to stop harm in seconds, then roll back."],
          ["call", "deploy.set_prompt_version{agent:\"support\", version:\"v41\", traffic:100}"],
          ["result", "09:31  Canary refund rate back to baseline. refund_tool re-enabled on v41."],
          ["final", "Postmortem: add eligibility regression case to eval suite; require evals to pass before any canary."],
        ],
        {
          at: 4,
          question: "On-call confirmed the canary is giving improper refunds. What first?",
          options: [
            "Edit the prompt in production to add the missing line back",
            "Flip the kill switch to stop the harmful action, then roll back to v41",
            "Wait for the canary period to end and compare final metrics",
          ],
          answer: 1,
          explain: "Stop the bleeding with a known-safe action, then restore the last good version. Hot-editing under pressure creates a new untested version.",
        },
      ),
      sort(
        "Before an incident, or after one?",
        ["Set up beforehand", "Do during and after"],
        [
          ["Version prompts, models and tool configs together", 0],
          ["Kill-switch flags for risky tools", 0],
          ["Turn the failing case into a permanent eval", 1],
          ["Canary rollout with automatic metric comparison", 0],
          ["Blameless postmortem with a timeline from traces", 1],
        ],
        "Most of incident response is preparation. The rest is learning so it does not happen twice.",
      ),
      quiz(
        "Your provider updates the model behind an alias you use, and behavior shifts overnight. How do you prevent this?",
        [
            "Keep using the alias, but run a nightly script that alerts you when outputs change",
            "Pin an exact model version, and upgrade deliberately with evals and a canary",
            "Add 'behave exactly like yesterday' to the system prompt and keep the alias",
        ],
        1,
        "Floating aliases trade control for convenience. In production, pin versions and treat upgrades as releases.",
      ),
      cel("Calm Commander", 45, "When things break, you know exactly how to put them back."),
    ]),
  ],
};
