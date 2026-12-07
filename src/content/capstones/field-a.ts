import type { Capstone } from "@/lib/types";

export const CAP_FIELD_A: Record<string, Capstone> = {
  "ai-in-finance": {
    name: "a traced earnings-call brief",
    kind: "project",
    hook: "Leave with a one-page earnings brief for a real company where every number is traced to the filing it came from.",
    goals: [
      "Use AI to read a filing and a call transcript, then check each claim against the source",
      "Test a simple model's assumptions and flag what the AI got wrong",
      "Explain the result to a non-finance reader and name what a qualified person must sign off",
    ],
    brief: [
      "You'll write a brief on one public company's latest quarter, the kind an analyst sends a portfolio manager before a meeting. It covers what changed, what management said, what the numbers support, and what is still open.",
      "The rule of the document: no number appears without a source line (filing, page or table, period). AI is fast at summarising a 10-Q or a transcript and equally fast at inventing a margin figure that sounds right. Your job is the trace.",
      "Use public filings only. Never paste client positions, non-public deal information, account numbers or anything under an information barrier into a general AI tool. Good means a colleague can click any figure and land on the source.",
    ],
    bar: [
      { label: "Weak brief line", text: "\"Revenue grew strongly and margins improved, showing good momentum.\"" },
      { label: "Strong brief line", text: "\"Revenue rose 8% year on year to [figure] (10-Q, income statement). Gross margin was [x]% vs [y]% a year ago (MD&A, table 3). Management called the gain 'mix-driven' on the call; the filing attributes [z] to pricing. These two explanations differ.\"" },
    ],
    stages: [
      {
        title: "The question and the sources",
        goal: "Pick one public company and quarter, write the one question your brief answers, and list the exact documents you will use.",
        why: "A brief with no question becomes a summary of everything. Naming the filing, the transcript and the period up front is what makes tracing possible later.",
        prompts: [
          "I cover [company]. Help me turn 'what happened last quarter' into one sharp question for a portfolio manager, and list which documents (10-Q or 10-K, earnings release, call transcript, prior quarter) I need to answer it.",
          "Suggest three questions a skeptical reader would ask about [company]'s latest quarter, based on what I tell you: [anything you already know].",
        ],
        checklist: ["The question is one sentence a reader could disagree with", "Every source is a public document with a period and date", "I have not included anything non-public or from a client file"],
        placeholder: "Question: Is [company]'s margin gain from pricing or from mix?\nSources: Q3 10-Q, Q3 earnings release, Q3 call transcript, Q2 10-Q.",
      },
      {
        title: "What the filing and call say",
        goal: "Write the key facts from the filing and the call, each with its source line, and mark where management's words differ from the filing.",
        why: "Calls are persuasion, filings are disclosure. The most useful finding is often the gap between them.",
        prompts: [
          "Here is the text of [section of the filing / transcript]: [paste public text]. List the five facts most relevant to my question, each with the exact quote and where it appears. Do not calculate or infer anything.",
          "Compare what management said on the call about [topic] with what the filing says: [paste both]. Where do they differ or leave something out?",
        ],
        checklist: ["Every figure has a source line I could click or search for", "I reopened the filing and confirmed each quote exists", "I marked at least one place where the call and the filing disagree or go quiet"],
        placeholder: "Revenue: [figure], up 8% YoY (10-Q p.12, income statement).\nCall claim: 'mix-driven'. Filing: [what it says]. Gap: ...",
      },
      {
        title: "Checking the numbers",
        goal: "Rebuild two or three headline ratios or growth rates yourself from the source numbers, and record where the AI's version differed.",
        why: "Models mix up periods, units (thousands vs millions) and adjusted vs reported figures. Recomputing a few numbers by hand is the cheapest audit there is.",
        prompts: [
          "Here are the reported figures: [paste]. Show the formula and every step to compute gross margin, operating margin and YoY growth for each period. Flag if any figure is adjusted or non-GAAP.",
          "I got [my result] and you got [AI result] for [metric]. Walk through each input and tell me where we diverge.",
        ],
        checklist: ["I recomputed each ratio myself and it matches, or I explain the difference", "Units, fiscal periods and GAAP vs adjusted are labelled", "I wrote down at least one thing the AI got wrong or glossed over"],
        placeholder: "Gross margin Q3: [x]% = gross profit / revenue = ...\nAI said [y]%. It used the adjusted figure from the release.",
      },
      {
        title: "Assumptions and sensitivity",
        goal: "State the two or three assumptions your view depends on and show what happens to the conclusion if each one is wrong.",
        why: "A model is a set of assumptions with arithmetic attached. A reader trusts your conclusion more when they can see which assumption would break it.",
        prompts: [
          "My view is [one sentence]. List the assumptions it depends on and, for each, what would have to be true for my view to be wrong. Keep it to what the filing data supports.",
          "Suggest a simple sensitivity table for [metric] across [two drivers], and tell me which ranges are reasonable given the history I paste: [paste].",
        ],
        checklist: ["Each assumption is stated as a number or a clear condition", "I can say which assumption the conclusion is most sensitive to", "Nothing here is presented as a forecast I cannot support"],
      },
      {
        title: "What a human must sign off",
        goal: "Write a short control note: what data you did not paste, which claims need a licensed or compliance reviewer, and what this brief is not.",
        why: "AI can draft research, but it cannot take responsibility for it. In regulated settings, research distribution, recommendations and client communications need review by the people accountable for them.",
        prompts: [
          "Draft a short control note for an internal research brief: sources used, what was verified by a person, what was never put into an AI tool (client data, MNPI, account details), and the statement that this is not investment advice.",
          "List the review steps a typical firm would require before a brief like this is shared (compliance, supervisory analyst, legal disclosures). I'll adjust to my firm's policy.",
        ],
        checklist: ["It lists what I did not paste (positions, MNPI, account numbers, client names)", "It names who must review before anyone relies on it", "It says clearly the brief is not a recommendation to buy or sell"],
        placeholder: "Verified by: me, against the 10-Q. Not pasted: client data, non-public information.\nReview needed: [role] before distribution.",
      },
      {
        title: "The one-page brief",
        goal: "Write the plain-language summary at the top: the answer to your question, the three numbers behind it, and the biggest open risk.",
        why: "Most readers only read the top. If it is right and traced, they can trust the rest.",
        prompts: [
          "Write a 120-word summary for a portfolio manager who has not read the filing. Use only the facts and sources in my notes: [paste]. Start with the answer to my question, then three figures with sources, then the main open risk.",
        ],
        checklist: ["The first sentence answers my question", "Every figure in the summary appears with a source above", "A non-finance colleague could repeat it correctly"],
      },
    ],
    rubric: [
      "Every number in it can be traced to a filing, a page and a period.",
      "I can say where the AI was wrong or unsure, and what I did about it.",
      "It says what a qualified reviewer must check and what I never pasted.",
      "The conclusion states the assumption that would change it.",
    ],
    recap: [
      "AI summarises quickly, so the work that remains yours is the trace from each number to its source.",
      "The best insight is often a gap between what management says and what the filing discloses.",
      "Regulated output needs a named human reviewer and a rule about what data never goes into a general tool.",
    ],
    tryIt: "Take your next real earnings read and keep a source line beside every number. Count how many figures you needed to correct.",
    badge: "Traced Brief Writer",
  },

  "coding-agents-for-excel": {
    name: "a spec for an agent-built workbook",
    kind: "project",
    hook: "Leave with a written spec and test cases for a workbook a coding agent builds, so you can prove it is right before anyone uses it.",
    goals: [
      "Write a spec precise enough that a coding agent builds the right workbook",
      "Design test cases that catch wrong formulas and bad data",
      "Plan how the report refreshes next month without breaking",
    ],
    brief: [
      "You'll write the spec for one recurring report you really make: monthly sales by region, a headcount tracker, an invoice ageing file. The coding agent writes the formulas and scripts. You decide what correct means.",
      "A coding agent does exactly what you describe, quickly, including the wrong thing. The defence is a spec with inputs, outputs and rules, plus a set of test cases with answers you worked out by hand.",
      "Good means a colleague could hand your spec to any agent and get a workbook that reproduces your test answers. Keep real customer or payroll data out of the prompts: use a small made-up sample with the same shape.",
    ],
    bar: [
      { label: "Weak spec", text: "\"Make a monthly sales report from my export, with totals and a chart.\"" },
      { label: "Strong spec", text: "\"Input: export.csv with columns Date, Region, SKU, Units, Net Price. Output: one sheet, one row per Region, columns Units, Revenue, Share of Total. Revenue = Units x Net Price. Ignore rows with blank Region and list them on an Exceptions sheet.\"" },
    ],
    stages: [
      {
        title: "The report and who reads it",
        goal: "Describe the report in plain words: who reads it, what decision it supports, how often it runs, and what the finished sheet looks like.",
        why: "Agents build what you describe. A clear purpose tells you which columns matter and which are noise.",
        prompts: [
          "I make a [monthly / weekly] report on [topic] for [reader]. They use it to decide [decision]. Ask me the questions you need to pin down what the report must show.",
          "Sketch the layout of a one-page report for [reader] who needs to see [what], in a table I can describe in words.",
        ],
        checklist: ["I named the reader and the decision", "Another person could picture the finished sheet from my description", "I left out columns nobody uses"],
        placeholder: "Reader: regional managers. Decision: where to move stock. Runs: first Monday of the month.",
      },
      {
        title: "Inputs and messy data rules",
        goal: "List each input file with its columns, and write the cleaning rules for every kind of mess you have actually seen.",
        why: "Real exports have blank cells, dates stored as text, duplicate rows, trailing spaces and total rows in the middle. Rules written now become the agent's cleaning script.",
        prompts: [
          "Here are the first ten rows of my export with identifying data replaced: [paste]. List every data-quality problem you can see and propose a rule for each (fix, flag, or drop).",
          "Turn these cleaning rules into numbered, unambiguous rules a script can follow: [paste my notes]. Point out any rule that has two possible readings.",
        ],
        checklist: ["Every column has a name, a type and an example value", "For each known problem I decided fix, flag or drop", "Bad rows go to an Exceptions list instead of vanishing"],
        placeholder: "Date: text like '03/04/25', convert to a real date (day first).\nBlank Region: do not drop; list on Exceptions.",
      },
      {
        title: "Formulas in plain English",
        goal: "Define each calculated column and total as a sentence, with the formula you expect and one worked example.",
        why: "If you cannot say a formula in words, you cannot check it. The worked example becomes a test later.",
        prompts: [
          "For each calculated column in my report, write the definition in one sentence, the Excel formula, and one worked example with small numbers: [paste my column list].",
          "Check these definitions for ambiguity: [paste]. For example, does 'average' mean average per row or total divided by count of distinct items?",
        ],
        checklist: ["Every calculated column has a definition and a worked example", "I know where a formula could double-count or divide by zero", "Totals are defined, not assumed"],
      },
      {
        title: "Test cases with known answers",
        goal: "Write five test cases: a normal file, an empty file, a file with duplicates, a file with bad dates, and a file with one huge outlier, each with the answer you expect.",
        why: "A workbook that looks right on one clean file can fail on the next. Expected answers you computed by hand are the only real proof.",
        prompts: [
          "Create a tiny 8-row test file for each of these cases: [paste my five cases]. Give me the expected totals computed step by step so I can check your arithmetic.",
          "Here are my test cases and expected results: [paste]. What important case is missing?",
        ],
        checklist: ["I computed each expected answer myself, not the AI", "The tests include a case where the right behaviour is to flag, not calculate", "A failing test would tell me which rule broke"],
        placeholder: "Test 3 (duplicates): rows 4 and 5 identical. Expect Units counted once, one line on Exceptions.",
      },
      {
        title: "Refresh and handover plan",
        goal: "Write how the report is refreshed next month, what the agent must never change, and how you will review a new version.",
        why: "A one-off workbook is easy. A reusable one needs a stable input shape, a version note and a check that runs every time.",
        prompts: [
          "Write a short runbook for a colleague to refresh this report: where the new file goes, what to run, what checks must pass, and who to tell if a check fails.",
          "List the risks of an agent editing my workbook later (overwritten formulas, hardcoded numbers, changed layout) and a rule for each.",
        ],
        checklist: ["A new person could refresh it without asking me", "There is a check that fails loudly if the input shape changes", "I decided what the agent may never edit (raw data, history, locked formulas)"],
      },
    ],
    rubric: [
      "An agent given only this document would build the right workbook.",
      "Every test answer was worked out by me, not by the AI.",
      "Bad data is flagged and listed, never silently dropped.",
      "A colleague could rerun it next month without me.",
    ],
    recap: [
      "A coding agent writes the formulas, but the spec and the test answers are the part only you can supply.",
      "Messy-data rules written in plain language become the cleaning step.",
      "A reusable report needs a stable input shape and checks that fail loudly.",
    ],
    tryIt: "Give your spec to a coding agent with a small made-up file and run your five tests. Fix the spec, not the output, whenever one fails.",
    badge: "Workbook Spec Writer",
  },

  "ai-in-accounting": {
    name: "a reconciliation playbook",
    kind: "project",
    hook: "Leave with a reconciliation playbook with matching rules, exception handling and a review trail you could hand to your controller.",
    goals: [
      "Define matching rules AI can apply and exceptions it must never decide",
      "Write variance explanations that survive a reviewer's questions",
      "State what stays with the accountant and what data is never pasted",
    ],
    brief: [
      "You'll write a playbook for one recurring close task: a bank reconciliation, an AP subledger tie-out, or an intercompany match. It says how transactions are matched, how exceptions are routed, how variances are explained and who signs.",
      "AI is good at proposing matches and drafting commentary. It is poor at knowing that a round-number difference is a timing item versus an error, or at being accountable for a number. The playbook draws that line explicitly.",
      "Use anonymised or sample data when testing prompts: no vendor bank details, customer names, tax IDs or ledger exports from the live entity. Good means a new staff accountant could run the process and a reviewer could re-perform it.",
    ],
    bar: [
      { label: "Weak exception rule", text: "\"Review anything that looks off.\"" },
      { label: "Strong exception rule", text: "\"Match on amount + reference within 3 business days. No match after two passes: list as an open item with age. Differences over [threshold] or any manual journal go to the controller; AI never proposes the adjusting entry.\"" },
    ],
    stages: [
      {
        title: "Scope and close calendar",
        goal: "Define which account or process the playbook covers, the close calendar day it runs, the sources, and who prepares and who reviews.",
        why: "Reconciliation fails when scope and ownership are vague. Preparer and reviewer must be different people with dates attached.",
        prompts: [
          "I'm documenting the [bank / AP / intercompany] reconciliation for [entity type]. Ask me questions to capture sources, timing, preparer, reviewer, and the close-calendar day, then draft the scope section.",
          "What source documents and reports normally support a [type] reconciliation? List what a reviewer would expect to see attached.",
        ],
        checklist: ["Preparer and reviewer are different roles", "Every source report is named with its cut-off date", "A newcomer would know what day and by when"],
        placeholder: "Account: operating bank. Preparer: staff accountant, day 3. Reviewer: controller, day 5. Sources: bank statement, GL cash detail.",
      },
      {
        title: "Matching rules",
        goal: "Write the ordered matching rules: exact match first, then tolerance rules, then grouped matches, each with its limits.",
        why: "Rules in order make results reproducible. Without order, two people (or two AI runs) get different matches.",
        prompts: [
          "Here are sample anonymised transactions from the bank and ledger: [paste a few]. Propose ordered matching rules (exact, date tolerance, one-to-many) and say which risks each loosening creates.",
          "Rewrite my matching rules so a script could apply them without judgement: [paste]. Flag any rule that needs a human decision.",
        ],
        checklist: ["Rules run in a stated order", "Each tolerance (days, amount) has a number and a reason", "Any AI-proposed match is shown with the evidence for it"],
      },
      {
        title: "Exceptions and escalation",
        goal: "Classify exception types (timing, error, unrecorded, unauthorised) and write who handles each, by when, and what AI may not do.",
        why: "The valuable part of a reconciliation is the exceptions. A clear route stops items ageing and keeps AI out of decisions that are the accountant's.",
        prompts: [
          "Draft an exception table for a [type] reconciliation: exception type, typical cause, who investigates, deadline, and whether an adjusting entry may be needed.",
          "What exceptions should always be escalated to a controller regardless of size (for example, a payment to an unknown party)?",
        ],
        checklist: ["Every exception type has an owner and a deadline", "Some items escalate regardless of amount", "The playbook says AI never posts or proposes final journal entries"],
      },
      {
        title: "Variance explanations",
        goal: "Write the standard for explaining variances: the comparison basis, the threshold, what evidence counts, and two model explanations.",
        why: "'Higher due to timing' without a reference explains nothing. A reviewer should be able to trace each explanation to an invoice, contract or schedule.",
        prompts: [
          "Here is an anonymised variance table: [paste]. Draft an explanation for each over [threshold], and for each state what supporting document would prove it. Mark any explanation you are guessing.",
          "Rewrite this variance comment so it names the driver, the amount, the evidence and what happens next: [paste].",
        ],
        checklist: ["Each explanation names a driver, an amount and its evidence", "Guesses are labelled as guesses and chased before sign-off", "A reviewer could re-perform my explanation from the support"],
        placeholder: "Variance +[amount] vs prior month: invoice [ref] posted in March, received April (timing). Support: PO and receipt.",
      },
      {
        title: "Audit trail and sign-off",
        goal: "Define what is saved for each run (inputs, AI prompts and outputs used, tick marks, sign-offs) and what never goes into an AI tool.",
        why: "An auditor will ask how a figure was produced. If AI helped, you need the record of what it was given, what it said and what a person changed.",
        prompts: [
          "Draft an evidence checklist for a monthly reconciliation file when AI was used for matching or commentary: what to retain, naming, where, and who initials it.",
          "List data that should never be pasted into a general AI tool in accounting work (bank details, tax IDs, payroll, unredacted ledgers) and what to use instead.",
        ],
        checklist: ["The file shows what AI did and what I verified", "Sign-off is by a named person, not by the tool", "The never-paste list is specific enough to follow on a busy close day"],
      },
    ],
    rubric: [
      "A new accountant could run it, and a reviewer could re-perform it.",
      "Every exception has an owner, a deadline and an evidence standard.",
      "It states what AI may suggest and what only a person decides or signs.",
      "It lists the data that never goes into an AI tool.",
    ],
    recap: [
      "AI proposes matches and drafts commentary, but rules, thresholds and judgement stay written down and human-owned.",
      "A good variance explanation points to evidence, not a plausible story.",
      "An audit trail must show what the AI was given, what it returned and what the accountant changed.",
    ],
    tryIt: "Run next month's reconciliation using the playbook on sample data first, and note every place a rule was unclear.",
    badge: "Reconciliation Lead",
  },

  "ai-for-data-analysis": {
    name: "a checked analysis brief",
    kind: "project",
    hook: "Leave with a short analysis document: a sharp question, the query behind it, the checks it passed and the chart that tells the story.",
    goals: [
      "Turn a vague request into a question data can answer",
      "Have AI draft SQL and charts, then check them against the data",
      "Tell the result as a story with its limits stated",
    ],
    brief: [
      "You'll write an analysis brief on one real question from your work: why did churn rise, which channel is worth more, where are orders delayed. It holds the question, the method, the checks and the story.",
      "AI drafts SQL and chart code quickly and sometimes joins tables so rows duplicate, filters out the wrong period or reports an average that hides everything. Your value is knowing what the number should roughly be and checking it.",
      "Use data you may share. For sensitive data, describe the table shapes and use a masked sample rather than pasting customer records. Good means a skeptical colleague can re-run it and get the same answer.",
    ],
    bar: [
      { label: "Weak question", text: "\"Analyse our customer data and find insights.\"" },
      { label: "Strong question", text: "\"Among customers who signed up in Q1, did those who used feature X in week 1 renew at a higher rate by day 90 than those who did not?\"" },
    ],
    stages: [
      {
        title: "The question",
        goal: "Write one specific question with a population, a time window, a metric and the decision it would change.",
        why: "Most analyses fail before any query runs because the question was never narrow enough to be wrong.",
        prompts: [
          "My stakeholder asked: [paste the vague request]. Ask me questions, then rewrite it as one precise question with a population, time window, metric and decision.",
          "What would a result need to look like to change the decision about [decision]? Help me define it before we look at data.",
        ],
        checklist: ["It names who, when, what is measured and what decision follows", "I wrote down what answer I expect", "It could be answered wrong, which means it is specific enough"],
        placeholder: "Question: did customers who [did X] in week 1 renew more at day 90? Decision: whether to push X in onboarding.",
      },
      {
        title: "Data and SQL",
        goal: "Describe the tables and write the query with AI, including what each join and filter does in plain words.",
        why: "A query is a set of choices (which rows, which join, which date). If you cannot say each in words, you cannot trust the result.",
        prompts: [
          "My tables are: [table names, columns, one row of masked sample, what one row represents]. Write a query for my question and explain every join and filter in one line each.",
          "Here is my query: [paste]. Where could it duplicate rows, drop rows or use the wrong date?",
        ],
        checklist: ["I know what one row in each table represents", "Each join and filter is explained in a plain sentence", "I confirmed the date range and the population match my question"],
      },
      {
        title: "Checking the analysis",
        goal: "Run sanity checks: row counts before and after joins, totals against a known report, a hand calculation on three rows, and one result that should be zero.",
        why: "Plausible numbers are the dangerous ones. A check against something you already trust catches silent errors.",
        prompts: [
          "Suggest five sanity checks for this analysis: [paste query and result]. For each, say what I should see if the query is right and what it means if I don't.",
          "My result says [number], but the finance report shows [number] for the same period. List the most likely reasons for the gap in order.",
        ],
        checklist: ["I tied at least one total to an independent source", "I checked row counts at every join", "I recalculated three rows by hand", "I wrote down one thing the check found"],
        placeholder: "Check: orders after join = 12,408; before = 12,408. OK. Total revenue vs finance report: off by 3%, cause: refunds.",
      },
      {
        title: "Chart and findings",
        goal: "Choose the one chart that answers the question and write the finding, effect size and uncertainty in two sentences.",
        why: "A chart should make the answer obvious, with an honest axis and the sample size visible. Small groups and big claims do not belong together.",
        prompts: [
          "Suggest the best single chart for this result: [paste summary table]. Say what to put on each axis, what to label, and what would make it misleading.",
          "Write the finding in two sentences: the difference, how big, how many people, and one caveat. Do not claim causation: [paste results].",
        ],
        checklist: ["The chart answers the question without a caption", "Sample sizes and the axis start are honest", "I did not claim cause where I only showed correlation"],
      },
      {
        title: "The story for the stakeholder",
        goal: "Write the final brief: answer first, evidence next, limits, and the one decision or next step you recommend.",
        why: "Stakeholders act on stories that are clear and honest, not on notebooks. The limits section builds the trust.",
        prompts: [
          "Turn my notes into a half-page brief for [stakeholder]: answer, three supporting points, limits (data issues, what I could not test), and one recommendation. Notes: [paste]",
        ],
        checklist: ["The answer is in the first line", "The limits are stated plainly", "A colleague could re-run the analysis from what is written here"],
      },
    ],
    rubric: [
      "The question is specific enough to be wrong.",
      "I can explain every join and filter in plain words.",
      "At least one number was checked against an independent source.",
      "The limits are written down, not hidden.",
    ],
    recap: [
      "A precise question comes before any query.",
      "AI-written SQL needs checks: row counts, known totals and hand calculations.",
      "A finding states its size, its sample and its limits.",
    ],
    tryIt: "Pick a number your team quotes often and run your checks on it. Share what you find, including if it holds up.",
    badge: "Analysis Checker",
  },

  "ai-in-marketing": {
    name: "a campaign test plan",
    kind: "project",
    hook: "Leave with a campaign test plan: research, a brief, message variants, a brand-voice guide, a measurement plan and a claims check.",
    goals: [
      "Research an audience and write a clear brief before generating copy",
      "Produce and test message variants in your brand voice",
      "Measure results and check claims and disclosures before launch",
    ],
    brief: [
      "You'll plan one real campaign for a product or service you know: a launch email, a paid social test, a landing page. The document runs from audience research to what you will measure and what you will not claim.",
      "AI makes variants cheaply, which is the trap: ten versions of a weak idea. The brief and the test design are where you direct it. A good plan says which one thing is being tested and what result would change what you do.",
      "Every claim must be one you can support, and AI-generated content or testimonials may need disclosure. Keep customer lists and unreleased figures out of the prompts.",
    ],
    bar: [
      { label: "Weak brief", text: "\"Write a fun social post about our new product.\"" },
      { label: "Strong brief", text: "\"Audience: [who], problem: [what they struggle with]. Single message: [one claim we can prove]. Test: headline A (speed) vs B (cost). Success: click rate above [baseline] with at least [n] impressions each.\"" },
    ],
    stages: [
      {
        title: "Audience research",
        goal: "Write what you know and what you still need to learn about the audience: their problem, their words and their alternatives.",
        why: "Copy written without audience language sounds like everyone else. Research also shows what you should not claim.",
        prompts: [
          "I'm marketing [product] to [audience]. List what I should find out before writing: their main problem, the words they use, alternatives they consider, and objections. Then suggest where to find each from public sources or my own reviews and support tickets.",
          "Here are public reviews / survey quotes (no personal details): [paste]. Pull out the phrases customers use, the top three problems and the top three objections, quoting exactly.",
        ],
        checklist: ["I used the audience's own words, quoted not invented", "I separated what I know from what I'm guessing", "I did not paste personal data or customer lists"],
        placeholder: "Problem: [in their words]. Alternative they use today: [x]. Biggest objection: [y].",
      },
      {
        title: "The brief and variants",
        goal: "Write a one-page brief (audience, single message, proof, call to action) and produce three variants that differ in one thing.",
        why: "Variants only teach you something if they differ on one variable. Otherwise you cannot tell why one won.",
        prompts: [
          "Using this brief: [paste], write three versions of [asset] that change only [the angle: speed, cost, trust]. Keep length, structure and call to action identical.",
          "Which of these three variants makes a claim I could not prove? Quote the line: [paste].",
        ],
        checklist: ["The three variants differ in exactly one thing", "Every claim has proof I could show", "Each variant has the same call to action so the test is fair"],
      },
      {
        title: "Brand voice",
        goal: "Write a short voice guide (three traits, do and don't examples, words to avoid) and edit one variant until it sounds like you.",
        why: "AI drifts to a generic tone. A voice guide with real examples is how you keep consistency across ten assets and three writers.",
        prompts: [
          "Here are three pieces of our best existing copy: [paste]. Describe our voice in three traits, give a do and a don't example for each, and list words we never use.",
          "Rewrite this draft in that voice without adding any new claims: [paste draft].",
        ],
        checklist: ["Each trait has a real before-and-after example", "The rewrite added no new claims", "A new writer could match the voice from this page"],
        placeholder: "Trait: plain. Do: 'Ships in two days.' Don't: 'Experience lightning-fast delivery.'",
      },
      {
        title: "Measurement plan",
        goal: "Define the metric, baseline, sample size, run length and the decision each possible result leads to.",
        why: "Deciding the success rule before you see results stops you from reading a win into noise.",
        prompts: [
          "I'm testing [variants] on [channel]. Help me write a measurement plan: primary metric, baseline, minimum audience, run length, and what I do if A wins, B wins, or neither does. Point out where noise could fool me.",
          "Here are results: [paste]. Is the difference big enough to act on with this sample? What else could explain it (timing, audience mix)?",
        ],
        checklist: ["I wrote the success rule before running the test", "I know what I'll do for each outcome, including a tie", "I considered at least one reason the result might be noise"],
      },
      {
        title: "Claims and disclosure check",
        goal: "List every claim and endorsement in the campaign, the evidence for each, and where AI use or paid relationships must be disclosed.",
        why: "Advertising claims need substantiation, and many platforms and regulators expect clear disclosure of paid endorsements and some synthetic content. Check the rules for your market.",
        prompts: [
          "Here is my campaign copy: [paste]. List every factual claim, comparison and testimonial. For each, say what evidence I would need, and flag superlatives like 'best' or 'guaranteed'.",
          "What disclosure questions should I ask my legal or compliance contact about AI-generated images, influencer posts and testimonials in [market]?",
        ],
        checklist: ["Every claim has evidence in a file I can open", "No invented testimonials or stats", "I know who signs off on legal claims before launch"],
      },
    ],
    rubric: [
      "The test changes one thing at a time.",
      "Each claim can be proved and I know where the proof is.",
      "It sounds like us, not like a generic AI.",
      "The success rule was set before the results.",
    ],
    recap: [
      "A brief and a test design are where marketers add value over a pile of variants.",
      "A voice guide with real examples keeps AI output on brand.",
      "Claims and disclosures are checked before launch, not after a complaint.",
    ],
    tryIt: "Run the smallest version of the test this month and record the result against the rule you wrote beforehand.",
    badge: "Campaign Tester",
  },

  "ai-in-sales": {
    name: "a deal-ready account plan",
    kind: "project",
    hook: "Leave with a one-account plan: verified research, outreach that sounds like you, a call plan and a follow-up with an honest CRM entry.",
    goals: [
      "Research an account fast and verify the facts that matter",
      "Write outreach and call prep that sound like you",
      "Log the CRM honestly and know where AI could cost you the deal",
    ],
    brief: [
      "You'll build a plan for one real prospect: who they are, why now, who to reach, what to say, how the first call runs and what goes in the CRM afterwards. It is the document you would actually open before a call.",
      "AI saves hours on research and drafting. It also invents a funding round, mixes up two companies with the same name and writes a message that every other rep also sends. Buyers notice. Your job is to verify and to sound like a person.",
      "Use public information about the account. Do not paste confidential notes from a customer, their pricing, or contacts' personal details beyond what your company policy allows.",
    ],
    bar: [
      { label: "Weak opener", text: "\"Hope you're well! I noticed your company is growing and would love to help.\"" },
      { label: "Strong opener", text: "\"I saw [specific public event] and thought of [relevant problem]. Teams like yours often [concrete issue]. Worth a 15-minute look at how [peer] handled it?\"" },
    ],
    stages: [
      {
        title: "Account research, verified",
        goal: "Write the account snapshot: what they do, a recent event, the likely problem and the buying roles, with a source for each fact.",
        why: "Research you cannot source will eventually embarrass you on a call. Sourced facts earn credibility in a sentence.",
        prompts: [
          "Here is public information about [company]: [paste website text, press release, job posts]. Summarise what they do, what changed recently, and what problem we might solve. Mark anything that is an inference, not stated.",
          "List the roles that usually influence a purchase of [what you sell] at a company like this, and what each cares about.",
        ],
        checklist: ["Each fact has a source I opened", "Inferences are labelled as guesses", "I checked I have the right company, not a similarly named one"],
        placeholder: "Fact: opened a second warehouse (press release, [date]). Guess: shipping costs are rising.",
      },
      {
        title: "Outreach that sounds like you",
        goal: "Write a first message and a follow-up that open with something specific, say one useful thing and ask for one small next step.",
        why: "Buyers delete templates. A specific observation and a small ask read as a person.",
        prompts: [
          "Write three versions of a short first message (under 90 words) to [role] at [company] using these verified facts: [paste]. No flattery, one specific observation, one small ask. Here is a sample of how I write: [paste].",
          "Make this message sound less like a template and more like me: [paste]. Cut every sentence that could be sent to any company.",
        ],
        checklist: ["It could not be sent to another company unchanged", "It sounds like how I speak", "One ask only, and a small one"],
      },
      {
        title: "Call prep",
        goal: "Write the call plan: goal of the call, five discovery questions, likely objections with answers, and what you will not promise.",
        why: "Good calls are mostly listening. Questions written in advance and objections rehearsed free you to listen.",
        prompts: [
          "Draft call prep for a first call with [role] at [company]: the one outcome I want, five discovery questions about their current process, three likely objections, and honest answers. Do not invent customer references or capabilities we do not have.",
          "Role-play as a skeptical [role]. Raise one objection at a time and score my reply honestly.",
        ],
        checklist: ["My goal for the call is one clear next step", "My questions are open, not leading", "I wrote what I will not promise"],
      },
      {
        title: "Follow-up and CRM notes",
        goal: "Write the follow-up email and the CRM entry: what the buyer said, the next step with a date, and the real deal stage.",
        why: "A CRM is only useful if it matches reality. Optimistic stages and AI-polished notes that overstate interest mislead your own forecast.",
        prompts: [
          "From my call notes: [paste]. Draft a follow-up email that recaps what they said in their words, and a CRM note with: pain, stakeholders, next step and date, risks. Do not add anything I did not write.",
          "Review this CRM entry for anything that overstates interest: [paste].",
        ],
        checklist: ["The recap uses their words, not mine", "The CRM note names a next step and a date", "The deal stage is honest, not hopeful"],
      },
      {
        title: "Where AI hurts the deal",
        goal: "List the points where you will not use AI or will check it twice: pricing, promises, legal terms, personal details and tone in sensitive moments.",
        why: "One invented feature or wrong price in an email can undo weeks of work. Knowing your no-AI zones is part of the craft.",
        prompts: [
          "List the ways AI use can damage a sales relationship (invented facts, generic tone, wrong person, confidential info, promises we can't keep) and a simple check for each.",
        ],
        checklist: ["I have a rule for pricing and contract language that needs a person", "I check names, titles and company facts before sending", "I know what customer information I never paste"],
      },
    ],
    rubric: [
      "Every fact about the account has a source I opened.",
      "The outreach could not be sent to any other company.",
      "My CRM entry matches what really happened.",
      "I know where I will not let AI speak for me.",
    ],
    recap: [
      "Verified, specific research is what makes outreach stand out.",
      "AI drafts, you add the voice and the check.",
      "Honest CRM notes protect your forecast and your credibility.",
    ],
    tryIt: "Use the plan on your next real call and note which question got the most useful answer.",
    badge: "Account Planner",
  },

  "ai-in-consulting": {
    name: "a one-message client memo",
    kind: "project",
    hook: "Leave with a short client memo built on a framed problem, sourced research, one clear slide message and checked numbers.",
    goals: [
      "Frame a client problem into a testable question and issue tree",
      "Synthesise desk research with every claim traced to a source",
      "Check the numbers and decide what client data must stay out of AI tools",
    ],
    brief: [
      "You'll write a memo of the kind that precedes a steering committee: the question, the structure, the evidence, the one message for the key slide and the risks. Choose a real or realistic engagement with a hypothetical client name.",
      "AI speeds desk research and slide drafts, but consultants are paid for judgement and credibility. A wrong market-size figure or a fabricated case study in front of a client is career-defining. Every number gets a source and a recalculation.",
      "Client data and engagement details are confidential and often covered by NDA. The document includes your own rules for what stays out of any AI tool and what needs the client's or the firm's approval.",
    ],
    bar: [
      { label: "Weak slide title", text: "\"Market overview and key trends\"" },
      { label: "Strong slide title", text: "\"Three regions account for 70% of the margin gap; fixing them closes most of it\"" },
    ],
    stages: [
      {
        title: "Framing the problem",
        goal: "Write the situation, the key question, the decision it serves and a first issue tree of three to five branches.",
        why: "Everything downstream depends on the question. A sharp question is MECE enough to divide the work and specific enough to answer.",
        prompts: [
          "A client says: [paste the request]. Help me write the key question, the decision it supports, who decides, and a first issue tree with mutually exclusive branches. Tell me where branches overlap.",
          "What hypotheses would a skeptical partner challenge in this issue tree: [paste]?",
        ],
        checklist: ["The key question names a decision and a decision-maker", "Branches do not overlap and together cover the question", "I wrote an initial hypothesis I could be wrong about"],
        placeholder: "Key question: should [client] enter [market] in the next 18 months? Branches: market size, our right to win, economics, risks.",
      },
      {
        title: "Desk research and synthesis",
        goal: "Collect findings per branch, each with source, date and confidence, and state what you could not find.",
        why: "Synthesis is lazy when it blends sources. Citing every finding lets the team and the client trust it.",
        prompts: [
          "Here are public sources I have found: [paste excerpts and links]. For each branch of my issue tree, list findings with quote, source and date. Do not add anything not in the sources, and list gaps.",
          "Which of these findings conflict with each other? Explain the likely reason (definition, date, geography): [paste].",
        ],
        checklist: ["Every finding has a source and a date I opened", "Conflicting sources are shown, not averaged", "Gaps are listed honestly"],
      },
      {
        title: "The one-message slide",
        goal: "Write the key slide as an action title plus three supporting points and the chart you would show.",
        why: "A slide that makes one point can be defended. A slide with six points gets a different argument from each reader.",
        prompts: [
          "From these findings: [paste], draft three possible action titles for the key slide (full sentences stating a conclusion). For the best, list three supporting points and describe the one chart.",
          "Test my slide title: [paste]. If a client read only this line, what would they believe, and is that supported by the evidence?",
        ],
        checklist: ["The title is a conclusion, not a topic", "Each supporting point maps to a sourced finding", "I removed anything that doesn't support the one message"],
      },
      {
        title: "Checking numbers and sources",
        goal: "Recalculate each key figure, list the source for each, and mark any number that is an estimate or an AI-suggested value.",
        why: "Market sizes and growth rates have a way of being copied around with the wrong year or unit. Recomputing from the primary source is the check.",
        prompts: [
          "Here are the numbers in my memo and their sources: [paste]. For each, show the calculation and the assumptions, flag any unit or period mismatch, and tell me what a client's CFO would challenge.",
          "Is this number consistent with the others in my memo? [paste]",
        ],
        checklist: ["I recomputed every key number from the primary source", "Estimates are labelled with their assumptions", "No number came only from the AI's memory"],
        placeholder: "Market size [figure] (source, year). Assumption: [x]. Recomputed: [y]. Matches / differs because...",
      },
      {
        title: "Confidentiality rules and risks",
        goal: "Write the confidentiality section: what client data never enters an AI tool, how you anonymise, who approves, and the risks and next steps.",
        why: "NDAs and client trust come first. Using AI is only acceptable inside what the client and your firm allow.",
        prompts: [
          "Draft a short engagement data-handling note: what is public vs client-confidential, how I anonymise before using AI (names, figures, codenames), which AI tools are approved, and who I ask if unsure.",
          "List the top three risks to this recommendation and the next step that would reduce each.",
        ],
        checklist: ["I named what never goes into an AI tool", "I know who approves exceptions", "The memo lists risks the client would raise anyway"],
      },
    ],
    rubric: [
      "The memo answers a question, not a topic.",
      "Every number was recomputed and has a source.",
      "The key slide title is a conclusion the evidence supports.",
      "Confidential client material was never put into an AI tool without approval.",
    ],
    recap: [
      "Framing the question well is the highest-value work, and the one AI can't do for you.",
      "Synthesis means sourced findings, conflicts shown and gaps stated.",
      "Client confidentiality sets the limits of how AI may be used.",
    ],
    tryIt: "Rewrite the title of the next slide you build as a one-sentence conclusion, and check whether the slide proves it.",
    badge: "Client Memo Writer",
  },

  "ai-in-product-management": {
    name: "an evidence-backed feature spec",
    kind: "project",
    hook: "Leave with a product spec for one feature: themes from real feedback, a clear problem, a prioritisation case and an AI-risk check.",
    goals: [
      "Turn a pile of feedback into themes backed by quotes and counts",
      "Write a spec engineers can build from and a prototype brief",
      "Prioritise with evidence and plan an AI feature's risks",
    ],
    brief: [
      "You'll write a one-feature spec: the problem and who has it, the evidence, the proposal, the scope, success metrics and the trade-offs. Use feedback and context from a product you know, with anything personal removed.",
      "AI is excellent at clustering feedback and drafting a spec, and good at making a weak idea sound complete. The discipline is evidence: each theme has quotes and counts, and each priority has a reason you can defend to engineering.",
      "If the feature uses AI itself, the spec states what happens when the model is wrong, how it is evaluated, and what user data it touches.",
    ],
    bar: [
      { label: "Weak requirement", text: "\"Users want better search.\"" },
      { label: "Strong requirement", text: "\"34 of 120 tickets in Q3 say search misses exact product codes; example: 'I typed the SKU and got nothing.' Goal: exact-code queries return the item first. Metric: failed-search rate falls from [x] to [y].\"" },
    ],
    stages: [
      {
        title: "Feedback to themes",
        goal: "Cluster a real batch of feedback into three to five themes with counts, two exact quotes each and a note on who is speaking.",
        why: "Loud feedback is not the same as common feedback. Counts and quotes keep the team honest about which problem is real.",
        prompts: [
          "Here are [number] feedback items with personal details removed: [paste]. Group them into themes, give a count per theme, two exact quotes each, and list items that fit no theme.",
          "Which of these themes might come mostly from one customer segment? What data would tell me?",
        ],
        checklist: ["Each theme has a count and verbatim quotes", "I read some raw items myself and the themes match", "I noted who is not represented in this feedback"],
        placeholder: "Theme: search misses exact codes. 34 of 120. Quote: '...'. Segment: mostly large accounts.",
      },
      {
        title: "Problem and spec",
        goal: "Write the problem statement, user stories, scope, non-goals and acceptance criteria for the one feature you chose.",
        why: "A spec is a promise about what will and won't be built. Non-goals prevent the quiet growth that delays everything.",
        prompts: [
          "Using this theme and evidence: [paste], draft a one-page spec: problem, who has it, proposed solution, user stories, scope, non-goals and acceptance criteria written as testable statements.",
          "Review my spec as a skeptical engineer. What is unclear, what edge cases are missing, what would you ask in refinement? [paste]",
        ],
        checklist: ["The problem is stated without presuming the solution", "Non-goals are explicit", "Each acceptance criterion could be tested pass or fail"],
      },
      {
        title: "Prototype brief",
        goal: "Describe the prototype you would test (screens, flow, what is faked) and the question it answers before engineering starts.",
        why: "A prototype is a question in visible form. If it does not test your riskiest assumption, it is a demo.",
        prompts: [
          "My riskiest assumption is: [x]. Describe the cheapest prototype that tests it with five users: the screens, the task I'd give them, and what result would change my plan.",
          "Write the user-test script: three tasks, neutral wording, and what I will watch for. Avoid leading questions.",
        ],
        checklist: ["It tests my riskiest assumption, not my favourite screen", "I wrote the result that would make me stop", "The tasks don't tell users where to click"],
      },
      {
        title: "Prioritising with evidence",
        goal: "Score the feature against two alternatives on reach, impact, confidence and effort, citing the evidence for each score.",
        why: "Scoring frameworks are only as good as their inputs. Writing the evidence behind each number exposes guesses.",
        prompts: [
          "Compare these three options using reach, impact, confidence and effort: [paste]. For each score, state the evidence and mark where I'm guessing. Do not invent figures.",
          "What would change my ranking? Name the data I should get before committing.",
        ],
        checklist: ["Each score has evidence or is marked as a guess", "I compared against real alternatives", "I know what data would flip the decision"],
      },
      {
        title: "Shipping AI features safely",
        goal: "If the feature uses AI, write the failure modes, evaluation plan, user-facing disclosure and fallback; otherwise, the risks of AI-written parts of this spec.",
        why: "AI features fail in ways that look confident. A spec must say what happens when the output is wrong and who finds out.",
        prompts: [
          "My feature uses AI to [what]. List how it could be wrong, harmful or biased, a test set I should build, how users will know it is AI, how they can correct it, and the fallback if it fails.",
          "What user data does this feature touch, and what does our privacy policy need to say?",
        ],
        checklist: ["I named at least three realistic failure cases", "There's a fallback and a way for users to correct errors", "Data use and disclosure are written down"],
      },
    ],
    rubric: [
      "Every requirement traces to feedback I can quote.",
      "Non-goals and acceptance criteria are explicit.",
      "The prototype tests my riskiest assumption.",
      "Priorities show evidence, with guesses marked.",
    ],
    recap: [
      "Themes need counts and verbatim quotes, not impressions.",
      "A good spec says what won't be built and how to test what will.",
      "An AI feature spec includes failure modes, evaluation and a fallback.",
    ],
    tryIt: "Take your last big feature request and rewrite it with a count, a quote and a non-goal.",
    badge: "Evidence-led PM",
  },

  "ai-in-law": {
    name: "a verified research memo kit",
    kind: "project",
    hook: "Leave with a short research memo on a legal question where every authority is verified, plus a use policy for confidentiality and privilege.",
    goals: [
      "Frame a legal question and use AI for research without trusting any citation",
      "Review a clause and draft redlines you could defend",
      "Set the rules for privilege, confidentiality and plain-language client communication",
    ],
    brief: [
      "You'll write a short research memo on one narrow question, with a clause-review section and a client-friendly summary, plus a one-page note on how you will use AI inside your professional duties. Use a hypothetical or fully anonymised matter.",
      "AI can produce confident citations to cases that do not exist, and has already led to sanctions for lawyers who filed them. In this document an authority counts only after you have read it in a primary source or reputable database and confirmed it says what you claim.",
      "Never paste privileged communications, client-identifying facts or confidential documents into a tool that your firm has not approved and that does not meet your duty of confidentiality. This is a drafting exercise, not legal advice, and a licensed lawyer must review and sign anything that goes out.",
    ],
    bar: [
      { label: "Weak authority line", text: "\"Courts have held this clause unenforceable (see Smith v. Jones, 2015).\"" },
      { label: "Strong authority line", text: "\"[Case name, citation, court, year]: held [proposition]. Verified in [database] on [date]; read pp. [x-y]; still good law per [citator]. Jurisdiction: [binding / persuasive].\"" },
    ],
    stages: [
      {
        title: "The legal question",
        goal: "Write the question presented, the jurisdiction, the facts (anonymised), the short answer you expect and what you must find out.",
        why: "A research question without a jurisdiction and relevant facts yields a general answer that may not apply anywhere.",
        prompts: [
          "Help me frame a research question for [area of law] in [jurisdiction]. Here are the anonymised facts: [paste]. Draft a question presented, relevant issues, and what facts would change the answer.",
          "What primary sources would I need to check for this question (statutes, regulations, case law, secondary sources)? Tell me what to look up, not what they say.",
        ],
        checklist: ["It names the jurisdiction and the area of law", "Facts are anonymised and contain no client identifiers", "I wrote the expected answer so I can test it"],
        placeholder: "Question: In [jurisdiction], is a non-compete in [type] employment enforceable when [fact]? Facts anonymised.",
      },
      {
        title: "Authorities, verified",
        goal: "List each authority you rely on with citation, proposition, what you read, the date you verified it and its current status.",
        why: "AI can invent a case that reads perfectly. Reading the real source and checking its current status is the line between research and risk.",
        prompts: [
          "Suggest search terms and issues I should research for [question]. Do not give me case names as authority; I will find and read the sources myself.",
          "Here is the text of a real opinion I retrieved: [paste]. Summarise the holding and the facts, and quote the passage that supports the proposition '[x]'. Say if the passage does not support it.",
        ],
        checklist: ["I opened every authority in a primary source or database", "I confirmed each is still good law", "Any citation I could not find is removed, not softened"],
      },
      {
        title: "Contract review and redlines",
        goal: "Review one anonymised clause: the risk, the position you recommend, and proposed redline wording with a fallback.",
        why: "AI can spot issues quickly and draft plausible language that does not fit the governing law or your client's position. You judge fit.",
        prompts: [
          "Here is an anonymised clause: [paste]. Acting for [party], list the risks, rank by severity, and draft a preferred redline and a fallback. Mark any point that depends on governing law or facts I haven't given.",
          "Explain in plain words what this clause does and who it favours: [paste].",
        ],
        checklist: ["Each redline serves my client's actual position", "I checked wording against governing law and the rest of the contract", "I can explain each change to the other side"],
      },
      {
        title: "Confidentiality and privilege",
        goal: "Write a one-page AI-use note: approved tools, what never goes in, how you anonymise, supervision, and when to tell the client.",
        why: "Duties of confidentiality, competence and supervision apply to AI as to any vendor or assistant. Privilege can be lost by careless disclosure.",
        prompts: [
          "Draft a one-page internal AI-use note for a small legal team covering: approved tools, data never to be entered (privileged communications, client identifiers, discovery material), anonymisation steps, supervision, client consent and record-keeping. I'll check it against my bar rules and firm policy.",
          "List questions I should ask a vendor before using their AI tool with client work (data retention, training use, location, access).",
        ],
        checklist: ["It lists specific data that never goes into a tool", "It says who supervises and who reviews", "I will check it against my jurisdiction's professional rules"],
      },
      {
        title: "Plain-language summary",
        goal: "Write the client-facing summary in plain words and mark what a licensed lawyer must review before it is sent.",
        why: "Clients need an answer and the next step, not a treatise. Plain language also exposes parts you do not fully understand.",
        prompts: [
          "Rewrite this analysis for a client with no legal training at reading age 12: [paste]. Keep every qualification, say what is uncertain, and end with the decision they need to make. Do not add anything not in my memo.",
        ],
        checklist: ["It keeps the uncertainty instead of sounding certain", "No legal term is left unexplained", "It is marked as a draft for lawyer review, not legal advice"],
      },
    ],
    rubric: [
      "Every authority was read in a primary source and checked for current status.",
      "Nothing privileged or client-identifying entered an unapproved tool.",
      "The redlines serve my client's position and the governing law.",
      "A licensed lawyer reviews it before it is relied on or sent.",
    ],
    recap: [
      "AI can invent authorities, so a citation counts only after you verify it.",
      "Contract review is judgement about fit, which AI suggestions can't supply.",
      "Confidentiality, privilege and supervision duties govern every AI use.",
    ],
    tryIt: "Before your next filing or memo, run a verification pass on every citation and keep a log of what you checked.",
    badge: "Verified Researcher",
  },

  "ai-in-healthcare": {
    name: "a safe-use guide for clinical admin",
    kind: "project",
    hook: "Leave with a guide for using AI in clinical admin: prompts for notes and letters, a research-reading checklist and the human checks it needs.",
    goals: [
      "Use AI for notes, letters and admin with clinical review built in",
      "Read a research paper critically instead of trusting an AI summary",
      "Set rules for safety, bias and patient privacy",
    ],
    brief: [
      "You'll write a short guide for yourself or your team: the admin tasks where AI helps, the prompts for them, how you read a study, what a clinician must always check and what patient information never goes into a general AI tool.",
      "Documentation, patient letters and literature scans are time sinks where AI is useful. It also writes plausible but wrong doses, misstates study findings and can work worse for some patient groups. Patient safety depends on a qualified person reading the output.",
      "Use only fictional or fully de-identified examples. Never paste names, dates of birth, record numbers, addresses, images or any identifiable detail into a tool your organisation has not approved. This guide is not medical advice, and clinical decisions stay with licensed clinicians.",
    ],
    bar: [
      { label: "Weak instruction", text: "\"Use AI to write the discharge summary.\"" },
      { label: "Strong instruction", text: "\"AI may draft the structure of a discharge letter from de-identified notes. The clinician checks every medication, dose, allergy and follow-up against the record before signing.\"" },
    ],
    stages: [
      {
        title: "Where AI helps, where it stops",
        goal: "List three admin tasks where AI can help, three tasks where it must not decide anything, and the reason for each.",
        why: "Clear lines make safe use easy. Drafting is different from deciding, and diagnosis, dosing and triage belong to qualified people.",
        prompts: [
          "I work in [role and setting]. List admin and communication tasks where a drafting tool could save time, and clinical tasks where AI should not make the decision. Give a one-line reason for each.",
          "What are the main ways AI can go wrong in healthcare settings (wrong facts, missing context, bias, over-trust)? Give a short example of each.",
        ],
        checklist: ["Helpful tasks are drafting or sorting, not deciding", "The 'must not' list includes diagnosis, dosing and triage", "I used tasks from my real work"],
        placeholder: "Helps: draft appointment letters. Must not: decide urgency, dose, or interpret results.",
      },
      {
        title: "Notes, letters and admin prompts",
        goal: "Write three reusable prompts (a clinic letter, a patient instruction sheet, a summary of a meeting) built for de-identified or fictional input, each with a mandatory check step.",
        why: "A prompt without a check step invites copy-paste. Building the check into the template makes the safe habit the default.",
        prompts: [
          "Write a template prompt for turning fictional, de-identified notes into a clinic letter. Include: required sections, a reminder not to add facts not in the notes, and a list of items the clinician must verify before signing.",
          "Draft a patient-facing instruction sheet at a sixth-grade reading level from these fictional notes: [paste]. List which statements a clinician must verify.",
        ],
        checklist: ["Each prompt forbids adding facts not in the source", "Each has a named check the clinician performs", "My examples are fictional or fully de-identified"],
      },
      {
        title: "Reading research carefully",
        goal: "Write a checklist for reading a study and apply it to one paper's abstract and methods, noting where an AI summary overstated or omitted.",
        why: "A fluent summary can hide a small sample, a surrogate outcome or a funding conflict. Checking the paper is where you protect patients from hype.",
        prompts: [
          "Here is the text of a published paper's abstract and methods: [paste]. Summarise it, then list: study design, sample size, population, primary outcome, effect size with uncertainty, limitations the authors state, and what the summary could overstate.",
          "Give me a ten-point checklist to appraise a clinical study quickly, in plain words.",
        ],
        checklist: ["I compared the AI summary to the paper itself", "I noted sample size, design and what could not be concluded", "I did not treat one study as settled practice"],
        placeholder: "Design: small RCT, n=[x]. AI said 'effective'; paper says the primary outcome was [y], not significant.",
      },
      {
        title: "Bias, safety and the human check",
        goal: "Write the review rules: who checks AI output, what exactly they verify, how errors are reported and which patient groups need extra care.",
        why: "Training data under-represents some groups, and errors cluster there. Safety is a process with a named reviewer, not a hope that the tool is right.",
        prompts: [
          "Draft a short review procedure for AI-assisted documents in a clinical setting: who reviews, what they verify (medications, allergies, dates, names), how errors are logged, and how we check for unequal quality across patient groups.",
          "What could go wrong if an AI-written letter is used for a patient with limited English or a different health literacy? What checks help?",
        ],
        checklist: ["A named role reviews every AI-assisted document", "The check list includes medications, doses and allergies", "I included a way to report and learn from errors"],
      },
      {
        title: "Patient privacy and sign-off",
        goal: "Write the privacy rules: what identifiers never go into a tool, which tools are approved, and the sign-off line every AI-assisted document carries.",
        why: "Health data is among the most sensitive there is, and rules like HIPAA or GDPR apply to tools as to staff. Check your organisation's policy for what is allowed.",
        prompts: [
          "List patient identifiers and details that must never be entered into a general AI tool (names, dates of birth, record numbers, contact details, images, rare conditions with location), and safe ways to de-identify. Remind me to confirm with my privacy officer.",
          "Draft a one-line sign-off to put on AI-assisted documents, such as 'Drafted with AI assistance; reviewed and approved by [role].'",
        ],
        checklist: ["The never-paste list is specific", "I know which tools my organisation approves", "Every document carries a named reviewer"],
      },
    ],
    rubric: [
      "AI drafts and a qualified person decides and signs.",
      "Every example is fictional or fully de-identified.",
      "Research summaries were checked against the paper.",
      "It names who reviews and what exactly they check.",
    ],
    recap: [
      "AI is for drafting and sorting in healthcare admin, never for diagnosis, dosing or triage.",
      "A fluent study summary still needs reading of the paper's methods and limits.",
      "Privacy rules and a named human reviewer are part of the process, not an afterthought.",
    ],
    tryIt: "Share the guide with a colleague and ask which check would be hardest to do on a busy shift. Fix that one first.",
    badge: "Safe-Use Guide Author",
  },
};
