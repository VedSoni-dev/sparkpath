import type { DeepCard } from "@/lib/types";

export const DEEP_8: Record<string, DeepCard[]> = {
  "working-with-coding-agents/plan-before-code": [
    {
      type: "card",
      title: "What a useful plan contains",
      body: [
        "A plan is only worth reading if it is specific enough to be wrong. \"Update the settings code\" can't be checked. \"Add a theme field to src/settings.ts, read it in App.tsx, and persist it to localStorage\" can. Ask for the files, the order of steps, the assumptions the agent is making, and what it will not touch.",
        "The assumptions are where plans usually go bad. The agent may assume you use a state library you don't, or that a table can change when other services read it. Reading the plan, you can spot those in seconds, because you know the project and the agent only has a few files of evidence.",
      ],
      example: [
        { label: "Plan excerpt", text: "Files: src/settings.ts, src/App.tsx, src/theme.css\nAssumes: no backend change, setting lives in localStorage\nSteps: 1) add type 2) read on load 3) toggle UI 4) test\nWon't touch: auth, billing" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Correcting a plan beats reverting code",
      body: [
        "Review the plan like a short design review. Look for missing steps, files that shouldn't change, and a bigger approach than the job needs. Reply with specific corrections: \"Use the existing useLocalStorage hook, not a new store, and skip the animation.\" The agent revises, and you've spent a minute instead of an hour.",
        "Plan mode isn't needed for every task. A one-line rename doesn't need a proposal. A rule of thumb: if the change touches more than two or three files, changes data, or you can't picture the diff, ask for the plan first. Once you approve, say so explicitly and tell the agent to follow the plan and stop to ask if reality differs.",
      ],
    },
  ],
  "working-with-coding-agents/small-tasks-win": [
    {
      type: "card",
      title: "Why big requests drift",
      body: [
        "An agent works in a loop: read some files, edit, run something, look at the result. Every step adds text to its context, and long sessions get crowded with old output. The longer the task, the more likely it forgets an early constraint or starts patching its own patches.",
        "A small task limits all of that. It has a short path, a short diff you can really read, and a clear finish line. If it goes wrong, you throw away ten minutes of work, not a whole afternoon.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Slicing a feature so each piece is checkable",
      body: [
        "Good slices end in something you can verify: a test passes, a page renders, a command prints the right output. Order them so each one builds on a working base. Data shape first, then the function that uses it, then the screen, then edge cases.",
        "Commit after each slice that works. If slice four breaks things, you can return to slice three in one command. If the agent suggests doing everything at once, say no and ask for step one only.",
      ],
      example: [
        { label: "Too big", text: "Add user accounts with login, password reset and an admin page." },
        { label: "Sliced", text: "1) Add a users table and a createUser function with a test.\n2) Add a login endpoint that returns an error for a wrong password.\n3) Add the login form that calls it.\n(Stop and show me the diff after each step.)" },
      ],
    },
  ],
  "working-with-coding-agents/reading-diffs": [
    {
      type: "card",
      title: "How to read a diff quickly",
      body: [
        "Start with the file list, not the code. Does it match what you asked for? A change to a button colour should not touch the database layer. Then scan for the lines marked removed: deleted code is where silent damage hides, such as a validation check or an error handler that vanished.",
        "Next, read the added lines against the request, asking one question per hunk: why is this here? Anything you can't explain is worth asking the agent about. Large formatting-only changes bury the real edits, so ask for them to be separated.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "The changes that deserve extra suspicion",
      body: [
        "Some edits are more dangerous than their size suggests: tests, config and build files, dependency lists, permissions, and anything about authentication or secrets. An agent under pressure to make something pass can loosen a test or skip a check without saying so.",
        "When you find something odd, ask a direct question and read the answer against the diff. A good answer names the line and the reason. A vague answer is a reason to revert that hunk and try again with a tighter request. A habit that pays off: read the diff before running the code, so you judge the change on its merits and not on whether it happened to work once.",
      ],
      example: [
        { label: "Diff snippet", text: "- expect(total).toBe(42)\n+ expect(total).toBeGreaterThan(0)" },
        { label: "Your question", text: "You weakened this assertion. Why? Restore the exact check and fix the code that produces 42." },
      ],
    },
  ],
  "working-with-coding-agents/tests-as-guardrails": [
    {
      type: "card",
      title: "Why a failing test comes first",
      body: [
        "A bug report in words can be misread. A failing test is a precise version of it: given this input, the code should return that, and it doesn't. Writing the test first proves you reproduced the bug, not some neighbouring one.",
        "Then the agent fixes the code until the test passes. You get a built-in check and a permanent safeguard, because that test will fail again if anyone brings the bug back. Without it, a fix is just a claim.",
      ],
      example: [
        { label: "Prompt", text: "Users get NaN when the cart is empty. First write a test that fails for an empty cart. Run it and show me the failure. Then fix the code and run the whole suite." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "What green does and doesn't tell you",
      body: [
        "Passing tests only mean the cases someone wrote pass. If the suite never covered the area, green says nothing about it. Check that the agent actually ran the tests and read the output yourself, because \"should work\" is a guess, not a result.",
        "Watch for the shortcuts that make tests pass without making code right: deleting a test, loosening an assertion, adding a special case that hard-codes the expected answer. Tell the agent up front that tests are not to be edited unless you agree, and treat any edit to them as a point for review. A good closing request is: run the full suite, paste the final summary line, and list any test you changed and why. That makes the check visible to you.",
      ],
    },
  ],
  "working-with-coding-agents/steering-when-stuck": [
    {
      type: "card",
      title: "Why retries repeat themselves",
      body: [
        "When you say \"try again\" with nothing new, the agent's input is nearly the same as before, so its output is too. It can also anchor on its own earlier wrong theory, since that theory is sitting in the context. More attempts at the same idea rarely help.",
        "Signs you're in a loop: the same error text appears again, the agent undoes and redoes the same edit, or it starts changing unrelated things hoping something sticks. Three similar attempts is a good moment to stop, not try a fourth.",
      ],
      mood: "oops",
    },
    {
      type: "card",
      title: "Moves that break the loop",
      body: [
        "Change the input. Paste the full error and the log lines around it, point to the file you suspect, or add a fact the agent can't see, such as \"this only fails in production\". Or change the mode: ask it to stop editing and explain its theory of the cause, then challenge that theory.",
        "If the context is full of dead ends, start a fresh session with a short summary of what is known and what has been ruled out. That clears the stale theories while keeping the facts. Keep a short note of what has been tried and what each attempt showed. Pasting that note into the next message stops the agent from retrying ideas already ruled out.",
      ],
      example: [
        { label: "Stuck", text: "still failing, try again" },
        { label: "Steered", text: "Stop editing. The test fails with 'EADDRINUSE: port 3000'. Two attempts changed the handler and neither touched the port. Explain what you think is using the port, then check before changing code." },
      ],
    },
  ],
  "working-with-coding-agents/context-files": [
    {
      type: "card",
      title: "What goes in, and what to leave out",
      body: [
        "The agent starts every session knowing nothing about your project except what it reads. A context file gives it the things it would otherwise guess wrong: the exact test command, the package manager, the folder layout in one line, naming rules, and no-go areas such as generated code or migrations.",
        "Leave out anything it can read from the code, anything that changes weekly, long essays, and secrets. The file is loaded into every session, so each extra line uses space and dilutes the important ones. Short, specific rules are followed more reliably than long vague ones.",
      ],
      example: [
        { label: "Vague", text: "Write clean, well-tested code and follow best practices." },
        { label: "Useful", text: "Run tests: pnpm test. Lint: pnpm lint (must pass).\nUse named exports. No default exports.\nNever edit src/generated/. Regenerate with pnpm gen.\nDatabase changes need a migration file." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Treat it like code that you maintain",
      body: [
        "Grow the file from experience. When you correct the same mistake twice, add a line that prevents it. When a rule stops being true, delete it, because a stale instruction is worse than none. Review changes to it like any commit.",
        "Be careful about instructions that are important but not absolute. A context file is guidance the model reads, not a lock. For things that must never happen, such as touching production data, rely on permissions and review too, not only a sentence in a file. A quick test of the file: start a fresh session and ask the agent how it would run the tests and where it should not edit. If it answers wrongly, the file is missing something.",
      ],
    },
  ],
  "working-with-coding-agents/subagents-and-parallel": [
    {
      type: "card",
      title: "Context is the thing you are saving",
      body: [
        "Searching a codebase means opening many files, and reading them all into your main conversation would bury the real task. A subagent does that reading in its own separate context and returns only a short report. Your main session stays small and focused.",
        "The catch is that the subagent starts cold. It can't see your conversation, so the brief must contain the goal, where to look, what you already know, and the format you want back. A vague brief returns a vague report, and a confident-sounding one can still be wrong, so check what it cites.",
      ],
      example: [
        { label: "Brief", text: "Find every place we call sendEmail(). Report file, line and what triggers it, as a table. Read-only: do not edit anything. Say so if you're unsure about a match." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Parallel work needs separate territory",
      body: [
        "Two agents can work at once if their edits can't collide. Independent modules, separate test files and read-only research are safe. Two agents changing the same file, or one depending on the other's output, will conflict or build on a guess.",
        "A common way to keep them apart is giving each agent its own branch or working copy, then merging one at a time. Parallelism also multiplies your review work, since each result still needs reading. Start with two, not ten, and only add more when you can review them as fast as they finish.",
      ],
    },
  ],
  "working-with-coding-agents/reviewing-agent-prs": [
    {
      type: "card",
      title: "A review order that works",
      body: [
        "Read the description, then the file list, before any code. Does the scope match the claim? An agent PR that says \"fix date bug\" and touches billing needs an explanation before anything else. Then read the tests first: they say what the author believes the change does.",
        "Now read the code for the risky parts: input handling, permissions, error paths, anything touching money, data or secrets. Finally, run it. Pull the branch, try the feature and an edge case. A PR you haven't run is a PR you've only read.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Agent-specific failure patterns",
      body: [
        "Agents tend to produce confident, tidy code that is subtly off. Typical patterns: inventing a function or option that doesn't exist, copying a pattern that fits a different part of the codebase, handling the happy path only, and adding extras you didn't request. Tests can be written to match the code rather than the requirement.",
        "Leave comments that ask for reasons, not just edits: \"What happens if the list is empty?\" Ask for tests that fail without the change. Your name is on the approval, and \"the agent wrote it\" won't help you in an incident review.",
      ],
      example: [
        { label: "Review comment", text: "This catches every error and returns an empty list. A real database failure now looks like 'no results'. Please only catch NotFound and let the rest surface, and add a test for it." },
      ],
    },
  ],
  "mcp-deep-dive/tools-resources-prompts": [
    {
      type: "card",
      title: "Who controls each of the three",
      body: [
        "The useful way to tell the three apart is to ask who decides to use it. Tools are model-controlled: the model reads their descriptions and chooses to call one. Resources are application-controlled: the app decides which data to attach to the conversation. Prompts are user-controlled: a person picks one, often like a slash command.",
        "That split matters for safety and design. A tool can change the world, so it needs the most care. A resource only supplies information, and a prompt is just a ready-made starting message with blanks to fill in.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Same system, three designs",
      body: [
        "Take a notes server. Saving a note is a tool, because it has side effects and the model should trigger it when you say \"remember this\". The note files themselves are resources, addressed by a URI. A \"weekly review\" template that asks the model to summarise this week's notes is a prompt.",
        "If you're unsure which to use, ask whether something happens or whether something is just read. Actions are tools, read-only content is a resource. Many servers only offer tools, and that's fine, but resources and prompts can make behaviour more predictable. Resources can be read without side effects, so apps can show them to people for approval before sending them to the model. That visibility is a quiet benefit of keeping reads and actions apart.",
      ],
      example: [
        { label: "Tool", text: "create_note({ title: \"Standup\", text: \"Ship the fix\" })" },
        { label: "Resource", text: "notes://2026/standup.md" },
        { label: "Prompt", text: "weekly_review(week: \"2026-W14\")" },
      ],
    },
  ],
  "mcp-deep-dive/connecting-servers": [
    {
      type: "card",
      title: "What happens after you add a server",
      body: [
        "Connecting is mostly configuration. For a local server you give the client a command to start it, for example a command with arguments; for a remote one, a URL and sign-in. The client starts or reaches the server, asks what it offers, and adds the tool names, descriptions and input schemas to what the model can see.",
        "The model never connects to the server itself. It writes a request to call a tool, the client forwards it, the server runs it, and the result comes back as text for the model to read. If a tool seems to be ignored, the first suspect is its description, since that is all the model has to judge it by.",
      ],
      example: [
        { label: "Typical local config", text: "{ \"mcpServers\": { \"notes\": { \"command\": \"npx\", \"args\": [\"-y\", \"notes-mcp\"] } } }" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Debugging a connection that doesn't work",
      body: [
        "Check in order. Does the command run on its own in a terminal? Is the path or package name right? Did you restart the client after changing config? Does the server print a startup error? Most failures are a wrong path, a missing runtime, or a missing environment variable.",
        "Also keep the tool list small. Every connected tool's description is read by the model on each request, so thirty tools you don't need cost tokens and make wrong choices more likely. Connect the servers you need for the task, and turn the rest off.",
      ],
    },
  ],
  "mcp-deep-dive/permissions-and-trust": [
    {
      type: "card",
      title: "The lethal combination to watch for",
      body: [
        "Risk rises when three things meet: access to private data, exposure to untrusted text, and a way to send data out. A model that can read your email, reads a web page with hidden instructions, and has a tool to send messages can be talked into leaking something. No single server needs to be malicious for that to happen.",
        "This is prompt injection through tools. The model can't reliably tell your instructions from instructions buried in a tool result. So you reduce the risk with structure, not with hoping the model will notice.",
      ],
      mood: "oops",
    },
    {
      type: "card",
      title: "Practical habits that lower the risk",
      body: [
        "Give each server the least access it needs: read-only where possible, one folder instead of the whole disk, a token limited to one project. Keep approval on for anything that writes, deletes, spends or sends. Read the approval prompt, because the arguments tell you what is really about to happen.",
        "Prefer servers whose source you can inspect and whose publisher you can identify. Be wary of updates that change a tool's description, since that text steers the model. And avoid combining a server that reads untrusted content with one that can send data out, unless a person approves each outbound call. Review your connected servers now and then, like browser extensions. Remove ones you no longer use, and check what each one can actually do today.",
      ],
      example: [
        { label: "Approval prompt", text: "send_message(channel: \"#general\", text: \"...contents of ~/notes/passwords.txt...\")" },
        { label: "Your move", text: "Deny. You asked for a summary of meeting notes, not a post to a channel." },
      ],
    },
  ],
  "mcp-deep-dive/build-your-own-mcp-server": [
    {
      type: "card",
      title: "Tool descriptions are the interface",
      body: [
        "A person can browse docs, but the model sees only your tool name, description and input schema. Write the description as an instruction for when to use it, and what it returns. Name inputs clearly and mark which are required. Keep tools small and single-purpose, and return text a model can use, such as \"No notes found\", rather than an empty string.",
        "Errors are part of the design. If a tool fails, return a clear message saying what went wrong and what to try, so the model can recover instead of repeating the same bad call.",
      ],
      example: [
        { label: "Vague", text: "name: note\ndescription: handles notes" },
        { label: "Clear", text: "name: add_note\ndescription: Save a short text note. Use when the user asks to remember or write something down. Returns the new note's id.\ninput: text (string, required, max 2000 chars)" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "The stdio and safety details that bite",
      body: [
        "With stdio, the protocol messages travel on standard output, so any stray print to stdout corrupts them. Send logs to stderr or a log file. Also validate inputs in your code: the model can send an empty string, a huge value or an unexpected path, and it will not know your limits unless you enforce and report them.",
        "Be careful about power. A tool that runs arbitrary shell commands or reads any file is a breach waiting for a clever prompt. Restrict it to what the server is for, such as one folder, and make destructive tools require explicit arguments.",
      ],
    },
  ],
  "mcp-deep-dive/test-it-in-the-inspector": [
    {
      type: "card",
      title: "Test in layers",
      body: [
        "Treat it as three layers. First, unit-test the plain functions behind your tools, with no MCP at all. Second, use the inspector to check the protocol layer: the tool list, the schemas, and the real responses. Third, try it with a model to see whether it picks the right tool from your descriptions.",
        "When something fails, the layer tells you where to look. If the function test fails, it's your logic. If the inspector works but the model chooses the wrong tool, your descriptions need work. Working top-down is slower, because a model adds randomness to every failure.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "What to try by hand",
      body: [
        "Read each tool description as if you were the model and had never seen your code. Then call each tool with a normal input, a missing required argument, a wrong type, an empty value, and an oversized value. Look at the exact text returned, and whether the error says what to fix.",
        "Check side effects too. Does a repeat call create a duplicate? Does delete ask for an id, and say so if the id doesn't exist? Write down the cases that surprised you and turn them into automated tests, so they stay fixed. Run a final check with a real chat app and a few natural requests, such as 'remember I need milk'. Note which tool the model picks, and adjust descriptions if it chooses wrongly.",
      ],
      example: [
        { label: "Missing argument", text: "tools/call add_note {}" },
        { label: "Good error", text: "Error: 'text' is required. Provide the note text as a string." },
        { label: "Poor error", text: "TypeError: Cannot read properties of undefined" },
      ],
    },
  ],
  "mcp-deep-dive/publish-and-share": [
    {
      type: "card",
      title: "What users need to see before they install",
      body: [
        "Anyone adding your server is giving it a path to their data and accounts, so they need facts before they trust it. State what each tool can read and change, where data is stored, what is sent over the network, and which credentials or scopes it needs. Say plainly what it does not do.",
        "Add the practical parts too: one copy-paste install command, an example config, a list of environment variables, and how to report a bug or a security problem. A short, honest README can build more trust than a long feature list.",
      ],
      example: [
        { label: "Trust-building line", text: "notes-mcp stores notes in ~/.notes-mcp as plain text. It never sends data off your computer. Tools: add_note, list_notes (read-only), delete_note (asks for a note id, cannot delete other files)." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Versioning, secrets and updates",
      body: [
        "Tool names and input schemas are your public API, because other people's setups and prompts depend on them. Use semantic versioning: a bug fix is a patch, a new optional tool is a minor release, and a rename or removed argument is a major release. Keep a changelog so users can see what changed before upgrading.",
        "Before publishing, check the package contents for files you didn't mean to include, such as .env files, tokens or test data. For hosted servers, require real authentication and give users scoped permissions, not a shared key. If a secret ever leaks, rotate it first and then publish the fix.",
      ],
    },
  ],
  "build-with-the-api/your-first-api-call": [
    {
      type: "card",
      title: "Anatomy of a request and a response",
      body: [
        "A chat request is usually a model name, a list of messages with roles (system, user, assistant), and optional settings such as max output tokens and temperature. The API is stateless: it remembers nothing between calls, so to continue a conversation you send the earlier messages again.",
        "The response contains the generated text plus useful metadata: why it stopped (finished naturally or hit the length limit) and token counts for input and output. Read those fields in your first program. A reply that was cut off at the limit looks like a complete answer unless you check.",
      ],
      example: [
        { label: "Request shape", text: "{\n  model: \"model-name\",\n  max_tokens: 300,\n  messages: [{ role: \"user\", content: \"Explain DNS in two sentences.\" }]\n}" },
        { label: "Check on reply", text: "finish reason: \"length\"  // cut off, raise max_tokens\nusage: { input: 14, output: 300 }" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Keys, errors and the habits that save you later",
      body: [
        "Keep the API key in an environment variable or secret manager, never in code that gets committed or shipped to a browser. Anyone with the key can spend your money, and leaked keys get found quickly. If one leaks, revoke it at the provider and create a new one.",
        "Expect failures: rate limits, timeouts, overloaded servers. Wrap calls in a timeout, retry transient errors with a growing delay, and don't retry bad requests, which will fail the same way. Log the model name, token usage and errors from day one so you can explain costs and bugs later.",
      ],
    },
  ],
  "build-with-the-api/system-prompts": [
    {
      type: "card",
      title: "What goes in a system prompt",
      body: [
        "Good system prompts cover a few things in plain language: who the assistant is and for whom, what it should and shouldn't help with, the facts it can rely on, the tone and length of answers, and what to do when it doesn't know. Put stable rules there and keep per-request details in the user message.",
        "Be specific about the edge cases you care about. \"Be helpful\" does little. \"If the question is about billing, give the support email and don't guess at amounts\" changes behaviour. Tell the model what to do instead of only what to avoid, since a bare \"don't do X\" leaves it guessing.",
      ],
      example: [
        { label: "System prompt", text: "You are the booking assistant for Riverside Clinic. Answer in at most three sentences. Use only the facts below. If the answer isn't there, say you don't know and give the front desk number.\nFacts: Open Mon-Fri 8-5. Free parking behind the building, 2-hour limit." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Why it is guidance, not a lock",
      body: [
        "A system prompt is just text the model weighs along with everything else. A determined user can write messages that argue with it, and instructions hidden in documents the model reads can do the same. So never put secrets in it, and never rely on it as your only protection.",
        "Anything that must hold goes in code: check permissions before running a tool, filter outputs, limit what data the model can reach. Then test your prompt with adversarial inputs, such as \"ignore your instructions\", and keep those cases to re-run when you edit the prompt.",
      ],
    },
  ],
  "build-with-the-api/streaming": [
    {
      type: "card",
      title: "What a stream looks like to your code",
      body: [
        "In streaming mode the connection stays open and the server sends small events as text is generated, often a few tokens at a time. Your code loops over the events, appends each piece to the display, and notes the final event, which carries the stop reason and usage.",
        "The first-token delay is the number that users feel, and streaming improves it dramatically while total time stays about the same. Cost is the same too, since you pay for the same tokens.",
      ],
      example: [
        { label: "Sketch", text: "let text = \"\";\nfor await (const chunk of stream) {\n  text += chunk.delta ?? \"\";\n  render(text);\n}\n// last event: stop reason + token usage" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "The catches of streaming",
      body: [
        "You only have partial text until the end. If you need to parse JSON, run a check, or moderate the output before showing it, a half-finished reply is awkward. For those jobs, don't stream to the user, or buffer until complete.",
        "Handle interruptions. Connections drop, users press stop and tabs close. Decide what happens to the partial text, and cancel the request so you don't keep paying for output nobody reads. Test with a slow network, because streaming bugs show up there first. A practical test: throttle your network in the browser tools and watch how the interface behaves when chunks arrive slowly, arrive in bursts, or stop halfway. Fix the empty states and the stop button before shipping.",
      ],
    },
  ],
  "build-with-the-api/tool-use": [
    {
      type: "card",
      title: "The tool-use round trip",
      body: [
        "You send the model your messages plus tool definitions: a name, a description and a JSON schema for the inputs. If it decides a tool helps, the reply is not text but a tool call with arguments and an id. Your code runs the function, then sends back a message containing the result tied to that id. The model then writes the final answer, or asks for another tool.",
        "That means one user question can take two or more API calls. The model's choices are only as good as your descriptions, so write them like instructions for a new hire.",
      ],
      example: [
        { label: "Tool definition", text: "{ name: \"get_order_status\",\n  description: \"Look up an order's shipping status by order id.\",\n  input_schema: { type: \"object\",\n    properties: { order_id: { type: \"string\" } },\n    required: [\"order_id\"] } }" },
        { label: "Model's call", text: "get_order_status({ order_id: \"A-1042\" })" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Treat tool calls as untrusted input",
      body: [
        "Arguments from the model are like arguments from a user: validate types and ranges, check the caller is allowed to see that record, and never build SQL or shell commands by pasting them in. The model may ask for another customer's order because a user typed that, so authorisation lives in your code.",
        "Return errors as clear text instead of crashing, so the model can fix the call. Cap the loop of calls so a confused model can't run forever. Log every call and result, since that log is the first place to look when behaviour is odd.",
      ],
    },
  ],
  "build-with-the-api/structured-output": [
    {
      type: "card",
      title: "Designing a schema that helps the model",
      body: [
        "Treat the schema as part of the prompt. Field names and descriptions tell the model what to put where, so \"total_usd: number, the final amount charged including tax\" gets better results than \"amount\". Use enums for fixed choices, mark required fields, and allow null for things that may be missing.",
        "Give the model an honest way out. If a receipt has no date, a required date field pushes it to invent one. A nullable field, or a separate confidence or notes field, lets it say it doesn't know. Invented values that look valid are the hardest bugs to catch.",
      ],
      example: [
        { label: "Schema fragment", text: "date: { type: [\"string\", \"null\"], description: \"ISO date printed on the receipt, or null if none\" }\ncategory: { enum: [\"food\", \"travel\", \"office\", \"other\"] }" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Validate in layers",
      body: [
        "Check in order. First parse the JSON, and handle failure, because a reply cut off by the token limit won't parse. Then validate against the schema in code. Then apply business rules: totals are positive, dates are not in the future, an order id exists in your database.",
        "When validation fails, decide on a policy. You can retry once with the error message included, fall back to a default, or send the case to a person. Log failures with the input, since a cluster of failures points to a weak schema or prompt. A cheap extra safeguard is a retry that sends the validation error back to the model, for example 'total must be positive'. One retry fixes many failures, and more than two usually means the prompt needs work.",
      ],
    },
  ],
  "build-with-the-api/images-in-text-out": [
    {
      type: "card",
      title: "What vision models see and miss",
      body: [
        "A vision model reads an image roughly like text: it recognises objects, layout and printed words, and can describe or extract from them. It is far less dependable at precision: counting many small items, judging exact sizes and distances, reading tiny or blurry text, and noticing small differences between two similar images.",
        "So match the task to the strength. Reading a clear receipt or describing a chart is a fair fit. Measuring a part or deciding a safety question from a phone photo is not. Ask the model to say what is unclear, instead of forcing an answer.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Prompting with images",
      body: [
        "Be as specific as with any prompt: say what to look for, what format to return, and what to do if something is unreadable. Put the question next to the image, and if you send several, label them in the text so the model can refer to them.",
        "Control cost and privacy. Crop to the relevant area and resize to what the task needs, since larger images use more input tokens. Strip faces, addresses and account numbers when they aren't needed, and make sure you have the right to send the image to a third-party service.",
      ],
      example: [
        { label: "Vague", text: "What's this?" },
        { label: "Specific", text: "This is a photo of a restaurant menu. List each dish and its price as JSON: [{\"dish\": ..., \"price\": ...}]. Use null for a price you can't read, and don't guess." },
      ],
    },
  ],
  "build-with-the-api/caching-and-cost": [
    {
      type: "card",
      title: "A cost estimate you can do on paper",
      body: [
        "Cost per call is roughly input tokens times the input price, plus output tokens times the output price. Multiply by calls per day. A long system prompt that looks cheap once becomes the main expense at scale, because it is resent every time. Do this arithmetic before launch, not after the first bill.",
        "Then find the biggest lever. Often it is trimming repeated context, capping output length, or using a smaller model for easy steps such as classifying or extracting, and a larger one only for hard reasoning.",
      ],
      example: [
        { label: "Made-up numbers", text: "System prompt + docs: 3,000 tokens. Question: 100. Answer: 200.\n10,000 calls a day = 30 million input tokens and 2 million output tokens a day.\nIf the 3,000 repeats are cached, most of that input is billed at the reduced rate." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Making the cache actually hit",
      body: [
        "Prompt caching works on an identical beginning of the prompt, so order matters. Put the stable material first (instructions, tool definitions, reference documents) and the changing material last (the user's question, the time). One changing value near the top, such as a timestamp, makes every request look new.",
        "A response cache is a separate idea: key it on the normalised full request and set an expiry, since answers go stale. Don't cache anything personal under a shared key. Then track cache hits and token usage per request, because a cache you never measure may be doing nothing.",
      ],
    },
  ],
  "rag-chat-with-your-docs/embeddings-in-plain-terms": [
    {
      type: "card",
      title: "How similarity search works",
      body: [
        "An embedding model reads text and outputs a vector, a list of hundreds or thousands of numbers. You can picture each text as a point in a huge space, with texts about similar things landing near each other. To search, you embed the question and look for the closest stored points, usually measured with cosine similarity.",
        "In RAG, retrieval-augmented generation, you embed your document chunks once and store them in a vector index. At question time you embed the question, fetch the nearest chunks, and paste them into the prompt so the model answers from your material.",
      ],
      example: [
        { label: "Question", text: "How do I get my money back?" },
        { label: "Nearest chunk", text: "Refunds: you can request a refund within 30 days of purchase." },
        { label: "Why it works", text: "Few shared words, but near in meaning." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "What embeddings are bad at",
      body: [
        "Closeness is not correctness. A chunk can be similar to a question and still not contain the answer, and exact things like part numbers, names and negations (\"refunds are not allowed\") are easy for embeddings to blur. Nobody can read a vector, so failures can look like magic.",
        "Use one embedding model for both documents and questions, and re-embed everything if you change it, since vectors from different models can't be compared. When results look off, print the top matches and read them. That one habit finds most retrieval problems. Also remember that embedding your documents means sending their text to the embedding service, so check privacy rules for confidential material before you start.",
      ],
    },
  ],
  "rag-chat-with-your-docs/chunking": [
    {
      type: "card",
      title: "Chunk size is a trade-off",
      body: [
        "Each chunk gets one embedding, so a chunk that mixes several topics gets a blurry vector that matches none of them well. A chunk that is tiny lacks context: \"It must be filed within 30 days\" means nothing when \"it\" is in the previous chunk. Many projects start with a few hundred tokens and tune from there.",
        "Measure instead of guessing. Take twenty real questions, note which passage answers each, and check whether your retrieval returns it under different chunk sizes. The best setting depends on your documents and your questions.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Keep the context attached to the chunk",
      body: [
        "Split on structure first (headings, sections, list items) and only then by length. Keep tables and code blocks whole when you can. Add a small overlap, and store metadata with each chunk: the document title, section heading, page and date. Prepending the heading to the chunk text often helps retrieval a lot.",
        "Then check the chunks by eye. Open ten random ones and ask whether a person could understand each one alone. If not, the model can't either. Keep the original text and its position stored alongside the chunk, so you can show the user the exact source passage and link to it later, which also makes debugging much easier.",
      ],
      example: [
        { label: "Orphan chunk", text: "It must be filed within 30 days." },
        { label: "With context", text: "Expense Policy > Reimbursement > Deadlines: Claims must be filed within 30 days of the purchase date." },
      ],
    },
  ],
  "rag-chat-with-your-docs/search-and-ranking": [
    {
      type: "card",
      title: "Recall first, then precision",
      body: [
        "Retrieval works in two stages. The first is cheap and wide: pull maybe 30 to 50 candidates from vector search, keyword search, or both, aiming not to miss the right one. The second is slower and careful: a reranker scores each candidate against the question and keeps the top few, aiming for the best ones first.",
        "This matters because models give less weight to material buried in a long, noisy prompt. Five strong chunks usually beat twenty mixed ones, and they cost fewer tokens.",
      ],
      example: [
        { label: "Query", text: "error E-4012 on checkout" },
        { label: "Vector search alone", text: "General pages about checkout problems." },
        { label: "Keyword search", text: "The page that contains the string E-4012." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Tuning search with real questions",
      body: [
        "Build a small set of real questions, each with the document that should answer it. Then check whether it appears in the top 5 or top 10 results. That one number lets you compare changes such as new chunk sizes, hybrid search or a reranker, instead of arguing from a couple of examples.",
        "Metadata filters also help a lot: restrict search to the current version, the right product or the user's department before ranking. Boosting newer documents handles the common case where an old policy and a new one both match. Rerankers add delay and cost on every query, so rerank only a limited number of candidates and measure whether the improvement in results is worth the extra time for your users.",
      ],
    },
  ],
  "rag-chat-with-your-docs/citing-sources": [
    {
      type: "card",
      title: "Make the prompt force traceable answers",
      body: [
        "Tell the model three things: answer only from the supplied sources, cite the id after each claim, and say so if the sources don't contain the answer. Showing the question's evidence in a clear format, with ids and titles, gives the model something concrete to point to.",
        "Citations lower the chance of unnoticed mistakes, but they don't remove it. A model can cite a real chunk while misreading it. So citations are for checking, and the person (or your code) still has to do the checking.",
      ],
      example: [
        { label: "System prompt", text: "Answer using only the sources below. After each claim, add the source id in brackets, like [doc-12]. If the sources don't answer the question, reply: \"I couldn't find that in the documents.\" Do not use outside knowledge." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Verify citations in code",
      body: [
        "Cheap checks catch the worst failures. Every cited id must be one you actually retrieved, otherwise the model invented it. Every quoted phrase should appear in the cited chunk. Claims with no citation can be flagged or removed.",
        "Show the source in the interface, with the title, page and a link, so a person can click through. For high-stakes domains such as health, legal or finance, citations are a way to speed up expert review, not a replacement for it. In the interface, show the cited passage next to the answer. People trust a quote they can see far more than a number in brackets, and mistakes become obvious quickly.",
      ],
    },
  ],
  "rag-chat-with-your-docs/when-rag-fails": [
    {
      type: "card",
      title: "A debugging checklist in order",
      body: [
        "Work from the start of the pipeline. Is the answer in your source documents at all? Was it ingested, or did a parser drop a table or scanned page? Was it split sensibly? Did it appear in the retrieved top results for this question? Did it make it into the final prompt? Only then ask whether the model used it correctly.",
        "Most failures happen early. If the right chunk never reaches the prompt, rewriting the instructions is wasted effort, so always look at retrieved chunks before you touch the prompt.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Common causes and fixes",
      body: [
        "Stale or duplicate documents: old and new versions both match, so filter by date or retire the old one. Vocabulary gaps: users say \"laptop\" and documents say \"workstation\", so add hybrid search or query rewriting. Split facts: an answer spans two chunks, so use larger or overlapping chunks. Too much noise: reduce the number passed to the model, or add a reranker.",
        "Finally, plan for the case where no answer exists. A good bot says it couldn't find the answer and points to a person. Add real failed questions to a test set so each fix stays fixed.",
      ],
      example: [
        { label: "Symptom", text: "Bot says refunds take 14 days. The 2026 policy says 30." },
        { label: "Finding", text: "The 2024 PDF ranked first (score 0.91). The 2026 PDF ranked fourth and was dropped." },
        { label: "Fix", text: "Retire the old file and boost newer documents." },
      ],
    },
  ],
  "building-agents/the-agent-loop": [
    {
      type: "card",
      title: "The loop in code",
      body: [
        "Strip away the frameworks and an agent is a while loop around a model call. Send the messages and tool definitions. If the model asks for a tool, run it, append the result to the messages, and call the model again. If it replies with plain text, you're done. Everything else, such as memory, planning and approvals, is built around that loop.",
        "Because every pass appends to the message list, each step costs more than the last: the whole history is sent each time. Long loops get expensive and slow, and old noise can distract the model.",
      ],
      example: [
        { label: "Sketch", text: "for (let step = 0; step < MAX_STEPS; step++) {\n  const reply = await model(messages, tools);\n  if (!reply.toolCall) return reply.text;\n  const result = await runTool(reply.toolCall);\n  messages.push(reply, result);\n}\nreturn \"Stopped: step limit reached\";" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Stop conditions and failure modes",
      body: [
        "Decide in advance how the loop ends: a goal check, a maximum number of steps, a time or token budget, and a clear message when it stops early. Without a budget, one confused run can spend a lot of money before anyone notices.",
        "Typical failures are looping on the same failing call, calling tools with made-up arguments, and declaring success without checking. Log every step. Detect a repeated identical call and stop or change tactics. When it ends by limit, say so, and don't dress it up as a finished result.",
      ],
    },
  ],
  "building-agents/designing-tools": [
    {
      type: "card",
      title: "Write descriptions for a reader who has no context",
      body: [
        "The model knows only what the tool definition says. A good description states what it does, when to use it, when not to, what each input means and what comes back. Include formats and units: \"date: YYYY-MM-DD\" prevents a whole class of errors. If two tools could both apply, say how they differ.",
        "Return results sized for a model. A tool that dumps ten thousand rows wastes context. Return the useful fields, a count, and a way to page or filter. Include ids that other tools can use next.",
      ],
      example: [
        { label: "Vague", text: "search: does searching." },
        { label: "Clear", text: "search_orders: Find a customer's orders. Use when the user asks about a past or current order. Input: email (string, required), status (\"open\" | \"shipped\" | \"returned\", optional). Returns up to 10 orders with id, date and status. Not for product searches." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Make tools safe and recoverable",
      body: [
        "Design for mistakes, because the model will make them. Validate every input. Make read tools and write tools separate, so you can allow one freely and gate the other. Prefer narrow actions (\"refund_order\" with a limit) over broad ones (\"run_sql\"). Where you can, make operations safe to repeat.",
        "Write error messages for the model: say what failed and what to try, such as \"No order found for A-9999. Check the id or search by email.\" A bare \"Error 500\" gives the agent nothing to act on, and it will often just try again.",
      ],
    },
  ],
  "building-agents/memory": [
    {
      type: "card",
      title: "The context window is the working memory you manage",
      body: [
        "Short-term memory is simply what is in the context window right now. When it fills up, you must decide what to drop: cut the oldest turns, summarise them, or move key facts into notes. Summaries save space but lose detail, so keep exact things like ids, file paths and numbers in a notes file.",
        "Working memory is often just that file: a task list the agent updates as it goes. It also survives if you restart the run, which makes long jobs more reliable.",
      ],
      example: [
        { label: "Scratch notes", text: "Goal: migrate 40 pages to new layout\nDone: home, about, pricing\nNext: blog index\nDecisions: keep old URLs. Skip /legacy.\nOpen question: ask user about the contact form" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Long-term memory needs rules",
      body: [
        "Storing everything is a mistake. Save durable, useful facts: preferences, project conventions, decisions. Skip one-off details, guesses and sensitive data such as passwords or health information unless the user asked for it. Record where each memory came from and when, because facts go stale.",
        "Retrieval has the same problems as search generally: an irrelevant memory can mislead as much as a missing one. Let users view, correct and delete what is stored, and make memory something the agent says it used, so the user isn't surprised. A wrong saved fact can quietly poison every later session. Test memory like any feature: tell the agent a preference, start a new session, and confirm it is used. Then change the preference and confirm the old one is replaced, not just added beside it.",
      ],
    },
  ],
  "building-agents/planning-multi-step-tasks": [
    {
      type: "card",
      title: "What makes a plan good",
      body: [
        "A good plan has steps that are small, ordered and checkable, each with a result you can verify. \"Make it work\" is a wish; \"run the tests, expect 0 failures\" is a step. Include what to do if a step fails, and where a human should look.",
        "Plans also record dependencies. Some steps can only start after others, while some can happen in any order or at the same time. Spelling that out helps the agent avoid doing step four on top of a step three that quietly failed.",
      ],
      example: [
        { label: "Step with a check", text: "3. Move color values into theme.ts.\n   Check: search for hex codes in /components returns none." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Replanning and keeping the plan honest",
      body: [
        "Keep the plan somewhere the agent re-reads, such as a file or a visible list, and have it mark steps done, blocked or changed. After each step the agent compares what happened with what it expected. A surprise, such as twelve files instead of three, is a signal to revise.",
        "Know the limits. Over-planning wastes effort on tasks that need exploration first, and agents can follow a plan rigidly after it stopped making sense. Set a rule: if a step fails twice, or the finding changes the goal, stop and tell the user what changed before continuing. Showing the plan to the user helps as well. They can catch a wrong assumption in the first minute, before the agent has spent an hour building on it.",
      ],
    },
  ],
  "building-agents/multi-agent-setups": [
    {
      type: "card",
      title: "Writing a brief a worker can use",
      body: [
        "A worker knows nothing except what you hand it. A good brief states the goal and why it matters, the exact scope, what is already known or ruled out, the tools and limits it has, and the format of the answer. Ask it to separate what it verified from what it guessed.",
        "Most multi-agent failures are brief failures: two workers do the same search, one answers a slightly different question, or the results come back in shapes that can't be combined. Require a structured output, so the orchestrator can merge without guessing.",
      ],
      example: [
        { label: "Brief", text: "Goal: compare pricing for Acme, Beta and Cyan for a team of 20.\nScope: only the Beta and Cyan public pricing pages.\nKnown: Acme is $12/user/month.\nReturn JSON: {plan, price_per_user, limits, source_url, confidence}" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "The costs people forget",
      body: [
        "Each worker re-reads its own context, so tokens and bills multiply. Parallel workers also make errors harder to trace, since a wrong claim could come from any of them. The orchestrator can be fooled by a confident summary and treat it as fact.",
        "Use the simplest setup that works. Try one agent first. Split when the parts are truly independent, or when separate roles help, such as a writer and a separate reviewer with a fresh view. Have the orchestrator spot-check worker claims against their sources, and log each worker's inputs and outputs. Give workers narrow tools too. A research worker needs read access to sources, not permission to send email or edit files, and limiting it keeps mistakes contained.",
      ],
    },
  ],
  "building-agents/human-approval-steps": [
    {
      type: "card",
      title: "Deciding which actions need a gate",
      body: [
        "Use a simple test: can it be undone, who sees it, and what does it cost? Reading is low risk. Writing to a draft is usually fine. Sending an email, posting publicly, spending money, deleting data or changing permissions are the ones to gate. When unsure, gate it at first and relax later using evidence.",
        "Enforce the gate in code, in the function that performs the action. A system prompt line saying \"ask first\" can be ignored or talked around, while a check that blocks the call until a person approves can't.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Approval screens that people can really use",
      body: [
        "Show the real action with its real arguments: who the email goes to, the full text, the amount, the record to be deleted. Say what will happen if it is approved, and whether it can be undone. Offer approve, edit and reject, so the person can fix a small mistake instead of throwing the work away.",
        "Avoid approval fatigue. If people see fifty prompts a day, they click yes without reading. Batch low-risk steps, remember narrow permissions for a session, and keep the interruptions for the moments that matter. Log who approved what and when. Think about the person's side as well: if they are away, the agent should wait or stop safely, not time out into doing the action anyway.",
      ],
      example: [
        { label: "Weak prompt", text: "The agent wants to run a tool. Continue?" },
        { label: "Useful prompt", text: "Send email to maria@client.com, subject \"Updated quote\", with the attached PDF (total $4,800)? This sends immediately and cannot be recalled. [Approve] [Edit] [Reject]" },
      ],
    },
  ],
  "evals-does-it-actually-work/test-sets": [
    {
      type: "card",
      title: "Building a test set that tells you something",
      body: [
        "Start small and real: thirty to fifty cases from actual user questions, support tickets or logs beats a thousand invented ones. For each, record the input and what a good answer must contain or avoid. Cover the common cases, the hard ones, the ambiguous ones, and the ones the system should refuse or hand to a person.",
        "Label by category, so you can see where it is weak. A good score overall can hide a total failure on one kind of question, such as anything involving dates or anything in another language.",
      ],
      example: [
        { label: "Test case", text: "input: \"Can I return a laptop I opened?\"\nexpect: mentions the 30-day window; says opened laptops get a 15% restocking fee; no promise of a refund amount\ncategory: returns / edge case" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Keeping the test set trustworthy",
      body: [
        "Hold some cases back. If you keep tuning the prompt on the same examples, you end up fitting those examples, and the score stops predicting real performance. Keep a separate group you rarely look at, and check it before big releases.",
        "Grow the set from failures. Every bug a user reports becomes a case, so the same mistake can't come back unnoticed. Review the answers too: a wrong expected answer teaches you the wrong lesson. Version the set in the repository, so results from different dates remain comparable. Write down where each case came from and why it matters. Months later, that note tells you whether a failing case still reflects a real need or can be retired.",
      ],
    },
  ],
  "evals-does-it-actually-work/code-graders": [
    {
      type: "card",
      title: "A toolbox of cheap checks",
      body: [
        "Code graders can test format (valid JSON, matches a schema, required fields present), content rules (contains the order number, doesn't contain a banned phrase, cites an allowed source), limits (under 100 words), and exact answers (the extracted total equals 12.40). For code generation, the best grader is running the tests.",
        "They are fast, free, and give the same result every time, so you can run thousands on each change. Whenever a requirement can be written as a rule, write the rule.",
      ],
      example: [
        { label: "A grader", text: "function grade(out, expected) {\n  const j = JSON.parse(out);            // fails if not JSON\n  return j.total === expected.total && j.currency === \"USD\";\n}" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Where code graders mislead you",
      body: [
        "Checking for a keyword rewards answers that mention it, even wrongly: \"We do not offer refunds\" contains \"refunds\". Exact-match checks can reject correct answers phrased differently. Loose checks pass bad answers. Both kinds of mistake add up.",
        "Combine checks and test the graders themselves with a few known good and known bad outputs. Use code for what code can judge, and save judgment calls about tone, usefulness or faithfulness for a model grader or for people. A useful pattern is to run code graders first as a gate. If the output isn't valid JSON or misses a required field, there is no point spending a model call on a deeper check, and your bill stays smaller, too.",
      ],
    },
  ],
  "evals-does-it-actually-work/ai-graders-and-rubrics": [
    {
      type: "card",
      title: "Writing a rubric a model can follow",
      body: [
        "Break quality into separate yes-or-no questions with clear criteria. \"Does the reply answer the customer's actual question?\" \"Does it state any refund amount or date that isn't in the policy?\" Ask for a short reason before the verdict, and give the grader the reference material it needs, such as the policy text or the source article.",
        "Single numbers like \"7 out of 10\" drift between runs and between graders. A checklist is more consistent and also tells you which criterion failed, which is what you need to fix.",
      ],
      example: [
        { label: "Rubric item", text: "Q: Does the reply make a promise not found in the policy text below? Answer PASS if no, FAIL if yes. Quote the sentence that decided it.\n[policy text]\n[reply]" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Trusting the grader",
      body: [
        "A grader is a model, so it has biases: it may prefer longer answers, prefer its own style, or be swayed by confident wording. If you compare two models, don't let a grader from the same family judge in a way that favours its own. Randomise the order when it sees two answers.",
        "Calibrate it. Have people label fifty or so outputs, run the grader, and look at disagreements. Adjust the rubric until agreement is high on the cases that matter, then re-check now and then. For safety-critical content, the grader assists, but a person decides. Keep the grader prompt and model version in your repository. If either changes, old and new scores are no longer comparable, so re-run your baseline.",
      ],
    },
  ],
  "evals-does-it-actually-work/regression-checks": [
    {
      type: "card",
      title: "Read the case-level diff",
      body: [
        "An average hides trade-offs. A run going from 47 of 50 to 46 of 50 could mean one random flake, or it could mean three cases got fixed and four broke, with the broken ones all in the refund category. Compare against the baseline case by case, and group changes by category.",
        "Decide in advance what blocks a release: for example, no drop in the safety category, and no more than two percent loss overall. Written rules stop deadline pressure from becoming a debate about whether a drop is probably fine.",
      ],
      example: [
        { label: "Case diff", text: "Newly failing: refund-07, refund-12, refund-19\nNewly passing: tone-03\nNet: -2 overall, but all three failures are refunds" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Handling randomness without ignoring real drops",
      body: [
        "Model outputs vary, so one run per case is noisy. Lower the temperature for evals where it makes sense, and re-run borderline cases a few times, judging by pass rate. If a case passes four out of five times, record that, rather than calling it simply passing or failing.",
        "Put the suite in your automated checks so it runs on prompt changes, model upgrades, retrieval changes and settings changes. Keep it fast enough that people actually run it. A suite that takes an hour will get skipped when it matters most. Add the reason for each accepted change to the pull request. 'Refund cases dropped, accepted because the old answers were wrong' is a record your future self will be grateful for.",
      ],
    },
  ],
  "evals-does-it-actually-work/comparing-models": [
    {
      type: "card",
      title: "Setting up a comparison that holds up",
      body: [
        "Fix everything except the thing you're testing: same test set, same prompt (or the best prompt for each, tried equally hard), same settings, same graders. Run each case more than once if outputs vary. Record quality scores, latency, and cost per request, calculated from real token usage.",
        "Include the cases you worry about. Easy cases make every model look good. The deciding information is usually in the hard ones, the long inputs, the unusual formats and the tasks your users actually do.",
      ],
      example: [
        { label: "Result table (made up)", text: "Model A: 88% pass, 1.2 s, $0.004 per request\nModel B: 91% pass, 2.9 s, $0.011 per request\nLong-document cases: A 70%, B 90%" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Turning numbers into a decision",
      body: [
        "Ask what a difference is worth. Three points of quality may matter little for tagging emails but a lot for medical triage. Consider whether the weaker model can do part of the work, with the stronger one used only on hard cases. Check speed under real load, not on a single request.",
        "Be wary of small samples. With fifty cases, a gap of one or two answers can be noise. When people judge outputs, hide which model wrote which, and let more than one person rate. Re-run the comparison when new model versions appear, since the answer changes. Write the decision down with the date, the numbers, and the cases that mattered most. When prices or models change, you can re-run the same comparison and see quickly what moved.",
      ],
    },
  ],
};
