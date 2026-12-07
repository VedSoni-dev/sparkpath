import type { LessonExtra } from "@/lib/types";

export const EXTRAS_FIELD_1: Record<string, LessonExtra> = {
  "ai-in-finance/where-ai-fits-in-finance-work": {
    hook: "An AI can write 'margins expanded 140 bps' in a second. Did it check, or did it just sound right?",
    goals: [
      "Separate finance tasks AI can draft from tasks you must own",
      "Trace any number an AI gives you back to a filing, cell or data feed",
      "Choose an approved tool before sharing confidential deal or client data",
    ],
    examples: [
      {
        type: "example",
        title: "Drafting a company one-pager",
        context: "At work: equity research",
        setup: "Ingrid, a junior analyst, needs a business-model summary of a company before Monday's team meeting.",
        steps: [
          "She attaches Item 1 of the 10-K and asks: 'Summarise the business model in 150 words. Use only this text.'",
          "The draft lists three revenue lines and the customer types, each matching the filing.",
          "Ingrid opens the filing and checks the revenue split against the segment note before pasting anything into her notes.",
          "She adds her own view of the risks, in her own words.",
        ],
        takeaway: "Give AI the source and a narrow job. It drafts; you verify and add the judgment.",
      },
      {
        type: "example",
        title: "A deal term sheet",
        context: "At a boutique advisory firm",
        setup: "Emeka wants help tightening a paragraph in an unreleased term sheet for a client's acquisition.",
        steps: [
          "He nearly pastes the text into a public chatbot, then remembers the deal is confidential and non-public.",
          "He checks the firm's policy: only the approved internal assistant may touch client material.",
          "In that tool he replaces names and amounts with placeholders such as Buyer, Target and [price].",
          "He asks for clearer wording only, and has the deal lawyer review the final text.",
        ],
        takeaway: "Confidentiality comes before convenience. Use approved tools and minimise what you share.",
      },
      {
        type: "example",
        title: "A plausible but unsourced number",
        context: "When it goes wrong",
        setup: "Camila asks an AI tool with no attachment: 'What was Pinegrove's operating margin last year?'",
        steps: [
          "The tool replies: 'Operating margin was 14.2%.' It sounds exact.",
          "Camila asks: 'Which page of the filing?' The tool cannot point to one.",
          "She pulls operating income and revenue from the income statement herself: the margin is 12.9%.",
          "She deletes the AI's figure from her slide and cites the filing page.",
        ],
        takeaway: "A precise number with no source is a guess in disguise. Always trace figures to a document.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which request is best suited to AI in a finance workflow?",
        options: [
          "Telling a client whether to buy a stock",
          "Drafting a first-pass summary of a filing section you attached",
          "Deciding which transactions to report to a regulator",
        ],
        answer: 1,
        explain: "Summarising supplied text is a drafting job you can check. Recommendations and regulatory decisions belong to accountable professionals.",
      },
    ],
    recap: [
      "AI is best at drafting, searching and explaining; you own calculation, sourcing and sign-off.",
      "Every number should trace to a filing, cell or data feed you can open.",
      "Confidential and non-public information goes only into approved tools.",
      "Investment decisions belong to licensed, accountable people.",
    ],
    vocab: [
      { term: "MNPI", def: "Material non-public information: facts that could move a security's price and have not been released." },
      { term: "Sign-off", def: "A named person's approval that work has been checked and can be relied on." },
      { term: "Source trace", def: "Tracing a number back to the document, page or cell it came from." },
    ],
    tryIt: "Pick one number from a company's latest earnings release and write down exactly where it appears in the filing.",
  },

  "ai-in-finance/reading-filings-and-earnings-calls": {
    hook: "A 10-K can run past 100 pages. Where do analysts look first, and what can AI safely do there?",
    goals: [
      "Choose the right part of a filing for a given question",
      "Ask an AI for quotes with section references instead of loose summaries",
      "Spot where a summary may hide hedged language",
    ],
    examples: [
      {
        type: "example",
        title: "Year-over-year risk factors",
        context: "At work: buy-side research",
        setup: "Hugo covers a software company and wants to know what changed in its risk factors since last year.",
        steps: [
          "He attaches both years' Item 1A and asks for risk factors that are new, removed or reworded, with quotes and headings.",
          "The AI lists a new customer-concentration factor and quotes the sentence naming 38% of revenue.",
          "Hugo searches the filing for that sentence and finds it on the cited page.",
          "He reads the surrounding paragraphs for context the quote leaves out.",
        ],
        takeaway: "Comparison with quotes turns a long reading job into a short checking job.",
      },
      {
        type: "example",
        title: "Prepping for an earnings call",
        context: "At a corporate IR team",
        setup: "Leila's investor relations team wants to anticipate analyst questions on a quarter with falling gross margin.",
        steps: [
          "She gives the AI the prior-quarter transcript and the draft press release.",
          "She asks: 'List the likely questions on gross margin, each tied to a sentence in the materials that might provoke it.'",
          "The AI returns six questions with pointers to the passages.",
          "The CFO rehearses answers, and Leila removes one question that relied on a figure not in the materials.",
        ],
        takeaway: "AI can brainstorm questions from real text. A person decides what is relevant and accurate.",
      },
      {
        type: "example",
        title: "The smoothed-over hedge",
        context: "When it goes wrong",
        setup: "Grace reads an AI summary of a 10-Q that says 'the company has no significant going-concern issues.'",
        steps: [
          "She searches the filing for 'substantial doubt' and 'going concern'.",
          "The notes say management 'believes existing cash is sufficient for twelve months, but this depends on renewing the credit facility in March'.",
          "The summary dropped the dependency, which is the key point.",
          "Grace rewrites her note with the exact condition and the March date.",
        ],
        takeaway: "Summaries flatten hedges. Read the source language on anything about liquidity, legal matters or going concern.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Where is the answer?",
        bins: ["Footnotes", "MD&A", "Call Q&A"],
        items: [
          { text: "How lease liabilities are measured", bin: 0 },
          { text: "Management's explanation for lower operating margin", bin: 1 },
          { text: "How the CEO responds when pressed on churn", bin: 2 },
          { text: "Segment revenue and operating profit by region", bin: 0 },
          { text: "Commentary on liquidity and capital resources", bin: 1 },
        ],
        explain: "Accounting detail lives in the notes, narrative explanation in MD&A, and unscripted answers in the Q&A.",
      },
    ],
    recap: [
      "Go to the right section: risk factors, MD&A, financial statements, footnotes.",
      "Ask for quotes with headings, and for 'not found' rather than guesses.",
      "Summaries can smooth over hedges, so read the source on liquidity and legal issues.",
      "A transcript has words, not tone.",
    ],
    vocab: [
      { term: "10-K / 10-Q", def: "Annual and quarterly reports that public US companies file with the SEC." },
      { term: "MD&A", def: "Management's discussion and analysis: the narrative explaining results and financial condition." },
      { term: "Going concern", def: "The assumption that a company can keep operating for at least the next year." },
    ],
    tryIt: "Open any public company's latest 10-K and find its debt maturity table in the notes.",
  },

  "ai-in-finance/building-and-checking-a-model": {
    hook: "One wrong formula copied across 40 columns is wrong 40 times. How do you catch it?",
    goals: [
      "Run a hand-computed test on any AI-written formula",
      "Use check rows and structure to make model errors visible",
      "Turn an AI review into a checklist you run yourself",
    ],
    examples: [
      {
        type: "example",
        title: "Testing an AI formula",
        context: "At work: corporate FP&A",
        setup: "Diego asks an assistant for a formula that sums sales by region and gets =SUMIFS(Sales, Region, A2).",
        steps: [
          "He picks one region and adds its rows by hand from the raw data: 41,250.",
          "The formula returns 38,900, a gap of 2,350.",
          "He finds that two rows spell the region 'North ' with a trailing space.",
          "He cleans the data with TRIM, and the formula now matches, and the regional totals sum to the grand total.",
        ],
        takeaway: "One hand-checked case plus a totals tie-out catches most formula problems.",
      },
      {
        type: "example",
        title: "Balance sheet that does not balance",
        context: "In a student case competition",
        setup: "Hana's three-statement model shows assets exceeding liabilities plus equity by 120 in year 3.",
        steps: [
          "She checks that ending cash on the balance sheet equals ending cash from the cash flow statement; it is off by 120.",
          "She traces the cash flow line for capex and finds the sign is positive in year 3 only.",
          "She asks an AI for a list of common reasons a balance sheet breaks, and uses it as a checklist, not a diagnosis.",
          "After she fixes the sign, the check row shows zero for every year.",
        ],
        takeaway: "A check row finds the problem; tracing the linked line finds the cause.",
      },
      {
        type: "example",
        title: "The reassuring review",
        context: "When it goes wrong",
        setup: "Omar pastes a one-line description of his DCF into an AI tool and asks 'Is it right?'",
        steps: [
          "The tool replies that the methodology looks sound and the terminal growth is reasonable.",
          "Omar notices the tool has seen no formulas, no WACC build and no terminal value share.",
          "He asks again: 'List ten checks I should run on a DCF, including terminal value as a share of EV.'",
          "He finds that terminal value is 82% of EV and adds an exit-multiple cross-check.",
        ],
        takeaway: "Ask for checks to run, not for a verdict. A model cannot approve what it has not seen.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which is the strongest sign of a well-built model structure?",
        options: [
          "Every assumption is typed straight into the formulas so no one can change it by accident",
          "Each year's formulas are tweaked slightly to fit that year's quirks, with notes in comments",
          "Inputs, calculations and outputs are separated, with check rows that flag breaks",
        ],
        answer: 2,
        explain: "Separated inputs and visible checks make errors findable. Hard-coded numbers and one-off formulas hide them.",
      },
    ],
    recap: [
      "Test AI formulas on a case you can compute by hand.",
      "Add checks: balance sheet balances, cash ties, totals reconcile.",
      "Use AI to generate review questions, then run them yourself.",
      "Watch for hard-codes, sign errors and a terminal value that dominates.",
    ],
    vocab: [
      { term: "Terminal value", def: "The value of a business beyond the explicit forecast period in a DCF." },
      { term: "Check row", def: "A formula that shows zero or TRUE when a model ties out, and flags a break when it does not." },
      { term: "Model risk", def: "The chance that errors or misuse of a model lead to bad decisions." },
    ],
    tryIt: "Take any small spreadsheet and add a check row that proves its subtotals add up to the grand total.",
  },

  "ai-in-finance/risk-fraud-and-compliance": {
    hook: "An alert is not an accusation. What happens between a flagged transaction and a decision?",
    goals: [
      "Explain why model alerts need human investigation",
      "Describe the trade-off between false positives and missed cases",
      "Keep customer identifiers out of tools that are not approved",
    ],
    examples: [
      {
        type: "example",
        title: "Card fraud queue",
        context: "At a bank fraud team",
        setup: "Imani works a queue of alerts ranked by a fraud model.",
        steps: [
          "The top alert shows five purchases in four countries within 40 minutes.",
          "She checks device data and contacts the customer, who confirms they are travelling and made all five.",
          "She marks it a false positive and notes the travel pattern in the case record.",
          "The model owner later reviews false-positive rates to tune the rules under governance.",
        ],
        takeaway: "Models rank. Analysts investigate, and feedback improves the model through proper channels.",
      },
      {
        type: "example",
        title: "Sanctions name match",
        context: "At a payments company",
        setup: "A screening tool flags a payee named 'Ivan Petrov' as similar to a listed individual.",
        steps: [
          "The analyst compares date of birth, country and other identifiers from the payment with the list entry.",
          "Three identifiers differ, so it appears to be a different person with a common name.",
          "She records the reasoning and the evidence, and a senior reviewer approves the clearance.",
          "The payment is released, and the case file shows who decided and why.",
        ],
        takeaway: "A name match is a lead. Humans compare identifiers and document the decision.",
      },
      {
        type: "example",
        title: "Too much data in a chatbot",
        context: "When it goes wrong",
        setup: "A new analyst pastes a customer's full name, account number and transactions into a public chatbot to ask if it is money laundering.",
        steps: [
          "The chatbot says it 'looks like structuring' and recommends filing a report.",
          "The analyst's manager points out that customer data left the approved environment, which breaches policy.",
          "The conclusion was also not the chatbot's to give, since escalation is for trained investigators.",
          "The team reissues guidance: use the approved tool, de-identify, and ask for facts and open questions only.",
        ],
        takeaway: "Protect identifiers and leave legal conclusions to qualified people.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A team loosens its fraud model threshold and alert volume drops sharply. What should it check?",
        options: [
          "Whether alert volume stays lower for a month, since a lasting drop shows the threshold works",
          "Whether confirmed fraud the model missed has risen, along with the false-positive rate",
          "Whether investigators are happier with the smaller queue and finish reviews faster",
        ],
        answer: 1,
        explain: "A looser threshold lowers false positives but can let real fraud through. Both sides must be measured, not just the queue size.",
      },
      {
        type: "sort",
        title: "Model or person?",
        bins: ["Model can flag", "Person decides"],
        items: [
          { text: "Rank accounts by unusual cash activity", bin: 0 },
          { text: "Decide whether a case warrants a regulatory filing", bin: 1 },
          { text: "Highlight accounts sharing a phone number", bin: 0 },
          { text: "Decide to exit a customer relationship", bin: 1 },
        ],
        explain: "Models surface patterns. Decisions with legal or customer impact need accountable humans.",
      },
    ],
    recap: [
      "Alerts are leads; investigators decide and document.",
      "Thresholds trade false positives against missed cases.",
      "Models need an owner, validation and monitoring (model risk management).",
      "De-identify data and use approved tools for any customer case.",
    ],
    vocab: [
      { term: "AML", def: "Anti-money-laundering: controls that detect and report the movement of illicit funds." },
      { term: "False positive", def: "An alert on activity that turns out to be legitimate." },
      { term: "Model validation", def: "Independent review that a model is sound, documented and fit for its purpose." },
    ],
    tryIt: "Write down three facts and three open questions about a made-up odd transaction, without drawing any conclusion.",
  },

  "ai-in-finance/explaining-numbers-to-people": {
    hook: "The CFO has two minutes. Which sentence do you lead with: the number or the reason?",
    goals: [
      "Write answer-first notes from numbers you supply",
      "Keep invented causes out of AI-drafted commentary",
      "Recognise statements that need compliance review",
    ],
    examples: [
      {
        type: "example",
        title: "Budget note for a CFO",
        context: "At work: FP&A team",
        setup: "Ravi has ledger data showing Q3 opex 7.1% over budget and a CFO meeting in an hour.",
        steps: [
          "He gives the AI the totals, three driver lines and which items are one-off.",
          "He asks for four sentences: answer first, then drivers, then recurring versus one-off.",
          "The draft leads with 'Q3 opex was $0.32M over budget' and lists drivers in order of size.",
          "Ravi checks each number against the report and sends it with a note to confirm the migration end date.",
        ],
        takeaway: "Give AI facts and a format. It writes clearly; you make sure it is right.",
      },
      {
        type: "example",
        title: "Explaining to a non-finance manager",
        context: "At a small nonprofit",
        setup: "Beatriz must explain a covenant ratio to a programme director who has never seen one.",
        steps: [
          "She gives the AI the lender's definition, the two inputs and the result: 1.4 against a minimum of 1.25.",
          "She asks for a plain-language explanation in 100 words and a line on what would breach it.",
          "The AI explains that the ratio compares cash earnings to debt payments, and shows the headroom.",
          "Beatriz confirms the definition matches the loan agreement before sending.",
        ],
        takeaway: "Plain language is where AI helps most, provided the definitions come from the real documents.",
      },
      {
        type: "example",
        title: "The invented cause",
        context: "When it goes wrong",
        setup: "Sam asks an AI to write why margins fell, giving only the margin figures.",
        steps: [
          "The draft says margins fell 'due to supply chain disruption and wage inflation'.",
          "Sam has no evidence for either, since the ledger shows a one-off inventory write-down.",
          "He rewrites the prompt with the write-down amount and tells the AI to use only provided facts.",
          "The new draft names the write-down and flags that underlying margin is unchanged.",
        ],
        takeaway: "If you did not provide the cause, the AI made it up. Supply the drivers or label them unknown.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Safe to send, or fix first?",
        bins: ["Fine after review", "Fix first"],
        items: [
          { text: "A summary of reported results using figures from the filing", bin: 0 },
          { text: "'Our fund will outperform next year'", bin: 1 },
          { text: "A plain-language rewrite of your own paragraph", bin: 0 },
          { text: "A cause for a drop that nobody confirmed", bin: 1 },
        ],
        explain: "Facts you supplied and checked are fine. Performance promises and guessed causes are not.",
      },
    ],
    recap: [
      "Lead with the answer, then drivers, then risks and asks.",
      "AI explains the facts you give it; it should not invent the facts.",
      "Forward-looking and customer-facing statements need compliance review.",
      "Nothing you write should read as personal investment advice unless that is your licensed role.",
    ],
    vocab: [
      { term: "Variance", def: "The difference between an actual result and a budget, forecast or prior period." },
      { term: "Forward-looking statement", def: "A statement about future results, usually requiring careful caveats." },
    ],
    tryIt: "Take one number from a news story about a company and write a three-sentence answer-first note about it.",
  },

  "ai-in-accounting/close-reconcile-repeat": {
    hook: "At month end, a rushed plug entry can hide a problem for a year. What does a good reconciliation do instead?",
    goals: [
      "List the main tasks in a month-end close",
      "Explain why preparer and reviewer must be different people",
      "Use AI to find causes of a difference without plugging it",
    ],
    examples: [
      {
        type: "example",
        title: "Bank rec at a small bakery",
        context: "A small bakery",
        setup: "Noor keeps the books for a bakery. The bank balance is $1,240 below the book balance.",
        steps: [
          "She lists the outstanding checks and finds one for $1,240 written on the 29th.",
          "It clears on the 3rd of next month, so this is a timing difference.",
          "She documents the reconciling item and attaches the check register.",
          "No adjusting entry is needed, and the owner reviews and signs the rec.",
        ],
        takeaway: "Timing differences are listed and documented, not booked as errors.",
      },
      {
        type: "example",
        title: "Close checklist for a mid-size company",
        context: "At work: controller's team",
        setup: "Elliot's team needs a repeatable close checklist with owners and due dates.",
        steps: [
          "He asks an AI for tasks grouped by cash, AR, AP, payroll, accruals, fixed assets and review.",
          "He adds columns for owner role, due business day, evidence to attach and reviewer sign-off.",
          "The team removes tasks that do not apply and adds two entity-specific ones.",
          "The controller approves the final checklist for use.",
        ],
        takeaway: "AI drafts the structure fast. The team tailors it, and a named person approves.",
      },
      {
        type: "example",
        title: "The plug",
        context: "When it goes wrong",
        setup: "Kofi is short on time and asks an AI to 'fix' a $3,870 reconciliation difference.",
        steps: [
          "The AI suggests booking the difference to miscellaneous expense so it balances.",
          "Kofi pauses: the difference might be a duplicate deposit, and a plug would bury it.",
          "He asks instead for ordered tests: transposition, duplicate entries, unrecorded fees, timing items.",
          "He finds a deposit recorded twice and corrects it with a supported entry.",
        ],
        takeaway: "Never accept a plug. Ask for a diagnosis path and fix the real cause.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Why should the person who prepares a reconciliation not also approve it?",
        options: [
          "Accounting software cannot record two roles for one person, so the work must be split",
          "A second person is more likely to catch errors or inappropriate entries",
          "Preparers are usually too junior to know which accounts need a signature",
        ],
        answer: 1,
        explain: "Segregation of duties creates an independent check. AI tools do not remove that need.",
      },
    ],
    recap: [
      "The close covers accruals, reconciliations, review and locking the period.",
      "AI can draft checklists and suggest causes, but not post or approve its own work.",
      "Document reconciling items; never plug a difference.",
      "Keep payroll, vendor banking and customer data in approved tools.",
    ],
    vocab: [
      { term: "Reconciliation", def: "Comparing two records of the same thing and explaining every difference." },
      { term: "Accrual", def: "An entry recording an expense or revenue before cash moves." },
      { term: "Segregation of duties", def: "Splitting tasks so no one person can both create and approve a transaction." },
    ],
    tryIt: "Write a six-line close checklist for a one-person business, with an owner and due day for each line.",
  },

  "ai-in-accounting/matching-transactions-with-ai": {
    hook: "Same amount, same day, different customer. Should a tool match them?",
    goals: [
      "Describe a tiered matching process: rules, fuzzy, human",
      "Explain why unmatched items are a control, not a nuisance",
      "Ask AI for explainable matches with confidence and reasons",
    ],
    examples: [
      {
        type: "example",
        title: "Exact match tier",
        context: "At work: accounts receivable",
        setup: "Lucia's team receives 200 bank lines and has 190 open invoices.",
        steps: [
          "A rule matches lines where the reference and amount both equal an invoice: 142 pairs.",
          "Those are posted automatically to a review report, not directly to final.",
          "Lucia spot-checks ten and finds all correct.",
          "The remaining 58 lines move to the next tier.",
        ],
        takeaway: "Deterministic rules handle the easy majority safely and visibly.",
      },
      {
        type: "example",
        title: "Payment processor batch",
        context: "At an online shop",
        setup: "A processor deposits $4,871.20 while twelve invoices total $5,000.",
        steps: [
          "The AI is told to consider fees and a three-day window and to explain any proposal.",
          "It proposes grouping the twelve invoices, with $128.80 as processor fees (2.6%).",
          "It marks confidence as medium because the fee rate was not given.",
          "The bookkeeper checks the processor's fee report, confirms the amount, and approves the match.",
        ],
        takeaway: "AI is useful for many-to-one matches, as long as it shows its logic and the human confirms.",
      },
      {
        type: "example",
        title: "Forced match",
        context: "When it goes wrong",
        setup: "A tool reports 'all items matched' on a vendor statement reconciliation.",
        steps: [
          "Natasha notices the unmatched list is empty, which is unusual for 300 lines.",
          "She finds the tool paired two $2,500 payments to different vendors because the amounts were equal.",
          "She changes the rule to require a vendor or reference field as well, and sends amount-only pairs to review.",
          "The rerun leaves 11 unmatched items, which is realistic and reviewable.",
        ],
        takeaway: "An empty exceptions list can mean forced matches. Require more than the amount.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which output from a matching tool deserves the most scepticism?",
        options: [
          "A list of 14 unmatched items with total and age",
          "A match tagged 'medium confidence' with the rule that produced it",
          "A report saying every item matched with no rules shown",
        ],
        answer: 2,
        explain: "Perfect results with no explanation can hide forced matches. Visible rules and leftovers are healthy signs.",
      },
    ],
    recap: [
      "Use tiers: exact rules, fuzzy matching, then human review.",
      "Every proposed match should carry a confidence and a reason.",
      "Amount alone is weak evidence.",
      "The unmatched list is a control; never let it vanish.",
    ],
    vocab: [
      { term: "Fuzzy matching", def: "Pairing records that are similar but not identical, such as slightly different names or dates." },
      { term: "Exception", def: "An item that did not match and needs follow-up." },
      { term: "Many-to-one match", def: "One payment that settles several invoices." },
    ],
    tryIt: "Make a ten-row bank list and ten-row invoice list, and sort the pairs into exact, fuzzy and needs-human.",
  },

  "ai-in-accounting/variance-explanations-that-hold-up": {
    hook: "Costs rose because of 'market conditions.' Would an auditor accept that?",
    goals: [
      "Split a revenue variance into price and volume effects",
      "Write commentary that separates confirmed drivers from unknowns",
      "Apply a materiality threshold to decide what to explain",
    ],
    examples: [
      {
        type: "example",
        title: "Price and volume",
        context: "At work: sales finance",
        setup: "Budget: 1,000 units at $50. Actual: 950 units at $54.",
        steps: [
          "Budget revenue is $50,000 and actual is $51,300, so the variance is +$1,300.",
          "Volume effect: 50 fewer units at the budget price of $50 is -$2,500.",
          "Price effect: $4 higher price on 950 actual units is +$3,800.",
          "Check: -$2,500 + $3,800 = +$1,300. The pieces add up.",
        ],
        takeaway: "A price-volume split is simple arithmetic and gives the commentary a backbone.",
      },
      {
        type: "example",
        title: "Marketing overspend",
        context: "At a growing startup",
        setup: "Marketing is $62K over budget. The ledger shows paid search +$38K, agency fees +$16K, events +$8K.",
        steps: [
          "Two drivers have support: an approved campaign extension and an invoice posted late.",
          "Nobody knows why events are up $8K.",
          "The AI is told to mark the events driver as 'to be confirmed with the owner'.",
          "The commentary goes to review with one open question rather than a fabricated reason.",
        ],
        takeaway: "An honest 'to be confirmed' beats a convincing guess.",
      },
      {
        type: "example",
        title: "The confident fiction",
        context: "When it goes wrong",
        setup: "A junior accountant asks an AI to explain why travel was $40K over budget, giving only the amounts.",
        steps: [
          "The AI writes that a 'major customer conference' drove the overspend.",
          "The accountant checks the ledger and sees a reversed accrual posted twice.",
          "The conference story would have sent management after the wrong cause.",
          "She corrects the commentary, cites the journal entries, and fixes the duplicate.",
        ],
        takeaway: "AI fills gaps with plausible stories. Provide drivers or leave the cause open.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Budget: 200 units at $10. Actual: 220 units at $9. What is the volume effect at budget price?",
        options: [
          "-$220",
          "+$200",
          "+$20",
        ],
        answer: 1,
        explain: "20 extra units at the budget price of $10 is +$200. The price effect is -$1 on 220 units, which is -$220, for a net of -$20.",
      },
    ],
    recap: [
      "Explain size, cause, whether it will repeat and who acts.",
      "Price-volume splits must add back to the total variance.",
      "Separate confirmed drivers from unknowns.",
      "Use materiality thresholds to focus effort.",
    ],
    vocab: [
      { term: "Price-volume-mix", def: "A method that splits a revenue or cost variance into effects of price, quantity and product mix." },
      { term: "Materiality", def: "The size above which an item could influence a reader's decisions." },
      { term: "Favourable / unfavourable", def: "Whether a variance improves or worsens profit relative to the comparison." },
    ],
    tryIt: "Invent a budget and actual for one product and compute the price and volume effects. Check they sum to the total.",
  },

  "ai-in-accounting/audit-trails-and-review": {
    hook: "Six months later, an auditor asks: who made this entry and what supports it?",
    goals: [
      "Name what a complete journal entry record contains",
      "Document AI-assisted work so a reviewer can follow it",
      "Treat analytic flags as leads, not conclusions",
    ],
    examples: [
      {
        type: "example",
        title: "Supporting a manual entry",
        context: "At work: corporate accounting",
        setup: "Wei posts a $12,400 accrual for a legal invoice not yet received.",
        steps: [
          "She attaches the engagement letter and the lawyer's hours-to-date email.",
          "The entry description reads 'Accrue Q3 legal fees per engagement letter, 62 hours at the agreed rate'.",
          "A different person, Hassan, reviews and approves in the system.",
          "The auditor can later open the entry and find the support, the preparer and the reviewer.",
        ],
        takeaway: "A good entry has a clear description, support, preparer and independent reviewer.",
      },
      {
        type: "example",
        title: "Population testing",
        context: "At an audit firm",
        setup: "An audit team scans all 48,000 journal entries for patterns, using a script drafted with AI help.",
        steps: [
          "Criteria: round amounts, entries just under the approval limit, late-night postings, odd account pairs.",
          "The script flags 212 entries, and the team samples 25 of the highest-risk ones.",
          "For each, they obtain support and talk to the preparer.",
          "Twenty-three are routine; two have incomplete support and go to follow-up.",
        ],
        takeaway: "Analytics narrow the field. The conclusion comes from evidence on the sampled entries.",
      },
      {
        type: "example",
        title: "AI work with no record",
        context: "When it goes wrong",
        setup: "A reviewer finds a reconciliation summary stating 'no exceptions' with no note of how it was prepared.",
        steps: [
          "The preparer used an AI assistant to match items, but did not record that or what was checked by hand.",
          "The reviewer cannot tell which matches a person verified.",
          "She sends it back and asks for a note with sources, AI-assisted steps, manual checks, exceptions and sign-offs.",
          "The resubmitted workpaper is traceable, and two exceptions are now visible.",
        ],
        takeaway: "If AI touched the number, the record should say how and who verified.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "An entry is posted at 11:50 pm on the last day of the quarter, just under the approval limit, with the description 'adjustment'. What is the right response?",
        options: [
          "Reverse it at once, since a late entry just under the limit is almost certainly fraud",
          "Let it through, since quarter-end adjustments are routine and the amount is under the limit",
          "Request the support and talk to the preparer, since it has several risk markers",
        ],
        answer: 2,
        explain: "Multiple risk markers justify follow-up. They do not prove wrongdoing, and routine does not mean unchecked.",
      },
    ],
    recap: [
      "A trail shows who, from what source, when, and who approved.",
      "AI-assisted steps should be recorded with human checks noted.",
      "Analytics produce leads; evidence produces conclusions.",
      "Professional scepticism stays with the auditor.",
    ],
    vocab: [
      { term: "Audit trail", def: "The record that lets someone follow a transaction from source to report." },
      { term: "Workpaper", def: "Documentation of work performed, evidence reviewed and conclusions reached." },
      { term: "Journal entry testing", def: "Examining journal entries, often by criteria, to find unusual or unsupported items." },
    ],
    tryIt: "Write the description line and support list for a made-up depreciation entry so a stranger could understand it.",
  },

  "ai-in-accounting/what-stays-with-the-accountant": {
    hook: "AI can outline the revenue standard in seconds. Who decides how your client's contract is treated?",
    goals: [
      "Separate drafting help from professional judgment",
      "Verify any standard citation in the actual text",
      "Protect client confidentiality when using AI tools",
    ],
    examples: [
      {
        type: "example",
        title: "Training a new associate",
        context: "At a CPA firm",
        setup: "Joon is new and wants to understand the five-step revenue recognition model.",
        steps: [
          "She asks an AI for a plain-language outline of the five steps with a simple coffee-subscription example.",
          "The outline helps her see the structure: contract, obligations, price, allocation, timing.",
          "She then reads the relevant sections of the standard itself.",
          "Her senior asks her to apply it to a real client contract, and reviews her work.",
        ],
        takeaway: "AI is a good tutor for structure. Applying it to real facts is the professional's work.",
      },
      {
        type: "example",
        title: "Software contract memo",
        context: "At work: technical accounting",
        setup: "Carmen must decide whether a 3-year software deal with implementation services has one obligation or two.",
        steps: [
          "She asks an AI for questions to answer from the contract: distinct services, customisation, termination rights, payment terms.",
          "She reads the contract against each question and records answers with clause numbers.",
          "She checks the standard's text on distinct goods and services.",
          "She writes the conclusion in her own name, and the engagement lead reviews it.",
        ],
        takeaway: "Use AI to sharpen the questions. The conclusion rests on the contract and the standard.",
      },
      {
        type: "example",
        title: "The invented citation",
        context: "When it goes wrong",
        setup: "A draft memo from an AI cites a specific paragraph for a lease treatment.",
        steps: [
          "The citation looks precise, with a code and paragraph number.",
          "The accountant opens the codification and finds the paragraph is about something else.",
          "She also notices the memo mixed US GAAP wording with IFRS terms.",
          "She replaces the citation with the correct reference and notes which framework applies.",
        ],
        takeaway: "Verify every citation and framework in the source. Precise-looking is not proof.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Assist or decide?",
        bins: ["AI can assist", "Accountant decides"],
        items: [
          { text: "Make a memo template with standard headings", bin: 0 },
          { text: "Conclude whether a specific lease is a finance lease", bin: 1 },
          { text: "List questions to ask a client about their contracts", bin: 0 },
          { text: "Sign a tax return or audit opinion", bin: 1 },
        ],
        explain: "Structure and question lists are drafting help. Conclusions and signatures carry professional responsibility.",
      },
    ],
    recap: [
      "Standards are applied to facts, and the application is a professional judgment.",
      "Check citations and frameworks in the actual standard.",
      "Signatures on tax and attest work belong to licensed people.",
      "Client data stays in approved tools.",
    ],
    vocab: [
      { term: "Professional judgment", def: "Applying training and standards to specific facts to reach a justified conclusion." },
      { term: "Performance obligation", def: "A promise in a contract to deliver a distinct good or service." },
      { term: "Attest", def: "Work in which a licensed professional gives assurance, such as an audit opinion." },
    ],
    tryIt: "Write five questions you would ask a client before deciding how to account for a made-up multi-year contract.",
  },
};
