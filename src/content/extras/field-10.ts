import type { LessonExtra } from "@/lib/types";

export const EXTRAS_FIELD_10: Record<string, LessonExtra> = {
  "ai-for-economics-and-policy/finding-and-cleaning-public-data": {
    "hook": "A table of 'inflation' arrives and one column looks 1,000 times too big. Who catches it: you, or the AI that cleaned it?",
    "goals": [
      "Choose which data-finding steps to hand to AI and which to verify yourself",
      "Spot common traps in public data such as units, missing-value codes and series breaks",
      "Ask an AI to clean a file and keep a change log"
    ],
    "examples": [
      {
        "type": "example",
        "title": "Housing costs for a city report",
        "context": "At a city hall",
        "setup": "Tessa, an analyst, needs monthly rent data for a council briefing and asks an AI where to look.",
        "steps": [
          "The AI lists a statistics office, a central bank portal and a regional housing agency as likely sources.",
          "Tessa opens each site herself. Two have a rent index; the third page does not exist.",
          "She notes the base year and seasonal adjustment from each source's methodology page.",
          "She picks the national index and writes down why, so a colleague can repeat her choice."
        ],
        "takeaway": "AI proposes places to look. You confirm the source exists and says what you think it says."
      },
      {
        "type": "example",
        "title": "A file with footnotes",
        "context": "In a student project",
        "setup": "Kofi downloads a wide table of unemployment by region and year with notes at the bottom.",
        "steps": [
          "He asks the AI for pandas code to reshape it to long format: one row per region and year.",
          "The first run gives 'Source: national agency' as a region with a text value in the number column.",
          "Kofi sees that a footnote row was read as data and tells the AI to skip the last 4 rows.",
          "He asks for a printed row count before and after: 312 rows become 308 after dropping the notes."
        ],
        "takeaway": "Cleaning code can read footnotes as data. Row counts before and after reveal it."
      },
      {
        "type": "example",
        "title": "When the units are wrong",
        "context": "When it goes wrong",
        "setup": "Mei merges a GDP table with a population table to compute GDP per person.",
        "steps": [
          "The AI's script runs without errors and reports GDP per person of 0.04 for one country.",
          "Mei looks at the notes: GDP is in millions of currency units, population in thousands.",
          "The AI had never been told the units, so it divided them as if they matched.",
          "She asks the AI to convert both to base units, adds a unit check to the script, and the value becomes plausible."
        ],
        "takeaway": "A script that runs is not a script that is right. Check units and sanity-check a few values by hand."
      }
    ],
    "practice": [
      {
        "type": "sort",
        "title": "Check it yourself, or let the AI draft it?",
        "bins": [
          "AI can draft it",
          "Check at the source"
        ],
        "items": [
          {
            "text": "Python to rename columns to snake_case",
            "bin": 0
          },
          {
            "text": "Whether the series was redefined in 2014",
            "bin": 1
          },
          {
            "text": "An explanation of what 'nominal' means",
            "bin": 0
          },
          {
            "text": "The URL of the dataset the AI suggested",
            "bin": 1
          },
          {
            "text": "Code to plot the series by year",
            "bin": 0
          }
        ],
        "explain": "Drafting and explaining are safe; existence of sources and definitions are facts to confirm at the source."
      },
      {
        "type": "quiz",
        "question": "A file marks missing values with '..'. The AI's code reads the column as text. What is the likely cause and fix?",
        "options": [
          "The data are corrupt, so discard the file and look for another source of the data",
          "The column is mostly text, so convert it by replacing each '..' with zero",
          "'..' is read as text; tell the code to treat it as a missing value when loading"
        ],
        "answer": 2,
        "explain": "Missing-value codes are common in public data. Declare them as missing when loading; replacing them with zero would quietly bias your results."
      }
    ],
    "recap": [
      "Public data often needs reshaping, unit checks and missing-value handling before analysis.",
      "AI may invent source names or series IDs, so open each source yourself.",
      "Ask for a change log with row counts, and keep the raw file untouched.",
      "Dropped or filled data can bias results; look at what was removed."
    ],
    "vocab": [
      {
        "term": "Series break",
        "def": "A change in definition or method that makes numbers before and after hard to compare."
      },
      {
        "term": "Long format",
        "def": "A table with one row per observation, such as region and year."
      },
      {
        "term": "Nominal vs real",
        "def": "Nominal values are in current prices; real values are adjusted for inflation."
      }
    ],
    "tryIt": "Pick a public series you know of, such as a national unemployment rate, and ask an AI how it is defined. Then find the agency's own definition and compare."
  },
  "ai-for-economics-and-policy/running-analyses-with-an-agent": {
    "hook": "An agent can run 50 regressions before lunch. Which one do you report, and how do you decide in advance?",
    "goals": [
      "Describe a safe workflow for an agent-run analysis",
      "Check N, merges and standard errors in an agent's script",
      "Word regression results as associations unless the design supports causal claims"
    ],
    "examples": [
      {
        "type": "example",
        "title": "Pre-specifying the main model",
        "context": "In a policy unit",
        "setup": "Rosa wants to see if a school meals program relates to attendance across districts.",
        "steps": [
          "Before any code, she writes: outcome is attendance rate, treatment is program rollout, controls are district size and income, errors clustered by district.",
          "She asks the agent to implement exactly that and save a script.",
          "The agent returns a coefficient of 1.8 percentage points with a wide interval.",
          "She adds two robustness checks she listed in advance, rather than hunting for a stronger result."
        ],
        "takeaway": "Decide the main specification first. It keeps you from choosing results because they look good."
      },
      {
        "type": "example",
        "title": "A merge that doubled the rows",
        "context": "In a research office",
        "setup": "Ibrahim asks an agent to merge a firm table with an industry table.",
        "steps": [
          "The agent reports N = 9,400 for a sample he expected to have 4,700 firms.",
          "He asks it to print the number of rows per firm after the merge.",
          "Each firm appears twice because the industry table has two codes per firm.",
          "He tells the agent to keep the primary code only and re-run; N becomes 4,700."
        ],
        "takeaway": "Always check N after a merge. A silent duplicate can shrink standard errors and mislead."
      },
      {
        "type": "example",
        "title": "Causal language from a simple regression",
        "context": "When it goes wrong",
        "setup": "An agent writes: 'Higher tutoring spending causes higher test scores' from a cross-district regression.",
        "steps": [
          "Yuki reads the script. It compares districts with no random or natural variation in spending.",
          "Richer districts probably spend more and also have higher scores for other reasons.",
          "She edits the sentence to 'is associated with' and adds the omitted-variable concern.",
          "She notes that a causal claim would need a design such as an experiment or a credible natural experiment."
        ],
        "takeaway": "Fit does not equal cause. Match the claim to the design."
      }
    ],
    "practice": [
      {
        "type": "makeover",
        "task": "Rewrite this request so the agent cannot quietly fish for a result.",
        "weak": "Analyze the effect of minimum wage on employment and tell me what you find.",
        "weakReply": "I tried several models. The best one shows a significant negative effect of minimum wage on employment (p = 0.03).",
        "check": "The improved prompt states the question, outcome and comparison in advance, names the dataset and model to run first, asks the agent to log every specification it tries and report all of them, asks it to label anything extra as exploratory, and asks to see the code and data cleaning steps.",
        "hint": "'The best one' hides how many were tried. What would you fix before it starts?"
      },
      {
        "type": "quiz",
        "question": "An agent runs 40 model variations and tells you the 'best' one has p = 0.04. What is the main concern?",
        "options": [
          "Nothing, as long as the agent reports that 0.04 is below the usual 0.05 threshold",
          "Some of 40 tries will look significant by chance, so a model chosen in advance matters more",
          "Too few were run; try 400 to check that the best model holds up"
        ],
        "answer": 1,
        "explain": "Multiple testing inflates false positives. Report all specifications you tried or stick to a plan made in advance."
      },
      {
        "type": "sort",
        "title": "Which claim fits an observational regression?",
        "bins": [
          "Reasonable wording",
          "Overreach"
        ],
        "items": [
          {
            "text": "Spending is associated with higher scores in this sample",
            "bin": 0
          },
          {
            "text": "Spending raises scores by 4 points",
            "bin": 1
          },
          {
            "text": "The data are consistent with a small positive link",
            "bin": 0
          },
          {
            "text": "Proves the program works",
            "bin": 1
          }
        ],
        "explain": "Association language fits observational data; causal verbs need a design."
      }
    ],
    "recap": [
      "Write the question and model before running code.",
      "Ask for a saved script you can re-run, and print N and merge counts.",
      "Read the code: weights, standard errors and filters matter.",
      "Report effect size with uncertainty, and use association language unless the design supports cause."
    ],
    "vocab": [
      {
        "term": "Clustered standard errors",
        "def": "Standard errors that allow observations in the same group, such as a state, to be related."
      },
      {
        "term": "Fixed effects",
        "def": "Controls that absorb stable differences between units like states or years."
      },
      {
        "term": "P-hacking",
        "def": "Trying many analyses and reporting the one that looks significant."
      }
    ],
    "tryIt": "Take a simple dataset and ask an AI to write the analysis script. Before running, write down what N you expect and check it afterward."
  },
  "ai-for-economics-and-policy/reading-papers-critically": {
    "hook": "An AI summary says a study 'proves' a policy works. What did the paper itself say it could not show?",
    "goals": [
      "Extract question, method, result and limits from a paper with AI help",
      "Verify numbers and citations against the paper itself",
      "Raise objections about external validity"
    ],
    "examples": [
      {
        "type": "example",
        "title": "Triage before reading",
        "context": "In a graduate seminar",
        "setup": "Tariq has 12 papers for a literature review and a week.",
        "steps": [
          "He asks an AI for the question, method and main result of each abstract.",
          "He marks the 4 closest to his question and reads those fully.",
          "For each, he checks the main table against the AI's number and finds one mismatch.",
          "He corrects his notes from the paper, not the summary."
        ],
        "takeaway": "AI is a good triage tool. The paper is the source of truth."
      },
      {
        "type": "example",
        "title": "Hunting for objections",
        "context": "At a think tank",
        "setup": "Lina must brief on a study of job training programs.",
        "steps": [
          "She asks: 'List three serious objections a referee might raise about this design.'",
          "The AI suggests selection into the program, attrition and one-region sample.",
          "Lina checks the paper and finds attrition was 20% and discussed in an appendix.",
          "She includes both the finding and the concerns in her note."
        ],
        "takeaway": "Asking for objections surfaces limits you would otherwise skim past."
      },
      {
        "type": "example",
        "title": "A citation that does not exist",
        "context": "When it goes wrong",
        "setup": "Ben asks an AI for studies on rent control and supply. It names a 2012 paper with authors and a journal.",
        "steps": [
          "Ben searches the journal site and a scholarly database. No such article appears.",
          "He asks the AI for a link; it gives one that leads to an unrelated page.",
          "He drops the citation and searches the topic himself to find real work.",
          "He adds a note to his process: no cite without opening the paper."
        ],
        "takeaway": "A confident citation is not evidence of existence. Find it or drop it."
      }
    ],
    "practice": [
      {
        "type": "quiz",
        "question": "A paper's effect is 5 points with a 95% interval from -2 to 12. How should you describe it?",
        "options": [
          "Positive: the estimate is 5 points and most of the interval lies above zero",
          "Not significant, so there is no effect and it can be reported as zero",
          "Positive on average but uncertain; consistent with no effect or a small negative one"
        ],
        "answer": 2,
        "explain": "The interval includes zero, so the result is imprecise. Most of it lies above zero, but that is not enough to call it clearly positive, and 'not significant' does not mean 'no effect'."
      },
      {
        "type": "sort",
        "title": "Ask the AI or check the paper?",
        "bins": [
          "Ask the AI",
          "Check the paper"
        ],
        "items": [
          {
            "text": "Explain 'external validity'",
            "bin": 0
          },
          {
            "text": "What sample size was used?",
            "bin": 1
          },
          {
            "text": "Suggest follow-up questions to ask the authors",
            "bin": 0
          },
          {
            "text": "What did Table 4 report for women?",
            "bin": 1
          }
        ],
        "explain": "Concepts and questions suit AI; specific numbers and design details must come from the paper."
      }
    ],
    "recap": [
      "Use AI to explain concepts and to triage; verify figures in the paper.",
      "Look for design, effect size with uncertainty, sample and stated limits.",
      "Never cite a paper you have not found and opened.",
      "Ask whether results would apply to your setting."
    ],
    "vocab": [
      {
        "term": "Identification strategy",
        "def": "How a study isolates a causal effect, such as randomization or a natural experiment."
      },
      {
        "term": "External validity",
        "def": "Whether findings carry over to other places, times or groups."
      },
      {
        "term": "Attrition",
        "def": "Participants lost between the start and end of a study."
      }
    ],
    "tryIt": "Choose a paper you can access, ask an AI for its design, then check two of its claims against the paper's tables."
  },
  "ai-for-economics-and-policy/writing-policy-memos": {
    "hook": "Your minister reads the first three lines. What must they say?",
    "goals": [
      "Structure a memo with the recommendation first",
      "Use AI to condense and polish without adding unsourced facts",
      "Protect confidential data when using AI tools"
    ],
    "examples": [
      {
        "type": "example",
        "title": "From 20 pages to one",
        "context": "In a ministry",
        "setup": "Ama has a long report and a minister who has five minutes.",
        "steps": [
          "She pastes the report text and asks for a one-page memo, recommendation first, using only facts in the text.",
          "The AI produces a draft with three options and page references.",
          "She checks each number against the report and removes one the AI had rounded incorrectly.",
          "She adds the political constraint the report omitted, because only she knows it."
        ],
        "takeaway": "AI can compress. You supply judgment about what the reader needs."
      },
      {
        "type": "example",
        "title": "Plain-language summary",
        "context": "At a city council",
        "setup": "Paulo needs a public summary of a budget analysis.",
        "steps": [
          "He asks for plain language, 8th-grade reading level, keeping all figures unchanged.",
          "He compares each figure line by line to the analysis.",
          "One sentence now implies savings are guaranteed; he rewrites it to 'projected'.",
          "He publishes with a link to the full analysis."
        ],
        "takeaway": "Simplify words, not claims. Re-check anything that changes certainty."
      },
      {
        "type": "example",
        "title": "Sensitive data in a prompt",
        "context": "When it goes wrong",
        "setup": "Keiko pastes a draft with unpublished confidential figures from a ministry into a public AI tool.",
        "steps": [
          "She realizes the figures are marked internal and the tool's data use is unclear.",
          "She stops, deletes the conversation if she can, and tells her supervisor.",
          "The team agrees to use an approved tool, or to use anonymized or rounded stand-in numbers.",
          "She learns the rule: check the data policy before pasting."
        ],
        "takeaway": "Know your organization's rules about data before you use any AI tool."
      }
    ],
    "practice": [
      {
        "type": "sort",
        "title": "Where does this belong in a memo?",
        "bins": [
          "Recommendation",
          "Evidence",
          "Risk"
        ],
        "items": [
          {
            "text": "Approve the pilot in March.",
            "bin": 0
          },
          {
            "text": "Enrollment rose in 38 of 50 test schools (cite source).",
            "bin": 1
          },
          {
            "text": "Rural schools were not included, so results may differ.",
            "bin": 2
          },
          {
            "text": "A rise in costs could reduce the benefit.",
            "bin": 2
          }
        ],
        "explain": "Lead with the decision, support it with sourced evidence, and be explicit about limits."
      },
      {
        "type": "quiz",
        "question": "The AI drafts a memo and adds 'experts agree' with no source. What now?",
        "options": [
          "Remove it or replace it with a specific, sourced statement",
          "Keep it, since the AI probably drew it from real research it was trained on",
          "Soften it to 'many experts agree' so it does not overclaim"
        ],
        "answer": 0,
        "explain": "Vague authority claims cannot be checked, and softening one leaves it unchecked. Cite specific sources or cut the claim."
      }
    ],
    "recap": [
      "Put the recommendation first, then options, evidence and risks.",
      "Give the AI the facts and say not to add numbers.",
      "Check every figure against its source.",
      "Protect confidential data and follow your organization's rules."
    ],
    "vocab": [
      {
        "term": "Bottom line up front",
        "def": "Starting with the conclusion or recommendation."
      },
      {
        "term": "Trade-off",
        "def": "What you give up to get a benefit."
      },
      {
        "term": "Stakeholder",
        "def": "A person or group affected by or interested in a decision."
      }
    ],
    "tryIt": "Write a three-sentence recommendation on a local issue. Ask an AI to tighten it without adding facts, then check what it changed."
  },
  "ai-for-economics-and-policy/uncertainty-and-honest-claims": {
    "hook": "A forecast says 3.0%. Would you plan differently if it said 'somewhere between 1.4% and 3.9%'?",
    "goals": [
      "Report estimates with ranges and assumptions",
      "Rewrite overconfident AI text to match the evidence",
      "Describe the limits of a scenario range"
    ],
    "examples": [
      {
        "type": "example",
        "title": "Reporting a range",
        "context": "At a central bank desk",
        "setup": "Elif's model gives 2.1% inflation next year.",
        "steps": [
          "She runs the model with three scenarios for energy prices and one for wages.",
          "Outputs range from 1.6% to 2.9%.",
          "She writes 'base case 2.1%; scenarios 1.6% to 2.9% under these assumptions'.",
          "She asks the AI to polish the wording and checks that the range survived."
        ],
        "takeaway": "Give the central estimate and the range together, with the assumptions."
      },
      {
        "type": "example",
        "title": "Local result, wide claim",
        "context": "At a news desk",
        "setup": "A study finds a tutoring program helped in one city. A draft headline says 'Tutoring works'.",
        "steps": [
          "The reporter asks the AI to suggest a headline matching the evidence.",
          "It offers 'Tutoring program raised scores in one city, study finds'.",
          "The reporter checks the study's sample and agrees.",
          "The article adds that results may differ elsewhere."
        ],
        "takeaway": "Keep the place, group and design in the claim."
      },
      {
        "type": "example",
        "title": "Precision that is not real",
        "context": "When it goes wrong",
        "setup": "An AI summary says 'the policy will cut emissions by 11.37%'. The analysis assumed fixed behavior.",
        "steps": [
          "Sam notices four significant digits on an estimate with large assumptions.",
          "He asks the team what a plausible range is; sensitivity runs show 6% to 15%.",
          "He rewrites to 'roughly 6% to 15%, depending on how behavior changes'.",
          "He moves the assumptions into the main text."
        ],
        "takeaway": "False precision looks like certainty. Round, give a range, and state the assumptions."
      }
    ],
    "practice": [
      {
        "type": "makeover",
        "task": "Rewrite this request so the sentence for a policy brief matches what the evidence actually supports.",
        "weak": "Write one sentence for our policy brief saying what this study found: tutoring raised test scores by 2 points (95% interval from -1 to 5).",
        "weakReply": "Tutoring significantly improves test scores.",
        "check": "The improved prompt asks for the estimate and its range to be stated, in plain language, says not to claim a proven effect or no effect, and asks for a note on how big or small the gain is in practice or what evidence would settle it.",
        "hint": "The interval goes below zero. What should a careful sentence admit?"
      },
      {
        "type": "quiz",
        "question": "A study finds a 2-point gain with a 95% interval of -1 to 5. Best summary?",
        "options": [
          "The study found a 2-point gain, which is probably real because the interval is narrow",
          "About 2 points, but the data are also consistent with no effect",
          "No effect, because the interval crosses zero and so the result is not significant"
        ],
        "answer": 1,
        "explain": "Report the estimate and the range. A range that includes zero neither proves no effect nor proves the gain."
      },
      {
        "type": "sort",
        "title": "Does the wording fit?",
        "bins": [
          "Fits the evidence",
          "Overstates"
        ],
        "items": [
          {
            "text": "Under these assumptions, growth is projected between 1.4% and 3.9%",
            "bin": 0
          },
          {
            "text": "Growth will be 3%",
            "bin": 1
          },
          {
            "text": "Studies suggest a small association",
            "bin": 0
          },
          {
            "text": "It is a proven fact",
            "bin": 1
          }
        ],
        "explain": "Use conditional, calibrated language."
      }
    ],
    "recap": [
      "Report ranges, not only a single number.",
      "State assumptions inside the claim.",
      "A scenario range covers only what you varied.",
      "Ask the AI to keep uncertainty when simplifying."
    ],
    "vocab": [
      {
        "term": "Confidence interval",
        "def": "A range that reflects sampling uncertainty around an estimate."
      },
      {
        "term": "Sensitivity analysis",
        "def": "Testing how results change when assumptions change."
      },
      {
        "term": "False precision",
        "def": "Reporting more detail than the evidence supports."
      }
    ],
    "tryIt": "Take a number from a news article. Write one sentence that reports it with a range and one assumption, and check it with an AI for overclaiming."
  },
  "ai-for-startups-and-founders/validating-an-idea-fast": {
    "hook": "Your friends love your idea. Does that mean anyone will pay?",
    "goals": [
      "Design interviews about past behavior",
      "Tell strong evidence from weak signals",
      "Use AI to prepare tests without treating it as a customer"
    ],
    "examples": [
      {
        "type": "example",
        "title": "Ten interviews",
        "context": "A solo founder",
        "setup": "Zainab wants to build a tool for dog walkers to schedule clients.",
        "steps": [
          "She asks the AI for questions about the last time scheduling went wrong and current tools used.",
          "She interviews 10 dog walkers found through local groups.",
          "7 describe double-booked slots; 4 pay for a calendar app already.",
          "She decides the problem is real enough for a pilot."
        ],
        "takeaway": "Past behavior and current workarounds are better signals than opinions."
      },
      {
        "type": "example",
        "title": "Landing page test",
        "context": "A small bakery",
        "setup": "Omar considers a subscription for weekly sourdough.",
        "steps": [
          "AI drafts a landing page and a short sign-up form with a clear price.",
          "He shares it with 300 local people and neighbors.",
          "18 sign up with a deposit-free reservation; 6 pay a small refundable deposit.",
          "He treats the 6 as strong evidence and 18 as interest."
        ],
        "takeaway": "Money or time given is stronger than clicks."
      },
      {
        "type": "example",
        "title": "Synthetic customers",
        "context": "When it goes wrong",
        "setup": "Lea asks an AI to roleplay 20 customers and everyone loves her app.",
        "steps": [
          "She notices the answers are generic and agreeable.",
          "She realizes the AI has no real budget or alternatives.",
          "She uses the roleplay to rehearse questions only.",
          "Then she books five real calls."
        ],
        "takeaway": "AI customers can help you practice. They cannot give you market evidence."
      }
    ],
    "practice": [
      {
        "type": "sort",
        "title": "Strong evidence or weak signal?",
        "bins": [
          "Strong",
          "Weak"
        ],
        "items": [
          {
            "text": "A customer prepays for a pilot",
            "bin": 0
          },
          {
            "text": "A relative says it's great",
            "bin": 1
          },
          {
            "text": "A competitor's customers describe switching costs they paid",
            "bin": 0
          },
          {
            "text": "A chatbot says it's promising",
            "bin": 1
          }
        ],
        "explain": "Costly actions are strong signals."
      },
      {
        "type": "quiz",
        "question": "Which interview question is best?",
        "options": [
          "If we built this, how much would you expect to pay for it each month?",
          "What features would make this a must-have for you in future?",
          "Tell me about the last time this went wrong and what you did"
        ],
        "answer": 2,
        "explain": "Ask about the past and about what people actually did. Questions about future spending or wish lists collect polite guesses."
      }
    ],
    "recap": [
      "Validate with real people.",
      "Ask about the last time, not hypothetical futures.",
      "Decide in advance what counts as success.",
      "AI helps design tests, not replace customers."
    ],
    "vocab": [
      {
        "term": "Validation",
        "def": "Gathering evidence that a problem is real and people want a solution."
      },
      {
        "term": "Workaround",
        "def": "What people do today to cope with a problem."
      },
      {
        "term": "Leading question",
        "def": "A question that suggests the answer you want."
      }
    ],
    "tryIt": "Write five interview questions about the last time someone had a problem you care about, then ask an AI to find any leading ones."
  },
  "ai-for-startups-and-founders/a-one-person-team-with-agents": {
    "hook": "You can hire agents in minutes. Who reviews what they ship?",
    "goals": [
      "Write a clear brief for an agent",
      "Choose least-privilege access",
      "Keep human approval where mistakes are costly"
    ],
    "examples": [
      {
        "type": "example",
        "title": "A research agent",
        "context": "A solo founder",
        "setup": "Ingrid needs a comparison of five competitors' pricing pages.",
        "steps": [
          "She gives the agent the five URLs and asks for a table of plans and prices with the page it came from.",
          "It returns a table with sources.",
          "She spot-checks two rows against the pages and finds one outdated.",
          "She treats the table as a draft."
        ],
        "takeaway": "Ask for sources so you can spot-check."
      },
      {
        "type": "example",
        "title": "Coding agent on a branch",
        "context": "A two-person startup",
        "setup": "Ravi asks an agent to add a settings page.",
        "steps": [
          "The brief says work on a branch, add tests, do not touch billing, and show a diff.",
          "The agent produces a diff and passing tests.",
          "Ravi reads the diff and notices it logs user emails.",
          "He asks for the logging to be removed before merging."
        ],
        "takeaway": "Review diffs for side effects, not just passing tests."
      },
      {
        "type": "example",
        "title": "Too much access",
        "context": "When it goes wrong",
        "setup": "An agent with write access to production deletes duplicate-looking rows.",
        "steps": [
          "The rows were real customers with similar names.",
          "The founder restores from backup.",
          "She changes the setup: agents get read-only access and a test copy.",
          "Destructive actions now need her approval."
        ],
        "takeaway": "Give least access and keep backups."
      }
    ],
    "practice": [
      {
        "type": "chat",
        "goal": "You are a solo founder handing inbox triage and demo-call scheduling to an AI agent. Write the brief you would give it.",
        "check": "The brief states the goal, what the agent may do and what it must never do (for example sending money, replying to investors or deleting email), how it will know the job is done, and when to stop and ask the founder. It should be specific, not a vague one-liner.",
        "placeholder": "You are my assistant for the next two weeks. Your job is to sort my inbox and book demo calls with customers. You may...",
        "hint": "Cover the goal, the limits, the finish line and when it should check with you."
      },
      {
        "type": "sort",
        "title": "Safe or needs a gate?",
        "bins": [
          "Safe",
          "Needs a gate"
        ],
        "items": [
          {
            "text": "Read-only report from a dashboard",
            "bin": 0
          },
          {
            "text": "Deleting records in production",
            "bin": 1
          },
          {
            "text": "Drafting a reply for review",
            "bin": 0
          },
          {
            "text": "Issuing refunds automatically",
            "bin": 1
          }
        ],
        "explain": "Reading and drafting are low risk; changing live data or money needs approval."
      },
      {
        "type": "quiz",
        "question": "Best first step for a new agent task?",
        "options": [
          "Describe the goal in one sentence and let it work out the rest, then fix issues as they appear",
          "Write a short brief: goal, limits, how you will know it is done, and what it must not touch",
          "Start with a small, low-risk task and give it broad access so it can learn your setup"
        ],
        "answer": 1,
        "explain": "A clear brief limits surprises. Broad access and open-ended goals leave you finding problems after the fact."
      }
    ],
    "recap": [
      "Delegate like a manager: goal, boundaries, definition of done.",
      "Use least-privilege access and a test environment.",
      "Review diffs and outputs before shipping.",
      "Keep backups for anything destructive."
    ],
    "vocab": [
      {
        "term": "Least privilege",
        "def": "Giving only the access needed for the job."
      },
      {
        "term": "Diff",
        "def": "A view of what changed between two versions of code."
      },
      {
        "term": "Approval gate",
        "def": "A step where a human must say yes before an action happens."
      }
    ],
    "tryIt": "Write a five-line brief for a small task you could give an agent, including one thing it must not do."
  },
  "ai-for-startups-and-founders/pitch-deck-and-investor-research": {
    "hook": "An investor asks where your market size comes from. Can you show the math?",
    "goals": [
      "Structure a pitch around a clear story",
      "Use AI to rehearse hard questions without inventing facts",
      "Research investors using sources you check"
    ],
    "examples": [
      {
        "type": "example",
        "title": "Bottom-up market size",
        "context": "A seed-stage founder",
        "setup": "Hana sells scheduling software to small clinics.",
        "steps": [
          "She counts clinics in her region from a public directory: 1,200.",
          "She multiplies by a realistic price of 100 per month.",
          "She asks the AI to check her arithmetic and state the assumptions.",
          "She presents the estimate with the assumptions on the slide."
        ],
        "takeaway": "Build the number from parts you can defend."
      },
      {
        "type": "example",
        "title": "Mock investor",
        "context": "At home, before a meeting",
        "setup": "Diego asks an AI to play a skeptical investor.",
        "steps": [
          "He gives it his real metrics and asks for the eight hardest questions.",
          "The AI asks about churn, acquisition cost and defensibility.",
          "He writes answers and finds he has no data on acquisition cost.",
          "He collects it before the meeting."
        ],
        "takeaway": "Rehearsal reveals gaps in your evidence."
      },
      {
        "type": "example",
        "title": "A wrong portfolio claim",
        "context": "When it goes wrong",
        "setup": "An AI says a firm invested in a company that Sam wants to reference.",
        "steps": [
          "Sam checks the firm's website; the company is not listed.",
          "The AI had mixed it up with a similar name.",
          "He rewrites the email using only what the website shows.",
          "He avoids a mistake that would show he had not done homework."
        ],
        "takeaway": "Verify investor facts on their own pages."
      }
    ],
    "practice": [
      {
        "type": "makeover",
        "task": "Rewrite this request so the investor email is specific and honest rather than generic.",
        "weak": "Write an email to an investor to get a meeting.",
        "weakReply": "Dear Investor, I love everything your firm does and believe our amazing startup is the perfect fit. We are growing fast. Let's meet!",
        "check": "The improved prompt supplies made-up facts about the startup (what it does and one real number), includes one checked fact about the investor, asks for a short email with one clear ask, and tells the AI not to invent claims or flattery and to flag anything the learner should verify.",
        "hint": "What facts does the AI need from you, and what must it not make up?"
      },
      {
        "type": "sort",
        "title": "Source of each claim",
        "bins": [
          "Your data",
          "Outside source",
          "Cut it"
        ],
        "items": [
          {
            "text": "Monthly churn from dashboard",
            "bin": 0
          },
          {
            "text": "Industry growth rate",
            "bin": 1
          },
          {
            "text": "We have no competition",
            "bin": 2
          },
          {
            "text": "Competitor price from their site",
            "bin": 1
          }
        ],
        "explain": "Own data, cited sources, or delete."
      },
      {
        "type": "quiz",
        "question": "The best way to personalize an investor email?",
        "options": [
          "Name two of their portfolio companies from what the AI recalls, to show you did your homework",
          "Open with praise for their recent blog post and keep the rest of the email generic",
          "Cite one recent fact you checked on their site and say honestly why your company fits"
        ],
        "answer": 2,
        "explain": "Verified specifics beat flattery, and portfolio names recalled by an AI may be wrong or out of date."
      }
    ],
    "recap": [
      "A pitch is a clear story with evidence.",
      "AI can rehearse questions; it should not invent numbers.",
      "Build market size from the bottom up.",
      "Check investor facts yourself."
    ],
    "vocab": [
      {
        "term": "TAM",
        "def": "Total addressable market: the total revenue possible if you served everyone who might buy."
      },
      {
        "term": "Traction",
        "def": "Evidence of progress, such as customers or revenue."
      },
      {
        "term": "Runway",
        "def": "How long your cash lasts at current spending."
      }
    ],
    "tryIt": "Write your problem, customer and one proof point in three sentences. Ask an AI which investor question it would ask first."
  },
  "ai-for-startups-and-founders/customer-support-at-scale": {
    "hook": "Your support bot just promised a refund your policy does not allow. Who is responsible?",
    "goals": [
      "Ground a support assistant in docs and policies",
      "Decide which tickets go to a human",
      "Review conversations to catch silent failures"
    ],
    "examples": [
      {
        "type": "example",
        "title": "FAQ answers",
        "context": "A growing app",
        "setup": "Jon's inbox has 200 tickets a week, mostly password and billing questions.",
        "steps": [
          "He gives the assistant his help docs and tells it to answer only from them.",
          "It answers 60% of tickets correctly in a sample he reviews.",
          "For the rest it says it is unsure and hands off.",
          "He reviews 20 conversations weekly."
        ],
        "takeaway": "Grounding and sampling keep quality up."
      },
      {
        "type": "example",
        "title": "Routing urgent tickets",
        "context": "A small online shop",
        "setup": "Nadia wants security and legal tickets flagged.",
        "steps": [
          "The assistant tags messages mentioning fraud, lawyers or data deletion.",
          "These go to her inbox immediately with a summary.",
          "A customer reports a possible account hack and she responds within the hour.",
          "She keeps the bot out of these cases."
        ],
        "takeaway": "Route sensitive cases to people."
      },
      {
        "type": "example",
        "title": "A made-up feature",
        "context": "When it goes wrong",
        "setup": "A bot told a customer the app has an offline mode that does not exist.",
        "steps": [
          "The customer complained after trying to use it.",
          "The team found the docs did not mention offline mode and the bot guessed.",
          "They tightened the instructions: say not sure if the docs do not cover it.",
          "They added a weekly review of answers that mention features."
        ],
        "takeaway": "Bots should say 'not sure' rather than guess."
      }
    ],
    "practice": [
      {
        "type": "sort",
        "title": "AI or human?",
        "bins": [
          "AI answers",
          "Human takes over"
        ],
        "items": [
          {
            "text": "Where is my invoice?",
            "bin": 0
          },
          {
            "text": "I'll file a chargeback and sue you",
            "bin": 1
          },
          {
            "text": "How do I change my email?",
            "bin": 0
          },
          {
            "text": "My account was hacked",
            "bin": 1
          }
        ],
        "explain": "Routine and documented can be automated; high-stakes cases need people."
      },
      {
        "type": "quiz",
        "question": "A bot's 'resolved' rate is high but complaints rise. What next?",
        "options": [
          "Trust the high resolved rate, since complaints are a small share of all chats",
          "Automate the complaint replies too, so customers get answers faster",
          "Read a sample of conversations and look at who contacts support again afterwards"
        ],
        "answer": 2,
        "explain": "Metrics can hide poor outcomes; read real cases and check who comes back."
      }
    ],
    "recap": [
      "Ground the assistant in your docs.",
      "Say not sure and hand off.",
      "List what always goes to a human.",
      "Review samples and be honest that it is an AI."
    ],
    "vocab": [
      {
        "term": "Handoff",
        "def": "Passing a conversation from the AI to a person, with context."
      },
      {
        "term": "Grounded",
        "def": "Answering from supplied documents rather than memory."
      },
      {
        "term": "Escalation",
        "def": "Moving a case to someone with more authority."
      }
    ],
    "tryIt": "List five questions your customers ask. Mark each as AI-safe or human-only and say why."
  },
  "ai-for-startups-and-founders/what-not-to-automate": {
    "hook": "If a task goes wrong and cannot be undone, should a bot do it alone?",
    "goals": [
      "Judge tasks by risk, checkability and human value",
      "Keep approval steps for customer-facing output",
      "Name tasks that stay with the founder"
    ],
    "examples": [
      {
        "type": "example",
        "title": "Weekly newsletter",
        "context": "A solo founder",
        "setup": "Chen wants to automate her customer newsletter.",
        "steps": [
          "AI drafts it from product updates she provides.",
          "She reads and edits before sending.",
          "One draft claims a feature is released that is still in beta.",
          "She fixes it and keeps the approval step."
        ],
        "takeaway": "Draft with AI, approve as a human."
      },
      {
        "type": "example",
        "title": "Hiring",
        "context": "A ten-person startup",
        "setup": "Luis considers using AI to rank candidates.",
        "steps": [
          "He checks the stakes: fairness and legal obligations.",
          "He uses AI only to summarize resumes into neutral notes.",
          "He and a colleague decide who to interview.",
          "He consults local rules."
        ],
        "takeaway": "People decisions need human judgment and legal care."
      },
      {
        "type": "example",
        "title": "Bulk outreach",
        "context": "When it goes wrong",
        "setup": "A founder sends 2,000 AI emails with invented personal details.",
        "steps": [
          "Recipients complain about wrong facts.",
          "Some mark the emails as spam, hurting deliverability.",
          "The founder switches to 20 hand-checked messages.",
          "Response rates and reputation recover."
        ],
        "takeaway": "Scale multiplies errors."
      }
    ],
    "practice": [
      {
        "type": "sort",
        "title": "Automate, approve or keep human?",
        "bins": [
          "Automate",
          "Approve",
          "Human"
        ],
        "items": [
          {
            "text": "Tagging tickets",
            "bin": 0
          },
          {
            "text": "Public announcement",
            "bin": 1
          },
          {
            "text": "Firing someone",
            "bin": 2
          },
          {
            "text": "Summarizing interview notes",
            "bin": 0
          }
        ],
        "explain": "Match automation to risk."
      },
      {
        "type": "quiz",
        "question": "Which task is best to keep manual?",
        "options": [
          "Drafting the weekly summary of support tickets for your own review",
          "Telling your first customer that you are retiring the feature they rely on",
          "Sending a standard receipt after each payment, with the right amount"
        ],
        "answer": 1,
        "explain": "Sensitive relationship moments need a person; routine drafts and receipts are easy to check."
      }
    ],
    "recap": [
      "Ask what happens if it goes wrong.",
      "Automate easy-to-check, easy-to-undo work.",
      "Add approval for anything public.",
      "Keep sensitive decisions human."
    ],
    "vocab": [
      {
        "term": "Human in the loop",
        "def": "A person reviews or approves the AI's work."
      },
      {
        "term": "Reversible",
        "def": "Able to be undone easily."
      },
      {
        "term": "Accountable",
        "def": "Responsible for the outcome."
      }
    ],
    "tryIt": "List your five most frequent tasks and label each automate, approve or human, with a reason."
  }
};
