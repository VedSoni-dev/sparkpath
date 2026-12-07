import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, trace, cel, lesson } from "./_helpers";

export const FIELD_4: Record<string, Lesson[]> = {
  "ai-in-consulting": [
    lesson("framing-the-problem", "Framing the problem", 0, 10, [
      card(
        "A good question is half the engagement",
        [
          "Consulting starts with a sharp problem statement: who decides, what decision, by when, and what would count as success. \"Improve profitability\" is a theme. \"Should the regional retailer close its 12 lowest-margin stores before the lease renewals in Q3?\" is a problem you can work on.",
          "AI is useful here as a sparring partner. It can propose an issue tree (a MECE breakdown, meaning branches that do not overlap and together cover the whole), list hypotheses, and play the skeptical client. It cannot know the client's politics, data quality or what the CEO already tried and hated.",
          "The habit to build: write your own first-pass framing, then ask AI to attack it. Start from the answer you suspect (a hypothesis-driven approach), and ask what evidence would prove you wrong.",
        ],
        "think",
      ),
      compare(
        "Asking AI to frame a client problem",
        [
          "Weak",
          "Give me an issue tree for helping a retailer make more money.",
          "Sure. Revenue: increase traffic, conversion, basket size. Costs: reduce COGS, labor, rent. Other: expand online, improve marketing. (Generic, overlapping branches, no decision, no client context.)",
        ],
        [
          "Strong",
          "Context: regional grocery chain, 48 stores, EBITDA margin fell from 6.1% to 4.3% in two years (client-reported). Decision: board must decide in 8 weeks whether to close or fix its weakest stores. Draft a MECE issue tree for 'why did margin fall' with 3-4 top branches, state one hypothesis per branch, and name the data that would confirm or kill each. Flag anything you are assuming.",
          "Branches: (1) Gross margin: mix shift, supplier cost, shrink. (2) Store labor productivity. (3) Occupancy and fixed cost deleverage as traffic fell. (4) Corporate overhead growth. Hypothesis 1: shrink and promo depth rose; confirm with category margin by month. Hypothesis 3: only stores with traffic down >8% lost margin; confirm with store P&L cut by traffic change. Assumptions flagged: margin fall is broad, not concentrated in a few stores.",
        ],
        "Give AI the decision, the numbers you have and the format you want. Ask it to flag assumptions, then test them yourself.",
      ),
      sort(
        "Who does this framing work: you, AI, or both?",
        ["You decide", "AI drafts, you check"],
        [
          ["What the client's real decision and deadline are", 0],
          ["A first-pass MECE issue tree to react to", 1],
          ["A list of hypotheses per branch with the data to test them", 1],
          ["Which stakeholders will resist and why", 0],
          ["Likely objections a skeptical CFO would raise", 1],
          ["What is in scope given the budget and the partner's view", 0],
        ],
        "AI is fast at generating structure and objections. Scope, politics and the real decision come from conversations only you have had.",
      ),
      makeover(
        "Rewrite this prompt so AI helps you stress-test a hypothesis for a client engagement.",
        "Is it a good idea for my client to enter the Southeast Asia market?",
        "Yes, Southeast Asia is a fast-growing region with a large young population, and many companies have found success there. You should consider local partnerships and regulatory differences.",
        "The rewrite states the client and its situation, the specific decision, the hypothesis to test, asks for the strongest arguments against it plus what evidence would change the answer, and requests assumptions be flagged.",
        "Add: who the client is, the decision, your hypothesis, 'argue against it', and 'what data would change your mind'.",
      ),
      quiz(
        "AI gives you a tidy issue tree with five branches. What is the best first check?",
        [
          "Whether each branch has enough published data behind it to fill a slide in the final deck",
          "Whether the branches overlap or leave gaps, and whether each ties to the client's decision",
          "Whether the branches are in the order the client will want to hear them in the readout",
        ],
        1,
        "Structure only helps if it is mutually exclusive, collectively exhaustive and pointed at the decision. Polish proves nothing.",
      ),
      cel("Sharp Framer", 30, "You start from the decision, and use AI to attack your own thinking."),
    ]),
    lesson("desk-research-and-synthesis", "Desk research and synthesis", 1, 11, [
      card(
        "Faster reading is not the same as better knowing",
        [
          "Desk research means getting up to speed from public and licensed sources: industry reports, annual filings, trade press, expert-call transcripts, the client's own documents. AI can read a 90-page report and give you a structured summary in a minute.",
          "The risks are specific. AI can summarize things the document never said, blend two sources, or give a number with no origin. A summary also hides the passages that did not fit the story, and those are often the interesting ones.",
          "A safe workflow: give the AI the actual documents rather than asking from memory, ask for claims with page references or short quotes, then spot-check the quotes against the source. Treat anything it states without a source as a lead, not a finding.",
        ],
        "think",
      ),
      trace(
        "Synthesizing five sources for a market-entry briefing",
        [
          ["user", "I attached 5 reports on the cold-chain logistics market. Summarize market size and growth, with the page for each claim."],
          ["think", "Sources disagree on scope: two cover 'cold chain', one 'temperature-controlled logistics', two include warehousing. I should not average them."],
          ["call", "extract_claims(docs=[R1..R5], fields=[market_size, growth, scope_definition], require_quote=true)"],
          ["result", "R1 p.12 size 'USD 12bn, 2023' (scope: transport only). R3 p.7 size 'USD 31bn' (scope: transport + warehousing). R5 p.4 growth 'CAGR 7-9%' with no base year given."],
          ["guard", "R5 growth has no base year and no method. Flagged as unverified; not used in headline range.", "The AI marked a claim it cannot support instead of smoothing it over."],
          ["human", "You open R3 p.7 and confirm the 31bn includes warehousing, so it is not comparable to R1.", "Spot-checking a quote against the page is the step that makes the summary trustworthy."],
          ["final", "Market size is USD 12bn (transport only, R1) to 31bn (incl. warehousing, R3). Different scopes, so they are not interchangeable. Growth range is unverified pending a source with a stated base year."],
        ],
        {
          at: 5,
          question: "The AI returned the quote and page for each claim. What should you do before it goes in a client slide?",
          options: [
            "Nothing: quotes with page numbers are already verified",
            "Open the source page and confirm the quote and its scope",
            "Ask the AI if it is sure",
          ],
          answer: 1,
          explain: "Quote and page make checking quick, not unnecessary. Models can paraphrase wrongly or mismatch scope. A person confirms against the original.",
        },
      ),
      quiz(
        "You ask AI for the 'top 5 competitors and their revenue' without attaching anything. What is the risk?",
        [
          "It will give figures that are correct but a year old, so a footnote with the date is the only fix",
          "It may return plausible names and revenue figures that are outdated or invented, with no source to check",
          "It will refuse to give figures, since it has no documents and cannot know the competitors",
        ],
        1,
        "Without sources in front of it, a model can produce confident but unfounded figures. Use a research tool with cited sources, or supply the filings yourself.",
      ),
      makeover(
        "Rewrite this prompt so AI summarizes a long industry report in a way you can verify.",
        "Summarize this report.",
        "The report discusses trends in the industry, including growth, technology and regulation. Key players are investing heavily. The outlook is positive overall.",
        "The rewrite says who the summary is for and what question it answers, asks for claims with page numbers or short direct quotes, asks it to separate what the report states from its own inference, and to list what the report does NOT cover or where sources disagree.",
        "Name the question, demand page-referenced quotes, separate 'stated' from 'inferred', and ask for gaps.",
      ),
      sort(
        "Source reliability: how would you treat each?",
        ["Use after checking", "Treat as a lead only"],
        [
          ["A figure from an annual report, with the page number", 0],
          ["A statistic the AI gave with no source", 1],
          ["A quote from an expert-call transcript you were given", 0],
          ["A 'typical industry margin' the AI stated from memory", 1],
          ["A market size from a named report, scope and year stated", 0],
          ["A competitor list the AI wrote without sources", 1],
        ],
        "Anything traceable to a document you can open can be checked and used. Anything the AI says from memory is a lead for you to confirm.",
      ),
      cel("Source Hound", 30, "You read faster with AI and still trust only what you can trace."),
    ]),
    lesson("slides-that-make-one-point", "Slides that make one point", 2, 10, [
      card(
        "The title is the message",
        [
          "A good consulting slide makes one point, and the headline states it as a full sentence: \"Three of five regions drive 80% of the margin decline,\" not \"Margin analysis.\" The body is the evidence for that sentence and nothing else. This is the action title, and the storyline is what you get when you read only the titles in order.",
          "AI is strong at drafting the storyline from your findings, tightening a wordy headline, suggesting a chart type, and turning a messy table into a clean takeaway. It is weak at deciding which finding matters to this client, and at refusing to make a chart say more than the data does.",
          "Keep control of the story. Write the one sentence you want the executive to remember, then let AI help you build and trim the slide around it.",
        ],
        "think",
      ),
      compare(
        "Turning findings into a slide headline",
        [
          "Weak",
          "Make a slide about our margin findings.",
          "Slide title: Margin Analysis. Bullets: Margins have been under pressure; Several factors contribute; Regions differ; Recommendations to follow. (Four bullets, no point, no numbers.)",
        ],
        [
          "Strong",
          "Audience: client CFO, 5 minutes. Findings: margin fell 1.8 pts; 3 of 5 regions explain 80% of the decline; the cause is labor cost, not pricing. Write one action title (max 15 words) that states the so-what, 3 supporting points with the numbers I gave, and suggest one chart. Use only my numbers.",
          "Title: Labor cost in three regions, not pricing, explains 80% of the 1.8-point margin decline. Support: (1) Three of five regions account for 80% of the fall. (2) Price realization held flat. (3) Labor cost per hour rose faster than output in those regions. Chart: a waterfall of margin change by region with labor highlighted.",
        ],
        "State the audience, your findings and the point you want made. Tell the AI to use only your numbers.",
      ),
      quiz(
        "Which slide title follows the one-point rule?",
        [
          "Q3 margin improved, driven by operational efficiency and cost discipline across plants",
          "Margin, volume and overtime at our four plants in Q3, with a comparison to Q2",
          "Q3 margin recovered 0.9 points because two plants cut overtime",
        ],
        2,
        "The best title is a full sentence with the conclusion and the reason. Topic labels make the reader do the work, and a vague verb like 'improved' hides the size and the cause.",
      ),
      makeover(
        "Rewrite this prompt so AI helps you build a one-point slide from your findings.",
        "Make my findings into a good slide.",
        "Here is a slide with the heading 'Key Findings' and a bulleted list of eight items covering revenue, costs, customers and risks, with a stock photo suggestion.",
        "The rewrite gives the audience and time limit, supplies the actual findings, states the one message to land, asks for an action title, limits supporting points to 3, asks for a chart suggestion, and instructs the AI not to add facts beyond those supplied.",
        "Give audience, the findings, the single message, and say 'use only these facts'.",
      ),
      sort(
        "Chart choice: match the message to the chart",
        ["Bar chart", "Waterfall", "Line chart"],
        [
          ["Revenue by region this year, ranked", 0],
          ["How margin moved from 18% to 14% by driver", 1],
          ["Weekly orders over the last 18 months", 2],
          ["Customer count by segment", 0],
          ["Bridge from last year's profit to this year's", 1],
          ["Churn rate month by month", 2],
        ],
        "Bars compare categories, waterfalls explain a change in pieces, and lines show movement over time.",
      ),
      cel("One-Point Maker", 30, "Your slides say one thing, and your titles tell the whole story."),
    ]),
    lesson("checking-numbers-and-sources", "Checking numbers and sources", 3, 11, [
      card(
        "AI is fluent, not accurate",
        [
          "In consulting a single wrong number can sink credibility with a client in one meeting. AI can make arithmetic slips, mix up units (millions vs billions), blend years, and cite a source that does not exist or does not say that. Its confidence tells you nothing about whether it is right.",
          "Build a verification habit. Recompute key numbers yourself or in a spreadsheet. Ask the AI to show its calculation, then check each step. Trace every figure on a slide back to a source and a date. Sanity-check magnitudes: does a 40% growth rate in a mature industry make sense?",
          "Good teams keep a source log: for each number, where it came from, the page, the date, and who checked it. AI can help draft that log, but a person signs it off.",
        ],
        "think",
      ),
      trace(
        "A market-size estimate, checked step by step",
        [
          ["user", "Estimate the number of UK dental practices that could buy our scheduling software. Show your working."],
          ["think", "A bottom-up estimate: practices x share that fit the target segment x adoption potential. I should state each input and its source or label it an assumption."],
          ["call", "calc: practices = 10000 (assumption, unverified); private-heavy share = 60%; target = 10000 x 0.60"],
          ["result", "Target practices = 6,000."],
          ["guard", "Input 'practices = 10000' has no source. Marked ASSUMPTION; range 8,000-12,000 recommended until verified.", "The model flags its own unsourced input instead of burying it."],
          ["human", "You look up the regulator's register and professional body figures, find a number, and replace the assumption.", "A person supplies the real source."],
          ["final", "Estimate stands at 6,000 +/- the verified practice count x 60%. Share 60% is still an assumption: test it with 3 expert calls."],
        ],
        {
          at: 4,
          question: "The AI used '10000 practices' without a source. What is the right move?",
          options: [
            "Keep it, since round numbers are usually close",
            "Mark it as an assumption and replace it with a sourced figure before it reaches the client",
            "Delete the estimate and skip sizing the market",
          ],
          answer: 1,
          explain: "Unsourced inputs are not forbidden, but they must be labelled and replaced or ranged. A clean-looking total built on a guess is the classic trap.",
        },
      ),
      sort(
        "What to check, and how?",
        ["Recompute yourself", "Trace to a source", "Sanity-check the size"],
        [
          ["Total of a column AI added up in prose", 0],
          ["A 'CAGR of 9%' quoted in a summary", 1],
          ["A 300% growth claim for a mature industry", 2],
          ["A percentage that AI derived from two other numbers", 0],
          ["A quote attributed to a named report", 1],
          ["Revenue per employee that looks 10x peers", 2],
        ],
        "Recompute anything derived, trace anything quoted, and stop and think when a magnitude looks off.",
      ),
      quiz(
        "AI cites 'Industry Outlook 2024, p. 18' for a statistic. You cannot find that report. What does that mean?",
        [
          "The report probably exists under a slightly different title, so use the statistic and fix the citation later",
          "The citation may be fabricated; do not use the statistic until you find a real source",
          "The statistic is probably real even if the citation is off, so keep it and cite the report generally",
        ],
        1,
        "Models can produce realistic-looking citations for sources that do not exist. If you cannot open it, you cannot rely on it.",
      ),
      chat(
        "Ask the AI to help you build a source-checking routine for a slide deck.",
        "The learner's message asks for a concrete verification routine, such as a source log or checklist, for numbers in a client deck, and mentions at least one of: recomputing numbers, tracing to sources and dates, or flagging assumptions.",
        "e.g. I have a 20-slide client deck with market size, growth and cost figures. What checks should I run before it goes out?",
        "Mention the deck, the kinds of numbers, and ask for a routine with steps and a source log.",
      ),
      cel("Number Skeptic", 35, "You verify first, and you can say where every number came from."),
    ]),
    lesson("client-data-and-confidentiality", "Client data and confidentiality", 4, 10, [
      card(
        "The data is not yours to paste",
        [
          "Client data, internal documents and interview notes are covered by confidentiality clauses in the engagement letter and often by an NDA. Pasting them into a public AI tool can breach those obligations, and may mean the information is stored or used in ways the client never agreed to.",
          "Know your firm's AI policy before you start, and the client's. Approved tools usually have terms about data retention and training. If you are unsure, ask. Often the safe options are: an enterprise tool your firm approved, anonymizing the data first, or working from public information only.",
          "Think about three things: what is in the data (personal data, trade secrets, deal information that could move a share price), who owns it, and whether the tool you are about to use is approved for it. Also remember that your own prompts and files become part of your work record.",
        ],
        "think",
      ),
      sort(
        "Can this go into an AI tool?",
        ["Probably fine", "Ask or anonymize first", "Do not paste"],
        [
          ["A public annual report from the client's competitor", 0],
          ["The client's customer list with names and emails", 2],
          ["Your own meeting agenda with no client details", 0],
          ["A client sales table with real store names, using an approved enterprise tool", 1],
          ["Unannounced merger details from the deal team", 2],
          ["An anonymized spreadsheet with store names replaced by Store A, B, C", 1],
        ],
        "Public information is low risk. Client confidential and personal data need approval or anonymizing. Deal-sensitive information stays out of AI tools unless the engagement explicitly allows it.",
      ),
      compare(
        "Asking for help with a client's data",
        [
          "Weak",
          "Here is our client Northfield Foods' full customer list with names, emails and spend. Find the best segments. (pastes 4,000 rows into a free public chatbot)",
          "Segments: high spenders, frequent buyers, lapsed customers. (The data has now left the firm's approved environment.)",
        ],
        [
          "Strong",
          "Using the firm-approved tool and a copy where names and emails are removed and replaced with IDs: find 3-4 customer segments by spend and frequency, state the rule for each segment, and note any limits of the data.",
          "Segment A: top 10% by spend, 6+ orders/year. Segment B: 3-5 orders, mid spend. Segment C: lapsed 12+ months. Segment D: single purchase. Limits: no tenure data; segments are descriptive, not causal. (No personal data was shared.)",
        ],
        "Strip identifiers, use approved tools, and ask the AI to describe the data's limits.",
      ),
      makeover(
        "Rewrite this request so you get help without exposing the client.",
        "Here is Brightline Energy's confidential board memo about the planned acquisition. Summarize the risks for me.",
        "Summary of the memo: The acquisition of the target for an unspecified price carries regulatory, integration and financing risks, according to the text provided.",
        "The rewrite avoids pasting the confidential memo or names, uses a generic description or anonymized version, mentions using an approved tool or checking the firm policy, and asks for a general risk framework rather than a summary of the actual document.",
        "Remove names and details, ask for a general framework, and mention policy or approved tools.",
      ),
      quiz(
        "A client's NDA is silent on AI tools. What is the safest approach?",
        [
          "Use the firm's approved tools on client data, since silence means the firm's normal policy applies",
          "Use AI on the non-sensitive parts of the client data only and keep a note of what you used",
          "Ask the engagement manager or legal, and use anonymized or public data in the meantime",
        ],
        2,
        "Silence is not permission, and even a firm-approved tool is a third party. Check with your manager or legal, and avoid confidential data until you get an answer.",
      ),
      cel("Trusted Advisor", 35, "You keep client information safe, so clients keep trusting you."),
    ]),
  ],
  "ai-in-product-management": [
    lesson("from-feedback-pile-to-themes", "From feedback pile to themes", 0, 10, [
      card(
        "Hundreds of comments, a handful of themes",
        [
          "A product manager's inbox fills with support tickets, app-store reviews, sales call notes, survey answers and interview transcripts. Reading all of it is slow, and skimming creates bias: the loudest or most recent comment wins.",
          "AI is good at first-pass clustering: group comments into themes, count how often each appears, and pull representative quotes. The count matters, because \"some users want X\" and \"41 of 300 comments mention X\" lead to different decisions.",
          "AI is poor at knowing what matters. A theme with few comments might come from your biggest customers or a safety issue. Always keep the source text and check themes against a sample you read yourself. Also strip personal details before pasting feedback anywhere.",
        ],
        "think",
      ),
      compare(
        "Clustering support tickets",
        [
          "Weak",
          "Summarize these customer comments.",
          "Customers have a range of opinions. Some like the app, some report issues with performance and the interface. Overall feedback is mixed. (No counts, no quotes, nothing to act on.)",
        ],
        [
          "Strong",
          "Here are 120 support tickets (names removed), each with an ID. Group them into 5-8 themes. For each theme give: a name, the number of tickets, 2 short verbatim quotes with IDs, and the segment most affected if visible. Put anything that does not fit in 'Other' rather than forcing it.",
          "1. Export fails on large files (23 tickets). Quotes: 'Export times out at 5k rows' (T-14), 'Spinner forever' (T-88). Mostly paid accounts. 2. Confusing permissions (17 tickets)... Other: 9 tickets that fit no theme.",
        ],
        "Ask for counts, verbatim quotes with IDs and an 'Other' bucket. Then check a sample against the originals.",
      ),
      sort(
        "Theme-finding: who does what?",
        ["AI is good at this", "You must do this"],
        [
          ["Group 300 reviews into draft themes", 0],
          ["Decide which theme is strategically important", 1],
          ["Pull quotes that illustrate each theme", 0],
          ["Notice that three tickets came from your largest customer", 1],
          ["Count how many tickets mention each theme", 0],
          ["Read a random sample to see if themes are right", 1],
        ],
        "AI does the sorting and counting at speed. Judging importance and checking its work stays with the PM.",
      ),
      makeover(
        "Rewrite this prompt to get useful, checkable themes from a survey export.",
        "What do users want?",
        "Users want a better experience, more features and improved performance. They also value good support and want the product to be easier to use.",
        "The rewrite supplies the data, asks for a set number of themes with counts, verbatim quotes with IDs, a place for items that fit none, and mentions removing or not including personal data.",
        "Ask for counts, quotes with IDs, an 'Other' bucket, and say names are removed.",
      ),
      quiz(
        "AI says 'onboarding is confusing' is the top theme with 45 of 300 comments. What should you do next?",
        [
          "Ask the AI for the 45 comments word for word and, if they match the theme, start the redesign",
          "Treat 15 percent as too small to act on, and wait for the next batch of comments",
          "Read a sample of the 45 and of the unlabelled ones, and check which users said it",
        ],
        2,
        "Themes are hypotheses. Check the quotes, check who said it (new users, enterprise, churned?), and only then decide.",
      ),
      cel("Signal Spotter", 30, "You turn a feedback pile into themes, then check the themes."),
    ]),
    lesson("writing-specs-with-ai", "Writing specs with AI", 1, 11, [
      card(
        "A spec is a decision document",
        [
          "A product requirements document (PRD) or spec explains the problem, who has it, what success looks like, what is in and out of scope, and the edge cases engineering must handle. Its job is to align people, not to be long.",
          "AI can draft a PRD structure, turn rough notes into user stories with acceptance criteria, list edge cases you forgot, and rewrite for different audiences. The risk is a spec that reads well but is hollow: confident wording, invented requirements, and metrics nobody agreed on.",
          "Feed it real inputs: the problem statement, the user research, the constraints. Then read like an engineer and ask: is every requirement testable, and did the AI add anything we did not decide?",
        ],
        "think",
      ),
      compare(
        "Drafting user stories with acceptance criteria",
        [
          "Weak",
          "Write a PRD for a notifications feature.",
          "Overview: Notifications keep users engaged. Goals: increase engagement. Requirements: send notifications, allow settings, track analytics, improve retention by 30%. (The 30% was invented.)",
        ],
        [
          "Strong",
          "Problem: users miss invoice approvals and they sit for 4 days on average (our data). Users: finance approvers on web. Write 4 user stories for 'approval reminders' with Given/When/Then acceptance criteria. Out of scope: mobile push. List open questions instead of guessing. Do not invent metrics.",
          "Story 1: As an approver, I get an email reminder 24h after an invoice is assigned. Given an invoice pending > 24h, when the reminder job runs, then one email is sent, no duplicates. ... Open questions: Who sets the reminder interval? Should reminders stop on weekends?",
        ],
        "Give the real problem and data, set scope, ask for testable criteria, and demand open questions instead of invented facts.",
      ),
      quiz(
        "Which acceptance criterion is testable?",
        [
          "The page loads fast enough that approvers do not complain about waiting when they open large lists",
          "The page shows the first 50 invoices quickly, and approvers can find the one they need easily",
          "Given 1,000 invoices, the page shows the first 50 in under 2 seconds on the standard test device",
        ],
        2,
        "A testable criterion has a condition, a measurable outcome and a threshold. Vague adjectives cannot be tested.",
      ),
      makeover(
        "Rewrite this prompt so AI turns your meeting notes into a useful draft spec.",
        "Turn my notes into a PRD.",
        "Product Requirements Document. Vision: build the best product. Success Metrics: 25% increase in adoption, 40% reduction in support tickets. Requirements: seamless, scalable, intuitive.",
        "The rewrite pastes or describes the notes, states the audience (engineering), asks for problem, scope, out-of-scope, testable acceptance criteria and a list of open questions, and forbids invented metrics or requirements not in the notes.",
        "Say who reads it, list the sections, require open questions, and add 'do not invent metrics'.",
      ),
      sort(
        "Spec review: keep, fix or cut?",
        ["Keep", "Fix (vague or missing)", "Cut (invented)"],
        [
          ["Problem: approvals sit for 4 days on average (from our data)", 0],
          ["The system should be fast", 1],
          ["Goal: reduce churn by 30% (nobody discussed a target)", 2],
          ["Out of scope: mobile push in v1", 0],
          ["Edge cases: handle approvers who are on leave", 1],
          ["Will integrate with 12 partner tools (not in the notes)", 2],
        ],
        "Keep what is grounded, fix what is untestable, and cut what the AI made up.",
      ),
      cel("Spec Writer", 35, "Your specs are clear, testable and honest about open questions."),
    ]),
    lesson("prototyping-without-engineers", "Prototyping without engineers", 2, 10, [
      card(
        "Show it before you build it",
        [
          "A prototype lets you test an idea with users before engineering spends weeks on it. AI app builders and coding agents can now turn a description into a clickable mock or simple working demo in hours.",
          "That speed has a trap: a polished prototype looks finished, so stakeholders may assume it is nearly done. Be clear that it is for learning. It usually has no real data, security, error handling or scale, and the code is not production code.",
          "Use prototypes to answer one question: will people understand this, and want it? Pick the question first, build the smallest thing that tests it, and show it to five real users. Keep real customer data out of prototype tools.",
        ],
        "think",
      ),
      trace(
        "A PM builds a clickable prototype of a refund request flow",
        [
          ["user", "Build a clickable prototype of a 3-screen refund request flow for an online store: order list, reason picker, confirmation. Use fake sample data."],
          ["think", "Learning goal: do customers understand the reason picker? Keep it to 3 screens, mock data, no backend. Do not connect real orders."],
          ["call", "scaffold_app(screens=[orders, reason, confirm], data=sample_orders.json, backend=none)"],
          ["result", "Prototype running locally with 5 fake orders. Reason picker has 6 options."],
          ["guard", "Check: any real customer data? No. All names and orders are fabricated.", "The PM keeps real customer data out of the prototype tool."],
          ["human", "The PM tests with 5 users. 3 of 5 pick 'Other' because they cannot find 'Item arrived damaged'.", "The prototype did its job: it exposed a labelling problem before engineers wrote any code."],
          ["final", "Finding: reason labels confuse users. Revised to 'Arrived damaged / Wrong item / Changed my mind'. Prototype marked 'for learning only', not for production."],
        ],
        {
          at: 4,
          question: "Before sharing the prototype in a stakeholder review, what is the most important thing to say?",
          options: [
            "It is almost ready to ship, engineering just needs to polish it",
            "It is a learning tool with fake data and no production-grade code",
            "It replaces the need for an engineering estimate",
          ],
          answer: 1,
          explain: "Setting expectations prevents the 'it already works, why is it taking weeks?' problem. Prototypes teach; engineering builds the real thing.",
        },
      ),
      quiz(
        "Which question is best answered by a prototype?",
        [
          "Will our database handle 2 million users?",
          "Do first-time users understand how to start a refund?",
          "Is our code compliant with every regional privacy law?",
        ],
        1,
        "Prototypes test understanding and desirability. Scale, compliance and security need real engineering and review.",
      ),
      makeover(
        "Rewrite this prompt so AI builds a prototype that tests one clear question.",
        "Make me an app for customer refunds.",
        "Here is a full refund management app with login, dashboard, analytics, admin panel and payment integration. (Dozens of screens, none tied to a question.)",
        "The rewrite states the one question to learn, limits the build to a few screens, asks for fake sample data and no real backend, and notes it is for user testing only.",
        "Name the learning goal, cap the screens, say 'fake data, no backend'.",
      ),
      sort(
        "Prototype, or leave to engineering?",
        ["Fine to prototype", "Needs engineering"],
        [
          ["Test a new onboarding flow with 5 users", 0],
          ["Store customers' real card numbers", 1],
          ["Compare two layouts for a settings page", 0],
          ["Run a production feature for all users", 1],
          ["Show stakeholders a rough dashboard concept with fake data", 0],
          ["Connect to the live customer database", 1],
        ],
        "Prototypes are for learning with fake data. Anything real, sensitive or at scale belongs with engineering.",
      ),
      cel("Prototype Pro", 30, "You learn fast with prototypes, and you never confuse them with product."),
    ]),
    lesson("prioritising-with-evidence", "Prioritising with evidence", 3, 11, [
      card(
        "Scores organize a debate, they don't end it",
        [
          "Frameworks like RICE (Reach, Impact, Confidence, Effort) and ICE give a shared way to compare ideas. RICE score = (Reach x Impact x Confidence) / Effort. They are only as good as the inputs, and inputs are often guesses.",
          "AI can help: gather the evidence per idea, draft estimates with stated assumptions, build the scoring spreadsheet, and play devil's advocate. It can also make a guess look rigorous by producing a neat number. A precise-looking score on a bad input is worse than an honest range.",
          "Make confidence do real work. If reach comes from analytics, confidence is higher; if impact comes from one loud customer, lower it. Then look at what changes if the ranking is wrong, and decide with your team, not the spreadsheet.",
        ],
        "think",
      ),
      sort(
        "Where does each RICE input come from?",
        ["Measurable (analytics)", "Estimated (judgment)"],
        [
          ["Number of users who hit the export screen last month", 0],
          ["How much the change improves task completion", 1],
          ["Weeks of engineering time", 1],
          ["Share of weekly active users on the affected plan", 0],
          ["How sure we are the change will move the metric", 1],
          ["Tickets per month about this issue", 0],
        ],
        "Reach is usually measurable. Impact, effort and confidence are judgments, so write down the assumption behind each.",
      ),
      compare(
        "Using AI to score a backlog",
        [
          "Weak",
          "Prioritize these 8 features with RICE.",
          "1. Dark mode - 9.2. 2. Export fix - 8.7. 3. SSO - 7.9. ... (Numbers invented with no basis; the ranking looks authoritative.)",
        ],
        [
          "Strong",
          "Here are 8 features with my data: reach from analytics (users/quarter), my effort estimates from engineering, and ticket counts. For each, propose Impact (0.25-3) with a one-line reason, set Confidence (50-100%) by evidence quality, compute RICE, and mark which inputs are guesses. Then tell me which ranking would flip if the weakest assumption were wrong.",
          "Export fix: Reach 4,200, Impact 2 (23 tickets, blocks paid workflows), Confidence 80% (ticket data), Effort 3 -> RICE 2,240. SSO: Reach 600, Impact 3, Confidence 50% (3 sales requests only)... Fragile: SSO outranks dark mode only if Impact 3 holds.",
        ],
        "Supply the real data, require reasons and confidence, and ask which assumption could flip the order.",
      ),
      quiz(
        "Two features have RICE scores of 2,240 and 2,180. What does that tell you?",
        [
          "The first wins; the gap is small but the scoring method is consistent, so the ranking holds",
          "They are effectively tied given how rough the inputs are; decide on strategy and risk",
          "The scores are suspiciously close, so rescore both with more precise inputs before deciding",
        ],
        1,
        "A 3% gap on guessed inputs is noise. Rescoring with equally guessed inputs will not break the tie. Use scores to find clear leaders and clear losers, and discuss the middle.",
      ),
      makeover(
        "Rewrite this prompt so AI helps prioritize honestly, with evidence and uncertainty.",
        "Rank my feature ideas from best to worst.",
        "Ranking: 1. AI assistant 2. Mobile app 3. Dashboard 4. Integrations 5. Notifications. These features are likely to drive growth and engagement.",
        "The rewrite supplies the ideas and the available data, names the framework (such as RICE), asks for each input with a stated reason and confidence, asks it to flag guessed inputs, and asks which assumption would change the ranking.",
        "Give the data, name the framework, ask for reasons and confidence, and ask 'what flips the ranking?'.",
      ),
      cel("Evidence First", 35, "You rank with data, flag your guesses, and decide with your team."),
    ]),
    lesson("shipping-ai-features-responsibly", "Shipping AI features responsibly", 4, 12, [
      card(
        "AI features fail in new ways",
        [
          "When your product includes an AI feature, such as a summary, a chatbot or a recommendation, quality is no longer pass or fail. Outputs vary, can be wrong with confidence, and can behave differently for different users. A PM must define what \"good enough\" means before launch.",
          "The core tools: an evaluation set of realistic test cases with expected behavior, a human-in-the-loop for high-stakes actions, clear labelling that users are seeing AI output, a fallback when the model is unsure, and monitoring after launch. Ask what the worst realistic failure is and who gets hurt.",
          "Also consider privacy (what user data goes to the model provider), bias across user groups, and the legal and regulatory rules for your market and industry. Involve legal, security and the engineers early, and don't treat a demo that worked as evidence it is ready.",
        ],
        "think",
      ),
      trace(
        "Launch readiness for an AI reply-suggestion feature in a support tool",
        [
          ["user", "We want to launch AI-suggested replies for support agents next week. Are we ready?"],
          ["think", "Check: evaluation set, failure modes, human review, privacy, rollout plan. Do not assume the demo is representative."],
          ["call", "run_eval(set=support_cases_200, metrics=[factual_accuracy, tone, policy_violations])"],
          ["result", "Tone: 94% acceptable. Factual accuracy: 86%. Policy violations: 6 of 200 (3%), including promising refunds the policy does not allow."],
          ["guard", "Policy violations exceed the threshold the team set (1%). Launch blocked for auto-send; allowed only as a draft with agent review.", "A pre-agreed threshold turns a gut feeling into a go/no-go rule."],
          ["human", "The PM and support lead decide: ship as draft-only to 20 agents, label 'AI suggestion', log every edit, review weekly.", "People, not the model, make the launch decision."],
          ["final", "Plan: staged rollout, draft-only, edit-rate and policy-violation monitoring, rollback switch. Revisit auto-send only after violations stay under 1%."],
        ],
        {
          at: 4,
          question: "Violations are 3% against a 1% limit. What is the best response?",
          options: [
            "Launch anyway; 97% is good",
            "Limit the launch to a reviewed draft mode and fix the failure cases before widening",
            "Remove the threshold so the launch can proceed",
          ],
          answer: 1,
          explain: "When errors can cause harm, keep a human in the loop and expand only after the numbers meet the bar you set in advance.",
        },
      ),
      quiz(
        "Which feature most needs a human approving the output before it takes effect?",
        [
          "A suggested reply to a customer asking where their package is, sent automatically",
          "A summary of an internal meeting sent to attendees, which includes the action items",
          "An AI-generated message that tells a customer their loan application is denied",
        ],
        2,
        "Decisions that affect people's money, health or rights need human review and clear accountability. Low-stakes drafts can move faster.",
      ),
      sort(
        "Launch checklist: what goes where?",
        ["Do before launch", "Do after launch"],
        [
          ["Build an evaluation set from realistic cases", 0],
          ["Monitor edit rates and complaints", 1],
          ["Agree a threshold for blocking the launch", 0],
          ["Review failures weekly and update the eval set", 1],
          ["Check what user data is sent to the model provider", 0],
          ["Keep a rollback switch ready and watch it", 1],
        ],
        "Prepare the tests and rules up front, then keep watching: AI quality can drift as users and data change.",
      ),
      makeover(
        "Rewrite this prompt so AI helps you plan the risks of an AI feature before launch.",
        "What are the risks of launching an AI chatbot?",
        "Risks include inaccuracy, bias, privacy concerns and user trust. You should test the chatbot and monitor it.",
        "The rewrite describes the feature, users and stakes, asks for specific failure modes with likelihood and severity, who could be harmed, suggested mitigations such as evals or human review, and what to monitor, and says legal and security will review the output.",
        "Describe the feature and users, ask for failure modes ranked by severity, mitigations, and monitoring.",
      ),
      cel("Responsible Shipper", 40, "You launch AI features with tests, guardrails and a plan for when things go wrong."),
    ]),
  ],
};
