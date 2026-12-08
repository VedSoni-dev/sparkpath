import type { Piece } from "@/lib/types";

export const MAKES_B8: Record<string, Piece> = {
  // ai-in-finance
  "ai-in-finance/where-ai-fits-in-finance-work": {
    title: "Your finance task map",
    goal: "Sort five tasks from your own finance work into: AI drafts it, AI checks it, or a person decides it.",
    why: "Drafting is cheap, judgment is not. A good map says where AI saves hours and where one wrong number costs trust, so you never hand over the part that needs your name on it.",
    prompts: [
      "I work in [role] at [kind of firm]. Here are five tasks I do: [list]. For each, say whether AI should draft it, check it, or stay with me, and what could go wrong if I get it wrong.",
      "Here's my sort: [paste]. Which task did I put in the wrong column, and what is the cost of that mistake?",
    ],
    checklist: [
      "All five tasks come from my real week, not examples",
      "Every 'a person decides' task says what would go wrong if AI decided it",
      "I disagreed with the AI on at least one task and can say why",
    ],
    placeholder: "Task: monthly variance commentary\nAI role: drafts the first pass\nWhy: ...\nWhat I still own: ...",
    feeds: 0,
  },
  "ai-in-finance/reading-filings-and-earnings-calls": {
    title: "A question and source list",
    goal: "Pick one public company and quarter, write the one question you want answered, and list the exact filing sections and call segments you'd read.",
    why: "Analysts don't read a 10-K front to back. They go where the answer lives. A sharp question and a named source list make AI summaries checkable instead of plausible.",
    prompts: [
      "I want to understand [company] for [quarter]. Help me turn that into one specific question, then tell me which 10-K or 10-Q items and call sections would answer it.",
      "My question is: [question]. What would I look for in the footnotes that a summary would skip?",
    ],
    checklist: [
      "The question could be answered with a number or a clear yes/no",
      "Each source names a section or item, not just 'the filing'",
      "I listed one place where management's words might differ from the filing",
    ],
    placeholder: "Company and quarter: ...\nQuestion: ...\nSources: 10-K Item 7, note on revenue recognition, Q&A segment on ...",
    feeds: 0,
  },
  "ai-in-finance/building-and-checking-a-model": {
    title: "A model check list",
    goal: "Write the checks you'd run on any model of [your company or project] before trusting it, with the number each check should hit.",
    why: "A model is only as good as its checks. Specific checks, like 'cash on the balance sheet equals ending cash', catch errors a smooth-looking spreadsheet hides.",
    prompts: [
      "I'm building a model of [company or project]. List the mechanical checks it must pass, the sanity checks on growth and margins, and what a wrong result would look like for each.",
      "Here are my checks: [paste]. Which common model errors would still slip past them?",
    ],
    checklist: [
      "Each check says what number or relationship should hold",
      "At least one check is about assumptions, not just arithmetic",
      "I could hand this list to a colleague and they'd know what to do",
    ],
    placeholder: "1. Balance sheet balances every period (difference = 0)\n2. Ending cash ties to cash flow\n3. Revenue growth vs last year stays between ...",
    feeds: 2,
  },
  "ai-in-finance/risk-fraud-and-compliance": {
    title: "A flag-handling rule set",
    goal: "Write rules for what happens when an AI flags something in your work: who looks, what they check, and what AI may never conclude.",
    why: "Flags are not verdicts. Good rules keep humans responsible for the decision and make clear that a flag only ranks what to look at first.",
    prompts: [
      "My team reviews [alerts, transactions or reports] flagged by a model. Draft rules for who reviews a flag, what they check, how fast, and what they must not decide from the flag alone.",
      "Here are my rules: [paste]. What would a regulator or auditor ask that these don't answer?",
    ],
    checklist: [
      "Says who reviews a flag and by when",
      "Says what AI may not conclude, such as that someone committed fraud",
      "Has a step for a flag that turns out to be wrong",
    ],
    placeholder: "When a flag appears: ...\nThe reviewer checks: ...\nAI may not: ...\nIf the flag was wrong: ...",
    feeds: 4,
  },
  "ai-in-finance/explaining-numbers-to-people": {
    title: "A one-page brief opening",
    goal: "Write the top of a brief for your real decision-maker: the answer, the three numbers behind it, and the biggest open risk.",
    why: "The number is not the message. A reader who decides should get the answer first, then the drivers, then the risk stated plainly, in words they'd say out loud.",
    prompts: [
      "Here are my findings: [paste]. Write the top of a brief for [CFO, client or committee]: the answer in one sentence, three supporting numbers, and the biggest risk.",
      "Rewrite this so a busy reader gets the answer in the first line and I don't use jargon they'd have to look up: [paste].",
    ],
    checklist: [
      "The first sentence is the answer, not background",
      "Each of the three numbers says what it means in plain words",
      "The biggest risk is stated, not hidden in a caveat",
    ],
    placeholder: "Answer: ...\nThree numbers: 1) ... 2) ... 3) ...\nBiggest open risk: ...",
    feeds: 5,
  },

  // coding-agents-for-excel
  "coding-agents-for-excel/why-a-coding-agent-beats-copy-paste": {
    title: "A report description for an agent",
    goal: "Describe one report you rebuild by hand: who reads it, what decision it feeds, how often, and what the finished sheet looks like.",
    why: "An agent works best when it knows the point of the file, not just the columns. A clear description is the difference between a sheet that looks right and one that gets used.",
    prompts: [
      "I rebuild [report name] every [week or month] for [reader]. Ask me the questions you'd need to rebuild it as a repeatable workbook, one at a time.",
      "Here's my description: [paste]. What would an agent get wrong because I left it out?",
    ],
    checklist: [
      "Names the reader and the decision the report supports",
      "Says how often it runs and where the input comes from",
      "Describes the finished sheet well enough to sketch it",
    ],
    placeholder: "Report: ...\nReader and decision: ...\nRuns: ...\nFinished sheet has: ...",
    feeds: 0,
  },
  "coding-agents-for-excel/formulas-the-agent-writes-you-verify": {
    title: "Formulas in plain English",
    goal: "Define three calculated columns or totals from your real sheet as sentences, with one worked example you computed by hand.",
    why: "If you can say what a formula should do and check one row yourself, you can verify what the agent writes without reading the syntax.",
    prompts: [
      "My sheet has columns [list]. I need [calculation]. Write the formula, explain it in one plain sentence, and give me one row I can check by hand.",
      "Here's the formula you gave me: [paste]. Where would it break, such as blanks, duplicates or text numbers?",
    ],
    checklist: [
      "Each formula has a one-sentence meaning I wrote or edited",
      "Each has a worked example I calculated myself",
      "I noted one input that would break it",
    ],
    placeholder: "Column: Net revenue\nMeaning: gross sales minus returns for the same order\nExample: row 12, 450 - 50 = 400",
    feeds: 2,
  },
  "coding-agents-for-excel/cleaning-messy-data-with-python": {
    title: "Your messy-data rules",
    goal: "List the kinds of mess in your real exports, and write one cleaning rule for each that an agent could follow.",
    why: "Every export is messy in its own way. Rules written from messes you've actually seen beat generic cleanup, and they tell you what the agent must not guess.",
    prompts: [
      "My export from [system] has these problems: [list what you've seen]. Write a cleaning rule for each, and say which ones need me to decide rather than guess.",
      "Here are my rules: [paste]. What kind of mess might show up next month that none of these cover?",
    ],
    checklist: [
      "Every rule comes from a mess I've really seen",
      "Each rule says what to do, not just what's wrong",
      "I marked what the agent should ask about instead of guessing",
    ],
    placeholder: "Dates arrive as text like '3/4/24': convert to real dates, assume day/month ...\nNumbers with commas: ...\nIf unsure: ...",
    feeds: 1,
  },
  "coding-agents-for-excel/automating-workbooks-with-scripts": {
    title: "Five test cases for your workbook",
    goal: "Write five test files for your report: a normal one, an empty one, duplicates, bad dates, and one more mess, each with the answer you expect.",
    why: "A script that works on today's file proves little. Tests with known answers are how you trust it next month, when you won't be watching.",
    prompts: [
      "My report takes [input] and produces [output]. Suggest five test cases, including an empty file, and for each say what the right result is.",
      "Here are my test cases: [paste]. What edge case would embarrass me in front of [reader]?",
    ],
    checklist: [
      "Each case says what the correct output is",
      "One case is empty or nearly empty",
      "I could calculate every expected answer by hand",
    ],
    placeholder: "Test 1: normal month, 40 rows. Expected total: ...\nTest 2: empty file. Expected: a clear message, no crash\nTest 3: ...",
    feeds: 3,
  },
  "coding-agents-for-excel/building-a-reusable-report": {
    title: "A refresh and handover note",
    goal: "Write how your report refreshes next month, what the agent must never change, and how you'll review a new version.",
    why: "A reusable report outlives the afternoon you built it. A handover note makes it safe for someone else, or you in six months, to rerun it without breaking trust.",
    prompts: [
      "My report runs from [folder or file] and produces [output]. Draft a handover note: how to refresh it, what must never be edited, and how to check a new version.",
      "Here's my note: [paste]. What would someone who has never seen this report get stuck on?",
    ],
    checklist: [
      "A stranger could refresh it using only this note",
      "It lists what the agent must never change",
      "It says how I compare a new version to the last one",
    ],
    placeholder: "Refresh: drop the new export in ..., run ...\nNever change: ...\nReview: compare totals with last month's, check ...",
    feeds: 4,
  },

  // ai-in-accounting
  "ai-in-accounting/close-reconcile-repeat": {
    title: "Your close scope and calendar",
    goal: "Define one account or process you close, the day it runs, the sources, and who prepares and who reviews.",
    why: "A playbook starts with scope. If it's unclear which account, which day and who signs, no amount of AI help will stop things falling through the cracks.",
    prompts: [
      "I close [account or process] on day [N] of the close. Ask me what you need to write a one-page scope: sources, preparer, reviewer, and what 'done' means.",
      "Here's my scope: [paste]. What step in a typical close would be missing from it?",
    ],
    checklist: [
      "Names the account or process and the close day",
      "Lists each source by name",
      "Names the preparer and a different reviewer",
    ],
    placeholder: "Process: bank reconciliation, main operating account\nRuns on close day: ...\nSources: ...\nPrepared by / reviewed by: ...",
    feeds: 0,
  },
  "ai-in-accounting/matching-transactions-with-ai": {
    title: "Your ordered matching rules",
    goal: "Write matching rules for your own two lists, in order: exact, then tolerance, then grouped, each with a limit and what falls out as an exception.",
    why: "Rules first, fuzzy second, human last. Good rules say where they stop, so a loose match never quietly becomes a wrong one.",
    prompts: [
      "I match [list A] to [list B]. Here are example rows: [anonymised rows]. Propose ordered matching rules, with limits like date window and amount tolerance, and what goes to a person.",
      "Here are my rules: [paste]. Which would create a wrong match that looks right?",
    ],
    checklist: [
      "Rules run in order, strictest first",
      "Each tolerance has a number, like days or dollars",
      "What can't be matched is sent to a person, not forced",
    ],
    placeholder: "1. Exact: same amount, same reference\n2. Tolerance: same amount within 3 days\n3. Grouped: one payment, several invoices, sum matches\nElse: exception list",
    feeds: 1,
  },
  "ai-in-accounting/variance-explanations-that-hold-up": {
    title: "A variance explanation standard",
    goal: "Write what counts as a good variance explanation in your team: the comparison, the threshold, the evidence, and one model example.",
    why: "A variance is a question, not an answer. 'Higher due to timing' proves nothing. A standard shows what evidence makes an explanation hold up when someone pushes back.",
    prompts: [
      "Here is a variance in my work: [numbers and context]. Draft an explanation, then list the evidence I'd need to prove each part of it.",
      "Write a standard for my team: threshold for explaining, comparison basis, what evidence counts, and one weak versus one strong example.",
    ],
    checklist: [
      "States the threshold that triggers an explanation",
      "Says what evidence backs it, such as an invoice or a contract",
      "My model example names the cause, the amount and the proof",
    ],
    placeholder: "Explain any variance over ... vs budget.\nAccepted evidence: ...\nWeak: 'timing'. Strong: 'Invoice 4412 for $18k booked in March, expected April, per ...'",
    feeds: 3,
  },
  "ai-in-accounting/audit-trails-and-review": {
    title: "What you save for each run",
    goal: "List what gets saved every time you use AI in a close step: inputs, prompt, output, checks and sign-off, plus what must never be saved.",
    why: "If it's not documented, it didn't happen. A reviewer or auditor should be able to see who did what, from which source, and who approved, without asking you.",
    prompts: [
      "I use AI for [task] in the close. Draft a checklist of what to save for each run so an auditor could reconstruct it, and what must never go into a prompt.",
      "Here's my list: [paste]. What would an auditor ask for that isn't here?",
    ],
    checklist: [
      "Saves the prompt and the AI output used, not just the final number",
      "Names who prepared and who reviewed, and when",
      "States what never goes into an AI tool",
    ],
    placeholder: "Saved per run: source file name and date, prompt, AI output, my tick marks, reviewer sign-off.\nNever pasted: ...",
    feeds: 4,
  },
  "ai-in-accounting/what-stays-with-the-accountant": {
    title: "Exceptions and escalation rules",
    goal: "Sort exception types in your work (timing, error, unrecorded, unauthorised) and write who handles each, by when, and what AI may not decide.",
    why: "Some calls are judgment, ethics and signature. Writing down who owns each kind of exception keeps the hard ones from being settled by whatever the AI sounded sure about.",
    prompts: [
      "In [process], exceptions include [list]. Classify them as timing, error, unrecorded or unauthorised, and suggest who should handle each and how quickly.",
      "Here are my escalation rules: [paste]. Which exception would an AI handle too confidently, and what should stop it?",
    ],
    checklist: [
      "Each exception type has an owner and a deadline",
      "Unauthorised items go to someone above me, not a fix-it-quietly path",
      "Says plainly what AI may not decide",
    ],
    placeholder: "Timing: preparer clears within ...\nError: ...\nUnrecorded: ...\nUnauthorised: escalate to ... same day\nAI may not: ...",
    feeds: 2,
  },

  // ai-for-data-analysis
  "ai-for-data-analysis/asking-a-good-data-question": {
    title: "A question that names a decision",
    goal: "Write one data question for your real work with a population, a time window, a metric and the decision it would change.",
    why: "Start with the decision, not the dataset. 'Look at the sales data' gets charts of everything. A question tied to a choice tells the analysis when to stop.",
    prompts: [
      "I work on [area] and the decision is [choice]. Help me turn 'look at [data]' into one question with a population, time window and metric.",
      "My question is: [paste]. Is there a decision it would change? If not, how do I sharpen it?",
    ],
    checklist: [
      "Names who or what is counted and the time window",
      "Names one metric, not 'performance'",
      "Says what I'd do differently depending on the answer",
    ],
    placeholder: "Question: Among [population], did [metric] change between [dates]?\nDecision it changes: if yes, we ...; if no, we ...",
    feeds: 0,
  },
  "ai-for-data-analysis/sql-with-an-ai-partner": {
    title: "A schema brief for the AI",
    goal: "Write a short description of your real tables, their columns and joins, plus what each filter in your query should do.",
    why: "AI writes good SQL when it knows your tables, and you can only check SQL if you know what each join and filter was meant to do. This brief serves both.",
    prompts: [
      "My tables: [table, columns, how they join]. I want [question]. Write the SQL, then explain each join and filter in a sentence I could check.",
      "Here is the query: [paste]. For each join, tell me whether it could duplicate rows, and how I'd see that.",
    ],
    checklist: [
      "Each table has its columns and what one row means",
      "Every join says how rows match",
      "Every filter has a plain-words reason I agree with",
    ],
    placeholder: "orders: one row per order (order_id, customer_id, date, total)\ncustomers: one row per customer ...\nJoin: orders.customer_id = customers.customer_id\nFilter: ...",
    feeds: 1,
  },
  "ai-for-data-analysis/notebooks-and-charts-with-an-agent": {
    title: "The one chart that answers it",
    goal: "Decide which single chart answers your question, and write the chart's title as a finding plus what an agent should and shouldn't plot.",
    why: "Charts of everything hide the answer. One chart whose title states the finding shows you chose what matters, and tells the agent what to leave out.",
    prompts: [
      "My question is [question] and the data has [columns]. Suggest the one chart that answers it, a title that states the finding, and what I should leave out.",
      "Here's the chart I plan to use: [describe]. What could mislead someone reading it, such as the axis, scale or missing context?",
    ],
    checklist: [
      "The chart title says what was found, not what was plotted",
      "I named what to leave out and why",
      "It shows the comparison my question needs",
    ],
    placeholder: "Chart type: ...\nTitle: 'Returning customers spend 30% more per order since March'\nX / Y: ...\nLeft out: ...",
    feeds: 3,
  },
  "ai-for-data-analysis/checking-the-analysis": {
    title: "Your analysis sanity checks",
    goal: "Write five checks to run on your own analysis, such as row counts before and after a join, a total against a known report, and one that should be zero.",
    why: "AI analysis can run without errors and still be wrong. Checks with expected answers catch fan-out joins, wrong denominators and lost rows before a stakeholder does.",
    prompts: [
      "My analysis joins [tables] to compute [metric]. List the checks I should run, each with the result I expect, including one that should come out to zero.",
      "Here are my checks: [paste]. Which common error, like duplicate rows or a wrong denominator, would still pass them?",
    ],
    checklist: [
      "Each check has an expected result, not just 'look at it'",
      "One check compares to a total I already trust",
      "One check is done by hand on three rows",
    ],
    placeholder: "1. Row count of orders before join: ...; after: should be equal\n2. Total revenue should match the finance report: ...\n3. Count of null customer_id should be 0",
    feeds: 2,
  },
  "ai-for-data-analysis/telling-the-story-with-data": {
    title: "A stakeholder brief, answer first",
    goal: "Write the brief for your real stakeholder: the answer, the one or two numbers that prove it, the limits, and the decision you recommend.",
    why: "A finding nobody understands changes nothing. Lead with the answer, show the proof, then be honest about limits. Executives rarely need the method.",
    prompts: [
      "My finding is [paste]. Write a brief for [stakeholder]: answer first, one or two proving numbers, the main caveat, and a single recommended next step.",
      "Cut this to what [stakeholder] needs to decide, and flag any claim that goes further than my data supports: [paste].",
    ],
    checklist: [
      "The first line is the answer",
      "Uses one or two numbers, each explained in plain words",
      "States a limit and one recommended decision",
    ],
    placeholder: "Answer: ...\nEvidence: ...\nLimits: ...\nRecommend: ...",
    feeds: 4,
  },

  // ai-in-marketing
  "ai-in-marketing/research-before-you-write": {
    title: "An audience known-and-gaps sheet",
    goal: "Write what you know about your audience, what you don't, and the exact words they use, from real sources, not AI guesses.",
    why: "AI is a fast reader, not a source of truth about your customers. Separating what you've seen from what you assumed shows where to go listen next.",
    prompts: [
      "My audience is [who] and the offer is [what]. Make a table of what I'd claim to know about their problem, words and alternatives, and mark which need real evidence.",
      "Here are real customer comments: [paste]. Pull out the exact phrases they use for their problem, and what they tried before.",
    ],
    checklist: [
      "Each 'known' fact says where I saw it",
      "I listed what I still need to find out",
      "At least three phrases are the customers' own words",
    ],
    placeholder: "Their problem: ... (seen in: ...)\nTheir words: ...\nAlternatives they use: ...\nStill unknown: ...",
    feeds: 0,
  },
  "ai-in-marketing/briefs-variants-and-testing": {
    title: "A brief and three one-change variants",
    goal: "Write a one-page brief for something you'll really promote, then three variants that differ in only one thing.",
    why: "A brief names one message for one audience. Variants that change one thing teach you something. Variants that change everything just tell you one won.",
    prompts: [
      "Brief: audience [who], one message [message], proof [proof], call to action [action]. Write three variants of [format] that differ only in [the one thing].",
      "Here's my brief: [paste]. What is it trying to say twice, and what claim has no proof?",
    ],
    checklist: [
      "The brief has one message, not three",
      "The three variants differ in exactly one thing",
      "Every claim has proof I could point to",
    ],
    placeholder: "Audience: ...\nOne message: ...\nProof: ...\nAsk: ...\nVariants differ only in: the headline",
    feeds: 1,
  },
  "ai-in-marketing/brand-voice-and-consistency": {
    title: "A voice guide with do and don't",
    goal: "Write a short voice guide for your brand or work: three traits, a do and don't example for each, and words to avoid.",
    why: "Voice is a spec, not a vibe. Without one, AI gives everyone the same generic voice. Examples of what you'd say and wouldn't say are what make it usable.",
    prompts: [
      "Here are three things I've written that sound like me: [paste]. Describe my voice in three traits, with a do and a don't example each, and words I never use.",
      "Rewrite this in the voice guide below, then tell me what you changed: [text] / [guide].",
    ],
    checklist: [
      "Each trait has a do and a don't example",
      "The avoid list has words I'd actually cut",
      "I tried it on one real piece and edited the result",
    ],
    placeholder: "Trait 1: Plain. Do: 'We fix it in two days.' Don't: 'We provide rapid solutions.'\nWords to avoid: ...",
    feeds: 2,
  },
  "ai-in-marketing/measuring-what-worked": {
    title: "A test plan with decisions attached",
    goal: "Write a plan for one real test: the metric, baseline, sample size, run length, and what you'll do for each possible result.",
    why: "Metrics tell you what happened, judgment tells you why. Deciding in advance what each result means stops you from reading the winner you hoped for.",
    prompts: [
      "I'm testing [A] versus [B] for [goal] with about [audience size]. Suggest the metric, baseline, how long to run it, and what I should do if A wins, B wins or it's a tie.",
      "Here's my plan: [paste]. How could I fool myself into seeing a win that isn't there?",
    ],
    checklist: [
      "Names one metric and its current baseline",
      "Says how long to run it before looking",
      "Has a decision for each of three outcomes, including a tie",
    ],
    placeholder: "Metric: ...  Baseline: ...\nRun for: ...\nIf A wins: ...\nIf B wins: ...\nIf no clear difference: ...",
    feeds: 3,
  },
  "ai-in-marketing/ethics-disclosure-and-claims": {
    title: "A claims and disclosure checklist",
    goal: "List every claim and endorsement in one real campaign, the evidence for each, and where AI use or paid relationships must be disclosed.",
    why: "Faster content makes mistakes travel faster. Each claim needs proof you can show, and anyone who paid or got paid needs to be visible to the audience.",
    prompts: [
      "Here is my campaign copy: [paste]. List every factual claim, superlative and endorsement, and what evidence I'd need for each.",
      "Where would [my market or platform] expect me to disclose AI use or a paid relationship in this campaign: [paste]? Tell me which rule to check.",
    ],
    checklist: [
      "Every claim has evidence listed or gets cut",
      "Endorsements and paid links are marked",
      "I noted a rule or platform policy to confirm, not trust the AI",
    ],
    placeholder: "Claim: 'lasts 10 years'  Evidence: lab test report dated ...  OK / cut\nEndorsement: ...  Disclosure: ...",
    feeds: 4,
  },

  // ai-in-sales
  "ai-in-sales/account-research-in-minutes": {
    title: "A verified account snapshot",
    goal: "Research one real account and write what they do, one recent event, the likely problem and the buying roles, with a source for each fact.",
    why: "Research is where AI saves the most time and where it can embarrass you. A fact with no source is a guess in your voice, in front of a buyer.",
    prompts: [
      "I'm preparing to contact [company]. List what to find out: what they do, recent news, likely problems, and who buys. Don't state facts as true unless I give you a source.",
      "Here is what I found, with links: [paste]. Draft a snapshot and mark any line that has no source.",
    ],
    checklist: [
      "Every fact has a source I opened",
      "I marked guesses as guesses",
      "Names the likely buyer and champion roles",
    ],
    placeholder: "What they do: ... (source: ...)\nRecent event: ... (source: ...)\nLikely problem: ... (guess)\nBuying roles: ...",
    feeds: 0,
  },
  "ai-in-sales/outreach-that-sounds-like-you": {
    title: "A first message and a follow-up",
    goal: "Write a first message and a follow-up to one real prospect that open with something specific, give one useful thing and ask for one small step.",
    why: "Personalization means relevance, not a mail-merge with adjectives. Buyers spot the AI email in one line. Specific and short sounds like a person.",
    prompts: [
      "Write a first message to [role] at [company]. Open with [specific thing I noticed], give one useful idea about [problem], and end with one small ask. Under 90 words, no flattery.",
      "Here's my draft: [paste]. Mark every line that could be sent to anyone, and suggest a specific replacement.",
    ],
    checklist: [
      "The first line could only be sent to this person",
      "It asks for one small next step, not a demo",
      "I cut every line that sounds like it could be about anyone",
    ],
    placeholder: "Subject: ...\nI saw ... Here's one idea for ... Would you be open to ... ?",
    feeds: 1,
  },
  "ai-in-sales/call-prep-and-follow-up": {
    title: "A one-page call plan",
    goal: "Write a call plan for a real upcoming call: the goal, five discovery questions, likely objections with answers, and what you won't promise.",
    why: "Strong reps arrive with a plan and leave with a next step. The line you won't cross, like pricing or timelines, is as useful as the questions.",
    prompts: [
      "I'm calling [role] at [company] about [product]. Draft a call plan: one goal, five discovery questions that start with their situation, three likely objections, and what I shouldn't promise.",
      "Here's my plan: [paste]. Which question sounds like I'm pitching instead of listening?",
    ],
    checklist: [
      "The goal is a next step I can name",
      "Questions are open and about their situation",
      "It lists at least one thing I will not promise",
    ],
    placeholder: "Goal: ...\nQuestions: 1) ...\nObjections: 'We have a tool already' -> ...\nWon't promise: ...",
    feeds: 2,
  },
  "ai-in-sales/keeping-the-crm-honest": {
    title: "A CRM entry and a real stage",
    goal: "Turn a real call into a CRM note: what the buyer said in their words, the next step with a date, and the honest deal stage.",
    why: "The forecast and tomorrow's follow-up depend on what reps put in. An honest stage and a dated next step are worth more than a polished summary.",
    prompts: [
      "Here are my rough notes from the call: [paste]. Write a CRM entry: what the buyer said, their stated need, a next step with a date, and the stage I can defend.",
      "My CRM note says: [paste]. Which part is optimism rather than something the buyer actually said?",
    ],
    checklist: [
      "Includes at least one quote or close paraphrase from the buyer",
      "The next step has an owner and a date",
      "The stage is one I could defend to my manager",
    ],
    placeholder: "Buyer said: ...\nNeed: ...\nNext step: [who] will [what] by [date]\nStage and why: ...",
    feeds: 3,
  },
  "ai-in-sales/where-ai-hurts-deals": {
    title: "Your don't-use-AI-here list",
    goal: "List the moments in your sales process where you won't use AI or will check it twice: pricing, promises, legal terms, personal details and tone.",
    why: "AI loses deals by spending trust: a made-up fact, a fake-personal message, a promise nobody approved. Naming the lines ahead of time protects you when you're rushed.",
    prompts: [
      "I sell [product] to [buyers]. List moments in my process where AI output could damage trust or create a commitment, and what I should check before sending each.",
      "Here's my list: [paste]. What's a deal-losing mistake that none of these would catch?",
    ],
    checklist: [
      "Each item says what I do instead or check twice",
      "Pricing and promises are on the list",
      "I included one mistake I've seen or could easily make",
    ],
    placeholder: "Pricing: I write it myself, never from AI.\nPromises on timelines: ...\nMessages with personal details: I verify each one ...",
    feeds: 4,
  },

  // ai-in-consulting
  "ai-in-consulting/framing-the-problem": {
    title: "A problem statement and issue tree",
    goal: "Frame a real problem: the situation, the key question, the decision it serves and a first issue tree of three to five branches.",
    why: "A good question is half the engagement. 'Improve profitability' is a theme, 'Should we close these stores by Q3?' is a question. The tree shows where the answer lives.",
    prompts: [
      "The situation is [situation]. The decision-maker is [who] and must decide [what] by [when]. Draft a key question and a first issue tree with three to five branches.",
      "Here's my tree: [paste]. Are the branches distinct and complete, or do they overlap? What is missing?",
    ],
    checklist: [
      "The key question is a decision, not a topic",
      "Branches don't overlap and together cover the question",
      "Says who decides and by when",
    ],
    placeholder: "Situation: ...\nKey question: Should [who] ... by ...?\nBranches: 1) ... 2) ... 3) ...",
    feeds: 0,
  },
  "ai-in-consulting/desk-research-and-synthesis": {
    title: "A findings log with confidence",
    goal: "Collect findings for one branch of your issue tree, each with source, date and confidence, plus what you couldn't find.",
    why: "Faster reading is not better knowing. A log with sources and honesty about gaps lets a partner trust what you say and see what you don't know.",
    prompts: [
      "I'm researching [branch question] for [client or topic]. Suggest what kinds of sources would answer it, and a log format with source, date, finding and confidence.",
      "Here are findings and their sources: [paste]. Flag any finding where the source is weak, old or doesn't actually say that.",
    ],
    checklist: [
      "Each finding has a source I opened and a date",
      "Confidence is rated, with a reason",
      "I wrote down what I could not find",
    ],
    placeholder: "Finding: ...  Source: ...  Date: ...  Confidence: medium (one source, 2022)\nNot found: ...",
    feeds: 1,
  },
  "ai-in-consulting/slides-that-make-one-point": {
    title: "One slide that makes one point",
    goal: "Write one real slide: an action title that states the point, three supporting points, and the chart that would prove it.",
    why: "The title is the message. 'Margin analysis' is a label. 'Three of five regions drive 80% of the decline' is a claim the body must earn.",
    prompts: [
      "My finding is [paste]. Write three possible action titles, pick the sharpest, then give three supporting points and the one chart I should show.",
      "Here's my slide: [paste]. If someone read only the title, what would they take away, and does the body prove it?",
    ],
    checklist: [
      "The title is a full sentence with a verdict",
      "The three points support the title and nothing else",
      "The chart shows the proof and I can name its axes",
    ],
    placeholder: "Title: ...\nPoints: 1) ... 2) ... 3) ...\nChart: bar of ... by ..., highlighting ...",
    feeds: 2,
  },
  "ai-in-consulting/checking-numbers-and-sources": {
    title: "A number-by-number check sheet",
    goal: "List each key figure in your real deliverable with its source, your own recalculation, and a mark if it's an estimate or from AI.",
    why: "AI is fluent, not accurate. It mixes millions and billions, blends years and cites sources that don't exist. One wrong number can sink a client meeting.",
    prompts: [
      "Here are the key figures in my deliverable: [paste]. For each, tell me how I'd recalculate it, what unit or year mix-ups to watch for, and what source type would back it.",
      "Here's my check sheet: [paste]. Which of these figures would a skeptical client challenge first?",
    ],
    checklist: [
      "Each figure has a source I opened",
      "I recalculated each myself, not by asking the AI again",
      "Estimates and AI-suggested numbers are labelled",
    ],
    placeholder: "Figure: market size $4.2B  Source: ...  Year: ...  My recalculation: ...  Status: sourced / estimate / AI-suggested",
    feeds: 3,
  },
  "ai-in-consulting/client-data-and-confidentiality": {
    title: "A confidentiality rule card",
    goal: "Write rules for your engagements: what client data never goes into an AI tool, how you anonymise, who approves and what you do if it slips.",
    why: "The data is not yours to paste. An engagement letter and an NDA already set limits, and a clear rule card makes them easy to follow when you're in a hurry.",
    prompts: [
      "I work on [type of client work]. Draft a one-page rule card: what client data never goes into an AI tool, how to anonymise, who approves exceptions, and what to do if something is pasted by mistake.",
      "Here's my card: [paste]. What kind of client document would still slip through these rules?",
    ],
    checklist: [
      "Lists specific data types that never go in",
      "Says how to anonymise with an example",
      "Says who to tell if something goes in by mistake",
    ],
    placeholder: "Never paste: client names, financials, interview notes ...\nAnonymise by: ...\nApproval from: ...\nIf it slips: tell ... within ...",
    feeds: 4,
  },

  // ai-in-product-management
  "ai-in-product-management/from-feedback-pile-to-themes": {
    title: "Feedback themes with real quotes",
    goal: "Cluster a real batch of feedback from your product into three to five themes, with counts, two exact quotes each and who is speaking.",
    why: "Skimming creates bias and summaries smooth things over. Counts and exact quotes let you check whether a theme is real, and who it's real for.",
    prompts: [
      "Here are [N] pieces of feedback with no personal details: [paste]. Group into three to five themes, count each, and give two exact quotes per theme. Quote only what's in the text.",
      "Here are your themes: [paste]. Which one lumps together two different problems, and which comes from a small loud group?",
    ],
    checklist: [
      "Quotes are exact and I found each in the original",
      "Each theme has a count and who said it",
      "I noticed one theme the AI weighted too heavily",
    ],
    placeholder: "Theme: Setup is confusing (14 of 60)\nQuotes: '...' (new user), '...' (admin)\nWho: mostly new users",
    feeds: 0,
  },
  "ai-in-product-management/writing-specs-with-ai": {
    title: "A spec with scope and non-goals",
    goal: "Write the problem, users, scope, non-goals and acceptance criteria for one real feature, then cut every line that doesn't help engineering decide.",
    why: "A spec is a decision document. Non-goals and acceptance criteria stop arguments later. Long and vague is worse than short and checkable.",
    prompts: [
      "The feature is [feature] for [user] who struggles with [problem]. Draft a spec: problem, user stories, scope, non-goals and acceptance criteria I can test.",
      "Here's my spec: [paste]. List the edge cases an engineer would ask about that it doesn't answer.",
    ],
    checklist: [
      "The problem names who has it and what it costs them",
      "Non-goals say what we're not building",
      "Each acceptance criterion could pass or fail in a test",
    ],
    placeholder: "Problem: ...\nIn scope: ...\nNon-goals: ...\nDone when: 1) ... 2) ...",
    feeds: 1,
  },
  "ai-in-product-management/prototyping-without-engineers": {
    title: "A prototype brief with one question",
    goal: "Describe a prototype you'd test: the screens, the flow, what's faked, and the one question it answers before engineering starts.",
    why: "A prototype is a way to learn, not to look finished. Naming what's faked and the question you're testing keeps the test honest and the build small.",
    prompts: [
      "My feature is [feature]. Suggest the smallest prototype that answers [question I need answered]: which screens, what flow, and what can be faked.",
      "Here's my prototype brief: [paste]. What would a user do in it that wouldn't tell me anything, and how do I tighten it?",
    ],
    checklist: [
      "States one question the test must answer",
      "Lists what is faked so nobody mistakes it for real",
      "The flow has few enough screens to build in a day",
    ],
    placeholder: "Question: Will users find ... without help?\nScreens: 1) ... 2) ...\nFaked: ...\nSuccess looks like: ...",
    feeds: 2,
  },
  "ai-in-product-management/prioritising-with-evidence": {
    title: "A scored comparison with evidence",
    goal: "Score your feature against two alternatives on reach, impact, confidence and effort, citing the evidence behind each score.",
    why: "Scores organise a debate, they don't end it. A score with no evidence is a feeling with a number on it. Low confidence is useful information, not a flaw.",
    prompts: [
      "Compare [feature A], [feature B] and [feature C] using RICE. I'll give evidence for each: [paste]. Score them, and mark every score where my evidence is thin.",
      "Here are my scores: [paste]. Which score would change the ranking if I'm wrong about it?",
    ],
    checklist: [
      "Each score points to evidence, not a hunch",
      "Low-confidence scores are marked as such",
      "I found the one score that would flip the ranking",
    ],
    placeholder: "Feature A: Reach ... Impact ... Confidence ... Effort ...  Evidence: ...\nFeature B: ...\nOne score that could flip it: ...",
    feeds: 3,
  },
  "ai-in-product-management/shipping-ai-features-responsibly": {
    title: "Failure modes and a fallback plan",
    goal: "For a real feature with AI in it, write how it could fail, a test set to check it, what users are told, and the fallback if it's wrong.",
    why: "AI features fail in new ways: confident wrong answers, uneven quality across users. A plan made before launch is worth more than a fix after a complaint.",
    prompts: [
      "My product has an AI feature that [what it does] for [users]. List how it could fail, ten test inputs that would show it, and what users should be told.",
      "Here's my failure plan: [paste]. Which failure would harm a user most, and is my fallback fast enough?",
    ],
    checklist: [
      "Lists at least three specific failure modes",
      "Includes test inputs, including a hard or unusual one",
      "States what the user sees when the AI is wrong or unsure",
    ],
    placeholder: "Failure: confidently wrong summary\nTest: ...\nUser is told: 'AI-generated, check before sending'\nFallback: ...",
    feeds: 4,
  },

  // ai-in-law
  "ai-in-law/what-ai-can-and-cant-do-in-law": {
    title: "A question presented, set up properly",
    goal: "Write one legal question from your work: the jurisdiction, anonymised facts, the answer you expect and what you must find out.",
    why: "Legal AI is a fast first draft, never the final word. A tight question with a stated expectation shows when the AI's answer is surprising enough to check harder.",
    prompts: [
      "Here's a fact pattern with no real names: [paste]. Help me phrase the question presented, the jurisdiction, and what I need to find out. Don't answer it yet.",
      "My question is: [paste]. What facts am I missing, and what's a likely answer I should test rather than assume?",
    ],
    checklist: [
      "Facts are anonymised and contain no client details",
      "Names the jurisdiction",
      "States my expected answer before I see the AI's",
    ],
    placeholder: "Question presented: ...\nJurisdiction: ...\nFacts: ...\nI expect: ...\nTo find out: ...",
    feeds: 0,
  },
  "ai-in-law/research-without-fake-citations": {
    title: "A verified authorities table",
    goal: "List each authority you'd rely on with its citation, the proposition, what you read, the date you checked it and its current status.",
    why: "Treat AI output as leads, then verify at the source. A table with a verified date shows who read what, and a court will not accept 'the AI said so'.",
    prompts: [
      "My question is [question] in [jurisdiction]. Suggest search terms and types of authority to look for. Don't invent citations: list only what I should search for.",
      "Here's a case I found: [paste]. What exactly do I need to read and confirm before I rely on it?",
    ],
    checklist: [
      "Each authority is one I opened and read, not just saw cited",
      "Each has the date I verified it and its current status",
      "No citation comes from the AI alone",
    ],
    placeholder: "Citation: ...\nProposition: ...\nI read: pp. ...\nVerified on: ...\nStatus: good law / questioned / overruled",
    feeds: 1,
  },
  "ai-in-law/contract-review-and-redlines": {
    title: "A clause review with a fallback",
    goal: "Review one anonymised clause against what you'd accept: the risk, your recommended position, proposed redline wording and a fallback.",
    why: "Review against a playbook, not vibes. A good redline says what you want, what you'll settle for, and why, so the other side can't ask 'what do you mean'.",
    prompts: [
      "Here's an anonymised clause: [paste]. My side is [party]. What are the risks, what position should I take, and what redline wording and fallback would you propose?",
      "Here's my redline: [paste]. Where would the other side push back, and have I left room to move?",
    ],
    checklist: [
      "Names the specific risk, not 'unfavourable terms'",
      "The redline wording is ready to paste in",
      "Has a fallback and I know where I'd stop",
    ],
    placeholder: "Clause: ...\nRisk: ...\nPosition: ...\nRedline: ...\nFallback: ...",
    feeds: 2,
  },
  "ai-in-law/confidentiality-and-privilege": {
    title: "A one-page AI-use note",
    goal: "Write the AI-use note for your practice or team: approved tools, what never goes in, how you anonymise, supervision, and when to tell the client.",
    why: "Where does the client's information go? Duties of confidentiality and privilege don't pause for convenience. A written note is how a team follows them under pressure.",
    prompts: [
      "I work in [practice area or role]. Draft a one-page AI-use note covering approved tools, what must never be entered, anonymising, who supervises, and when to tell the client.",
      "Here's my note: [paste]. Where could a careful lawyer still breach confidentiality while following it?",
    ],
    checklist: [
      "Names which tools are approved and which aren't",
      "Lists what never goes in, with an example of anonymising",
      "Says who supervises and when the client is told",
    ],
    placeholder: "Approved tools: ...\nNever enter: names, ... \nAnonymise like: 'Client A' ...\nSupervision: ...\nTell the client when: ...",
    feeds: 3,
  },
  "ai-in-law/plain-language-for-clients": {
    title: "A client summary in plain words",
    goal: "Write a plain-language summary for a real client situation: what it means, what they must do, by when, and a flag on what a lawyer must review.",
    why: "Plain language isn't dumbing down. It means short sentences, defined terms and the action the client must take. A review flag keeps accuracy a lawyer's job.",
    prompts: [
      "Rewrite this legal text for a client with no legal training: [paste]. Keep it accurate, define any term you keep, state what they must do and by when, and mark anything you aren't sure of.",
      "Here's my summary: [paste]. Where did plain words change the legal meaning?",
    ],
    checklist: [
      "States the action the client must take and the deadline",
      "No sentence needs a legal dictionary",
      "Marks what a licensed lawyer must review first",
    ],
    placeholder: "What this means: ...\nWhat you need to do: ... by ...\nNeeds lawyer review: ...",
    feeds: 4,
  },

  // ai-in-healthcare
  "ai-in-healthcare/where-ai-shows-up-in-care": {
    title: "A where-AI-helps, where-it-stops list",
    goal: "List three admin tasks in your setting where AI can help and three where it must not decide anything, with a reason for each.",
    why: "AI is in care in very different roles, from scheduling to scan reading. Knowing which role you're in sets how much checking it needs.",
    prompts: [
      "I work in [role] in [setting]. Suggest tasks that are admin-only versus tasks that touch clinical judgment, and for each say why AI help is fine or not.",
      "Here's my list: [paste]. Which task on the helps side could turn into a clinical decision without anyone noticing?",
    ],
    checklist: [
      "The three 'helps' tasks are admin, not clinical judgment",
      "Each 'stops' task says who decides instead",
      "Every item has a reason in my own words",
    ],
    placeholder: "Helps: drafting appointment reminders. Why: no clinical decision, I review it.\nStops: deciding who is urgent. Who decides: ...",
    feeds: 0,
  },
  "ai-in-healthcare/notes-letters-and-admin": {
    title: "A reusable letter prompt with a check",
    goal: "Write a reusable prompt for one real admin document, using made-up or de-identified details, with a mandatory check step.",
    why: "Paperwork eats clinical time, but a drafted letter can state something wrong in a calm voice. The check step is part of the prompt, not an afterthought.",
    prompts: [
      "Write a reusable prompt I can use to draft a [clinic letter, patient instruction sheet or meeting summary]. Use placeholders for all patient details and end with a checklist I must tick before sending.",
      "Here's my prompt: [paste]. What would it get wrong if I fed it incomplete notes, and how does it tell me?",
    ],
    checklist: [
      "Uses placeholders, never real patient details",
      "Asks the AI to say what it's unsure of",
      "Ends with a check a person must complete",
    ],
    placeholder: "You draft a [letter type] for a clinic. Use [PLACEHOLDERS]. Plain words at reading age 12. List anything unclear. Then give me a check list.",
    feeds: 1,
  },
  "ai-in-healthcare/reading-research-carefully": {
    title: "A study-reading checklist",
    goal: "Write a checklist for reading a study, then apply it to one real abstract and methods, noting where an AI summary overstated it.",
    why: "Not every study answers your question. Models write smooth conclusions and can drop the limits. A checklist makes you look at who was studied and what was measured.",
    prompts: [
      "I'm reading a study on [topic]. Give me a short checklist of what to look for: who was studied, how many, what was measured, comparison, and limits.",
      "Here's the abstract and methods: [paste]. Summarise it, then tell me what the summary might overstate compared with the text.",
    ],
    checklist: [
      "Checks who was studied and how many",
      "Checks whether the outcome matches my question",
      "I found at least one place the AI summary said more than the paper",
    ],
    placeholder: "1. Who was studied, how many?\n2. What was measured, compared to what?\n3. Limits the authors state?\n4. Does it apply to my patients or setting?",
    feeds: 2,
  },
  "ai-in-healthcare/bias-safety-and-the-human-check": {
    title: "Review rules for AI output",
    goal: "Write the rules for your setting: who checks AI output, what exactly they verify, how errors are reported and which patient groups need extra care.",
    why: "A tool can be wrong in a patterned way, for groups missing from its training data. Rules that name the check and the person make safety routine instead of heroic.",
    prompts: [
      "In [setting], we use AI for [task]. Draft review rules: who checks, what they verify, how errors get reported, and which patient groups might be served worse.",
      "Here are my rules: [paste]. What would a busy person skip, and how do I make that harder?",
    ],
    checklist: [
      "Names who checks and what exactly they verify",
      "Says how an error is reported and to whom",
      "Names at least one group that may be served worse by the tool",
    ],
    placeholder: "Checked by: ...\nThey verify: ...\nErrors reported to: ...\nExtra care for: ...",
    feeds: 3,
  },
  "ai-in-healthcare/patient-privacy": {
    title: "Privacy rules and a sign-off line",
    goal: "Write the privacy rules for your tool use: which identifiers never go in, which tools are approved, and the sign-off line on AI-assisted work.",
    why: "Health information is among the most sensitive data there is, and the patient's information is theirs to protect. A short rule everyone can recall beats a long policy no one reads.",
    prompts: [
      "I work in [role]. Draft privacy rules for AI tools: identifiers that never go in, how to de-identify, which tools are approved, and a one-line sign-off for AI-assisted documents.",
      "Here are my rules: [paste]. What identifier would a tired person forget to remove?",
    ],
    checklist: [
      "Lists specific identifiers, not just 'personal data'",
      "Names approved tools and says what to do if unsure",
      "Has a one-line sign-off I'd actually put on a document",
    ],
    placeholder: "Never enter: name, date of birth, address, ...\nApproved tools: ...\nIf unsure: ask ...\nSign-off: 'AI-assisted draft, reviewed by ...'",
    feeds: 4,
  },

  // ai-in-scientific-research
  "ai-in-scientific-research/literature-search-and-reading": {
    title: "A question and search plan",
    goal: "Write your research question in one sentence and a search plan: databases, search strings, date range, and what's in or out.",
    why: "AI can find and skim, it can't vouch. A written plan makes your search repeatable and shows which papers you chose and which you left out, and why.",
    prompts: [
      "My research question is [question] in [field]. Suggest synonyms and a Boolean search string for [database], and inclusion and exclusion rules I should decide on.",
      "Here's my search plan: [paste]. What relevant papers would it miss, and what would it pull in by mistake?",
    ],
    checklist: [
      "The question fits in one sentence",
      "Names the databases, search strings and date range",
      "Inclusion and exclusion rules could be applied by someone else",
    ],
    placeholder: "Question: ...\nDatabases: ...\nSearch string: (...) AND (...)\nDates: ...\nInclude: ...\nExclude: ...",
    feeds: 0,
  },
  "ai-in-scientific-research/coding-analyses-with-an-agent": {
    title: "An analysis spec and check plan",
    goal: "Describe one real analysis for an agent: the data, the question, the method you expect, and two ways you'll check its output yourself.",
    why: "A coding agent is a fast student who never checks its own work. A spec and your own checks keep you in charge of what the result means.",
    prompts: [
      "I have [dataset description] and want to test [question]. Propose a method, the assumptions it makes, and two checks I can run by hand to confirm the code did what I meant.",
      "Here's the analysis plan: [paste]. What assumption could be violated by my data, and how would I see it?",
    ],
    checklist: [
      "Says what the data is and what each column means",
      "Names the method and one assumption it makes",
      "Includes two checks I can do without trusting the agent",
    ],
    placeholder: "Data: ...\nQuestion: ...\nMethod: ...\nAssumption: ...\nChecks: 1) recompute ... by hand 2) compare with ...",
    feeds: 2,
  },
  "ai-in-scientific-research/lab-notes-and-protocols": {
    title: "Your notes tidied, nothing invented",
    goal: "Turn your own real notes into a structured protocol or methods draft, and mark every step the AI added that wasn't in your notes.",
    why: "AI is great for tidying and risky for inventing. A step the AI made up, like a temperature or time, can ruin a run, so every added detail must be traced to you.",
    prompts: [
      "Here are my rough lab notes: [paste]. Turn them into a clear protocol. Do not add any quantity, time or reagent that isn't in my notes. List anything missing instead.",
      "Compare this protocol with my original notes: [paste both]. List every detail that appears in the protocol but not in the notes.",
    ],
    checklist: [
      "Every number and reagent matches my original notes",
      "Missing details are listed as questions, not filled in",
      "I ran the comparison to find what the AI added",
    ],
    placeholder: "Step 1: ... (from my notes)\nStep 2: ...\nMissing, ask me: incubation time? volume?",
    feeds: 1,
  },
  "ai-in-scientific-research/reproducibility-and-honesty": {
    title: "A methods note on what AI did",
    goal: "Write the note for one real project: what AI did, what you did, what someone else would need to rerun it, and what isn't reproducible.",
    why: "If you can't rerun it, it isn't a result. A plain statement of AI's role and its limits is part of honest science, and readers or reviewers will look for it.",
    prompts: [
      "In my project on [topic], AI helped with [tasks]. Draft a methods note: what AI did, what I did, tool and version, and what a reader would need to rerun it.",
      "Here's my note: [paste]. What would a reviewer ask that I haven't answered, such as versions, settings or data?",
    ],
    checklist: [
      "Says what AI did and what I did, separately",
      "Names the tool, version and date used",
      "States one thing that is not reproducible, honestly",
    ],
    placeholder: "AI used for: ... Tool and version: ... Date: ...\nI did: ...\nTo rerun: ...\nNot reproducible: ...",
    feeds: 4,
  },
  "ai-in-scientific-research/writing-and-peer-review": {
    title: "A claims map with evidence",
    goal: "Group the papers you've read into three to five claims your field makes, and say which support or contradict each and how strong the evidence is.",
    why: "Polish the prose, own the claims. A map of claims against papers shows what you can actually say, and a skeptical AI reviewer can find the weak joints.",
    prompts: [
      "Here are my papers and one-line findings: [paste]. Group them into three to five claims. For each, list supporting and contradicting papers and rate the evidence.",
      "Act as a skeptical reviewer of this claims map: [paste]. Which claim goes further than its papers support?",
    ],
    checklist: [
      "Each claim lists papers that support and any that contradict",
      "Strength ratings come from design and sample, not the abstract's tone",
      "I downgraded at least one claim after being challenged",
    ],
    placeholder: "Claim 1: ...\nSupports: Paper A (RCT, n=...), ...\nContradicts: ...\nStrength: moderate because ...",
    feeds: 2,
  },

  // ai-in-biology-and-biotech
  "ai-in-biology-and-biotech/proteins-sequences-and-models": {
    title: "A hypothesis and where it comes from",
    goal: "State one hypothesis about a protein or system you care about, and mark which parts come from AI predictions and which from published experiments.",
    why: "Sequence in, structure out is a prediction, not an observation. Labelling the source of each claim keeps you from treating a model's guess as a measured fact.",
    prompts: [
      "My system is [protein or organism] and I'm curious whether [idea]. Help me phrase a testable hypothesis, and suggest how to separate predicted claims from experimentally shown ones.",
      "Here's my hypothesis and evidence: [paste]. Label each piece as predicted or experimentally shown, and ask me where I'm unsure.",
    ],
    checklist: [
      "The hypothesis could be shown wrong by an experiment",
      "Each supporting claim is marked predicted or experimental",
      "I named the paper behind each experimental claim",
    ],
    placeholder: "Hypothesis: ...\nPredicted (by tool): ...\nExperimentally shown (paper): ...",
    feeds: 0,
  },
  "ai-in-biology-and-biotech/using-bio-tools-with-an-agent": {
    title: "A tool-output record and cross-check",
    goal: "Record what one bio tool returned for your own query (hits, a confidence score, an effect score) and check it against an independent source.",
    why: "An agent can run Biopython, but you decide if the biology is right. Writing the output next to an independent check shows where a tool is confident for no good reason.",
    prompts: [
      "I ran [tool] on [sequence or gene, public data only] and got [result]. What does this score mean, what are its limits, and what independent source could confirm it?",
      "Here's the tool output and my independent check: [paste]. Do they agree, and what would explain a mismatch?",
    ],
    checklist: [
      "Records the tool, version, input and date",
      "Includes at least one confidence or score, with what it means",
      "Compares against a source that is not the same tool",
    ],
    placeholder: "Tool and version: ...\nInput: ...\nOutput: ... (confidence ...)\nIndependent check: ...\nAgree?: ...",
    feeds: 1,
  },
  "ai-in-biology-and-biotech/designing-experiments-with-ai": {
    title: "An experiment sketch with controls",
    goal: "Sketch one real experiment: conditions, positive and negative controls, replicates, readout, and the result that would prove you wrong.",
    why: "AI proposes, the bench decides. A design is only as good as its controls and its honest failure condition. Controls tell you what a result means.",
    prompts: [
      "My hypothesis is [hypothesis]. Suggest a simple design with conditions, positive and negative controls, replicates and a readout, and what result would falsify it.",
      "Here's my design: [paste]. What confound could produce my expected result for the wrong reason?",
    ],
    checklist: [
      "Has both a positive and a negative control",
      "States how many replicates and what is measured",
      "Says what result would mean my hypothesis is wrong",
    ],
    placeholder: "Conditions: ...\nPositive control: ...\nNegative control: ...\nReplicates: ...\nReadout: ...\nWrong if: ...",
    feeds: 2,
  },
  "ai-in-biology-and-biotech/limits-and-validation": {
    title: "A where-the-model-may-be-wrong list",
    goal: "Write a plain list of where the AI or model is likely wrong for your system: training gaps, organism, conditions and known failure cases.",
    why: "Prediction is not proof. Models fail quietly outside their training data, and naming where yours might is the first step to knowing what to validate.",
    prompts: [
      "I'm using [model or tool] for [my system, organism or condition]. What was it likely trained on, where might it perform worse for my case, and how would I check?",
      "Here's my list of limits: [paste]. Which limit would most change my conclusion, and what experiment would test it?",
    ],
    checklist: [
      "Names how my system differs from the model's training data",
      "Each limit says how I'd check it",
      "Ranks which limit matters most to my conclusion",
    ],
    placeholder: "Trained mostly on: ...\nMy system differs: ...\nLikely failure: ...\nHow I'd check: ...",
    feeds: 3,
  },
  "ai-in-biology-and-biotech/biosafety-and-responsibility": {
    title: "A biosafety and sign-off section",
    goal: "Write the biosafety section for a real or planned project: organisms involved, containment level, dual-use concerns, and who must approve.",
    why: "Powerful tools need guardrails. Most biology helps people, but some knowledge could harm. Asking who approves and who could misuse it belongs in the plan from the start.",
    prompts: [
      "My project involves [organism or material] at [setting]. Help me list what to confirm for containment, which approvals apply, and dual-use questions I should ask. Don't give procedures.",
      "Here's my biosafety section: [paste]. What would my institution's safety committee ask that I haven't covered?",
    ],
    checklist: [
      "Names the organisms or materials and their containment level",
      "Says who approves, such as a safety committee",
      "Asks one honest dual-use question about the work",
    ],
    placeholder: "Organisms/materials: ...\nContainment level: ...\nApprovals needed: ...\nDual-use question: could this ... be misused? ...\nSigned off by: ...",
    feeds: 4,
  },
};
