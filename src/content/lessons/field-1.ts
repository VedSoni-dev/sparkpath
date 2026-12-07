import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, cel, lesson } from "./_helpers";

export const FIELD_1: Record<string, Lesson[]> = {
  "ai-in-finance": [
    lesson("where-ai-fits-in-finance-work", "Where AI fits in finance work", 0, 10, [
      card(
        "Drafting is cheap. Judgment is not.",
        [
          "Finance work has a rhythm: gather inputs, build or update a model, check it, then explain it to someone who decides. AI is strong at the first and last parts: summarising a 10-K section, drafting a variance note, writing a formula, turning a pile of notes into a memo. It is weakest in the middle, where a wrong number quietly flows into a valuation.",
          "A useful split: let AI draft and search, but keep calculation, sourcing and sign-off with you. An LLM does not run your model. It predicts plausible text, so it can write 'EBITDA margin expanded 140 bps' without checking that it did. Anything it states as a number must trace back to a cell, a filing page or a data feed you can open.",
          "Two guardrails apply from day one. First, confidentiality: material non-public information, client data and deal details do not go into a consumer chatbot; use only tools your firm has approved. Second, this course is about workflow, not advice. Nothing here tells anyone what to buy or sell. A licensed, accountable human makes investment and credit decisions.",
        ],
        "think",
      ),
      sort(
        "Hand it to AI, or keep it with you?",
        ["AI can draft it", "You own it"],
        [
          ["First draft of a one-page summary of a company's business model from its 10-K", 0],
          ["Writing an Excel formula for a trailing-twelve-month sum, which you then test", 0],
          ["Deciding whether a stock is a buy for a client", 1],
          ["Pasting an unreleased deal term sheet into a public chatbot", 1],
          ["Final sign-off on the numbers in a pitch book", 1],
          ["Rewording a dense paragraph of your own analysis for a non-finance reader", 0],
        ],
        "AI drafts and accelerates. Recommendations, confidential material and sign-off stay with accountable people.",
      ),
      compare(
        "Asking for a peer set",
        [
          "Vague ask",
          "Who are the comps for a mid-size regional bank? Give me their P/E and ROE.",
          "Sure! Comparable regional banks include First Horizon, Zions, and Webster. Their P/E ratios are roughly 11x, 10x and 9x, with ROE around 10-12%.",
        ],
        [
          "Scoped ask",
          "I am building a comps screen for a $20B-asset US regional bank. Suggest 8 candidate peers by business mix and size, and list what I should pull for each (metrics, source, period). Do not state any current multiples; I will pull those from our data terminal.",
          "Candidates to screen (confirm each against asset size and loan mix): [8 names with a one-line reason each]. Pull from your terminal or filings: price, diluted EPS (LTM), tangible book value per share, ROTCE, NIM, efficiency ratio, CET1 ratio. Note fiscal-period alignment and any recent M&A that distorts the quarter.",
        ],
        "The vague prompt invited invented multiples with no date or source. The scoped one uses AI for ideas and a checklist, and sends the numbers to a real data source.",
      ),
      makeover(
        "Rewrite this prompt so an analyst can use the output safely in a model-review meeting.",
        "Tell me if our DCF is right.",
        "Your DCF looks reasonable. Terminal growth of 3% is typical and the WACC seems fine. I would say the valuation is about right.",
        "The rewrite supplies or attaches the specific model assumptions (without confidential client names), asks for a structured checklist of possible errors (such as terminal value share, WACC inputs, circularity, sign errors), tells the AI not to pronounce the valuation right or wrong, and asks it to flag what it cannot verify.",
        "Say what to check, ask for a list of questions or red flags, and tell it not to give a verdict.",
      ),
      quiz(
        "An associate asks an AI tool: 'What was Acme's Q3 revenue?' with no document attached, and pastes the answer into a slide. What is the main problem?",
        [
          "It may be a plausible but invented number with no source; check the filing or data feed",
          "The figure is probably just stale, so adding an 'as of' date to the slide fixes the problem",
          "The slide should say the figure came from AI so readers can discount it if they want",
        ],
        0,
        "Without an attached source, a model can generate a confident but invented figure. Cite the filing page or data feed for every number.",
      ),
      cel("Finance Workflow Mapper", 30, "You know where AI drafts and where you sign."),
    ]),
    lesson("reading-filings-and-earnings-calls", "Reading filings and earnings calls", 1, 11, [
      card(
        "Reading the 10-K the way analysts do",
        [
          "A 10-K is long on purpose. Analysts rarely read it front to back; they go to Item 1A (risk factors), Item 7 (MD&A), the financial statements and, crucially, the footnotes: revenue recognition, debt, leases, segment data, contingencies. A 10-Q is the same idea for a quarter, and an earnings call adds management tone and Q&A.",
          "AI is a good reading assistant when you hand it the actual text and ask narrow questions: 'List every change in risk factors versus last year', 'Quote the sentences on customer concentration', 'Summarise the debt maturity schedule from Note 9'. Ask for quotes with page or section references so you can verify in seconds.",
          "Where it fails: a long document can lose details in the middle, a summary can smooth over a hedged sentence ('we may not be able to...'), and a model may fill a gap from memory instead of the document. On calls, a transcript is text; tone, hesitation and what was not said are not in it. Treat every summary as a map, not the territory.",
        ],
        "think",
      ),
      compare(
        "Summarising a risk-factor change",
        [
          "Loose summary",
          "Summarise this 10-K for me.",
          "The company is a leading provider with strong growth. Risks include competition, regulation and macroeconomic conditions. Overall the outlook is positive.",
        ],
        [
          "Anchored extraction",
          "Attached: Item 1A from this year's and last year's 10-K. List every risk factor that is new, removed or materially reworded. For each, quote the key sentence and give its heading. Say 'not found' rather than guess. No opinion on the stock.",
          "New: 'Customer concentration' - 'Our two largest customers accounted for 38% of revenue' (last year 'a limited number of customers'). Reworded: 'Supply chain' now names a single-source supplier. Removed: none found. Not found: any change to the litigation factor.",
        ],
        "The first reply could have come from any company. The second is tied to the text, quotable, and easy to check against the filing.",
      ),
      sort(
        "Where would an analyst look first?",
        ["Footnotes", "MD&A", "Earnings call Q&A"],
        [
          ["How revenue is recognised on multi-year contracts", 0],
          ["Management's explanation of why gross margin fell", 1],
          ["An analyst pressing on guidance for next quarter", 2],
          ["Debt maturities and covenants", 0],
          ["Discussion of liquidity and capital resources", 1],
          ["How the CFO answers a question about customer churn", 2],
        ],
        "Accounting policies and debt detail live in the notes. MD&A is management's narrative. The call Q&A shows how management answers under questioning.",
      ),
      makeover(
        "You have a Q2 earnings call transcript. Rewrite this prompt to get something you can actually use in your notes.",
        "What did management say on the call?",
        "Management was optimistic and discussed growth, margins and the macro environment. They remain confident about the second half.",
        "The rewrite asks for specific extractions (guidance changes with exact figures, margin drivers, any hedged or evasive answers in Q&A), requires direct quotes with speaker names, separates prepared remarks from Q&A, and instructs the AI to say when something was not stated rather than infer.",
        "Ask for guidance numbers and quotes, split prepared remarks from Q&A, and demand 'not stated' over guessing.",
      ),
      quiz(
        "An AI summary of a 10-Q says 'no material legal risk'. What should you do before relying on it?",
        [
          "Trust it, since the same tool summarised the revenue and margin sections correctly",
          "Open the legal proceedings and contingencies notes and read the actual language",
          "Ask a second AI tool to summarise it and go with the answer if the two agree",
        ],
        1,
        "Two summaries agreeing is not a check on the filing. Contingency language is often hedged and nuanced, so read the source note.",
      ),
      cel("Filing Reader", 35, "You use AI to find the passage, then read it yourself."),
    ]),
    lesson("building-and-checking-a-model", "Building and checking a model", 2, 11, [
      card(
        "A model is only as good as its checks",
        [
          "A three-statement model links the income statement, balance sheet and cash flow. Its first test is mechanical: does the balance sheet balance, does cash on the balance sheet equal ending cash from the cash flow statement, do the signs make sense? A DCF adds more: how much of enterprise value sits in the terminal value, how WACC is built, and whether growth and margins are consistent with the story.",
          "AI can help in the build: writing a formula such as an XLOOKUP into an assumptions table, explaining a nested IF, drafting a sensitivity table layout, or generating a list of review questions. It can also play reviewer: paste in a description of your structure and ask what could go wrong. But it cannot see your whole workbook unless you give it the pieces, and it will not catch an error it was never shown.",
          "The rule is: the model you can audit beats the model you cannot. Keep inputs separate from calculations, use consistent formulas across a row, test any AI-written formula on a case you can compute by hand, and keep a check row that turns red when something breaks. Model risk is real; a wrong formula copied across 40 columns is still wrong 40 times.",
        ],
        "think",
      ),
      quiz(
        "An AI writes `=SUMIFS(Rev, Region, A2)` for a regional total. Which test comes first?",
        [
          "Ask the AI to explain the formula line by line and confirm each part does what it says",
          "Check that it returns a number rather than an error, then compare one region with last month's report",
          "Work out one region by hand from the raw data, then check the regions add up to the grand total",
        ],
        2,
        "A hand-computed case plus a totals reconciliation catches wrong ranges, missing categories and double counting. The AI's own opinion is not a test.",
      ),
      sort(
        "Model check or model problem?",
        ["A good check", "A red flag"],
        [
          ["Balance sheet check row: assets minus liabilities minus equity equals zero", 0],
          ["Terminal value is 85% of enterprise value with no discussion", 1],
          ["Hard-coded 12.4 typed over a formula in one forecast year", 1],
          ["Ending cash on the balance sheet ties to the cash flow statement", 0],
          ["Revenue growth jumps from 6% to 19% in year 4 with no driver", 1],
          ["Inputs on one sheet in blue, formulas in black", 0],
        ],
        "Checks make errors visible. Hard-codes, unexplained jumps and a dominant terminal value are classic places for errors and wishful thinking.",
      ),
      compare(
        "Using AI as a model reviewer",
        [
          "Blind trust",
          "Here is my DCF. Is it right?",
          "Yes, the DCF methodology looks sound. The WACC and terminal growth rate are reasonable for this sector.",
        ],
        [
          "Targeted review",
          "Attached: my forecast assumptions table and the DCF output (no company names). Act as a model reviewer. List up to 10 checks I should run, including terminal value as a share of EV, WACC inputs (beta source, risk-free date), growth versus margin consistency, mid-year convention, and net debt definition. Do not say the model is right or wrong.",
          "1. Terminal value / EV: yours is 78%; test with exit multiple cross-check. 2. Risk-free date: state it. 3. Net debt: does it include leases consistently with EBITDA? 4. Terminal growth vs long-run nominal GDP: justify. ... I cannot verify your formulas from this summary.",
        ],
        "The strong prompt gets a checklist you run yourself. The weak one gets reassurance, which is the most dangerous output in modelling.",
      ),
      makeover(
        "Rewrite this so the AI helps you build a sensitivity table without inventing numbers.",
        "Make me a sensitivity table for my DCF.",
        "| WACC \\ g | 2% | 3% | 4% |\n| 8% | $52 | $61 | $75 |\n| 9% | $44 | $50 | $58 |\nHere is your valuation range!",
        "The rewrite asks for the layout and the Excel approach (for example a two-way Data Table or formulas linking to the model's output cell), states the input cells and ranges, and explicitly tells the AI not to compute or invent output values, since the values must come from the live model.",
        "Ask for the structure and how to wire it in Excel, and say the numbers must come from your model.",
      ),
      cel("Model Checker", 35, "You test the formula, then trust the formula."),
    ]),
    lesson("risk-fraud-and-compliance", "Risk, fraud and compliance", 3, 11, [
      card(
        "Flags, not verdicts",
        [
          "Banks and finance teams use machine learning to rank transactions and accounts for review: unusual payment patterns for fraud, structuring or sudden counterparties for anti-money-laundering (AML) monitoring, name matching for sanctions screening. The output is an alert. A trained analyst investigates, and a person with the right authority decides, including whether a suspicious activity report is filed.",
          "Two numbers shape the work. False positives swamp investigators when a threshold is too loose; false negatives let real problems through when it is too tight. There is always a trade-off, and it is a business and regulatory choice, not just a technical one. Models also drift: a pattern that worked last year may miss new behaviour.",
          "Model risk management matters. A model used in decisions needs documentation, validation by someone independent, monitoring and a clear owner. Generative AI adds risks: it may invent a rationale, leak confidential data, or produce a fluent explanation of a decision it did not actually make. Keep a human accountable, log what was used, and never let an AI be the sole basis for denying credit or accusing a customer.",
        ],
        "think",
      ),
      sort(
        "Who does what?",
        ["Model can flag", "Human must decide"],
        [
          ["Ranking transactions by unusual velocity for review", 0],
          ["Deciding whether to file a suspicious activity report", 1],
          ["Highlighting a name that closely matches a sanctions list entry", 0],
          ["Confirming the match is the same person and blocking the payment", 1],
          ["Clustering accounts with shared devices or addresses", 0],
          ["Closing a customer's account", 1],
        ],
        "Models surface candidates. Humans with authority and context investigate and decide.",
      ),
      quiz(
        "A fraud model's alert queue has grown so large that investigators clear alerts in seconds. What is the likely fix to consider?",
        [
          "Raise the threshold until the queue is small enough to clear, and review the misses next year",
          "Hire more investigators until the queue clears, and leave the model and its rules as they are",
          "Review thresholds and rules with the model owner and validation team, tracking both false positives and misses",
        ],
        2,
        "Tuning is done under model governance, with measured effects on both false positives and misses. Rubber-stamping alerts defeats the control.",
      ),
      compare(
        "Using a chatbot on a suspicious case",
        [
          "Risky",
          "Here is the customer's full name, SSN, account number and last 90 days of transactions. Is she laundering money?",
          "Based on the pattern, this looks like structuring. You should file a suspicious activity report immediately.",
        ],
        [
          "Safer",
          "Using an approved internal tool and a de-identified case summary (Customer A, 14 cash deposits of $9,000-$9,800 over 3 weeks, no stated business), draft a neutral list of facts and open questions for the investigator's case notes. Do not conclude whether it is illegal.",
          "Facts: 14 cash deposits between $9,000 and $9,800 across 3 weeks. Open questions: expected activity for this customer type, source of cash, prior alerts, related accounts. An investigator should assess and decide on escalation.",
        ],
        "The risky prompt sends identifiers to an unapproved place and asks for a legal conclusion. The safer one keeps data minimal, uses an approved tool and leaves the decision to the investigator.",
      ),
      makeover(
        "Rewrite this request so it is suitable for a model-risk review.",
        "Write something saying our credit scoring tool is validated and fine.",
        "Our credit scoring model has been thoroughly validated and performs well across all populations. No issues were identified.",
        "The rewrite asks for a validation documentation outline or template (purpose, data, performance metrics, limitations, monitoring plan, owner) rather than asserting results, and says the facts must be filled in from the real validation evidence, with limitations stated honestly.",
        "Ask for a template and structure to fill in with real evidence, not a finished claim.",
      ),
      cel("Risk Guardian", 40, "You treat alerts as leads and keep humans accountable."),
    ]),
    lesson("explaining-numbers-to-people", "Explaining numbers to people", 4, 10, [
      card(
        "The number is not the message",
        [
          "Finance work ends in a person: a portfolio manager, a CFO, a client, a credit committee. They want the answer first, the drivers next and the risks plainly stated. A good note says what changed, why, how sure you are, and what you need from them.",
          "AI is good at tightening your own draft, adapting tone for a different reader, turning a table into plain sentences and drafting an email. Give it your numbers and your reasoning, and ask it to explain. Do not ask it to generate the reasoning. If it adds a cause you did not give it, that is an invention, and an invented cause in a finance memo is a liability.",
          "Regulated communication has extra rules. Anything customer-facing about products or performance usually goes through compliance review; forward-looking statements need appropriate caveats; nothing you write should read as personal investment advice unless you are licensed and it is your role. A qualified professional signs off.",
        ],
        "think",
      ),
      compare(
        "Writing the quarter's variance note",
        [
          "AI invents the story",
          "Write a note on why our Q3 opex was over budget.",
          "Q3 opex exceeded budget primarily due to higher marketing spend from a successful product launch and unexpected inflation in cloud costs.",
        ],
        [
          "AI explains your facts",
          "Q3 opex was $4.82M vs budget $4.50M (+$0.32M, +7.1%). Drivers from the ledger: contractor spend +$0.19M (extended migration), cloud +$0.09M (new region), travel +$0.04M. Write a 4-sentence note for the CFO: answer first, then drivers, then what is recurring vs one-off. Use only these facts.",
          "Q3 opex was $0.32M (7.1%) over budget at $4.82M. Contractors (+$0.19M) and cloud (+$0.09M) drove most of it; travel added $0.04M. The migration overrun is one-off if it closes in Q4; the new cloud region is recurring. Please confirm the migration end date.",
        ],
        "In the first reply the AI made up the causes. In the second every cause came from the ledger, and the AI only did the writing and the judgment prompt.",
      ),
      sort(
        "Fit for an investor update?",
        ["Fine with review", "Needs a fix first"],
        [
          ["Plain-language summary of reported quarterly results with figures from the filing", 0],
          ["'We expect to double revenue next year' with no caveats", 1],
          ["Explanation of a covenant calculation using numbers you provided", 0],
          ["A cause for margin decline the AI guessed", 1],
          ["Tone adjustment of your own draft for a lay audience", 0],
          ["A line saying 'this stock is a safe buy'", 1],
        ],
        "Facts you supply, with review, are fine. Unsupported causes, uncaveated forecasts and recommendations are not.",
      ),
      makeover(
        "Rewrite this so AI turns your numbers into a clear note for a non-finance manager.",
        "Explain our cash flow to the sales director.",
        "Cash flow is the movement of money in and out of the business. Yours is generally healthy and trending up.",
        "The rewrite supplies the actual figures (operating cash flow, capex, change in working capital), names the audience and the one thing they need to decide, asks for answer-first plain language with no jargon, and says to use only the provided numbers and flag any needed assumption.",
        "Give the real figures, name the reader and their decision, and say 'use only these numbers'.",
      ),
      cel("Clear Communicator", 30, "You let AI polish the words while you own the facts."),
    ]),
  ],

  "ai-in-accounting": [
    lesson("close-reconcile-repeat", "Close, reconcile, repeat", 0, 10, [
      card(
        "The month-end close, and where AI helps",
        [
          "The close is a checklist: post accruals and prepaid amortisation, record depreciation, reconcile bank and subledgers to the general ledger, review the trial balance, investigate variances, then lock the period. Most of it is repetitive and rule-based, which is why teams automate it. The risk is that a wrong entry posted fast is still a wrong entry.",
          "AI helps in a few safe ways: drafting the close checklist and owners, writing the formula or script that compares the bank statement to the cash ledger, suggesting a journal entry explanation, and summarising unusual items for a reviewer. It should not post entries without a review step or approve its own work. Preparer and reviewer should be different people (segregation of duties), and an AI tool does not change that.",
          "Data care matters. Payroll, vendor banking details and customer data are sensitive. Use tools your firm has approved, strip identifiers where you can, and remember the books are evidence: you must be able to show who prepared what, from which source, and when.",
        ],
        "think",
      ),
      sort(
        "Close task: automate or keep manual review?",
        ["Good to automate or draft", "Needs a human check"],
        [
          ["Pulling the bank statement and ledger into one comparison sheet", 0],
          ["Approving a one-off $85,000 manual journal entry", 1],
          ["Drafting the standard recurring depreciation entry from the fixed-asset register", 0],
          ["Deciding whether a disputed receivable needs a reserve", 1],
          ["Creating the close checklist with owners and due dates", 0],
          ["Releasing the period lock", 1],
        ],
        "Mechanical gathering and drafting suit automation. Judgments, large manual entries and period locks need accountable review.",
      ),
      quiz(
        "A bank reconciliation shows the bank balance $1,240 lower than the book balance. A script suggests the difference is a single outstanding check of $1,240. What do you do?",
        [
          "Book an adjusting entry for $1,240 so the two balances agree, then move on to the next account",
          "Confirm the check is on the outstanding list, verify it clears after period end, then document it",
          "Ask the bank to correct its statement by $1,240 so that it matches the books before close",
        ],
        1,
        "An outstanding check is a timing difference, not an error to book. Verify it and document it; do not plug the gap.",
      ),
      compare(
        "Asking AI to help with a bank rec",
        [
          "Plug the gap",
          "My bank rec is off by $1,240. Fix it.",
          "Book an adjustment to miscellaneous expense for $1,240 and the reconciliation will balance.",
        ],
        [
          "Find the cause",
          "Bank balance $58,310, book balance $59,550, difference $1,240. Attached: outstanding checks list and deposits in transit (de-identified). Suggest the likely causes in order of what to test, and show how to confirm each one. Do not suggest posting a plug entry.",
          "Test in order: 1) a $1,240 check on the outstanding list that clears next month; 2) a deposit recorded twice; 3) a transposition (for example $620 x 2 or $1,420 vs $1,240); 4) bank fees not yet booked. Compare cleared items line by line to find the match.",
        ],
        "A plug entry hides the problem and breaks the audit trail. The strong prompt asks for a diagnosis path you can verify.",
      ),
      makeover(
        "Rewrite this so AI produces a month-end close checklist your team can use.",
        "Give me a close checklist.",
        "1. Close the books. 2. Review everything. 3. Run reports. 4. Done.",
        "The rewrite specifies the entity type and tools (for example a small company on a cloud ledger), asks for tasks grouped by area (cash, AR, AP, payroll, accruals, fixed assets, review), with owner role, due business day, supporting evidence to attach, and a reviewer sign-off column.",
        "Name the company type, ask for owner, due day, evidence and reviewer for each task.",
      ),
      cel("Close Captain", 30, "You speed up the close without skipping the review."),
    ]),
    lesson("matching-transactions-with-ai", "Matching transactions with AI", 1, 11, [
      card(
        "Matching: rules first, fuzzy second, human last",
        [
          "Reconciliation is matching two lists: bank lines to ledger entries, invoices to payments, vendor statements to AP. Exact matches are easy: same amount, same date, same reference. The hard cases are partial payments, batched deposits, fees netted out, and vendor names that differ ('AMZN MKTP US*2K4' versus 'Amazon').",
          "A practical pipeline has tiers. Tier 1 is deterministic rules (exact amount and reference). Tier 2 is fuzzy matching: date windows, amount tolerance, normalised vendor names; this is where AI or text-similarity helps. Tier 3 is a human review queue for anything uncertain. Every match should carry a confidence level and a reason, so a reviewer can see why it was proposed.",
          "Beware of the traps: a model can match two different transactions that happen to have the same amount, or force a match to make the totals tie. Never let unmatched items disappear. The unmatched list is your control, and its size and age tell you whether the process is working.",
        ],
        "think",
      ),
      sort(
        "Which tier?",
        ["Exact rule", "Fuzzy / AI suggestion", "Human review"],
        [
          ["Bank line $1,200.00, invoice INV-2214 for $1,200.00, same reference", 0],
          ["'STRIPE TRANSFER' $4,871.20 versus 12 invoices that sum to $5,000 less fees", 1],
          ["Two $500 payments to different vendors on the same day, with no references", 2],
          ["'AMZN MKTP' versus ledger vendor 'Amazon Business'", 1],
          ["A $9,400 receipt with no matching invoice", 2],
          ["Payment with remittance text 'PO 8831' and a ledger entry for PO 8831", 0],
        ],
        "Clear references go to rules. Plausible but inexact patterns go to fuzzy matching with a reason. Ambiguity and unexplained items go to a person.",
      ),
      compare(
        "Asking for a match logic",
        [
          "Black box",
          "Match these bank transactions to my invoices.",
          "Done! All 143 transactions matched to invoices. Everything reconciles.",
        ],
        [
          "Explainable",
          "Here are two CSV extracts (de-identified): bank lines and open invoices, with columns date, amount, reference, name. Suggest matches in three tiers: exact reference and amount; amount within $0.50 and date within 5 days with a normalised name; everything else as unmatched. For each match give a confidence and the rule used. Show the unmatched list and its total.",
          "Tier 1: 98 exact matches. Tier 2: 31 proposed with reasons, for example 'amount equal, name similar, 2-day gap, confidence medium'. Unmatched: 14 lines totalling $18,240.50, listed below for review. I did not force any match.",
        ],
        "'All matched' is a warning sign. The useful output shows its rule, its confidence and its leftovers.",
      ),
      quiz(
        "A matching tool proposes pairing a $2,500 receipt with a $2,500 invoice from a different customer because the amounts are equal. What is the best control?",
        [
          "Accept it when the dates are within a week of each other, since equal amounts and close dates rarely coincide",
          "Accept it only above $1,000, since larger equal amounts are less likely to be a coincidence",
          "Require a second matching field such as reference or customer, and send amount-only matches to review",
        ],
        2,
        "Amount alone is weak evidence. Requiring a second identifier and a review step prevents false matches that mis-state receivables.",
      ),
      makeover(
        "Rewrite this to get a Python or Excel approach for matching, with proper controls.",
        "Write code to match transactions.",
        "import pandas as pd\ndf = pd.merge(bank, ledger, on='amount')\nprint('all matched')",
        "The rewrite specifies the input columns and file types, requires tiered logic (exact first, then tolerance and date window), asks that unmatched items are output to a separate sheet with counts and totals, that every match records its rule, and that no data is dropped silently.",
        "Specify columns, the tiers, an unmatched output and a record of which rule matched each pair.",
      ),
      cel("Match Maker", 35, "You let AI propose matches and keep the leftovers visible."),
    ]),
    lesson("variance-explanations-that-hold-up", "Variance explanations that hold up", 2, 11, [
      card(
        "A variance is a question, not an answer",
        [
          "Variance analysis compares actual to budget, forecast or prior period, then explains the difference. Price-volume-mix is a standard split: how much came from selling more or fewer units, from a different average price, and from a change in product mix. Good commentary says how big, why, whether it will repeat, and who is acting on it.",
          "AI is excellent at turning a variance table into readable commentary, and at proposing questions to ask the budget owner. It is dangerous when it supplies the 'why' itself. If the ledger shows travel +$40K, the AI does not know whether that was a customer event, a coding error or an accrual reversal. A made-up reason in a management report can drive a wrong decision.",
          "A sound habit: you provide the numbers and the verified drivers; the AI drafts; you check every number against the report; and any cause you could not confirm is written as 'to be confirmed with the owner'. Materiality thresholds (for example, explain items over 5% and $10K) keep the effort where it matters.",
        ],
        "think",
      ),
      quiz(
        "Revenue is $20K over budget. Units sold were 5% below plan, but average price rose. Which statement best describes the variance?",
        [
          "A volume-driven favourable variance partly offset by an unfavourable price variance",
          "A price-driven favourable variance partly offset by an unfavourable volume variance",
          "A favourable variance that cannot be explained without the unit-level sales data",
        ],
        1,
        "Price-volume analysis separates the effects: fewer units hurt, higher price more than compensated. The split is arithmetic you can check.",
      ),
      compare(
        "Writing variance commentary",
        [
          "AI guesses causes",
          "Explain why marketing spend was over budget by $62K.",
          "Marketing spend was over budget due to increased digital advertising and a larger-than-planned trade show presence, reflecting strong demand.",
        ],
        [
          "AI uses your facts",
          "Marketing spend $412K vs budget $350K (+$62K, +17.7%). From the ledger: paid search +$38K (campaign extended per marketing director email 14 Oct), agency fees +$16K (invoice for September posted in October), events +$8K (unknown reason). Draft commentary for the finance review. State clearly which drivers are confirmed and which are not. Do not invent reasons.",
          "Marketing was $62K (17.7%) over budget. Confirmed: paid search +$38K from an approved extension; agency fees +$16K, a timing item since the September invoice posted in October. To confirm with the owner: events +$8K. Recurring impact: none expected from the timing item.",
        ],
        "The first sounds smooth and is fiction. The second separates what is known from what must be asked, which is what a reviewer needs.",
      ),
      sort(
        "Does this explanation hold up?",
        ["Holds up", "Needs evidence"],
        [
          ["Agency fees +$16K because September invoice posted in October (invoice attached)", 0],
          ["Costs rose due to general inflation", 1],
          ["Revenue +$20K: price +$31K, volume -$11K (calculation in tab 3)", 0],
          ["Variance was caused by market conditions", 1],
          ["Accrual reversed twice in error, corrected by JE-0412", 0],
          ["Probably a timing issue", 1],
        ],
        "A good explanation has a number, a source and a reference. 'Inflation' or 'market conditions' without evidence is not a finding.",
      ),
      makeover(
        "Rewrite this so the AI drafts commentary you can safely send to a department head.",
        "Write the variance commentary for the P&L.",
        "Overall the P&L performed well, with strong revenue growth and manageable cost increases across most departments.",
        "The rewrite provides actual figures for the lines in question (actual, budget, variance in dollars and percent), the confirmed drivers, a materiality threshold, asks the AI to list drivers it was not given as 'to be confirmed', and forbids inventing causes.",
        "Give numbers and confirmed drivers, set a threshold, and say to mark unknowns 'to be confirmed'.",
      ),
      cel("Variance Voice", 35, "Your commentary names what you know and what you still need to ask."),
    ]),
    lesson("audit-trails-and-review", "Audit trails and review", 3, 11, [
      card(
        "If it is not documented, it did not happen",
        [
          "An audit trail answers: who did this, from what source, when, and who approved it? Journal entries should have support (invoice, contract, calculation), a preparer and a reviewer, and the evidence should be retrievable months later. Auditors sample entries and ask for that support; they also test controls, such as whether the same person can create and approve a payment.",
          "AI use must fit inside this. If an AI tool drafted a reconciliation, a workpaper should say what it was given, what it produced, who reviewed it and how. Prompts and outputs that influence a posted number are part of the record. Tools that cannot be explained or reproduced are hard to defend in an audit, so a team may be limited to approved tools with logging.",
          "For auditors, AI can help with population analysis: scanning all journal entries for patterns such as round numbers, weekend postings, entries just below an approval limit, or unusual preparer-account combinations. These are flags for follow-up, not conclusions. Professional scepticism stays with the auditor, and so does the opinion.",
        ],
        "think",
      ),
      sort(
        "Journal entry red flag or normal?",
        ["Worth a look", "Probably routine"],
        [
          ["Manual entry for $49,900 when the approval limit is $50,000", 0],
          ["Monthly depreciation entry posted on business day 3, same amount as last month", 1],
          ["Revenue entry posted at 11:40 pm on the last day of the quarter by a user who rarely posts", 0],
          ["Standard rent accrual with the lease attached", 1],
          ["Round-number $100,000 entry to 'miscellaneous' with no description", 0],
          ["Payroll journal imported from the payroll system with a batch ID", 1],
        ],
        "Entries near thresholds, unusual timing, vague descriptions and round numbers merit follow-up. Recurring, supported system entries usually do not.",
      ),
      quiz(
        "An AI tool flags 40 journal entries as unusual. What is the right use of that list?",
        [
          "Sample five from the list, and if those five check out, clear the remaining entries on that basis",
          "Reverse any entry the tool flags with high confidence, and ask for support only on the borderline ones",
          "Use it to prioritise which entries to inspect and get support for, then conclude on the evidence",
        ],
        2,
        "A flag is a lead. You examine the support and decide. Reversing without evidence is as wrong as ignoring the signal.",
      ),
      compare(
        "Documenting AI help in a workpaper",
        [
          "No record",
          "(Pastes AI-written reconciliation summary into the workpaper with no note.)",
          "The reconciliation was reviewed and found to be accurate. No exceptions noted.",
        ],
        [
          "Traceable",
          "Draft a workpaper note for a bank reconciliation prepared with an approved AI assistant. Include fields for: sources used (file names, dates), what the AI was asked to do, what I verified manually, exceptions and their follow-up, preparer, reviewer and dates. Leave the facts blank for me to fill in.",
          "Purpose / Sources (file, extract date) / AI-assisted steps (matching proposals) / Manual verification performed / Exceptions and resolution / Preparer, date / Reviewer, date. [Fields left blank for completion.]",
        ],
        "The strong version creates a record a reviewer or auditor can follow, with the human verification explicit, and does not pre-write conclusions.",
      ),
      makeover(
        "Rewrite this so AI helps you design a journal-entry testing approach for an audit.",
        "Find the fraud in our journal entries.",
        "I analysed your entries and found several that look fraudulent. You should investigate these people.",
        "The rewrite asks for a set of analytical criteria to test (for example round amounts, entries near approval limits, posting at unusual times, manual entries to revenue, unusual account pairings), with how to run each in Excel, SQL or Python, and states that results are leads for follow-up with support, not conclusions about people.",
        "Ask for test criteria and how to run them, and frame results as leads to follow up.",
      ),
      cel("Trail Keeper", 35, "You can show who did what, from what, and who checked it."),
    ]),
    lesson("what-stays-with-the-accountant", "What stays with the accountant", 4, 10, [
      card(
        "Judgment, ethics and signature",
        [
          "Accounting standards are principles applied to facts. Is revenue recognised now or over time? Is a receivable collectible? Is a lease a finance lease? Is a loss probable enough to book? These calls need context, such as contract terms, management intent and the client's history, and they have consequences. Professional codes expect integrity, objectivity and confidentiality.",
          "AI can summarise a standard's structure, draft a first-pass memo outline, or list questions to ask. It can also be wrong about the current text of a standard, mix up frameworks (US GAAP versus IFRS), or invent a paragraph reference. The accountant checks the actual standard and applies it to the actual contract, and the memo carries a human name.",
          "Tax and attest work are regulated. Filing positions, audit opinions and certifications must be made by qualified, licensed professionals who accept responsibility. Client data stays confidential: do not paste client financial statements, tax IDs or bank details into tools that are not approved. When unsure, ask a senior colleague, not a chatbot.",
        ],
        "think",
      ),
      sort(
        "AI assist, or accountant's call?",
        ["AI can assist", "Accountant's call"],
        [
          ["Outlining the five-step revenue recognition model in plain language for a trainee", 0],
          ["Concluding whether a specific contract has one performance obligation or two", 1],
          ["Drafting a list of questions for a client about their lease terms", 0],
          ["Signing the audit opinion or tax return", 1],
          ["Setting the allowance for doubtful accounts", 1],
          ["Formatting a memo template with headings", 0],
        ],
        "AI can structure and draft. Conclusions that depend on facts, standards and professional responsibility belong to the accountant.",
      ),
      quiz(
        "An AI memo cites 'paragraph 606-10-25-19' for a specific treatment. What should you do?",
        [
          "Ask the AI to quote the paragraph's text, and use the memo if the quote reads sensibly",
          "Check that the number format matches how ASC paragraphs are written, and keep it if it does",
          "Look up the paragraph in the actual codification and check that it says what the memo claims",
        ],
        2,
        "Models can produce authentic-looking but wrong references. Verify any citation in the standard itself.",
      ),
      compare(
        "Using AI on a judgment call",
        [
          "Outsourced judgment",
          "A customer signed a 3-year software deal with implementation services. Should we recognise revenue upfront?",
          "Yes, recognise the full contract value upfront when the contract is signed.",
        ],
        [
          "AI as a thinking partner",
          "I am drafting a memo on a 3-year software contract with implementation services (US GAAP). Give me a list of questions to answer from the contract to decide on performance obligations and timing: distinct goods or services, customisation, termination rights, payment terms. Do not conclude the accounting treatment.",
          "Questions: Can the customer benefit from implementation separately? Is the software significantly customised? What does the contract say about acceptance and termination? How are payments scheduled? Is there variable consideration? A conclusion depends on those facts and the standard text, so review with the engagement lead.",
        ],
        "The first reply confidently gives a wrong, unqualified rule. The second sharpens the accountant's analysis and leaves the conclusion to them.",
      ),
      chat(
        "Ask the AI for help drafting a client-ready explanation of a variance or reconciliation item. Give it your own made-up numbers and make it clear which facts are confirmed.",
        "The learner's message includes specific numbers and at least one confirmed driver, tells the AI to use only the supplied facts, and asks it to label anything unconfirmed rather than invent a cause. It should not ask the AI to make a professional judgment.",
        "e.g. Rent expense was $18,400 vs $17,200 budget. Confirmed: lease escalation of $1,200 effective 1 May...",
        "Include the figures, say which drivers are confirmed, and tell the AI not to invent causes.",
      ),
      cel("Professional Judgment", 40, "You use AI to prepare, and you keep the call, the check and the signature."),
    ]),
  ],
};
