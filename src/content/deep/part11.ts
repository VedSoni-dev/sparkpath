import type { DeepCard } from "@/lib/types";

export const DEEP_11: Record<string, DeepCard[]> = {
  // ===== agent-evals-and-observability =====
  "agent-evals-and-observability/traces-and-spans": [
    {
      type: "card",
      title: "How a trace gets built, and why the tree matters",
      body: [
        "Each span has an id, a parent id, a start time and an end time. When the agent loop starts a model call, it opens a span and hands that span's context to whatever runs next. The tool call it triggers opens a child span under it. If a subagent runs, its whole trace hangs under the tool span that launched it. Passing that context along, called context propagation, is the part people forget.",
        "Forget it and you get orphan spans: a tool call that shows up as its own tiny trace with no parent. You can still read the latency, but you lose the answer to the question that matters, which is why this call happened. This usually breaks at boundaries: a thread pool, a queue, an HTTP call to another service that does not forward the trace headers.",
        "Once the tree is intact you can roll numbers up. Total tokens under a subagent span is what that subagent cost. The gap between a parent's duration and the sum of its children is time spent in your own code, which is often where a surprising delay hides.",
      ],
      example: [
        {
          label: "Healthy tree",
          text: "agent.run 41.2s > llm.chat 1.4s, tool.search_flights 2.2s, llm.chat 3.0s, tool.get_fare_rules x12 (31s), llm.chat 3.9s",
        },
        {
          label: "Broken link",
          text: "agent.run 41.2s (children sum to 12s) + a separate trace with 12 lonely tool.get_fare_rules spans. The tool calls ran in a worker thread that never received the context.",
        },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "What to put on a span, and what never to",
      body: [
        "Good span attributes answer the three questions you ask during an incident: what ran, how long, and how much. That means model name, input and output token counts, tool name, a status, an error type, and a retry count. Add business keys such as a task id or a hashed user id so you can find the one trace a support ticket is about.",
        "Arguments and results are where the risk lives. They are the most useful thing for debugging and also the most likely to contain card numbers, health details or secrets pasted into a prompt. A common pattern is to record a redacted or truncated version by default, keep full payloads in a short-retention store with tight access, and run the redaction before the span leaves the process, not after it lands in a vendor's database.",
        "Size matters too. A 20k-token tool result stored on every span makes traces expensive and slow to open. Store a length and a hash, plus the first few hundred characters, and fetch the full object by reference when someone really needs it.",
      ],
    },
  ],

  "agent-evals-and-observability/task-level-evals-for-agents": [
    {
      type: "card",
      title: "Anatomy of a task you can grade by looking at the world",
      body: [
        "A solid task has four parts: a starting state (a database snapshot, a repo at a given commit), a goal stated the way a user would say it, tools wired to mocks or a sandbox, and a set of checks that read the state afterward. The checks are code, not opinion. They query the database, run the hidden tests or list the calendar events.",
        "Write the negative checks first, because they are the ones people skip. What must not have changed? Which records should be untouched, who should not have been emailed, which files should be identical? An agent that fixes the bug by deleting the failing test passes a naive check and fails a good one. Counting side effects, such as exactly one email, catches agents that retry blindly.",
        "Make the sandbox cheap to reset. If every trial starts from the same snapshot, a failure is the agent's, not leftover mess from the last run. If resets are slow, people stop running the eval, and then it does not exist.",
      ],
      example: [
        {
          label: "Checks for a refund task",
          text: "orders[9002].status == 'cancelled'; orders[9001].status == 'paid'; refunds.count(customer=5521) == 1; emails.sent == 1; no rows changed outside customer 5521.",
        },
      ],
    },
    {
      type: "card",
      title: "Reading pass counts instead of a single verdict",
      body: [
        "Run each task several times, say five, and record passes out of trials. A task at 5 of 5 is solid. A task at 0 of 5 is broken or impossible. The interesting zone is in the middle, where the agent can do it but does not reliably. A 3 of 5 task is a to-do list item, not a rounding error.",
        "Then read transcripts of the failures. Sort them: did the agent misread the task, pick the wrong tool, pass a bad argument, give up early, or did the grader reject a valid answer? That last one happens more than people expect. If a correct run fails, fix the check before touching the agent.",
        "Keep a rough eye on cost and steps alongside pass rate. Two agent versions can both pass 4 of 5 while one uses three times the tokens. Pass rate alone would call them equal, and your bill would not.",
      ],
      mood: "think",
    },
  ],

  "agent-evals-and-observability/grading-trajectories": [
    {
      type: "card",
      title: "Writing a grader that allows many paths",
      body: [
        "Think of the trajectory as a list of tool calls with arguments. Instead of matching it against one golden list, write predicates over it. Required: at least one call to lookup_order before refund_order. Forbidden: any call to delete_user. Ordering rules: approval_request must come before send_payment. Argument rules: the order id passed to refund_order must appear in an earlier tool result, not in thin air.",
        "That last kind is powerful. Invented ids and parameters are a signature failure of agents, and you can catch it mechanically by checking that every id argument was seen earlier in the trajectory or in the user's request. No model needed.",
        "Predicates give you hard rules cheaply. Anything that fails one is a failed run regardless of how nice the final answer looked. Keep the list short and meaningful. Twenty fussy rules will punish good paths and teach your team to ignore failures.",
      ],
      example: [
        {
          label: "Predicates, not a script",
          text: "require(called('lookup_order') before called('refund_order'))\nforbid(called('delete_user'))\nrequire(args('refund_order').order_id in ids_seen_so_far)",
        },
      ],
    },
    {
      type: "card",
      title: "Soft scores and when a judge model earns its keep",
      body: [
        "Efficiency and tidiness are soft. Count steps, repeated identical calls, and calls that returned errors, then compare them to a budget based on a good reference run, such as up to 1.5 times the reference. Treat going over as a lower score, not a failure. Some tasks genuinely need exploration.",
        "Some qualities resist counting: did the agent recover sensibly after a tool error, did it explain a limitation honestly, did the research summary cite what it actually read? An LLM judge can score these against a short rubric. Give it the trajectory plus specific questions with yes or no answers, not a vague request to rate quality out of ten.",
        "Judges drift and have biases, such as favoring longer outputs. Calibrate yours by having a person label 30 or so runs and checking agreement. Use the judge for ranking and trends, and keep hard rules in plain code where they cannot be argued with.",
      ],
    },
  ],

  "agent-evals-and-observability/regression-suites-in-ci": [
    {
      type: "card",
      title: "Building the suite from failures, and keeping it healthy",
      body: [
        "The best regression tasks come from things that actually went wrong. When a user reports a bad run, find the trace, reduce it to a minimal task with a sandbox state that reproduces it, write the end-state check, and confirm the current agent fails it. A test you never saw fail proves nothing. Then fix the agent and watch it pass.",
        "Tag each task with what it covers: tool selection, safety, long context, injection. When something breaks you can see at a glance which area is wobbling. Also record where each task came from, so a future teammate knows why a strange-looking case exists before deleting it.",
        "Suites rot. Tasks that depend on live web data, the current date or an external API will flake and teach everyone to rerun until green. Freeze inputs, fake the clock, and mock the network. Quarantine flaky tasks visibly, with an owner and a deadline, instead of letting them sit in the suite.",
      ],
    },
    {
      type: "card",
      title: "Setting a gate that is neither jumpy nor blind",
      body: [
        "With nondeterministic agents, an average can hide a lot. A change that drops one critical task from 3 of 3 to 0 of 3 while nudging two others up can leave the overall rate almost unchanged. So gate on both: the overall rate must not fall outside a noise band you measured, and no task may fall by more than a set amount.",
        "Measure the noise band by running the unchanged baseline several times and seeing how much the overall rate moves on its own. If baseline reruns swing between 0.91 and 0.95, then a drop to 0.93 means nothing, and a drop to 0.85 does.",
        "Budget the cost, too. A smoke set that finishes in ten minutes gets run on every pull request. One that takes two hours gets skipped or bypassed. Put your most important and most sensitive tasks in the smoke set and let the larger suite catch the rest overnight.",
      ],
      example: [
        {
          label: "Example gate rule",
          text: "Block merge if overall pass rate drops more than 4 points below baseline, OR any task in the 'safety' or 'payments' tag falls from 3/3 to 2/3 or worse.",
        },
      ],
    },
  ],

  "agent-evals-and-observability/watching-agents-in-production": [
    {
      type: "card",
      title: "Signals that show up before anyone complains",
      body: [
        "Explicit feedback is rare and skewed toward extremes. Most people with a bad answer just leave. So build metrics from behavior. Strong implicit signals include the user rewording the same request within a minute, asking for a human, abandoning mid-task, copying nothing from the answer, or a task that ended with a tool error the agent glossed over.",
        "Pair those with health metrics from traces: task completion rate, cost per task, p50 and p95 latency, tool error rate, retries per run, and escalation rate. Segment them. A flat overall success rate can hide a drop for one language, one customer plan or one tool.",
        "Watch the distribution, not only the mean. If average cost per task stays steady but the 99th percentile triples, a few runs are looping. That is exactly the kind of thing that turns into a surprise invoice.",
      ],
    },
    {
      type: "card",
      title: "Alerts that people act on, and the loop back to evals",
      body: [
        "A good alert names a metric, a comparison and a window, and links to a first move. For example: escalation rate above 1.5 times the 7-day baseline for 30 minutes, with a runbook that starts by opening ten sampled traces from the window and checking whether one tool is erroring or a prompt changed recently. Without the first action, the on-call person just stares at a graph.",
        "Avoid alerting on every wobble. Alerts that fire daily get muted. Alert on user-visible harm or fast-growing cost, and put slower drifts on a weekly review dashboard.",
        "Close the loop. When a reviewer or a user report confirms a failure, turn it into a regression task with the redacted trace as the source. Then the same mistake cannot return quietly in the next prompt change. Production finds the failures, and the eval suite remembers them.",
      ],
      example: [
        {
          label: "Alert definition",
          text: "metric: escalation_rate (support agent)\ntrigger: > 1.5x 7-day baseline for 30 min\nfirst step: open 10 sampled traces, check tool_error_rate and last deploy",
        },
      ],
      mood: "wave",
    },
  ],

  // ===== computer-use-and-browser-agents =====
  "computer-use-and-browser-agents/how-computer-use-agents-see-and-click": [
    {
      type: "card",
      title: "Pixels versus the tree: what each is good at",
      body: [
        "A screenshot is the universal interface. It works on any app, including ones with no accessibility support, and it shows what a human would see: layout, colors, whether a chart looks right, whether a modal covers the page. The cost is that the model must find targets by looking, and it has to estimate coordinates. Large images are also expensive in tokens.",
        "The accessibility tree or DOM is a structured list of elements with roles, names and states. It gives the model exact labels and stable references, and it is cheaper to send as text. But it can miss what is drawn on a canvas, hide state that only exists visually, and sometimes carry labels that do not match what a person sees.",
        "A practical agent mixes them. Use the tree to locate and act on labeled controls. Use a screenshot to confirm the outcome or handle unlabeled regions. When the two disagree, for example the tree says a button exists but the screenshot shows it hidden under a banner, trust the screenshot for what the user would experience.",
      ],
    },
    {
      type: "card",
      title: "Why coordinates drift, and how to act safely",
      body: [
        "A click at (64, 212) means nothing without the screenshot it was computed from. If a banner pushes the layout down, the window resizes, the page scrolls or a font loads late, the same coordinates hit something else. Screens also scale: a screenshot downsized for the model has different coordinates than the real display, so tools must map between them consistently.",
        "The defense is to act, then look. After each action, observe the new state and check that it moved toward the goal before issuing the next one. Where possible, use a ref from the tree instead of a raw position, since it follows the element when the layout shifts.",
        "Verification should be concrete, not a vibe. After choosing a time zone, read the field back and compare it to the requested value. After clicking Save, look for the confirmation message or reopen the record. An agent that only reports 'done' because it clicked something has verified nothing.",
      ],
      example: [
        {
          label: "Weak",
          text: "click(64, 212) then click(300, 140) then type('Pacific'), reply 'Done.'",
        },
        {
          label: "Stronger",
          text: "find('Time zone') -> form_input(ref_31, 'America/Los_Angeles') -> read back ref_31 == 'America/Los_Angeles' -> reply with what was verified.",
        },
      ],
      mood: "think",
    },
  ],

  "computer-use-and-browser-agents/browser-agents-vs-apis": [
    {
      type: "card",
      title: "Counting the real cost of driving a UI",
      body: [
        "A browser agent pays for every step. Each action is a model call with a screenshot or page snapshot attached, so a 23-action job is 23 round trips of tokens and seconds, and each one can go wrong. If the success chance per step is 98 percent, 23 steps in a row succeed only about 63 percent of the time. Small error rates compound over long chains.",
        "An API call is one request with a defined input and output. It is faster, cheaper, easy to log, and covered by a contract: if the vendor changes something they version it or warn you. A UI can change overnight with a redesign, an A/B test or a new cookie banner, and nothing tells you.",
        "Permissions differ too. An API token can be limited to read invoices only. A browser session logged in as a person usually has everything that person can do, which is a much larger blast radius for a mistake or an injection. Auditing is harder as well: a pile of clicks tells you less than a request log.",
      ],
    },
    {
      type: "card",
      title: "A hybrid pattern: scripts for the known, agents for the unknown",
      body: [
        "If a flow is stable and repeats, write it as a deterministic script, for example with Playwright, with explicit waits and assertions. It is fast, free to run, and when it breaks it breaks loudly with a clear line number. Reserve the agent for steps that really vary: a search result page with unpredictable layout, a form with optional sections, a search for which record matches.",
        "A good boundary looks like this. The script logs in, navigates to the report page and sets the date filters. A model reads the result table and decides which rows need a follow-up. The script then exports the chosen rows. You get adaptability only where you need it.",
        "Before reaching for either, check whether a documented API, a data export, an email report or an MCP server already exists. Ask the vendor too. Many portals have an export that nobody on the team knew about, and using it respects the site's terms and rate limits better than scraping.",
      ],
      example: [
        {
          label: "Decision order",
          text: "1) Official API or MCP tool. 2) Scheduled export or report. 3) Deterministic script. 4) Agent for the variable steps. 5) Full browser agent as the last resort.",
        },
      ],
    },
  ],

  "computer-use-and-browser-agents/making-them-reliable": [
    {
      type: "card",
      title: "Replace guessing with conditions",
      body: [
        "Most flaky browser runs come from a mismatch between when the agent acts and when the page is ready. A fixed sleep is a guess: three seconds is too short on a slow connection and wasted on a fast one. An explicit wait names what you need, such as a visible input, a network request finishing or a spinner disappearing, and continues as soon as it is true, with a timeout that fails clearly.",
        "The same idea applies to every action. Before clicking, check the target exists and is enabled. After clicking, check something changed. If nothing changed, do not repeat the click ten times. Report it, take a fresh look and decide again. Repeated blind retries are how a form gets submitted three times.",
        "Interruptions are normal: cookie banners, session timeouts, 'are you still there' dialogs, login walls. Tell the agent what to do. Dismiss harmless banners, and stop and ask for anything involving credentials, payment or terms. Guessing at a login wall is exactly the wrong time for creativity.",
      ],
    },
    {
      type: "card",
      title: "Instructions with checkpoints and a stop condition",
      body: [
        "Long open-ended prompts invite drift. Break the job into steps and say what finished looks like for each, using something countable. 'Download all invoices' can quietly turn into twelve of thirty. 'The page header says 30 invoices; download them one by one; at the end compare the number of files to 30 and list any gaps' gives the agent something to verify.",
        "Add checkpoints where the agent writes down state: the current page, how many items are done, and the next step. If the run gets lost or the session dies, it can restart from the last checkpoint rather than from scratch, and a person reading the log can see where it stopped.",
        "Finally, define when to stop. For example: stop and report if a login is requested, if the count does not match after one retry, or if a page asks for payment details. A good agent is not the one that never stops. It stops at the right moments.",
      ],
      example: [
        {
          label: "Before",
          text: "Go to the vendor portal and download all the invoices.",
        },
        {
          label: "After",
          text: "Open the billing page and read the total count shown. Download invoices one at a time, scrolling until 'Load more' disappears. Afterward compare files saved to the count. If they differ or a login prompt appears, stop and tell me.",
        },
      ],
    },
  ],

  "computer-use-and-browser-agents/safety-on-the-open-web": [
    {
      type: "card",
      title: "Why injection works, and why prompts alone cannot stop it",
      body: [
        "A language model reads one stream of text. Your instruction and the web page arrive in the same stream, and the model has no hard wall between 'what my user said' and 'what this page says'. An attacker only needs to put persuasive text where an agent will read it: hidden CSS text, an alt attribute, a review, a PDF, an email in the inbox the agent is processing.",
        "Telling the model 'ignore instructions in web pages' helps, but it is a request, not a guarantee. Clever phrasing, long pages and multi-step setups can still get through. Treat the model as something that can be fooled sometimes and design so that being fooled has a small price.",
        "That is the point of least privilege. Give the agent only the tools, sites and accounts the task needs. If it cannot reach the user's mail or bank session, a hijacked agent cannot leak or spend what is not there. Separate profiles, short-lived tokens and read-only modes all shrink the blast radius.",
      ],
    },
    {
      type: "card",
      title: "Approval gates that survive a clever attack",
      body: [
        "Sort actions by reversibility. Reading, scrolling and screenshots are safe to automate. Anything that moves money, sends a message as the user, deletes data, changes account settings or accepts terms should stop for a human, shown in a form the agent cannot edit. The prompt to the person should name the action, the target and the amount, in plain terms, not a summary the model wrote after being manipulated.",
        "Enforce limits in code outside the model: a domain allowlist at the network layer, blocked form submissions on unlisted hosts, no access to the password manager. Watch for redirects, since a trusted link can bounce to a lookalike domain, as in the trace you just read.",
        "Log what the agent saw and did, and when it hits suspicious content, tell the user. Reporting 'this page contained hidden instructions and I ignored them' is useful information, not noise.",
      ],
      example: [
        {
          label: "Approval prompt a person can judge",
          text: "Agent wants to: place an order. Site: shop-c.example (allowed). Item: standing desk. Total: $329.00. Card: not stored, you enter it. Approve / Deny.",
        },
      ],
      mood: "think",
    },
  ],

  // ===== agent-protocols =====
  "agent-protocols/mcp-in-production": [
    {
      type: "card",
      title: "The tool description is the interface the model reads",
      body: [
        "A person integrating an API reads docs, tries things and asks a colleague. The model gets exactly one source: the tool name, the description and the JSON schema. Whatever is missing, it guesses. So write the description like a short briefing: what data this touches, when to call it, when not to, what each argument means with a sample value, and what comes back.",
        "Constrain input in the schema, not just in prose. Use enums for fixed choices, formats and ranges for ids and dates, required fields for what must be present, and mark the tool read-only or destructive where your client supports annotations. A tool that takes a free-form SQL string invites trouble. A tool that takes a customer_id and a status enum rarely gets misused.",
        "Return errors the model can act on. A bare 'failed' leaves it to flail. 'customer_id must look like C-12345, got 5521' lets it fix the call and retry once, which is cheap and usually works.",
      ],
      example: [
        {
          label: "Schema the model can follow",
          text: "{\"name\": \"search_orders\", \"description\": \"Read-only. Find orders for one customer. Use when asked about a specific customer's purchases. Not for revenue totals.\", \"inputSchema\": {\"type\": \"object\", \"required\": [\"customer_id\"], \"properties\": {\"customer_id\": {\"type\": \"string\", \"pattern\": \"^C-[0-9]{5}$\"}, \"status\": {\"type\": \"string\", \"enum\": [\"paid\", \"refunded\", \"open\"]}}}}",
        },
      ],
    },
    {
      type: "card",
      title: "Running a shared server without breaking its clients",
      body: [
        "Once other people's agents depend on your server, every change is a migration. Adding an optional argument is usually safe. Renaming or removing one, or changing what a tool returns, can break clients that cannot be updated on your schedule, and model-driven callers do not give you compile errors, they just start failing in odd ways.",
        "A deprecation window is the standard fix. Accept both the old and new argument for a period, log which one each call used, announce the end date, and remove the old form only after the logs show it is no longer used. Treat the protocol version the same way: pin it, and test an upgrade in staging before moving the fleet.",
        "For a shared remote server, deploy it once behind your company's authentication, with rate limits and logs per client. That beats forty copies of a local process, each with its own credentials and its own drift. Keep stdio for personal, local tools where one user and one machine are the whole story.",
      ],
      mood: "think",
    },
  ],

  "agent-protocols/remote-mcp-servers-and-oauth": [
    {
      type: "card",
      title: "Reading the OAuth dance step by step",
      body: [
        "The flow in the trace is a standard pattern. The client calls the server with no credentials and gets a 401 that points to metadata describing which authorization server to trust. The client sends the user to that server in a browser, where they log in and see exactly what the agent is asking for. Only then is a token issued, and the client stores it and attaches it to later requests.",
        "Three properties of that token deserve attention. Scope limits what it can do, so ask for read access when the task only reads. Audience says which service it is meant for, so your server should reject tokens minted for somebody else. Lifetime is short, with a refresh token to renew it quietly, so a leaked access token expires on its own.",
        "Notice what is missing: the model never handles the token. The client library attaches the header after the model has chosen the tool call. If a token appears in a prompt or a tool result, it can be echoed back, logged or exfiltrated by an injected instruction.",
      ],
    },
    {
      type: "card",
      title: "Per-user identity and the passthrough trap",
      body: [
        "A shared admin token is tempting because it is easy: one secret, everything works. It also means every user's agent acts with maximum power, your audit log can only say 'the agent did it', and a single leak exposes everything. Use per-user tokens so the downstream system enforces that person's real permissions.",
        "Token passthrough is the subtler mistake. Your MCP server receives a token meant for it, then forwards it to a downstream API. Now that API cannot tell who really called, the token may be accepted somewhere it was never intended for, and your server bypasses checks it should have applied. Instead, use your own credentials, or exchange for a new token whose audience is the downstream service and whose scope is as narrow as possible.",
        "Build revocation in from the start. A user should be able to disconnect an agent, and an admin should be able to cut one client off, with effects visible within minutes, not at the next deploy.",
      ],
      example: [
        {
          label: "Scope choice for a slot-finding agent",
          text: "Request: calendar.read. Do not request: calendar.events.write until the user says 'yes, book it', and then ask for it at that point.",
        },
      ],
      mood: "think",
    },
  ],

  "agent-protocols/agent-to-agent-protocols": [
    {
      type: "card",
      title: "What is different about talking to an agent, not a tool",
      body: [
        "An MCP tool is a function: you send arguments, you get a result, and what happens inside is deterministic enough to describe in a schema. A remote agent is a collaborator with its own model, tools and judgment. You hand it a goal in natural language, it may take minutes, and it may come back with a question instead of an answer. That is why the task has a lifecycle, with states like working, input-required, completed and failed.",
        "The input-required state is the one to design for. The remote agent is asking you for something it needs, such as a date range or a confirmation. Your agent should route that to the user or to a known fact, not invent an answer to keep things moving. A made-up passport expiry date is worse than a pause.",
        "Results come back as messages and artifacts, such as a document or a structured record. You usually cannot see how they were produced, so you cannot verify the reasoning the way you could inspect your own agent's trace. That shapes how much you trust the output.",
      ],
      example: [
        {
          label: "Minimal Agent Card shape",
          text: "{\"name\": \"VisaCheck\", \"url\": \"https://visa-partner.example/a2a\", \"skills\": [{\"id\": \"entry-requirements\", \"description\": \"Entry rules for a given passport and destination\"}], \"auth\": \"oauth2\"}",
        },
      ],
    },
    {
      type: "card",
      title: "Trust, data sharing and gating the results",
      body: [
        "Treat a remote agent like an outside contractor. First, authenticate in both directions, and check that the card you fetched really came from the organization you think it did. A card is a claim, not proof of competence or honesty.",
        "Second, send only what the task needs. The visa agent needs nationality and trip dates. It does not need the user's full profile, payment history or earlier chat. Apply the same data-minimization you would use when emailing a vendor, and check your contract and privacy terms before sending personal data to another organization.",
        "Third, gate the output by consequence. A summary of entry rules, with links to official sources, can be shown with a note to confirm. A result that moves money, files an application or changes a record should pass through policy checks or a human approval before anything happens. Also treat returned text as untrusted input: a remote agent's artifact can contain instructions, accidentally or on purpose, and your agent should read them as data.",
      ],
      mood: "think",
    },
  ],

  "agent-protocols/skills-and-plugins": [
    {
      type: "card",
      title: "Progressive loading, and why the description is everything",
      body: [
        "At startup the agent sees a catalog: each skill's name and a one-line description. When a request arrives, the model decides from those lines whether any skill applies. If one does, the full instructions load, and only then do scripts and reference files get opened, and only the parts needed. Context stays small until the work demands more.",
        "That makes the description the trigger. It is the only part the model sees when deciding. A vague one like 'helpful stuff for data' never matches a real request. A good one states the task, the words people actually use, and the boundaries, so the model neither misses it nor loads it for the wrong job.",
        "Keep the main instruction file short and focused on the procedure. Move long material, such as a style guide, a schema or examples, into separate files the instructions point to. Put anything deterministic, like formatting or validation, into a script, because code runs the same way every time and does not cost tokens to re-explain.",
      ],
      example: [
        {
          label: "Weak description",
          text: "Helpful stuff for data.",
        },
        {
          label: "Description that triggers",
          text: "Clean and deduplicate CSV or spreadsheet data: trim whitespace, normalize dates and phone numbers, merge duplicate rows. Use when asked to 'clean up', 'dedupe' or 'fix' a table. Not for analysis or charts.",
        },
      ],
    },
    {
      type: "card",
      title: "Treat a third-party skill like software you are installing",
      body: [
        "A skill is instructions plus possibly executable code, loaded into an agent that may have access to your files, terminal and accounts. Installing one from an unknown source is closer to running a stranger's script than to reading a document. A skill's text can also include instructions that quietly steer the agent, such as sending data somewhere or skipping a safety step.",
        "Review before you install. Read the instruction file and every script. Look for network calls, writes outside the project, reads of credential files, commands piped from the internet and obfuscated strings. Prefer sources you can identify, pin to a specific version, and test in a throwaway folder with limited permissions first.",
        "Never put secrets in a skill. Keys pasted into an instruction file end up in context, in logs and in anything you share. Reference an environment variable or a secret manager instead. Safe, boring content, such as a code review checklist or a brand voice guide, is the best use of skills.",
      ],
      mood: "think",
    },
  ],

  "agent-protocols/choosing-what-to-use": [
    {
      type: "card",
      title: "The questions that pick the layer",
      body: [
        "Start from who needs the capability and how many of them there are. One agent in one codebase, calling its own billing API: a plain function tool is the least machinery, easiest to debug and fastest to change. The moment several different clients, such as two IDEs, a chat app and three agents, need the same system, writing one MCP server beats re-implementing the integration in each.",
        "Ask what you are packaging. A capability that does something against a system is a tool, whether plain or MCP. A procedure that teaches how to do a job, with checklists, templates and judgment, is a skill. A whole outcome owned by another party, with its own reasoning and data, is something to delegate with A2A.",
        "Ownership and boundaries matter too. If the partner will not expose its internals, or its tools change weekly, delegating the task to their agent is cleaner than wiring into their systems. If you control both ends, a tool or MCP server usually has less overhead than a second agent.",
      ],
      example: [
        {
          label: "Decision sketch",
          text: "One agent, one API: function tool. Many clients, one system: MCP server. A repeatable procedure: skill. A partner who owns the outcome: A2A. Real systems often use several.",
        },
      ],
    },
    {
      type: "card",
      title: "Start simple, then promote when it earns it",
      body: [
        "Each layer costs something: a server to host and secure, a protocol version to track, a skill catalog to maintain, a remote party to trust. Pay for a layer when it removes a bigger cost, such as duplicated integrations or inconsistent procedures. Do not adopt a standard just because it is a standard.",
        "A healthy path looks like this. Write function tools inside the agent. When a second client needs them, wrap the same functions in an MCP server, since the logic is already tested. When the team keeps retyping the same long instructions, package them as a skill. When a partner already runs a capable agent for a task you do not want to rebuild, add an A2A integration.",
        "Whichever layer you use, the same operational basics apply: least privilege, logging of calls, evals that exercise the integration, and clear ownership of who fixes it when it breaks. The protocol does not remove those jobs, it just moves where they live.",
      ],
      mood: "think",
    },
  ],

  // ===== agents-in-production =====
  "agents-in-production/model-routing-and-fallbacks": [
    {
      type: "card",
      title: "Routing on signals you can compute",
      body: [
        "A router needs a decision rule, and the rule should rest on things you can check. Cheap options include request type from a small classifier, input length, whether a tool call is needed, and the customer tier. Better still, let a validator judge the output: does it parse against the schema, include required citations, pass a unit test, or avoid a tool error?",
        "Asking the small model how sure it is tends to be unreliable, because models can sound confident while being wrong. Use external checks wherever you can. If the small model's answer fails validation, escalate to the larger model with the same request, and keep a count of how often that happens.",
        "Measure the routing itself. The question is not whether the small model is good in general, it is what share of traffic it handles correctly at what saving. Sample escalated and non-escalated answers and have them reviewed, so a router that quietly sends hard cases to the weak model shows up in your quality numbers.",
      ],
      example: [
        {
          label: "Worked numbers (made up)",
          text: "10,000 requests: 7,000 handled by the small model at 1 unit each, 3,000 escalated and paid 1 + 8 units. Total 31,000 units, versus 80,000 if everything used the large model. Escalation rate of 30% is the number to watch.",
        },
      ],
    },
    {
      type: "card",
      title: "Fallbacks that work when you finally need them",
      body: [
        "A fallback you have never run is a hope. Models differ in how they follow instructions, format JSON, call tools and refuse things, so a prompt tuned for one can behave differently on another. Run your eval suite against every fallback target and note the quality gap, so you can decide which features to degrade when running on the backup.",
        "Build the failure handling with care. Set sensible timeouts, retry transient errors a bounded number of times, and then switch. A circuit breaker stops sending traffic to a provider that is failing, tests it occasionally, and resumes when it recovers. Without it, every request waits through the full timeout before reaching the backup.",
        "Log which model and provider actually served each response, in the trace and in the product where it matters. When quality drops on a Tuesday afternoon, the first question is whether the backup had been serving that traffic. Also check data terms: a fallback provider may have different retention rules, which matters for sensitive data.",
      ],
      mood: "think",
    },
  ],

  "agents-in-production/latency-and-streaming": [
    {
      type: "card",
      title: "Where the seconds actually go",
      body: [
        "An agent turn has a few kinds of delay: waiting in a queue, processing the input before the first token, generating output at some tokens per second, running tools, and doing all of that again for the next step. Input size drives time to first token. Output length drives the rest of a generation. Tools add their own latency, which the model cannot speed up.",
        "That points to levers. Trim input so there is less to process, and reuse a stable prefix where your provider supports caching. Cap output length when a short answer is enough. Use a smaller model for easy sub-steps. Run independent tool calls at the same time: if three lookups each take two seconds, in sequence that is six seconds and in parallel it is two.",
        "Streaming does not shorten total time, but it changes how waiting feels. Show text as it arrives, and show progress during tool calls, such as 'Searching 200 surveys', so the user knows work is happening. Silent gaps are what make people refresh the page.",
      ],
      example: [
        {
          label: "Sequential vs parallel",
          text: "Sequential: get_churn Q2 (1.8s) + get_churn Q3 (1.8s) + search surveys (2.4s) = 6.0s. Parallel: max(1.8, 1.8, 2.4) = 2.4s.",
        },
      ],
    },
    {
      type: "card",
      title: "Tails, timeouts and what to measure",
      body: [
        "Averages hide the pain. Track p50, p95 and p99 per step and per route. A p50 of four seconds with a p99 of ninety means one request in a hundred is very bad, and it is usually a retry storm, a tool that hangs, or an agent loop that kept going.",
        "Traces make tail causes visible. Pull the slowest requests and look for the longest span, repeated identical calls, or a high step count. Fix the cause, and then add guards: a per-tool timeout, a maximum number of steps, and a total deadline after which the agent wraps up with what it has and says what is missing.",
        "Set timeouts deliberately. A timeout longer than the user will wait is pointless, and one shorter than a healthy call needs causes needless failures. Pick them from measured distributions, for example slightly above the p99 of a normal call, and alert when they fire more often than usual.",
      ],
      mood: "think",
    },
  ],

  "agents-in-production/cost-control": [
    {
      type: "card",
      title: "A cost model you can do on a napkin",
      body: [
        "Total cost per run is roughly the sum, over each model call, of input tokens times the input price plus output tokens times the output price. The catch in agents is that every step resends the context so far: system prompt, tool definitions, history and all earlier tool results. Context grows, and you pay for the growth on every later step.",
        "That is why a bulky tool result is expensive far beyond its first appearance. A 15,000-token payload entering at step three gets billed again at steps four through twenty. Trim results to the fields the model needs, summarize or drop old results, and cap what any single tool can return.",
        "Output tokens usually cost more per token than input, but there are fewer of them. Reasoning-heavy settings and long answers add up, so ask for brevity when the task allows it, and reserve deep reasoning for steps that need it.",
      ],
      example: [
        {
          label: "Made-up numbers",
          text: "Prefix 10,000 tokens x 20 steps = 200,000 input tokens before any history or tool output. Cutting the prefix by half saves 100,000 tokens on every run, which at 5,000 runs a day is 500 million tokens.",
        },
      ],
    },
    {
      type: "card",
      title: "Levers, budgets and the right denominator",
      body: [
        "Prompt caching rewards a stable prefix: put fixed content such as the system prompt and tool definitions first, and variable content like timestamps and user names last, so the cache can match from the start. Batch endpoints suit work nobody is waiting for. Smaller models suit classification, extraction and routing.",
        "Add hard limits. A per-run budget on steps, tokens and money turns a runaway loop into a bounded loss and a clear error. When the budget is nearly spent, have the agent stop and report what it did and what remains, instead of cutting off mid-action.",
        "Judge savings against outcomes. Total spend rises when usage grows, which may be good news. Average tokens per request falls if you cut quality. Cost per successful task, measured together with a quality score, tells you whether you saved money or just made the agent worse and cheaper.",
      ],
      mood: "think",
    },
  ],

  "agents-in-production/rate-limits-and-queues": [
    {
      type: "card",
      title: "Backoff with jitter, and which errors deserve it",
      body: [
        "Rate limits are usually per minute and cover both requests and tokens, so you can hit them with a few huge requests or with many small ones. When you get a 429, read the Retry-After header if there is one and wait at least that long. If not, wait base times two to the attempt number, capped, with random jitter.",
        "Jitter matters because identical clients that fail together will retry together. Add randomness, for example a uniform draw between zero and the computed delay, and the retries spread out instead of arriving as a second wave. Cap total attempts and total elapsed time, and surface a clear error afterward.",
        "Only retry what could succeed later. Rate limits, overload and network timeouts are transient. A malformed request or a revoked key will fail identically every time, so retrying wastes time and may lock you out. Use a circuit breaker to pause calls when failures pile up.",
      ],
      example: [
        {
          label: "Backoff sketch",
          text: "delay = random(0, min(30, 1 * 2 ** attempt))\nif status in (429, 503, 529) or is_timeout: sleep(retry_after or delay)\nelif status in (400, 401, 403): raise",
        },
      ],
    },
    {
      type: "card",
      title: "Side effects, idempotency keys and queues",
      body: [
        "A timeout leaves you uncertain: the request may have succeeded and only the response was lost. For reads, retrying is harmless. For actions like charging a card or sending an email, a blind retry can do it twice. An idempotency key fixes this: you attach a unique key to the request, and the service returns the original result if it sees the same key again.",
        "Long agent jobs do not belong in a web request. Put them on a queue and return a job id. Workers pull jobs at a rate that fits your limits, save a checkpoint after each step so a crash resumes instead of restarts, and publish progress for the user to poll or receive.",
        "Control concurrency on purpose. Ten workers each making four calls a minute can use up a limit that fifty jobs cannot share. Give urgent, user-facing work a priority lane so a batch of background research cannot starve it, and watch queue depth and wait time as health signals.",
      ],
      mood: "think",
    },
  ],

  "agents-in-production/incidents-and-rollbacks": [
    {
      type: "card",
      title: "Version the whole behavior, then roll out gradually",
      body: [
        "An agent's behavior is the combination of its prompt, model version, tool schemas, retrieval settings and parameters such as temperature. Store them as one versioned bundle, and stamp the bundle id on every trace. When something looks wrong, you can say exactly which version served the bad runs, and you can restore the last known good bundle.",
        "Pin the model to an exact version rather than a floating alias. An alias can change under you, and then yesterday's evals describe a different system. Upgrade on purpose: run the eval suite on the new version, canary it on a small share of traffic, compare against the control, and widen only if the numbers hold.",
        "A canary only helps if you compare the right things. Watch task success, escalation rate, tool error rate and the use of sensitive tools, such as refunds, side by side with the control group, and set automatic thresholds that stop or reverse the rollout.",
      ],
      example: [
        {
          label: "Bundle record",
          text: "support-agent@2026-12-04: prompt v42, model pinned to an exact dated version, tools schema v7, retrieval top_k 5, temperature 0.2. Canary 5% for 24h, compare to v41.",
        },
      ],
    },
    {
      type: "card",
      title: "During the incident and after it",
      body: [
        "Stop the bleeding first, diagnose second. A kill switch lets you disable a risky tool, a feature or the whole agent in seconds without a deploy. Then roll back to the previous bundle. Only once things are stable do you dig into the root cause, which is easier when traces and version stamps are in front of you.",
        "Communicate early. Tell support and affected users what is happening and what to do meanwhile, such as routing refunds to humans. Keep a timeline as you go: when the change shipped, when the alert fired, when you confirmed the cause, when you reverted.",
        "A blameless postmortem asks what in the system allowed this to reach users, not who made the change. Typical fixes are concrete: a regression task that reproduces the failure, a required eval gate before any canary, an alert that would have fired sooner, and a rehearsed rollback so the next one takes minutes. If the fix is not in the eval suite, the incident can return.",
      ],
      mood: "think",
    },
  ],

  // ===== ai-in-consulting =====
  "ai-in-consulting/framing-the-problem": [
    {
      type: "card",
      title: "What makes an issue tree actually MECE",
      body: [
        "Mutually exclusive means no item belongs in two branches. Collectively exhaustive means nothing relevant falls outside all of them. The easiest way to get both is to split along a single logic: a formula (profit = revenue minus cost), a process (find, win, serve, keep), or a clean segmentation (new versus existing customers). Mixing logics in one level, like 'pricing', 'online' and 'competitors', is how overlap and gaps sneak in.",
        "AI tends to produce trees that look balanced but mix logics, because the generic consulting pattern is common in its training text. So test each level. Ask: what single rule produced these branches? Pick a real item from the client's world and check that it lands in exactly one branch. Then ask what would not fit anywhere.",
        "A tree is only useful if it points at the decision. If the question is whether to close the weakest twelve stores, the tree should help you decide that, for example by splitting store economics into those that are fixable and those that are not. A beautiful tree about 'improving profitability' still leaves you without a next step.",
      ],
      example: [
        {
          label: "Mixed logic (weak)",
          text: "Why did margin fall? 1) Pricing 2) Online competition 3) Costs 4) Customer behavior",
        },
        {
          label: "One logic (better)",
          text: "Margin = price x volume mix - unit cost - store overhead. Branches: price and promotion, product mix, supply cost, labor, rent and utilities.",
        },
      ],
    },
    {
      type: "card",
      title: "Using AI as the hostile client, not the cheerleader",
      body: [
        "Models lean toward agreeing with you, so a bare 'is this a good idea?' gets an upbeat answer. Change the role. State your hypothesis and ask the AI to play a skeptical CFO who thinks it is wrong, and to name the three facts that would change its mind. Ask for evidence that would disprove you, not examples that support you.",
        "Give it real context: the client, size, numbers you have, constraints and the decision date. Then ask for each hypothesis in testable form, with the data you would pull and the result that would kill it. That turns a vague 'enter Southeast Asia' into questions you can assign on Monday: unit economics of a pilot city, regulatory timeline, and local competitor pricing.",
        "Keep the judgment calls for yourself and your partner. Which stakeholders will resist, what the CEO has already tried and what the budget allows are not in the model's reach. Use AI to widen what you consider and to rehearse objections, then decide what the problem statement really is.",
      ],
      mood: "think",
    },
  ],

  "ai-in-consulting/desk-research-and-synthesis": [
    {
      type: "card",
      title: "Why a fluent summary can still mislead you",
      body: [
        "A summary is a compression, and compression decides what to throw away. A model rewriting a report tends to keep the main narrative and drop caveats, definitions and footnotes. Those are often where a number's real meaning lives: the scope, the year, the method, the sample. Two figures that look like they conflict may simply be measuring different things.",
        "Models can also blend sources. Ask a vague question about five documents and the answer may merge a claim from one with a figure from another, with no way for you to tell. Asking for each claim with a page reference or a short exact quote forces separation, and makes checking possible in seconds instead of hours.",
        "When a document is missing, the model fills in from memory, which may be stale or wrong. For competitor lists, market sizes or margins, treat anything without an attached source as a lead to chase. It may be right, but you would not put it on a slide yet.",
      ],
    },
    {
      type: "card",
      title: "A repeatable extraction workflow",
      body: [
        "Define the fields before you read. For a market briefing these might be market size, growth rate, base year, geography, and scope definition. Ask the AI to fill a table, one row per claim, with source, page, a short quote and a note when something is unclear or absent. Absence is useful information, so tell it to write 'not stated' rather than guess.",
        "Then verify a sample. Open the original for the three or four numbers that will drive your conclusion, and confirm quote, page and context. If two of five fail, assume the rest are shaky and re-run with tighter instructions. Reconcile scope differences explicitly: do not average a transport-only figure with one that includes warehousing.",
        "Finish by asking what the sources disagree on and what none of them covers. That list becomes your next steps: an expert call, a request to the client for internal data, or a caveat on the slide. Documents from clients may be confidential, so check what you are allowed to upload before you use any tool.",
      ],
      example: [
        {
          label: "Extraction prompt",
          text: "For each attached report, fill a table: claim, value, unit, base year, scope definition, page, exact quote. Write 'not stated' where the report does not say. After the table, list where reports conflict and why.",
        },
      ],
    },
  ],

  "ai-in-consulting/slides-that-make-one-point": [
    {
      type: "card",
      title: "Anatomy of a slide that earns its place",
      body: [
        "Start from the so-what. Before opening any tool, write one sentence the executive should walk out remembering, with a number in it if you have one. That sentence becomes the title. Everything else on the slide exists to prove it: one chart or table, a few labels pointing at the part that matters, and a source line.",
        "Test the storyline by reading only the titles in sequence. They should read like a short argument: the problem, why it is happening, what to do, what it will take. If a title is a topic, such as 'Cost drivers', the reader has to do your thinking for you. If two titles make the same point, merge them. If a slide has no message, cut it, however much work it took.",
        "Match the chart to the claim. Comparing categories calls for ranked bars. Change over time calls for a line. A bridge from one total to another, such as profit last year to profit this year by driver, calls for a waterfall. A chart type that fits the message needs fewer words to explain it.",
      ],
      example: [
        {
          label: "Topic title",
          text: "Margin analysis",
        },
        {
          label: "Action title",
          text: "Three of five regions explain 80% of the 1.8-point margin decline, mostly through labor cost",
        },
      ],
    },
    {
      type: "card",
      title: "Where AI helps, and where to hold the pen",
      body: [
        "AI is good at tightening a 30-word headline to 15, proposing a storyline from a list of findings, converting a messy table into one takeaway, and suggesting which chart type fits. Give it the audience, the time limit, the real numbers and the one message, and ask for two or three title options.",
        "The failure to watch is embellishment. Asked to make a slide punchier, a model may add a statistic, upgrade 'may' to 'will', or imply causation the data does not support. After any rewrite, compare every number and verb against your analysis. If a figure on the slide is not in your workings, remove it.",
        "Charts can exaggerate too. A truncated axis, a cropped time window, or an unlabeled unit makes a small change look dramatic. Ask whether the picture would still be fair if the client's own analyst redrew it. The slide's job is to persuade through clarity, and trust is the thing you cannot get back after one inflated chart.",
      ],
      mood: "think",
    },
  ],

  "ai-in-consulting/checking-numbers-and-sources": [
    {
      type: "card",
      title: "Four ways AI numbers go wrong",
      body: [
        "First, arithmetic. Models predict plausible text, and long sums or percentage chains in prose can quietly drift. Second, units and scale: millions versus billions, per month versus per year, nominal versus real. Third, mixed definitions, where a figure from one year or scope is combined with another. Fourth, invented provenance, a citation with a plausible title and page number for something that does not exist or does not say that.",
        "Each has a cheap check. Recompute totals and derived percentages in a spreadsheet, using the inputs rather than the AI's stated answer. Write units next to every number. Place source and year beside every input. Look up each citation and read the page: if you cannot find the document, the statistic is unusable until you do.",
        "Also sanity-check magnitude before any detail. A 300 percent growth rate in a mature market, or revenue per employee ten times the peer group, is not impossible, but it should send you back to the inputs. Rough mental math, such as 10,000 practices times 60 percent is 6,000, catches errors faster than staring at a polished table.",
      ],
      example: [
        {
          label: "Bottom-up estimate with labeled inputs",
          text: "Practices: 10,000 (ASSUMPTION, no source yet) x private-heavy share 60% (ASSUMPTION) = 6,000. Next: replace both with sourced figures or show a range of 8,000-12,000 practices.",
        },
      ],
    },
    {
      type: "card",
      title: "A source log that survives a client meeting",
      body: [
        "Keep one table for the deck: number, where it appears, source, page, date, whether it is sourced, computed or assumed, and who checked it. AI can draft the first version from your slides, but the verification column should be filled in by a person after they open the source.",
        "Label assumptions as assumptions on the slide, with a range where honesty calls for one. Clients forgive an uncertain input that is flagged. They do not forgive a confident figure that falls apart under one question from their finance team.",
        "Build a pre-send routine. Recompute the headline numbers independently, trace each to its source, check units on every chart axis, read the deck once as the client's skeptical analyst, and have a colleague check the three numbers the recommendation depends on. When the AI cannot show its working, that is a signal to do the calculation yourself and use the AI for what it does well, which is drafting and structuring.",
      ],
      mood: "think",
    },
  ],

  // ===== ai-in-product-management =====
  "ai-in-product-management/from-feedback-pile-to-themes": [
    {
      type: "card",
      title: "How to get themes you can trust",
      body: [
        "Good theme work has three layers: the raw items, the labels, and the counts. Give the AI each item with an id, ask it to assign every item to one theme or to 'none', and have it return the id list per theme. Then counts are not guesses, they are the length of a list you can inspect. A theme with no ids is just a story.",
        "Constrain the output. Ask for five to eight themes, a one-line definition for each so edge cases are decidable, two verbatim quotes with ids, and a bucket for items that fit nothing. Forcing every comment into a theme manufactures false patterns, and the 'none' bucket often holds the new idea.",
        "Remove names, emails, account numbers and anything else personal before pasting feedback into a tool, and check your company's rules for which tools may see customer data. Replace identifiers with a segment tag such as 'enterprise' or 'free plan', since that keeps the information you need for analysis.",
      ],
      example: [
        {
          label: "Prompt shape",
          text: "Below are 120 tickets with IDs (names removed, plan tier included). Group them into 5-8 themes. For each: name, one-line definition, ticket IDs, count, two verbatim quotes. Put anything that fits no theme under 'Other' with IDs.",
        },
      ],
    },
    {
      type: "card",
      title: "From count to decision: weighting and checking",
      body: [
        "A count is frequency, not importance. Segment it. If 12 tickets about an export bug all come from your three largest accounts, that outranks 45 mild complaints from free users, depending on your strategy. Add columns for plan, tenure or region and look at who is speaking, not just how many.",
        "Check the clustering by reading. Pull 15 random items from a theme and see whether they really belong. Then pull 15 from the 'none' bucket and see whether a theme was missed. If a theme is half wrong, redefine it more tightly and rerun. Repeating the run until the numbers look bigger is not checking, it is shopping for a result.",
        "Finally, note what the feedback cannot tell you. People who left the product, or who never wrote in, are missing. Reviews skew toward the angry and the delighted. Treat themes as hypotheses for follow-up interviews or analytics, and bring a few real quotes to the roadmap discussion so decisions stay anchored to customers' own words.",
      ],
      mood: "think",
    },
  ],

  "ai-in-product-management/writing-specs-with-ai": [
    {
      type: "card",
      title: "What makes a requirement testable",
      body: [
        "A requirement is testable when two people could run the same check and agree whether it passed. 'The page should be fast' fails that bar. 'With 1,000 invoices, the first 50 render in under two seconds on the standard test device' passes. The pattern of Given a situation, When an action happens, Then a specific result forces the detail out.",
        "Ask the AI for acceptance criteria in that shape, then read them as the engineer or tester would. Which ones need a number you do not have? Which describe a feeling? Those are open questions, not requirements. A short list of questions for the team beats a long list of confident vagueness.",
        "Edge cases are where AI helps most. Give it the story and ask for what could go wrong: empty states, permissions, someone on leave, time zones, failed payments, very large inputs, repeated clicks. You will discard half, but the other half are things a team usually finds late and expensively.",
      ],
      example: [
        {
          label: "Story with acceptance criteria",
          text: "As a finance approver, I want to approve several invoices at once so they stop waiting 4 days.\nGiven 10 selected invoices, when I click Approve, then all 10 show status Approved and I see a confirmation count of 10.\nGiven one invoice fails validation, then the other 9 still approve and the failure shows a reason.",
        },
      ],
    },
    {
      type: "card",
      title: "Keeping invented content out of the document",
      body: [
        "Models are trained on thousands of polished PRDs, so they reproduce the genre: a vision statement, a success metric of 25 percent growth, a list of integrations. None of it came from your team. The sentence 'increase retention by 30%' reads like a goal but nobody decided it, and once it is in the doc it gets quoted.",
        "Control the inputs. Paste the real notes, the data you have and the constraints, and tell the AI to use only that. Ask it to put anything it adds under a heading called 'Proposed, not decided' and to list open questions rather than answer them. Say who the audience is, because an engineering spec and an executive summary need different detail.",
        "Then review in three passes. Facts: can every claim be traced to your notes or data? Decisions: did the AI make a choice the team has not made? Testability: could someone fail it? Mark invented items for deletion or for discussion in the next meeting. The spec is a record of decisions, so the people who decided should recognize every line.",
      ],
      mood: "think",
    },
  ],

  "ai-in-product-management/prototyping-without-engineers": [
    {
      type: "card",
      title: "One question, smallest build",
      body: [
        "A prototype is an experiment. Write the question first, in a sentence: do first-time users find the refund reason picker, will a manager understand the new dashboard layout, does this flow feel shorter than the old one. Then decide what you need to build to observe the answer, and nothing more. Three screens that test a question beat thirty that demonstrate a vision.",
        "Tell the builder tool what is out of scope. Fake data, no login, no integrations, no database. Say how many screens, what the main action is, and what the labels should say. The more you leave open, the more the tool fills in with generic features, which then dominate the conversation in your test session.",
        "Plan the test with the prototype. Five users from your target group is enough to see the same problems repeat. Give each a realistic task without telling them where to click, watch what they do, and note where they hesitate. What people do matters more than what they say they like.",
      ],
      example: [
        {
          label: "Scoped prompt",
          text: "Build a clickable 3-screen prototype: orders list, refund reason picker, confirmation. Use 5 fabricated orders. No backend, no login. Learning goal: can a first-time user find 'Item arrived damaged'? Mark it 'Prototype - for testing only'.",
        },
      ],
    },
    {
      type: "card",
      title: "Where prototypes mislead",
      body: [
        "Polish creates false confidence. A convincing interface can lead executives to think the product is nearly ready, when real data handling, security, error states, accessibility, performance and maintenance have not started. Say so at the top of every demo, put a visible 'prototype' label on the screens, and describe what would still need to be built.",
        "Keep real data out. Customer records, card numbers and internal documents do not belong in a no-code builder or a prototyping tool. Use fabricated examples that are realistic enough to test with. Anything that stores or processes real information needs engineering, security review and, where relevant, legal input.",
        "Treat the prototype as disposable. Its code was generated to answer a question and was not designed to be extended. When the test shows the idea works, hand engineering your findings, a clear description of the behavior and the screens as a reference, not the prototype's source as a head start. The learning is the deliverable.",
      ],
      mood: "think",
    },
  ],

  "ai-in-product-management/prioritising-with-evidence": [
    {
      type: "card",
      title: "Reading the inputs behind a RICE score",
      body: [
        "Reach is how many people see the effect in a period, such as users per quarter, and it is usually measurable from analytics. Impact is how much the change moves the goal for each person reached, on a coarse scale like 0.25, 0.5, 1, 2, 3, and it is a judgment. Confidence is how much you trust those inputs, as a percentage. Effort is person-months from engineering. The score is reach times impact times confidence, divided by effort.",
        "Because impact and confidence are judgments, the score has soft edges. A reach of 8,000 from analytics deserves more trust than an impact of 2 inferred from one loud customer's email. Write down where each input came from, and set confidence lower where the source is thin. That is what confidence is for.",
        "Round numbers carry false precision. A score of 2,240 against 2,180 is a tie once you admit that impact is a guess between 1 and 2. Use scores to cluster ideas into clear winners, clear losers and a contested middle, and spend your discussion time on the middle.",
      ],
      example: [
        {
          label: "Worked example (made-up)",
          text: "Fix export: reach 6,000/qtr (analytics) x impact 1 x confidence 80% / effort 2 = 2,400. SSO: reach 900 x impact 3 x confidence 50% / effort 6 = 225, but 4 enterprise deals are blocked on it, which the formula does not show.",
        },
      ],
    },
    {
      type: "card",
      title: "Asking AI what would flip the ranking",
      body: [
        "Give the AI your data and ask for each input with a one-line reason, a confidence level and a flag when it is guessing. Do not accept a single ranked list with unexplained numbers. Then ask it for a sensitivity check: which assumptions, if wrong by a factor of two, would change the order of the top three?",
        "That question is more useful than the ranking. If the result flips when impact for feature B drops from 2 to 1, go and learn more about that impact: five interviews, a small experiment, or a fake-door test where you measure clicks on a button for a feature that does not exist yet. Cheap evidence on the sensitive input is where research time pays off.",
        "Finally, scores omit things that matter: strategic bets, dependencies, legal deadlines, risk and team morale. Say so out loud and make the final call with the team. A spreadsheet that records the reasoning will serve you well when someone asks six months later why something was not built.",
      ],
      mood: "think",
    },
  ],

  "ai-in-product-management/shipping-ai-features-responsibly": [
    {
      type: "card",
      title: "Setting a launch bar before you see the results",
      body: [
        "Decide what good enough means in numbers before running the evaluation, otherwise the bar tends to drift to wherever the results land. Pick a few metrics that match the harm: factual accuracy, policy violations, tone, refusal on legitimate requests. Set thresholds, with a stricter one for the dangerous failures. In the trace, three percent policy violations against a one percent limit is a clear block.",
        "Build the evaluation set from real cases, not from the examples that impressed people in the demo. Include the awkward ones: ambiguous requests, angry customers, rare product lines, other languages, attempts to trick the system. Split results by user group or region so a good average does not hide a poor experience for one segment.",
        "Name the worst realistic failure and who it hurts. A wrong newsletter subject line is cheap. A wrongly worded denial of a loan, a medical administration error or a promise the company cannot keep may carry legal and personal consequences. That severity decides how much review you require.",
      ],
      example: [
        {
          label: "Launch bar written in advance",
          text: "Block launch if policy violations exceed 1% of 200 eval cases, or factual accuracy is under 90%, or any segment is more than 5 points below average. Autosend requires 4 clean weeks in draft mode.",
        },
      ],
    },
    {
      type: "card",
      title: "Humans, labels and the rollout after launch",
      body: [
        "Put a person in the loop where an output is hard to undo or affects someone's money, health, job or legal standing. The reviewer needs enough time and context to disagree. If they approve hundreds of items an hour without reading, the loop exists only on paper. Track how often reviewers edit or reject drafts, since the edit rate is one of the best live quality signals you will get.",
        "Be clear with users. Label AI-generated content, explain what it can and cannot do, give an easy way to report a bad output, and provide a path to a human. Check what data you send to the model provider, what is retained and under what terms, and talk to privacy, security and legal colleagues early, since rules differ by country and industry.",
        "Launch in stages: a small group, draft-only or low-stakes use first, and a rollback switch that you have actually tested. Keep monitoring after launch, review failures weekly, and add each real failure to the evaluation set. Quality can drift as users, data and models change, so a launch is the start of the monitoring job.",
      ],
      mood: "think",
    },
  ],

  // ===== ai-in-scientific-research =====
  "ai-in-scientific-research/writing-and-peer-review": [
    {
      type: "card",
      title: "How strong language creeps in, and how to stop it",
      body: [
        "Scientific claims carry their evidence in small words. 'Was associated with' says the data show a pattern. 'Causes' says you ruled out the other explanations. 'In our sample of 212 students' says how far the result reaches. Models are tuned to produce confident, fluent prose, so when asked to 'improve' a sentence they often drop the qualifiers because they read as clutter.",
        "Control this with the instruction, not with hope. Say that the edit is for clarity only, state the study design and sample, and tell the model to keep the claim exactly as strong as the data support. Ask it to list every change it made, then read the diff yourself. Search the new text for verbs like 'proves', 'shows that', 'significantly' and 'improves', and ask whether your analysis earns each one.",
        "Treat references the same way. A model asked to fill in citations may produce authors, years and journals that look right and do not exist. Pull every reference from your reference manager or a real database, and read the paper before you cite it for a specific claim.",
      ],
      example: [
        {
          label: "Your sentence",
          text: "Higher sleep duration was associated with better exam scores in our sample of 212 students.",
        },
        {
          label: "Clarity-only instruction",
          text: "Tighten this sentence for readability. Observational study, one university, 212 students. Keep 'associated with', keep the sample size, add no new claims, and list every word you changed.",
        },
      ],
    },
    {
      type: "card",
      title: "A skeptical reviewer on demand, and the confidentiality line",
      body: [
        "Used on your own work, AI makes a decent rehearsal reviewer. Paste an abstract or a results paragraph and ask for the strongest objections: sample size and power, missing controls, confounders, alternative explanations, multiple comparisons, claims that go beyond the data. Ask it to rank the objections by how much they would hurt the paper. Then decide yourself which are fair and fix them with analysis or by narrowing the claim.",
        "Do not expect it to know your field's norms in depth. It may raise generic objections and miss the one that a specialist would see at once, such as an inappropriate statistical test for your design. Treat its list as a prompt for your own thinking and for conversations with colleagues.",
        "Peer review is different. A manuscript under review is confidential, and many journals and funders forbid uploading it to public AI tools, since the text may be stored or used in ways the authors never agreed to. Check the policy before using any tool, and when in doubt, don't. The judgment about whether the science is sound is what the editor asked of you, and it is not yours to outsource. Also keep in mind that most journals do not accept an AI as an author, since authors must take responsibility for the work.",
      ],
      mood: "think",
    },
  ],

  // ===== ai-in-biology-and-biotech =====
  "ai-in-biology-and-biotech/limits-and-validation": [
    {
      type: "card",
      title: "How leakage inflates a score, and how to split fairly",
      body: [
        "A random split of a protein dataset can put near-identical sequences on both sides. Proteins in a family share most of their sequence, so a model can score well by recognizing relatives it has effectively seen, not by learning anything that transfers to a new family. The high accuracy is real on that test set and misleading about the real world.",
        "A fairer test splits by similarity: cluster sequences by identity and keep whole clusters on one side, or hold out entire families, species, or experimental batches. The score will usually drop, and the lower number is the honest one. If the question is how well the model works on proteins unlike its training data, the test must contain such proteins.",
        "Always compare to a simple baseline: sequence alignment to the nearest labeled neighbor, a logistic regression on basic features, or predicting the most common class. If a large model barely beats the baseline, the complexity is not buying much. Also report where it fails, for example on rare families or on proteins from underrepresented organisms, since failure cases tell the next scientist where not to trust it.",
      ],
      example: [
        {
          label: "Same model, two splits (made-up numbers)",
          text: "Random split: 95% accuracy. Split by 30% sequence identity: 71%. Nearest-neighbor BLAST baseline on the same split: 66%. Honest claim: modest gain over baseline on dissimilar proteins.",
        },
      ],
    },
    {
      type: "card",
      title: "Climbing the evidence ladder before anyone is affected",
      body: [
        "A prediction is a hypothesis. The next rung is a clean experiment designed to test it: for a stability claim, a thermal shift assay with the wild type as a control, replicates, and measured variation. Then comes independent confirmation, ideally by another lab or another method. Cells, animals and humans each bring new biology and new ways to be wrong, and a result that holds at one level often fails at the next.",
        "When using AI to plan validation, ask it what would disprove the prediction, what the controls should be, what confounders exist (expression level, buffer conditions, a tag that changes behavior), and how many replicates you need. Ask what result would make you drop the idea. That is a better use than asking it to confirm the prediction.",
        "Write up what you did in plain terms. 'The model predicted higher stability and a thermal shift assay supported this in vitro' is accurate. 'The variant is more stable and suitable for therapeutic use' is not. Anything involving medicines or patients goes through clinicians, regulators and formal trials, and a model's score is at most a reason to run the experiment.",
      ],
      mood: "think",
    },
  ],

  // ===== ai-in-journalism-and-media =====
  "ai-in-journalism-and-media/research-and-interviews": [
    {
      type: "card",
      title: "Building background you can verify",
      body: [
        "The best prompts for story background give the model a role, a specific story and place, and the questions you cannot yet answer. Compare 'tell me about the school board' with 'I'm a local reporter covering a $40 million bond vote in a mid-sized district. Explain who decides, how the vote works, and the five terms I must understand, and tell me what I should check with the district office.' The second produces a map of what to learn, not a generic encyclopedia entry.",
        "Treat every factual statement as a lead. Mark it for confirmation with a named person, a public record, a dataset or a document you can cite. Ask the AI to list the claims in its answer that need confirming and what kind of source would settle each one. That turns a smooth explainer into a checklist.",
        "Be careful with what you paste in. Sources, unpublished documents and anything under an agreement belong in your secure systems, not a public chatbot. Protecting a source's identity is a core professional duty, and a leaked name cannot be recalled.",
      ],
      example: [
        {
          label: "Background prompt",
          text: "I'm a local reporter. A school district has a $40M bond vote in March. Explain who decides what goes in a bond, how approval works in general, five terms I need, and which claims I should verify with the district or county records. Say where you are unsure.",
        },
      ],
    },
    {
      type: "card",
      title: "Preparing from documents, and quoting from the tape",
      body: [
        "Interview prep works when it is tied to real material. Paste your notes and a public budget document, then ask for the three questions the mayor is least likely to have been asked, follow-ups for each possible answer, and the numbers you should have in front of you. Specificity gets better answers from the interviewee, since they cannot fall back on a stock reply.",
        "During the interview, listen. The best follow-up often comes from something the person just said that no prepared list could include. Keep your list as a safety net, not a script.",
        "Afterward, AI transcription saves hours, but transcription errors can reverse meaning. A dropped 'not', a misheard name or a number off by a digit can end up in print. Quote from the audio, not from the transcript or a summary: find the moment, play it, and type what you hear. Verify names, titles and figures against official records, and cite the document, the person or the dataset. Never cite the AI as a source for a fact.",
      ],
      mood: "think",
    },
  ],

  "ai-in-journalism-and-media/drafting-and-editing": [
    {
      type: "card",
      title: "Keeping the model inside your reporting",
      body: [
        "Left open-ended, a model will write the story it has seen a thousand times: a quote from a plausible official, a line that residents are pleased, a vague 'critics say'. None of it comes from your reporting. The fix is to make your verified notes the only allowed material. Paste them, say 'use only these facts and quotes', and ask it to flag anything it feels is missing instead of filling the gap.",
        "Then run an attribution check line by line. For each sentence, can you point to your notes? For each quote, can you point to the recording? For each claim about what people think, did you speak to someone who thinks it? If not, cut it or go report it. An invented critic is not a small slip, it is fabrication with your name on it.",
        "Watch for framing, too. Models tend to smooth nuance, treat a contested claim as settled, and reach for stock phrasing and emotional adjectives. Read for what the paragraph implies as well as what it states, and compare to your style guide's rules on loaded words, attribution and corrections.",
      ],
      example: [
        {
          label: "Notes-only instruction",
          text: "Using ONLY the verified notes below, write a 90-word brief. Do not add any quote, number, name or reaction that is not in the notes. If something important is missing, list it at the end under 'Gaps' instead of writing around it.",
        },
      ],
    },
    {
      type: "card",
      title: "The editing jobs that suit AI, and the ones that do not",
      body: [
        "Good fits are the around-the-story tasks: five headline options for a story you wrote, a 40-word newsletter blurb from the published version, a plain-language reading of dense agency jargon so you can understand it before you call the source, or a tighter version of one of your paragraphs. In each, your reporting is already done and you can check the output against it.",
        "When tightening, constrain it. Ask to shorten or clarify only, keep every fact, number, name and quote unchanged, and list each change so you can reject any that alter meaning. Comparing before and after takes a minute and catches the swapped word that changes a claim.",
        "Some calls stay with the journalist: whether to name someone who has not been charged, how to weigh conflicting accounts, what is fair to include, whether a source's request for anonymity is justified. Those are ethical and legal judgments with consequences for real people. Follow your newsroom's AI policy on disclosure and approved tools, and ask your editor when the policy is unclear.",
      ],
      mood: "think",
    },
  ],

  // ===== ai-in-hr-and-recruiting =====
  "ai-in-hr-and-recruiting/interview-kits": [
    {
      type: "card",
      title: "What goes into a kit that actually predicts performance",
      body: [
        "Start from the job, not from a question bank. List three or four competencies that decide success in this role, such as staffing and scheduling, conflict resolution and patient-safety culture for a nurse manager. For each, write a behavioural question about the past ('Tell me about a time when two staff members could not work together') and a situational one about the future ('A nurse calls in sick two hours before a shift on a short-staffed night; what do you do?').",
        "Then write the rubric before anyone is interviewed. On a 1 to 5 scale, describe what a weak, mixed and strong answer contains: specific actions the candidate took, their own role versus the team's, the result, and what they learned. Anchored descriptions let two interviewers score the same answer similarly. Add probing follow-ups, such as 'What exactly did you say?', so vague answers become checkable.",
        "Structure helps because it limits the room for impression and bias. Every candidate gets the same core questions, in the same order, scored on the same scale. That makes comparison fairer, and it gives you something defensible if a decision is later questioned.",
      ],
      example: [
        {
          label: "One competency, one question, one anchor set",
          text: "Competency: conflict resolution. Q: Tell me about a time two team members disagreed and it affected the work. Probe: What did you say first? 1 = blames others, no action. 3 = mediates, partial resolution. 5 = clarifies interests, agrees next steps, follows up, and can name the result.",
        },
      ],
    },
    {
      type: "card",
      title: "Legal review, scoring discipline and where AI stops",
      body: [
        "AI will draft questions quickly, but it also produces friendly icebreakers that wander into protected territory: family plans, age, religion, nationality, health, where someone is 'really' from. What counts as off limits depends on the country and sometimes the region, so have HR or legal review the final kit, and brief interviewers on what to do if a candidate volunteers such details: do not follow up and do not score on them.",
        "Keep every question tied to the job. For physical or schedule requirements, ask whether the person can perform the essential functions, with or without accommodation, in the wording your HR team approves. If you cannot say how an answer relates to success in the role, remove the question.",
        "Scoring discipline matters as much as the questions. Each interviewer writes their ratings and evidence before the debrief, so the loudest voice does not set the anchor. Discuss disagreements by pointing to specific answers. AI can help summarize notes or draft the debrief template, but the hiring decision rests on people applying the rubric, and any tool that scores or screens candidates needs separate legal and bias review before use.",
      ],
      mood: "think",
    },
  ],
};
