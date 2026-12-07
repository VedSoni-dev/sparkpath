import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, trace, cel, lesson } from "./_helpers";

export const FIELD_10: Record<string, Lesson[]> = {
  "ai-for-economics-and-policy": [
    lesson("finding-and-cleaning-public-data", "Finding and cleaning public data", 0, 10, [
      card(
        "Data work is 80% finding and fixing",
        [
          "Most economics and policy questions start with public data: national statistics offices, central banks, labor and census agencies, and international bodies such as the World Bank and the IMF publish series on prices, jobs, trade and population. The hard part is rarely the regression. It is knowing which series measures what you mean, and getting it into a clean table.",
          "AI is a good guide for this stage. It can suggest candidate sources, explain what a series name means, and write the code that downloads, reshapes and cleans a file. But it can also invent a series ID or a URL that sounds right and does not exist. Treat every source and ID it names as a lead to open and check, never as a fact.",
          "Cleaning is where silent errors live: a column that mixes units (thousands versus millions), a footnote row read as data, '..' or '-' used for missing values, a break in the series when the definition changed, nominal versus real dollars. Always ask for a log of what was changed, and look at the raw file yourself.",
        ],
        "think",
      ),
      sort(
        "Who should do this step: you, or the AI with your check?",
        ["AI can draft, you verify", "You must do yourself"],
        [
          ["Write pandas code to melt a wide year-by-column table into long format", 0],
          ["Open the agency's page and confirm the series ID really exists", 1],
          ["Suggest three possible sources for regional unemployment data", 0],
          ["Decide whether a 2011 definition change makes the series non-comparable", 1],
          ["Explain what 'seasonally adjusted' means in a column header", 0],
          ["Confirm the units (thousands or millions) on the source's own notes page", 1],
        ],
        "AI is fast at drafting code and explaining terms. Existence, units and comparability are facts about the source, so you confirm them there.",
      ),
      compare(
        "Asking for a dataset",
        [
          "Vague",
          "Where can I find data on inflation?",
          "Inflation data is available from many places. You can check the statistics office, the central bank, or international organizations. Look for the Consumer Price Index.",
        ],
        [
          "Specific",
          "I'm studying the cost of living for renters in one country, 2015-2023. I need monthly data. List 3 kinds of official sources (national statistics office, central bank, an international database), what each series would be called in general terms, and what I must check before using each: base year, seasonal adjustment, definition changes. Flag anything you are unsure exists so I verify it.",
          "Three source types: (1) the national statistics office: the headline consumer price index plus a housing or rent sub-index; check the base year and whether rent includes owner-occupier imputed rent. (2) The central bank's data portal: often republishes the same index, check it matches the statistics office. (3) An international database: good for cross-country comparison but usually annual or lagged. I cannot confirm exact series codes, so open each portal and search by name. Before using any: check seasonal adjustment, the base year, and any methodology break.",
        ],
        "A specific question with a time frame and a request to flag uncertainty gets sources to check, not a vague shrug.",
      ),
      makeover(
        "Rewrite this prompt so the AI cleans the file carefully and shows its work.",
        "Clean my csv and make it ready for analysis.",
        "Sure! I cleaned the file: removed missing values, fixed column names and converted types. It is ready for analysis.",
        "The improved prompt describes the file (source, columns, units), lists specific checks (footnote rows, missing-value codes like '..', units, duplicates), asks to keep the raw file untouched, asks for a log of every change with row counts, and says to flag anything it is unsure about instead of silently dropping it.",
        "Say what the file is, name the traps (units, footnotes, missing-value codes), keep the raw file, and ask for a change log with counts.",
      ),
      quiz(
        "After cleaning, your agent reports it 'dropped 212 rows with missing values' from a 1,500-row regional table. What do you do first?",
        [
          "Accept it, since 212 of 1,500 rows is about 14 percent and the remaining sample is still large",
          "Fill the gaps with the column average so no rows are lost and the sample stays representative",
          "Check which regions and years those rows belonged to, in case the missingness is not random",
        ],
        2,
        "Missing data is often systematic, for example small regions or early years. Dropping or filling silently can bias results, so first look at what disappeared.",
      ),
      cel("Data Detective", 30, "You treat every source and every dropped row as something to verify."),
    ]),
    lesson("running-analyses-with-an-agent", "Running analyses with an agent", 1, 11, [
      card(
        "Let the agent write the code, keep the judgment",
        [
          "A coding agent can load a dataset, run a regression, draw a chart and write the results to a file. That makes it easy to try five specifications in an afternoon. It also makes it easy to try fifty and report the one that looks good, which is a form of p-hacking, even if no one meant it.",
          "A safe workflow: state the question and the model in words before any code, say which variables are outcome, treatment and controls, and decide what you will check (robustness, subsamples, placebo tests). Ask for a script you can re-run top to bottom, not a chat answer you cannot reproduce.",
          "Then read the code. An agent can use the wrong standard errors, merge on the wrong key, forget to weight, or run a regression on a quietly filtered sample. Reading the number of observations and the merge counts catches most of these. Correlation in a table is not causation, however confident the paragraph the AI writes beneath it.",
        ],
        "think",
      ),
      trace(
        "An agent estimates the link between minimum wages and teen employment",
        [
          ["user", "Using data/state_panel.csv (state, year, teen_emp_rate, min_wage, unemp_rate), estimate how minimum wage changes relate to teen employment. Use state and year fixed effects, cluster by state. Save the script and tell me N."],
          ["think", "Panel data, so I'll use two-way fixed effects with clustered standard errors. First inspect the file."],
          ["call", "python: df = pd.read_csv('data/state_panel.csv'); df.shape; df.isna().sum()"],
          ["result", "(1,224, 5)  teen_emp_rate: 41 missing", "The file should have 51 states x 25 years = 1,275 rows. 1,224 is 51 short. Something is missing already."],
          ["call", "python: df.groupby('state').size().value_counts()"],
          ["result", "24 years: 50 states, 0 years: 1 state (a state is absent)", "An entire state is missing from the file, not just a few cells."],
          ["guard", "Flag before modeling: one state absent and 41 missing outcome values. Ask the user whether this is expected.", "A good agent pauses to report a surprise instead of quietly running on the smaller sample."],
          ["call", "python: model = PanelOLS(...).fit(cov_type='clustered', cluster_entity=True); print(model.nobs)"],
          ["result", "coefficient on min_wage: -0.04 (se 0.09), N = 1,183"],
          ["final", "Estimate is small, negative and not distinguishable from zero (se 0.09). N is 1,183 because 41 outcomes are missing and one state is absent from the file. Script saved as analysis.py. This is an association in this sample, not proof of a causal effect.", "Note that it reports N, the uncertainty, and the limit on interpretation."],
        ],
        {
          at: 6,
          question: "The agent notices a state is missing from the file. What should it do before running the model?",
          options: [
            "Run the model anyway and mention the issue only if asked",
            "Report the gap to the user and ask whether it is expected before relying on the results",
            "Quietly copy the neighboring state's values into the gap",
          ],
          answer: 1,
          explain: "Surprises in the data go to the human. Silent filling or ignoring changes the answer in a way no reader can see.",
        },
      ),
      quiz(
        "The agent's output says: 'Higher minimum wages cause a 4% fall in hours worked.' The script is a simple regression of hours on minimum wage. What is the best response?",
        [
          "Keep the sentence but add the standard error, since a precise estimate supports the causal reading",
          "Keep it, since a regression that controls for year and state is enough to support a causal claim",
          "Rewrite as 'is associated with' and check whether the design supports a causal claim at all",
        ],
        2,
        "A regression coefficient is an association. Causal language needs a design (variation that is as-good-as-random, a credible comparison) not just a model fit.",
      ),
      sort(
        "Good habit or red flag when running analyses with an agent?",
        ["Good habit", "Red flag"],
        [
          ["Write down the main specification before looking at results", 0],
          ["Ask for 30 model variations and keep the one with the best p-value", 1],
          ["Check that N matches your expectation after every merge", 0],
          ["Paste the agent's results table into a report without opening the script", 1],
          ["Re-run the saved script from scratch to confirm the numbers", 0],
        ],
        "Pre-specifying, checking counts and re-running are what make an analysis trustworthy. Shopping for significance and trusting unread code are not.",
      ),
      cel("Reproducible Researcher", 35, "You let the agent type while you keep the judgment."),
    ]),
    lesson("reading-papers-critically", "Reading papers critically", 2, 9, [
      card(
        "AI as a reading partner, not a replacement",
        [
          "Economics papers are long and technical. An AI assistant can summarize a paper, define the jargon (instrumental variable, difference-in-differences, external validity) and help you map the argument. That is useful for deciding what to read closely.",
          "But summaries smooth over exactly what matters: what the identification strategy really is, how big the effect is compared to its uncertainty, what sample it covers, and what the authors themselves say they cannot show. And an AI will sometimes cite a paper that does not exist, or attribute a finding to the wrong authors or year. Never cite a paper you have not found and opened.",
          "A strong routine: ask the AI to pull out the question, data, method, main result with units, and stated limits; then check each against the paper's own tables. Ask it to argue against the paper, and then ask whether the finding would carry over to your country, your time period and your policy.",
        ],
        "think",
      ),
      compare(
        "Summarizing a paper",
        [
          "Quick summary",
          "Summarize this paper about a cash transfer program in 3 sentences.",
          "The paper shows that cash transfers significantly improve household outcomes. Participants have higher incomes and better health. The authors conclude that cash transfers are an effective anti-poverty policy.",
        ],
        [
          "Critical read",
          "Here is the full text of the paper. Extract: (1) research question, (2) data and sample, (3) identification strategy, (4) main result with units and standard error or confidence interval, (5) limitations the authors admit, (6) what you cannot tell from the paper. Quote the page or table for each claim. Then give two serious objections a skeptical referee might raise.",
          "(1) Effect of a cash transfer on household consumption. (2) 120 villages in one region, surveyed at baseline and two years later. (3) Villages randomized to treatment; compare average outcomes. (4) Consumption up 9% (95% CI 3% to 15%), Table 3. (5) Authors note attrition of 11% and that results are for one region. (6) The paper does not say whether effects persist beyond two years or apply to cities. Objections: (a) spillovers to control villages could bias the estimate; (b) self-reported consumption may be measured with error. I could not verify page numbers in the text you pasted, so please check Table 3 directly.",
        ],
        "Asking for method, magnitude, limits and objections, with quotes to check, turns a flattering summary into something you can evaluate.",
      ),
      quiz(
        "An AI tells you 'a well-known 2016 study by Hartley and Moore found that automation cuts wages by 12%.' You cannot find it. What now?",
        [
          "Cite it with 'as reported by an AI tool', so readers know the source and can judge the claim",
          "Treat the reference as unverified, search the databases yourself, and drop it if you cannot find the paper",
          "Ask the AI for the journal and page numbers, and cite it if it supplies a complete reference",
        ],
        1,
        "Fabricated or garbled citations are a known failure, and a complete-looking reference from the same model is not a check. Only cite what you have found and read, and never reverse-engineer a source to fit a claim.",
      ),
      sort(
        "Is it better to ask the AI, or to check the paper itself?",
        ["Ask the AI", "Check the paper"],
        [
          ["What does 'regression discontinuity' mean in plain words?", 0],
          ["What was the exact coefficient and sample size in Table 2?", 1],
          ["Which sections should I read first given my question?", 0],
          ["Did the authors pre-register their analysis?", 1],
          ["Suggest objections a skeptical referee might raise", 0],
        ],
        "AI explains concepts and generates questions. Exact numbers and what the authors actually did must come from the paper.",
      ),
      chat(
        "Practice a critical read: ask the AI to help you evaluate a (made-up) claim about a policy and its evidence.",
        "The learner asks the AI to evaluate a policy claim critically: they ask for the identification strategy or evidence type, effect size with uncertainty, limits or external validity, and/or objections, and say they will verify sources themselves.",
        "e.g. A study says free school meals raised test scores by 8%. How should I judge whether to believe that?",
        "Ask what design the study used, how big the effect is relative to its uncertainty, whether it would apply elsewhere, and how you would verify it.",
      ),
      cel("Skeptical Reader", 30, "You read for the method and the limits, not just the headline."),
    ]),
    lesson("writing-policy-memos", "Writing policy memos", 3, 10, [
      card(
        "A memo is a decision tool",
        [
          "A policy memo is short, written for a busy decision maker, and organized around a choice. The usual structure: the problem in two sentences, the options, the evidence for each, a recommendation, the risks, and what you would do next. The first line should be the answer, not the background.",
          "AI is excellent at the mechanical parts: tightening prose, converting a page of findings into a one-page brief, drafting plain-language summaries, and producing an outline. It is poor at the part that matters most: deciding which trade-offs the reader cares about, and what is politically or legally feasible.",
          "Keep the evidence honest. Every number in the memo should trace to a source you have opened, with its year and units. Do not paste unpublished or sensitive internal data into a public AI tool; check your organization's rules, and where confidential data is involved, use approved tools or anonymized figures.",
        ],
        "think",
      ),
      sort(
        "Where does each sentence belong in a policy memo?",
        ["Bottom line up front", "Evidence", "Risks and limits"],
        [
          ["We recommend phasing the subsidy in over two years.", 0],
          ["A pilot in 40 districts raised enrollment by 6 percentage points.", 1],
          ["The pilot ran in urban districts only, so rural effects are unknown.", 2],
          ["Administrative costs were 8% of the budget in the pilot.", 1],
          ["If inflation exceeds forecast, the real value of the subsidy falls.", 2],
          ["The ministry should approve the pilot expansion this quarter.", 0],
        ],
        "Lead with the recommendation, support it with sourced evidence, and be explicit about what could go wrong or is not known.",
      ),
      compare(
        "Drafting a one-page brief",
        [
          "Lazy prompt",
          "Write a policy memo about congestion pricing.",
          "Congestion pricing is a policy that charges drivers to enter busy areas. It has many benefits, including reducing traffic and pollution, and generating revenue. Critics argue it may be unfair to low-income drivers. Overall, congestion pricing is a promising tool for cities.",
        ],
        [
          "Briefed prompt",
          "Draft a one-page memo for a city transport committee deciding whether to pilot congestion pricing in the downtown core. Use only the facts I paste below; do not add any statistics. Structure: recommendation first, then 3 options (do nothing, pilot, full rollout) with pros and cons, then risks and equity impacts, then next steps. Tone: neutral, plain. Mark anything that needs a source with [NEED SOURCE].\n\nFACTS: downtown peak speeds fell from 22 to 17 km/h in 5 years; 38% of downtown workers commute by transit; pilot budget estimate 4M.",
          "RECOMMENDATION: Approve a 12-month pilot with a review at month 9.\n\nOPTIONS: (1) Do nothing: no cost, but peak speeds fell from 22 to 17 km/h over 5 years and the trend may continue. (2) Pilot: 4M estimated, lets the city measure effects before committing. (3) Full rollout: largest effect, but highest political and legal risk without local evidence.\n\nRISKS AND EQUITY: Effects on lower-income drivers without good transit alternatives [NEED SOURCE]. 38% of downtown workers commute by transit, which suggests many commuters could avoid the charge, but this says nothing about those who cannot.\n\nNEXT STEPS: Commission an equity analysis; define success metrics before launch.",
        ],
        "A brief with structure, source facts and a no-new-numbers rule gives a memo you can check. A generic prompt gives generic filler.",
      ),
      makeover(
        "Rewrite this prompt so the AI condenses a 20-page report into a memo a minister can use.",
        "Summarize this report for the minister.",
        "The report discusses the economy and various policy options. It finds that growth is slowing and suggests that the government consider several measures to address this.",
        "The improved prompt names the reader and decision, asks for the recommendation first, asks for the options with trade-offs, limits length (for example one page), requires using only facts in the report with page references, asks to mark uncertain claims, and asks it to list what the report does not say.",
        "Name the reader and the decision, ask for answer first, one page, only facts from the report with page references, and a list of unknowns.",
      ),
      quiz(
        "Your draft memo contains the line 'Studies show congestion charges cut traffic by 30%.' The AI added it. What should you do?",
        [
          "Keep it and add 'according to some studies', since the figure is in the typical range for such charges",
          "Reword it to 'around a third' and move on, since a rounded figure is easier to defend than a precise one",
          "Remove it, or replace it with a figure from a source you have opened and cite place, year and measure",
        ],
        2,
        "Numbers the AI supplies on its own may be invented or from a different context. Every figure in a memo must trace to a source you have checked.",
      ),
      cel("Memo Writer", 30, "You let AI polish the prose while the evidence and the choices stay yours."),
    ]),
    lesson("uncertainty-and-honest-claims", "Uncertainty and honest claims", 4, 10, [
      card(
        "Say how sure you are",
        [
          "Every economic estimate comes with uncertainty: sampling error, measurement error, model choices, and the chance the world differs from the data. A confidence interval or a range of scenarios is not a weakness. It is the honest answer. A policymaker who is told 'the effect is 4%' will plan differently than one told 'between 0% and 8%'.",
          "AI tools tend to sound fluent and sure, which can strip uncertainty out of your writing. Forecasts become predictions, associations become causes, and one study becomes 'research shows'. Ask the AI explicitly to keep ranges, name assumptions and downgrade language that overreaches.",
          "Watch for the common traps: a correlation that fails to show cause, a result from one country stretched to another, averages hiding who gains and who loses, and a precise-looking number built on shaky inputs. And remember that forecasts are conditional on assumptions: change the assumption and the number changes.",
        ],
        "think",
      ),
      sort(
        "Which wording matches the strength of the evidence?",
        ["Too strong", "About right"],
        [
          ["The tax cut will raise growth by exactly 1.2%.", 0],
          ["Under these assumptions, the model projects growth between 0.4% and 1.6%.", 1],
          ["Research proves that minimum wages kill jobs.", 0],
          ["Studies in this setting find small effects, with wide uncertainty.", 1],
          ["Schools with more computers get better scores, so buy computers.", 0],
          ["Computer access is associated with higher scores, but other factors may explain it.", 1],
        ],
        "Match the verb and the number to the design: ranges for estimates, 'associated with' for correlations, 'under these assumptions' for projections.",
      ),
      trace(
        "Stress-testing a forecast with an agent",
        [
          ["user", "My model projects 3% GDP growth next year. Help me check how sensitive that is to the assumptions. Don't change my model file; work on a copy."],
          ["think", "Copy the model, then vary key assumptions one at a time and record the output."],
          ["call", "bash: cp model.py model_scenarios.py"],
          ["result", "Copied. Original untouched."],
          ["call", "python model_scenarios.py --oil_price [60, 80, 100] --export_growth [0.0, 2.0, 4.0]"],
          ["result", "Growth range across 9 scenarios: 1.4% to 3.9%. Base case 3.0%. Export growth explains most of the spread.", "The headline number hides a wide range, and one assumption drives it."],
          ["guard", "The scenarios vary only two inputs. Say so, and do not present 1.4%-3.9% as a full confidence interval.", "A scenario range is not a statistical interval. It covers only the assumptions you varied."],
          ["final", "Base case 3.0%. Across 9 scenarios the range is 1.4% to 3.9%, mostly driven by export growth. This covers only oil price and exports; other risks (policy, weather, financial shocks) are not included. I recommend reporting the base case together with this range and the assumptions.", "Notice the final answer reports the range and its limits."],
        ],
        {
          at: 6,
          question: "The scenario range is 1.4% to 3.9%. How should it be described in the report?",
          options: [
            "As a 95% confidence interval for next year's growth",
            "As the range across the two assumptions we varied, not a full statement of uncertainty",
            "It should be left out, since only the base case matters",
          ],
          answer: 1,
          explain: "A set of scenarios shows sensitivity to chosen assumptions. It is not a probability statement, and other risks remain.",
        },
      ),
      quiz(
        "You review an AI draft that says 'the policy will reduce poverty by 5 points.' The analysis was a simulation with fixed behavior and no uncertainty analysis. Best fix?",
        [
          "Keep '5 points' but add 'approximately' and a footnote saying the result comes from a simulation",
          "Replace '5 points' with 'a substantial reduction' so the claim does not look more exact than the model",
          "Reword to 'in a simulation holding behavior fixed, poverty falls by about 5 points' and add a sensitivity range",
        ],
        2,
        "State the assumptions inside the claim and show how much the result moves when they change. Vague words are not more honest than a number with its conditions.",
      ),
      cel("Honest Estimator", 40, "You report the number, the range and the assumptions together."),
    ]),
  ],
  "ai-for-startups-and-founders": [
    lesson("validating-an-idea-fast", "Validating an idea fast", 0, 10, [
      card(
        "Use AI to find out if people care",
        [
          "Most startups fail because no one needs what they built, not because the code was bad. Validation means getting evidence that real people have the problem, feel it enough to change what they do, and might pay. AI can speed up everything around that: drafting interview scripts, mapping competitors, building a landing page, and summarizing notes.",
          "What AI cannot do is stand in for customers. If you ask a chatbot 'Would people buy my app?', it will give you a polite, plausible, generic answer that is not evidence. Synthetic 'customers' can help you rehearse questions, but their answers are not market data. Real evidence is a stranger's time, an email address, a pre-order, or a pilot.",
          "Good validation questions ask about the past, not the future: 'Tell me about the last time you had this problem and what you did.' Compliments and 'I'd totally use that' are cheap. Behavior, such as already paying for a workaround, is the signal.",
        ],
        "think",
      ),
      compare(
        "Testing demand",
        [
          "Ask the chatbot",
          "I want to build an app that helps freelance designers track invoices. Will people buy it?",
          "Yes! Freelancers often struggle with invoicing, so a tracking app is a promising idea. Focus on a clean design and consider a subscription model.",
        ],
        [
          "Plan real evidence",
          "I'm testing an invoice tracker for freelance designers. Draft 8 interview questions about the last time they chased a late payment (no pitching my idea, no leading questions), a screener to pick interviewees, and a way to decide after 10 interviews whether to continue. Also list how I could tell compliments apart from real demand.",
          "Screener: freelance designers with 3+ clients who invoiced in the last 3 months. Questions: Tell me about the last invoice that was paid late. What did you do? What tools did you use? What did it cost you in time or stress? Have you ever paid for something to fix this? Decision rule: continue if at least 6 of 10 describe a recent painful late payment AND at least 3 already use a paid or time-heavy workaround. Real demand signals: asking when it will be ready, offering to pay or pilot, introducing you to others. Weak signals: 'sounds cool', 'I might use that'.",
        ],
        "Use AI to design the test and the decision rule. The evidence has to come from real people.",
      ),
      sort(
        "Strong evidence or weak signal?",
        ["Strong evidence", "Weak signal"],
        [
          ["A stranger pays a 50 deposit for the pilot", 0],
          ["A friend says 'great idea, I'd use that'", 1],
          ["An AI chatbot says the market looks promising", 1],
          ["Five interviewees describe paying for a clumsy workaround today", 0],
          ["200 landing page visitors, 24 leave an email for early access", 0],
          ["Many likes on your launch post", 1],
        ],
        "Behavior that costs people something (money, time, an email, a switch) beats opinions and compliments.",
      ),
      makeover(
        "Rewrite this prompt so AI helps you prepare customer interviews that give honest answers.",
        "Give me questions to ask customers about my new meal planning app.",
        "1. Would you use a meal planning app? 2. Do you think this app is useful? 3. Would you pay for it? 4. How much would you pay?",
        "The improved prompt names the target customer and a specific past behavior to ask about, asks for open questions about the last time and current workarounds, forbids leading or hypothetical questions ('would you'), and asks for a note on what answers would count as strong evidence.",
        "Ask about the last time and current workarounds, ban 'would you' questions, and say what counts as strong evidence.",
      ),
      quiz(
        "You ask an AI to roleplay 10 'potential customers' and 9 say they love your product. What does that tell you?",
        [
          "Moderate demand, since AI personas are built from real patterns, but treat 9 of 10 as optimistic",
          "A good signal on messaging, since agreeable answers show the pitch is clear, even if demand is unproven",
          "Almost nothing about the market, since the AI is generating agreeable text, not real behavior",
        ],
        2,
        "Simulated customers reflect the model's patterns, not your market. Use them to practice questions, then go test with real people.",
      ),
      cel("Idea Tester", 30, "You chase evidence from real people, not applause from a chatbot."),
    ]),
    lesson("a-one-person-team-with-agents", "A one-person team with agents", 1, 11, [
      card(
        "Agents as your first hires",
        [
          "A solo founder can now cover work that once needed a small team: a coding agent to build and fix the product, a research agent to scan competitors, a writing assistant for the site and emails, a support assistant for common questions. The skill is not typing prompts. It is delegation: giving each agent a clear job, the right tools and limits, and a way for you to check the result.",
          "Good delegation looks like management. Write a short brief with the goal, the inputs, what 'done' looks like, and what the agent must not do. Give it the least access it needs, such as read-only on production, and a separate test environment. Review its work in small pieces, and keep a record of what it changed.",
          "Costs and risks are real. An agent that can send email, spend money or touch customer data needs approval gates. Agents are also confidently wrong sometimes, so for anything customers or regulators will see, you remain the one accountable.",
        ],
        "think",
      ),
      trace(
        "A founder delegates a bug fix to a coding agent",
        [
          ["user", "Customers on the free plan can export CSVs, but they should be limited to 100 rows. Fix it in a branch, add a test, don't touch billing code. Show me the diff."],
          ["think", "Find the export function and where plan limits are checked."],
          ["call", "search_code('export_csv', 'plan_limit')"],
          ["result", "exports.py: export_csv() has no plan check. limits.py: PLAN_LIMITS = {'free': 100, 'pro': None}"],
          ["call", "edit exports.py: rows = rows[:PLAN_LIMITS[user.plan]] if limit else rows"],
          ["call", "run_tests()"],
          ["result", "14 passed, 1 failed: test_export_pro_unlimited (KeyError: 'enterprise')", "An existing test caught a plan the agent did not know about."],
          ["think", "Use .get() for unknown plans and treat missing as unlimited only after confirming with the founder."],
          ["human", "Agent asks: 'Enterprise plan is not in PLAN_LIMITS. Should enterprise be unlimited?' Founder: 'Yes.'", "A product decision goes to the human. The agent should not guess."],
          ["final", "Branch fix-free-export-limit: free plan capped at 100 rows, enterprise unlimited, new test added, all 16 tests pass. Billing code untouched. Diff attached for your review before merge.", "The agent stays inside its brief and hands you a diff, not a deployment."],
        ],
        {
          at: 8,
          question: "The agent finds an 'enterprise' plan with no defined limit. What should it do?",
          options: [
            "Assume enterprise is unlimited and ship the change",
            "Ask the founder, since this is a product decision",
            "Delete the test that fails",
          ],
          answer: 1,
          explain: "Business rules are not the agent's to invent. A short question is cheaper than a wrong pricing rule in production.",
        },
      ),
      sort(
        "What access should the agent have?",
        ["Fine to give", "Needs approval or a separate setup"],
        [
          ["Read access to the code repository", 0],
          ["Permission to push straight to the production branch", 1],
          ["A test database filled with fake customers", 0],
          ["Read and write access to the live customer database", 1],
          ["Draft emails saved for you to review", 0],
          ["Authority to send emails and issue refunds on its own", 1],
        ],
        "Give agents the least access they need. Reading and drafting are low risk; anything that changes live data, money or customers needs a human gate.",
      ),
      quiz(
        "Your agent suggests running its own database migration directly on production to save time. What is the best plan?",
        [
          "Allow it once the agent shows its tests passed on a fresh database and it has a rollback script ready",
          "Let it run during off-peak hours with the agent watching the logs and reverting if it sees errors",
          "Rehearse on a copy of production data, review the migration yourself, take a backup, then apply it yourself",
        ],
        2,
        "Irreversible changes get a rehearsal, a backup and a human at the switch. Testing on an empty database does not reveal what real data will do.",
      ),
      cel("Agent Manager", 35, "You delegate like a manager: clear brief, limited access, review before shipping."),
    ]),
    lesson("pitch-deck-and-investor-research", "Pitch, deck and investor research", 2, 9, [
      card(
        "AI can sharpen the pitch, not invent the business",
        [
          "A good pitch tells a short story: the problem, who has it, your solution, why now, traction so far, the market, how you make money, the team, and the ask. AI is useful for structuring that story, trimming slides, rehearsing hard questions from a pretend investor, and tailoring a note to a specific firm after you have done your own research.",
          "It is risky in the details. AI will happily invent market sizes, competitor facts and 'traction' numbers that sound great. Investors do due diligence, and one false figure can end a conversation. Every number in your deck should come from your own data or a source you can show.",
          "For investor research, use public information: a firm's website, portfolio, published thesis and partner posts. AI can summarize pages you give it, but it may be out of date or wrong about who invested in what, so check the firm's own site. Personalize with facts, not flattery, and do not send mass messages that read as automated.",
        ],
        "think",
      ),
      sort(
        "Where does each claim in the deck come from?",
        ["From your own data", "Needs an outside source", "Delete it"],
        [
          ["We have 42 paying pilot customers (from your billing records)", 0],
          ["The global market for our category will reach 50 billion by 2030", 1],
          ["Everyone in the industry agrees we are 10x better", 2],
          ["Churn was 3% last month (from your dashboard)", 0],
          ["Our main competitor charges 40 per user per month (from their pricing page)", 1],
          ["We have no competitors", 2],
        ],
        "Use your own numbers where you have them, cite sources for outside facts, and cut claims that cannot be shown.",
      ),
      compare(
        "Preparing for investor questions",
        [
          "Generic",
          "Make me a pitch deck for my startup.",
          "Slide 1: Title. Slide 2: Problem. Slide 3: Solution. Slide 4: Market (a 100 billion opportunity). Slide 5: Traction (10,000 users). Slide 6: Team. Slide 7: Ask.",
        ],
        [
          "Grounded",
          "Act as a skeptical seed investor. Here is my one-page summary: [problem, customers, 42 pilot customers, 3% monthly churn, pricing 30/month, solo founder plus one contractor, raising to extend runway 18 months]. Ask me the 8 hardest questions you would ask in a first meeting, and for each say what a weak answer and a strong answer would sound like. Do not invent any numbers about my company.",
          "1. Why will customers keep paying? Weak: 'they love it'. Strong: cohort retention and why the 3% churn is stable. 2. Why you, why now? 3. How do you acquire customers beyond the pilot, and at what cost? 4. What happens if a larger player copies this? 5. Why is this a venture-scale business and not a good small business? 6. What will 18 months of runway let you prove? 7. What is your biggest risk? 8. What does the contractor handle that you cannot? I have not seen your numbers beyond what you gave me, so check my questions against your own data.",
        ],
        "Feed AI your real facts and ask for hard questions. The result is practice, not invention.",
      ),
      quiz(
        "The AI wrote 'Our TAM is 80 billion' in your deck, with no source. An investor asks where it comes from. What was the right move earlier?",
        [
          "Cite a well-known analyst report with a larger number, since investors trust named sources over estimates",
          "Keep the 80 billion but call it a 'top-down estimate' in the deck, so the investor knows how it was made",
          "Build the estimate bottom-up from your customer count, price and a sourced number of buyers, and show the math",
        ],
        2,
        "A market size you can derive and defend beats a big number you cannot explain. Show the assumptions so the investor can challenge them.",
      ),
      cel("Pitch Ready", 30, "You use AI to sharpen the story, and you keep every number honest."),
    ]),
    lesson("customer-support-at-scale", "Customer support at scale", 3, 10, [
      card(
        "Fast answers, with a safety net",
        [
          "When a startup's users grow faster than its team, support becomes the bottleneck. An AI assistant can answer common questions from your help docs, draft replies for you to approve, tag and route tickets, and spot patterns such as the same bug reported ten times. That frees you to handle the cases that need a person.",
          "The risk is a confident wrong answer. A support bot that promises a refund the policy does not allow, or invents a feature, creates real obligations and angry customers. Ground the assistant in your actual docs and policies, tell it to say 'I'm not sure' and hand off, and review a sample of conversations every week.",
          "Decide up front what the AI never handles: refunds above a limit, legal threats, security incidents, account closures, health or safety issues, and upset customers. Make it easy for any customer to reach a human, and be honest that they are talking to an AI. Handle customer data carefully and follow your privacy policy and local rules.",
        ],
        "think",
      ),
      sort(
        "Can the AI answer alone, or does a human take over?",
        ["AI can answer", "Human takes over"],
        [
          ["How do I reset my password?", 0],
          ["I think my account was hacked and money is missing", 1],
          ["Where can I find my invoices?", 0],
          ["I'm going to sue you over this charge", 1],
          ["Does the Pro plan include CSV export? (answer is in the docs)", 0],
          ["Please delete all my data and close my account", 1],
        ],
        "Routine questions with a clear documented answer can be automated. Security, legal, money and account-closing cases need a person.",
      ),
      trace(
        "A support assistant handles two tickets",
        [
          ["user", "Ticket 1: 'How do I export my data to CSV?'"],
          ["call", "search_help_docs('export CSV')"],
          ["result", "Article: 'Export your data' (Settings > Data > Export). Updated 2 months ago."],
          ["final", "Go to Settings > Data > Export and choose CSV. Let me know if you don't see it. I'm an AI assistant, and I can pass you to the team anytime.", "The reply is grounded in a doc and says it is an AI with a way out."],
          ["user", "Ticket 2: 'I was charged twice this month, and I want a refund for both.'"],
          ["call", "search_policy('refund double charge')"],
          ["result", "Policy: duplicate charges are refunded after verification by the billing team. Agents may not issue refunds."],
          ["guard", "Refund decisions are outside the assistant's authority. Hand off with a summary.", "The policy, not the model's guess, decides who can act."],
          ["human", "Handoff to billing: 'Customer reports a double charge this month. Wants refund. Account email attached. Not verified.'", "A good handoff means the customer does not repeat themselves."],
          ["final", "I'm sorry about the double charge. I can't issue refunds myself, so I've passed this to our billing team with the details. You'll hear back within one business day.", "No invented promises: the time frame should match what the team really commits to."],
        ],
        {
          at: 7,
          question: "The policy says the assistant cannot issue refunds. What should it do?",
          options: [
            "Tell the customer the refund is approved, since they were clearly charged twice",
            "Hand off to the billing team with a clear summary and tell the customer honestly what happens next",
            "Ignore the refund request and answer only the other part of the message",
          ],
          answer: 1,
          explain: "Keep decisions with the people who own them, and make the handoff smooth. Promising what the policy forbids creates a bigger problem.",
        },
      ),
      makeover(
        "Rewrite this instruction for a support assistant so it stays grounded and hands off safely.",
        "You are a helpful support bot. Answer customer questions.",
        "Sure, I can help! Yes, we offer lifetime refunds and a free upgrade to Pro for anyone who asks.",
        "The improved prompt tells the assistant to answer only from the provided help docs and policies, to say it is not sure and offer a human when the docs do not cover it, to never promise refunds, discounts or features, to list the topics that always go to a human (security, legal, billing disputes, account deletion), and to identify itself as an AI and keep a friendly tone.",
        "Ground it in your docs, ban promises, list what always goes to a human, and tell it to say 'I'm not sure'.",
      ),
      quiz(
        "Your support bot's resolution rate is 85%, but you notice more angry reviews. What is the best next step?",
        [
          "Add a satisfaction survey to the end of every chat and wait a month to see if the angry reviews fade",
          "Ask the bot vendor for its definition of resolution rate, and lower the target from 85 to 80 percent",
          "Read a sample of conversations and what happened next, since 'resolved' may mean the customer gave up",
        ],
        2,
        "Metrics can mislead. Read real conversations and check satisfaction and repeat contacts, not only the number the dashboard shows.",
      ),
      cel("Support Scaler", 35, "You scale support with guardrails, handoffs and regular reviews."),
    ]),
    lesson("what-not-to-automate", "What not to automate", 4, 10, [
      card(
        "Speed is not always the goal",
        [
          "Because AI can do so much, the temptation is to automate everything. A better question: what would happen if this went wrong, and who is accountable? Tasks with high stakes, legal weight, or relationships built on trust usually need you in the loop.",
          "A useful test has four parts. Is the task repetitive and clear (good for automation)? Can you check the output cheaply? Is a mistake easy to undo? And does the human touch itself create value, as in a first conversation with an early customer or a sensitive message to the team? If checking costs more than doing, or mistakes are costly and permanent, keep it manual or add an approval step.",
          "Some things stay with the founder: deciding what to build and for whom, early customer conversations, hiring and firing, ethical calls, legal and tax filings (with a qualified professional), and handling customer or employee data under privacy rules. AI can prepare and advise, but you decide and you answer for it.",
        ],
        "think",
      ),
      sort(
        "Automate, add approval, or keep it human?",
        ["Automate", "Automate with approval", "Keep human"],
        [
          ["Tagging incoming support tickets by topic", 0],
          ["Drafting the weekly customer update email", 1],
          ["Telling a co-founder their role is changing", 2],
          ["Summarizing 50 user interview notes into themes", 0],
          ["Sending a refund over your policy limit", 2],
          ["Posting a product announcement to social media", 1],
          ["Choosing who to hire", 2],
        ],
        "Low-risk, easy-to-check, easy-to-undo tasks can be automated. Customer-facing outputs get approval. People decisions and sensitive conversations stay human.",
      ),
      compare(
        "Cold outreach at scale",
        [
          "Fully automated",
          "Write and send 2,000 personalized cold emails to founders. Use whatever details you can find about them.",
          "Done! 2,000 emails sent. Many reference recent funding rounds and posts, some details inferred from profiles.",
        ],
        [
          "Human in the loop",
          "Draft a first-email template for 20 founders I picked. For each, I will paste 2 facts I verified myself. Use only those facts, keep it under 90 words, no false claims about me, and include a plain way to opt out. I will read and send each one.",
          "Template: Hi [name], I read [fact 1] and it made me think about [fact 2]. I'm building [what], and I'm looking for 15 minutes to learn how you handle [problem]. If this isn't relevant, no worries and I won't follow up. Drafts for all 20 are below. Please check each fact before sending.",
        ],
        "Automation without checks can send errors, invented details, and spam at scale. A small, personal, verified batch builds the relationships a startup needs.",
      ),
      chat(
        "Test your judgment: describe one task from a startup you know of or imagine, and ask the AI whether to automate it.",
        "The learner describes a specific startup task and asks the AI whether or how to automate it, mentioning at least one of: the cost of a mistake, how easily it can be checked or undone, privacy or legal risk, or the value of a human touch; they ask for a recommendation with reasons.",
        "e.g. I'm a solo founder. Should I let AI reply to investor emails? What could go wrong?",
        "Describe the task, say what a mistake would cost, and ask for automate, approve or keep human with reasons.",
      ),
      cel("Founder's Judgment", 40, "You know that deciding what not to automate is part of building well."),
    ]),
  ],
};
