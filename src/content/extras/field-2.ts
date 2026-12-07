import type { LessonExtra, Step } from "@/lib/types";

type Ex = Extract<Step, { type: "example" }>;
const ex = (title: string, context: string, setup: string, steps: string[], takeaway: string): Ex => ({ type: "example", title, context, setup, steps, takeaway });

export const EXTRAS_FIELD_2: Record<string, LessonExtra> = {
  "coding-agents-for-excel/why-a-coding-agent-beats-copy-paste": {
    hook: "Your 40,000-row export will not fit in a chat box. What if the AI came to the file instead?",
    goals: [
      "Explain why a coding agent working on the real file beats pasting samples into a chat",
      "Set up a safe working copy before an agent touches a workbook",
      "Decide which spreadsheet jobs to hand to an agent and which to keep",
    ],
    examples: [
      ex(
        "From sample to real file",
        "At work: finance team",
        "Yasmin in finance pastes 20 rows of an expense export into a chatbot and asks for a formula to total travel by department.",
        [
          "The chatbot assumes department is column B. In Yasmin's real file it is column D, so the formula returns zero.",
          "She asks a coding agent in a terminal instead. Its first step is to read the real headers with pandas: Date, Employee, Category, Dept, Amount.",
          "It writes the SUMIFS using the actual columns and tests it on all 6,300 rows.",
          "It also reports that 48 rows have Dept in lowercase, which the sample never showed.",
        ],
        "The agent sees the real columns and the real mess. A pasted sample hides both.",
      ),
      ex(
        "The first command is a copy",
        "A freelancer's setup",
        "Mateo, a freelance bookkeeper, wants an agent to restructure a client's workbook, and the client file must never be damaged.",
        [
          "He makes a folder work/ and tells the agent: 'Copy client.xlsx to work/client_v1.xlsx. Only edit files inside work/.'",
          "The agent runs cp client.xlsx work/client_v1.xlsx and works only on the copy.",
          "When Mateo dislikes the result, he deletes work/client_v1.xlsx and starts again. The original in his client folder never changed.",
          "He also checks the file date of the original to confirm it was not touched.",
        ],
        "A copy makes every mistake recoverable. Overwriting from a script has no undo.",
      ),
      ex(
        "The agent that said 'Done'",
        "When it goes wrong",
        "Tessa asks an agent to add a Total column to a payroll sheet and it replies 'Done, all totals added.'",
        [
          "Tessa does not trust the summary and opens the file.",
          "The Total column exists, but the agent wrote the sum as pasted numbers, so changing an hourly rate does not update it.",
          "She also notices the last 12 rows are blank in the new column, because the agent stopped at row 480 of 492.",
          "She asks again: 'Use a live formula in every row to the last data row, then report row counts.' The second run lists 492 formulas.",
        ],
        "A summary is a claim. Open the file, check formulas versus pasted values, and compare row counts.",
      ),
    ],
    practice: [
      {
        type: "makeover",
        task: "Rewrite this request so a coding agent could do the job safely on the real workbook.",
        weak: "Clean up my sales spreadsheet and fix the totals.",
        weakReply: "Done! I cleaned up your sales spreadsheet and fixed the totals. Everything should look good now.",
        check: "The improved prompt says to work on a copy and leave the original untouched, says what 'clean' means (for example duplicates, blanks, inconsistent dates), asks for a list of every change made, and asks for a check such as rows in versus rows out or a total compared with the source.",
        hint: "What would you need to see to trust the result without taking the agent's word for it?",
      },
      {
        type: "quiz",
        question: "An agent finishes a task on your workbook. What is the strongest first check?",
        options: [
          "Ask the agent to list every step it ran and confirm each finished without errors",
          "Read the agent's summary closely, since it says exactly what changed in the workbook",
          "Spot-check rows in the output and compare a total or row count with an independent source",
          "Save over the original so the files match and nothing exists in two versions",
        ],
        answer: 2,
        explain: "Independent evidence beats confidence. Rows and totals can be checked without trusting the agent's own account.",
      },
    ],
    recap: [
      "A coding agent works on the real file, runs its own code and reads its own errors.",
      "Always work on a copy and tell the agent which folder it may touch.",
      "Hand over mechanical, checkable jobs. Keep judgment and sign-off.",
      "Treat the agent's summary as a claim and verify the file.",
    ],
    vocab: [
      { term: "Coding agent", def: "An AI that can read files, run code in a terminal and fix its own errors, working inside a folder you give it." },
      { term: "openpyxl", def: "A Python library that reads and writes .xlsx cells, formulas and formatting." },
      { term: "Reconcile", def: "Check that two numbers that should match, such as a report total and a source total, really do." },
    ],
    tryIt: "Make a copy of any spreadsheet into a folder called work/ and list its sheet names and headers by hand. That is the first thing an agent would do.",
  },

  "coding-agents-for-excel/formulas-the-agent-writes-you-verify": {
    hook: "A formula that never shows an error can still be wrong on 3 percent of rows. How would you know?",
    goals: [
      "Ask an agent for a formula plus an explanation, assumptions and test cases",
      "Choose between XLOOKUP and SUMIFS for a lookup or a conditional total",
      "Verify a formula with spot-checks and a reconciliation",
    ],
    examples: [
      ex(
        "Picking the right function",
        "At work: operations",
        "Kai tracks warehouse stock. He needs the supplier name for each part number, and also the total units per supplier.",
        [
          "For the supplier name he needs one value per row, so the agent writes =XLOOKUP(A2, Parts[PartNo], Parts[Supplier], \"NOT FOUND\").",
          "For total units per supplier he needs a conditional sum, so it writes =SUMIFS(Stock[Units], Stock[Supplier], F2).",
          "He asks the agent to explain both. XLOOKUP fetches a value by key; SUMIFS adds numbers where conditions match.",
          "He tests part 1001 by hand and sees the right supplier.",
        ],
        "Lookup returns one value for a key. SUMIFS totals many rows that meet conditions.",
      ),
      ex(
        "Making a long formula readable with LET",
        "Margin report",
        "Leila has =(SUMIFS(Sales[Rev],Sales[Reg],A2)-SUMIFS(Sales[Cost],Sales[Reg],A2))/SUMIFS(Sales[Rev],Sales[Reg],A2) and nobody can read it.",
        [
          "She asks the agent to rewrite it with LET and keep the result identical.",
          "It returns =LET(rev, SUMIFS(Sales[Rev],Sales[Reg],A2), cost, SUMIFS(Sales[Cost],Sales[Reg],A2), (rev-cost)/rev).",
          "Leila compares the new column to the old one: =SUMPRODUCT(--(ROUND(B2:B20,6)<>ROUND(C2:C20,6))) returns 0 differences.",
          "She also asks what happens when rev is 0. The agent notes a divide-by-zero error and suggests IF(rev=0, \"\", (rev-cost)/rev).",
        ],
        "A rewrite is only safe if you prove the old and new results match, and ask about edge cases like zero.",
      ),
      ex(
        "The silent approximate match",
        "When it goes wrong",
        "Omar pasted an agent's VLOOKUP into 5,000 invoice rows. It ended in TRUE and the price list was not sorted.",
        [
          "No errors appeared, so nobody noticed prices were off for some products.",
          "A colleague spot-checked the biggest invoice and the price did not match the price list.",
          "Omar asked the agent to explain every argument. The last one, TRUE, meant approximate match.",
          "He replaced it with XLOOKUP using exact match and a \"MISSING\" value, then re-checked 3 products by hand.",
        ],
        "Approximate match is a classic silent error. Always ask what the formula assumes, then test known rows.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Your SUMIFS report total is 18,400 lower than the source system. What is the best first move?",
        options: [
          "Add the 18,400 as a labelled adjustment line so the report ties to the source system",
          "Ask the agent to rewrite the formula, since a fresh version should clear the gap",
          "Hunt for rows the conditions skip, like blanks, numbers stored as text or misspellings",
          "Delete the source rows that look odd, so the two totals line up again",
        ],
        answer: 2,
        explain: "A gap means some rows fall outside the conditions. Find them. Plugging the difference or rewriting blindly hides a problem that will return.",
      },
      {
        type: "sort",
        title: "XLOOKUP or SUMIFS?",
        bins: ["XLOOKUP", "SUMIFS"],
        items: [
          { text: "Find the email address for employee ID 4471", bin: 0 },
          { text: "Total sales for Region = West and Month = March", bin: 1 },
          { text: "Return the tax rate that goes with a product code", bin: 0 },
          { text: "Add up all expenses in the Travel category for one department", bin: 1 },
          { text: "Pull the manager name for each row of a staff list", bin: 0 },
        ],
        explain: "Use XLOOKUP to fetch a matching value. Use SUMIFS to add many numbers under conditions.",
      },
    ],
    recap: [
      "Ask the agent for the formula, an explanation, its assumptions and test cases.",
      "XLOOKUP fetches by key, SUMIFS totals with conditions, LET names sub-results.",
      "Spot-check a typical row, an edge case and the biggest row.",
      "Reconcile totals with an independent source.",
    ],
    vocab: [
      { term: "XLOOKUP", def: "A function that looks up a value in one column and returns the matching value from another, with an optional not-found result." },
      { term: "SUMIFS", def: "A function that adds numbers in a range only where every condition is met. The sum range comes first." },
      { term: "LET", def: "A function that gives names to intermediate results so a long formula is easier to read." },
    ],
    tryIt: "Take any formula you did not write and ask an AI to explain each argument, list its assumptions and give you a test row. Then test it.",
  },

  "coding-agents-for-excel/cleaning-messy-data-with-python": {
    hook: "Your export has text dates, numbers with commas and 14 duplicate invoices. Can you clean it so next month takes one command?",
    goals: [
      "Describe what a pandas cleaning script does to an export",
      "Keep rejected rows instead of deleting them",
      "Prove that no rows vanished by reconciling counts",
    ],
    examples: [
      ex(
        "Stripping money text",
        "A small bakery",
        "Rosa exports orders from her shop software. The Amount column holds text like \"$1,204.50\", so Excel cannot sum it.",
        [
          "The agent reads the file and reports 1,320 rows, with Amount stored as text.",
          "It removes the dollar sign and commas, then converts with pd.to_numeric(..., errors='coerce').",
          "6 values become blank because they said 'pending'. The agent does not make them zero. It moves them to a Needs review sheet.",
          "Rosa checks that the sum of the clean sheet matches her shop dashboard total minus the 6 pending orders.",
        ],
        "Convert text to numbers carefully, quarantine what will not convert, and reconcile with a total you trust.",
      ),
      ex(
        "Header rows and leading zeros",
        "HR export",
        "An HR export has a title block, headers on row 4 and employee IDs like 00417 that Excel turns into 417.",
        [
          "The agent reads with header=3 so the real headers are used.",
          "It reads Employee ID as text with dtype={'Employee ID': str} so 00417 stays 00417.",
          "It trims spaces from names and writes a new file, leaving the original export untouched.",
          "Because the file has personal data, Ahmed confirms the work happens only in the approved company folder with an approved tool.",
        ],
        "Cleaning is partly technical and partly about data care: set the right header row, keep IDs as text, and handle personal data only where allowed.",
      ),
      ex(
        "The tidy-looking mistake",
        "When it goes wrong",
        "An agent was told to 'remove duplicates' from a customer list and Nadia received a shorter, tidy file.",
        [
          "The agent treated rows as duplicates if the name matched, so two different customers named Maria Lopez became one.",
          "Nadia noticed because the row count fell by 220 and the Removed sheet was empty. The agent had deleted rows without keeping them.",
          "She asked for a rerun that matches on email plus name, keeps removed rows in a sheet, and logs counts.",
          "The second run removed 31 true duplicates, and rows in = rows out + removed.",
        ],
        "Define what makes two rows the same, keep removed rows, and check the counts add up.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "A cleaning script reads 5,000 rows and writes 4,880 clean rows. What must you see before trusting it?",
        options: [
          "A log line saying 4,880 rows were written, with no errors raised while the script ran",
          "The missing 120 rows accounted for, say 100 in Needs review and 20 in Removed duplicates",
          "The 4,880 rows opened in Excel, with headers and formats that look tidy and consistent",
          "A shorter file than the input, which shows the script found and removed the bad data",
        ],
        answer: 1,
        explain: "Every input row should land somewhere you can see. A clean log or a tidy file can still hide rows that were silently lost.",
      },
    ],
    recap: [
      "Write cleaned data to a new file and keep the original.",
      "Do not fill unknown amounts with zero or averages. Set them aside for a human.",
      "Log the count of each change and reconcile rows in with rows out.",
      "A script can be rerun next month, a manual cleanup cannot.",
    ],
    vocab: [
      { term: "pandas", def: "A Python library for working with tables of data, including reading and writing Excel files." },
      { term: "Quarantine", def: "Moving rows you cannot safely fix into a separate sheet for a person to review." },
      { term: "Change log", def: "A list of each cleaning step and how many rows or cells it changed." },
    ],
    tryIt: "Take a small export and write down, in plain words, three things you would fix and one thing you would refuse to guess. That is a prompt for an agent.",
  },

  "coding-agents-for-excel/automating-workbooks-with-scripts": {
    hook: "A macro you did not read can clear a sheet in one click. How do you use agent-written automation safely?",
    goals: [
      "Choose between Python, Office Scripts and VBA for a job",
      "Read an agent-written macro for dangerous lines before running it",
      "Test automation on a copy and describe what the agent could not verify",
    ],
    examples: [
      ex(
        "Which tool for which job?",
        "At work: accounts team",
        "Jo's team has three tasks: merge 24 monthly workbooks, reformat a weekly sheet each Friday in Excel on the web, and keep an old .xlsm macro running.",
        [
          "Merging 24 files is best in Python with pandas, because it works on many files outside Excel.",
          "The Friday reformat suits an Office Script, since it runs in Excel on the web and can be started by a flow.",
          "The old macro stays in VBA in the .xlsm file. The agent explains each line so Jo understands it.",
          "Jo makes a list of which tool owns which job and who reviews each script.",
        ],
        "There is no single best tool. Match the tool to where the workbook lives and what the job is.",
      ),
      ex(
        "Explaining inherited VBA",
        "Taking over a model",
        "Sam inherits a workbook with a 90-line macro and nobody who wrote it.",
        [
          "He pastes the macro text into an agent (the workbook has no personal data) and asks for a plain-English explanation and a list of risky lines.",
          "The agent flags two: a line that deletes a file with Kill and a line that calls ActiveWorkbook.Save on the original.",
          "Sam asks it to add a SaveCopyAs backup line and removes the Kill line after confirming with the model's owner.",
          "He runs the changed macro on a copy and checks a backup file appears.",
        ],
        "Use an agent to understand old code, but a person decides what is safe to change and tests it on a copy.",
      ),
      ex(
        "The save that dropped a chart",
        "When it goes wrong",
        "Mei used a Python script to add a column and save the workbook. When she reopened it, a chart on the Dashboard sheet was gone.",
        [
          "openpyxl does not preserve every Excel feature when it saves, and some charts or images can be lost.",
          "Because Mei had worked on a copy, the original dashboard was intact.",
          "She asked the agent to write the new column into a separate data file and leave the dashboard workbook alone, or to use an Office Script for in-workbook edits.",
          "She added a check to her routine: open the saved file in Excel and compare it with the original.",
        ],
        "Libraries have limits. Test the saved file in Excel, and prefer the tool that fits what the workbook contains.",
      ),
    ],
    practice: [
      {
        type: "chat",
        goal: "An agent is about to write a macro that tidies your monthly sales sheet. Write the message you send first: tell it what it may touch, what it must never do, and how you will test the result.",
        check: "The message sets limits (for example no deleting, clearing or overwriting data, and leave the original alone), asks for a plain-language explanation of what the macro does and a flag on any risky lines, and asks to test on a copy and to say what could not be verified.",
        placeholder: "Before you write this macro, here are the rules: ...",
        hint: "Think of the worst thing a macro could do to your data, then forbid it.",
      },
      {
        type: "sort",
        title: "Run it, or read it again first?",
        bins: ["Fine on a copy", "Read again first"],
        items: [
          { text: "Sets the number format of column D on a sheet named Data", bin: 0 },
          { text: "Deletes files in a folder whose name comes from a cell", bin: 1 },
          { text: "Sends the workbook as an email attachment to a distribution list", bin: 1 },
          { text: "Adds a header row and bold formatting to a copied file", bin: 0 },
          { text: "Clears all cells on whichever sheet is active", bin: 1 },
        ],
        explain: "Anything that deletes, clears broadly or sends data out deserves a second read. Narrow formatting edits on a copy are low risk.",
      },
    ],
    recap: [
      "Python suits many files, Office Scripts suit Excel on the web, VBA suits desktop .xlsm macros.",
      "Read automation for lines that delete, overwrite or send before running it.",
      "Always run first on a copy and check the saved file in Excel.",
      "Honest agents say what they could not test.",
    ],
    vocab: [
      { term: "Office Script", def: "A TypeScript script that automates Excel on the web and can be started from Power Automate." },
      { term: "VBA", def: "Visual Basic for Applications, the macro language inside desktop Excel, saved in .xlsm files." },
      { term: "Macro", def: "A saved set of steps that Excel runs for you." },
    ],
    tryIt: "Find a macro or script you already have and ask an AI to list every line that deletes, overwrites or sends something.",
  },

  "coding-agents-for-excel/building-a-reusable-report": {
    hook: "Next month the export lands again. Can you press one button and trust the report, or will you start from scratch?",
    goals: [
      "List the parts of a reusable report: inputs, script, outputs, checks and README",
      "Design a Checks sheet that makes wrong numbers visible",
      "Keep a human sign-off before numbers leave the team",
    ],
    examples: [
      ex(
        "Designing the folder",
        "A nonprofit finance desk",
        "Hana prepares a monthly donations report for her board and wants a repeatable process.",
        [
          "She asks an agent for inputs/, scripts/, outputs/ and README.md.",
          "The October export goes in inputs/donations_2026-10.xlsx, which is set read-only.",
          "The script writes outputs/report_2026-10.xlsx with SUMIFS by campaign and a Checks sheet.",
          "The README lists the run command and the checks that must say PASS before she sends it to the board.",
        ],
        "A clear folder layout and a README mean anyone can rerun the report, including you in 6 months.",
      ),
      ex(
        "A check that catches a missing week",
        "Retail operations",
        "Luis's sales report totals looked normal, but the Checks sheet showed the date range ended on the 24th.",
        [
          "The Checks sheet had a row: first date, last date, number of distinct days.",
          "The last date was the 24th of a 31-day month, and the row said FAIL.",
          "Luis asked the store system owner and learned the final week had not been exported.",
          "He waited for the full export instead of sending a report that understated the month.",
        ],
        "A check on completeness, such as date range, stops a nice-looking report that is missing data.",
      ),
      ex(
        "When the check is silenced",
        "When it goes wrong",
        "A report script failed its total check by 800 dollars, and a teammate changed the script so the check rounds to the nearest thousand.",
        [
          "The report now passed, and the 800-dollar gap stayed hidden.",
          "Two months later an auditor found the same gap, which came from a double-counted refund.",
          "The team restored the exact check, added a rule that checks cannot be loosened without a reviewer, and fixed the refund rule.",
          "They also added a Notes cell where the preparer records any known difference.",
        ],
        "Never weaken a check to make it pass. A failed check is the system working.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which belongs on a Checks sheet for a monthly revenue report?",
        options: [
          "A chart of monthly revenue so readers can see the trend at a glance",
          "A list of every formula, with the name of the person who last edited each cell",
          "The agent's name and model, so a reader knows which tool made the numbers",
          "Rows in vs rows out, report total vs source total, and the date range covered",
        ],
        answer: 3,
        explain: "Checks prove completeness and accuracy. A chart belongs in the report, and edit histories and tool names do not show the numbers are right.",
      },
    ],
    recap: [
      "A reusable report has inputs, a script, outputs with formulas, a Checks sheet and a README.",
      "Keep inputs read-only and name outputs by month.",
      "Checks must be able to fail, and a failure is not something to silence.",
      "A person reviews and approves before the report is shared.",
    ],
    vocab: [
      { term: "Checks sheet", def: "A sheet in the report that shows row counts, totals and date ranges compared with the source." },
      { term: "README", def: "A short file that says how to run the process and what to verify." },
      { term: "Sign-off", def: "A named person approving the numbers before they are shared." },
    ],
    tryIt: "Pick one report you make every month and write the five checks that would prove it is complete and correct.",
  },

  "ai-for-data-analysis/asking-a-good-data-question": {
    hook: "Ask an analyst to 'find insights' and you get ten facts and no decision. What would a sharper question sound like?",
    goals: [
      "Turn a vague request into a question with a decision, metric, population and time window",
      "Define ambiguous terms such as active user or revenue",
      "Ask an AI to restate the question and list assumptions before analysing",
    ],
    examples: [
      ex(
        "From 'why are sales down?' to a question",
        "At work: retail",
        "A manager, Ana, asks why sales are down. Her analyst, Ben, wants a question that data can answer.",
        [
          "Ben asks: down compared with what, in which stores and in what measure?",
          "They settle on: did net revenue per store fall in Q3 vs Q2 for the 40 city stores, and was it fewer orders or smaller baskets?",
          "That question points to two metrics, orders and average basket, which a query can produce.",
          "It also names a decision: if baskets shrank, review promotions; if orders fell, review foot traffic.",
        ],
        "A good question names the comparison, the metric and the decision the answer will inform.",
      ),
      ex(
        "Defining 'active'",
        "A product team",
        "Zara's team reports 52,000 active users, while finance reports 31,000.",
        [
          "Product counted anyone who logged in during the last 30 days. Finance counted users with a paid order in the last 90 days.",
          "Both numbers are correct under their own definitions.",
          "The team writes one definition, such as at least one paid order in the last 90 days, and calls the other 'logged-in users'.",
          "They ask the AI to restate the metric using that definition before any query is written.",
        ],
        "Ambiguous words produce conflicting numbers. Fix the definition first.",
      ),
      ex(
        "The question that invited a bad answer",
        "When it goes wrong",
        "Kofi types: 'Is our loyalty programme working?' and an AI replies that members spend 35 percent more.",
        [
          "The AI compared members with non-members. It did not say that members may have been bigger spenders before they joined.",
          "Kofi rewrites the question: for customers who joined in Q1, did spend per month change in the 3 months after joining versus the 3 months before?",
          "He also asks the AI to list what could explain the difference other than the programme.",
          "The new answer shows a smaller 8 percent increase, with a note about seasonality.",
        ],
        "'Working' is a causal claim. A better question compares the same people before and after, and asks for alternative explanations.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which question is sharpest?",
        options: [
          "What were our top-selling products last year, and which regions are growing fastest?",
          "Why did sales decline recently, and what could we do differently to turn it around?",
          "Which three UK products lost the most net revenue from Q2 to Q3, and was it price or units?",
          "Can you analyse all our customer data and tell me the most interesting patterns?",
        ],
        answer: 2,
        explain: "It names the metric, period, region and a way to explain the change, so a query can answer it. The others are broad enough to produce a pile of numbers with no answer.",
      },
    ],
    recap: [
      "Start with the decision the answer will inform.",
      "Name metric, population, time window and filters.",
      "Define every ambiguous term in writing.",
      "Ask the AI to restate the question and its assumptions before running anything.",
    ],
    vocab: [
      { term: "Metric", def: "A number you track, defined precisely, such as net revenue per order." },
      { term: "Population", def: "The group of things the question is about, such as UK returning customers." },
      { term: "Assumption", def: "Something treated as true in order to run the analysis." },
    ],
    tryIt: "Take a vague question from your work, such as 'how are we doing?', and rewrite it with a metric, group, time window and decision.",
  },

  "ai-for-data-analysis/sql-with-an-ai-partner": {
    hook: "The SQL ran with no errors and the revenue is four times too big. How do you catch that before the meeting?",
    goals: [
      "Give an AI the schema so it writes SQL with real table and column names",
      "Review a query for join keys, filters, grouping and NULLs",
      "Use a reconciliation query to catch a fan-out",
    ],
    examples: [
      ex(
        "Schema first",
        "At work: marketing analytics",
        "Noor asks an AI for monthly signups and gets a query using a table called users that does not exist.",
        [
          "She pastes the schema: accounts(account_id, created_at, plan), with no personal data columns included.",
          "She asks again for monthly signups, one row per month, SELECT only.",
          "The AI writes SELECT date_trunc('month', created_at) AS month, COUNT(*) AS signups FROM accounts GROUP BY 1 ORDER BY 1.",
          "Noor runs it with a LIMIT on a recent month and compares with the signup count on the product dashboard.",
        ],
        "With the schema in the prompt, the AI uses real names. Always compare the first result with a known number.",
      ),
      ex(
        "Counting people with no orders",
        "Customer team",
        "Eli wants the number of orders per customer, including customers with zero.",
        [
          "The AI writes a LEFT JOIN from customers to orders with COUNT(*) per customer.",
          "Customers with no orders show 1, not 0, because the outer join makes one row with NULLs.",
          "Eli asks the AI to explain, and it changes to COUNT(o.order_id), which ignores NULLs.",
          "He spot-checks 3 customers he knows have no orders and sees 0.",
        ],
        "Know the difference between COUNT(*) and COUNT(column) when you use outer joins.",
      ),
      ex(
        "The join that multiplied revenue",
        "When it goes wrong",
        "Priti's query joined orders to order_items to find revenue by region and the total was 4 times the finance number.",
        [
          "An order with 4 items appears 4 times after the join, so SUM(order_total) added it 4 times.",
          "Priti caught it because she ran SELECT SUM(total) FROM orders as a sanity check.",
          "Fix 1: remove the items join if items are not needed. Fix 2: aggregate items to one row per order before joining.",
          "She reran and the regions summed exactly to the finance figure.",
        ],
        "Joining a one-to-many table before summing duplicates the 'one' side. Reconcile to a known total every time.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "You ask an AI to write a query for a report. Which connection setting is safest?",
        options: [
          "A read-only account that cannot change or delete data",
          "An admin account so it never hits permission errors",
          "A shared account used by the whole team",
          "A production account with write access, since the AI is careful",
        ],
        answer: 0,
        explain: "A read-only account means a mistaken query cannot damage the data.",
      },
      {
        type: "sort",
        title: "Does this join risk duplicating totals?",
        bins: ["Safe for SUM", "Risk of duplicates"],
        items: [
          { text: "Orders joined to customers (many orders to one customer), summing order total", bin: 0 },
          { text: "Orders joined to order_items, summing order total", bin: 1 },
          { text: "Customers joined to orders, counting distinct customers", bin: 0 },
          { text: "Invoices joined to payments where an invoice can have several payments, summing invoice amount", bin: 1 },
        ],
        explain: "Summing a column from the 'one' side after joining to the 'many' side repeats the value for every matching row.",
      },
    ],
    recap: [
      "Paste the schema, with sensitive columns removed, so the AI uses real names.",
      "Review join keys, filters, GROUP BY and NULL handling.",
      "Run a small slice and a reconciliation query before trusting totals.",
      "Use read-only access for AI-assisted queries.",
    ],
    vocab: [
      { term: "Join", def: "A way to combine rows from two tables using matching values, such as customer_id." },
      { term: "Fan-out", def: "When a join repeats a row once per match, which inflates sums." },
      { term: "Grain", def: "What one row of a result represents, such as one row per month." },
    ],
    tryIt: "Take any query you use and write, in one sentence, what one row of its result means. Then write a second query that checks its total.",
  },

  "ai-for-data-analysis/notebooks-and-charts-with-an-agent": {
    hook: "A chart can be accurate in every number and still mislead. What makes one honest?",
    goals: [
      "Explain why an agent should inspect data before charting it",
      "Choose a chart type that fits the question",
      "Spot a misleading axis or a data gap hiding in a chart",
    ],
    examples: [
      ex(
        "Look before you plot",
        "In a notebook",
        "Amir asks an agent to chart daily temperature readings from a sensor file.",
        [
          "The agent first runs df.describe() and sees a maximum of 9999.",
          "9999 is a code meaning 'sensor offline', not a temperature.",
          "It replaces 9999 with missing values, tells Amir how many it changed (214), and then plots a clean line.",
          "Without that first look, the chart would have a spike to 9999 and squash the real data flat.",
        ],
        "Summary statistics reveal placeholder values and gaps before a chart hides them.",
      ),
      ex(
        "Choosing the chart",
        "At work: HR analytics",
        "Ruth has headcount by department (8 departments) and headcount by month for 2 years.",
        [
          "For departments, categories compared at one time, a bar chart sorted by size works.",
          "For headcount over 24 months, a line chart shows the trend.",
          "A scatter plot would suit tenure vs salary, two numbers per person, but that data is personal, so she checks it is approved and aggregated.",
          "She asks the agent for titles that state the finding, such as headcount grew 12 percent in 2026.",
        ],
        "Pick bars for categories, lines for time, scatter for relationships, and put the message in the title.",
      ),
      ex(
        "The truncated axis",
        "When it goes wrong",
        "A dashboard bar chart shows revenue of 96.4 and 97.1 with the y-axis starting at 96. The second bar looks twice as tall.",
        [
          "The change is under 1 percent, but the picture suggests a doubling.",
          "A reviewer, Jo, spots the axis starting at 96 and asks the agent to rebuild it from zero.",
          "On the new chart the bars look almost equal, and the title says revenue up 0.7 percent.",
          "Jo also asks for a note comparing the change to usual monthly swings.",
        ],
        "Bars should start at zero. A tiny change drawn big is a misleading chart, even with true numbers.",
      ),
    ],
    practice: [
      {
        type: "makeover",
        task: "Rewrite this request so the chart would be honest and answer a real question.",
        weak: "Make a chart of our monthly signups.",
        weakReply: "Here is a 3D pie chart of monthly signups, one colour per month. The vertical scale starts at 9,000, so the growth looks dramatic.",
        check: "The improved prompt states the question the chart should answer, asks for a chart type that fits (for example a line for change over time), asks the agent to inspect the data first for gaps or odd months, asks for an honest axis starting at zero or clearly labelled, and asks for a title that states the finding.",
        hint: "Decide what a viewer should take away, then say how you would catch a missing month.",
      },
      {
        type: "quiz",
        question: "A monthly chart shows one month at about 10 percent of normal. What should you do first?",
        options: [
          "Annotate the dip with the likeliest business cause, such as a holiday or a price change",
          "Check whether data is missing for that month, then flag or fix it",
          "Drop that month from the chart quietly so the trend reads cleanly for viewers",
          "Smooth the line with a rolling average so the dip does not distract from the trend",
        ],
        answer: 1,
        explain: "An extreme dip is often a data gap. Check first, then say what you found. Explaining, hiding or smoothing a gap that is really missing data misleads the reader.",
      },
    ],
    recap: [
      "Inspect shape, types, ranges and missing values before charting.",
      "Match the chart to the question: bars, lines or scatter.",
      "Start bars at zero and label units.",
      "Flag data gaps instead of hiding or explaining them away.",
    ],
    vocab: [
      { term: "Jupyter notebook", def: "A document that mixes code, results and notes, run step by step." },
      { term: "Outlier", def: "A value far from the rest, which may be real or a data error." },
      { term: "Axis", def: "The scale along the side or bottom of a chart." },
    ],
    tryIt: "Open a chart from a recent report and ask: does the axis start at zero, are the units labelled, and does the title state the point?",
  },

  "ai-for-data-analysis/checking-the-analysis": {
    hook: "The notebook runs, the chart looks great and the number is wrong. Where do analyses usually go wrong?",
    goals: [
      "Name common errors: wrong joins, wrong denominators, double counting and correlation read as cause",
      "Use reconciliation and independent recomputation to test a result",
      "Ask an AI to list ways its own analysis could be wrong",
    ],
    examples: [
      ex(
        "Row counts at every step",
        "At work: analytics team",
        "Dev's pipeline merges orders with customers and then filters to 2026.",
        [
          "He prints the row count after each step: 48,210 orders, 48,210 after the join, 41,390 after the filter.",
          "He expects the filter to drop only rows before 2026, about 6,000.",
          "It dropped 6,820, so he checks the extra 820 and finds orders with a missing date.",
          "He reports the 820 undated orders instead of silently excluding them.",
        ],
        "Counting rows at each step shows where data disappears.",
      ),
      ex(
        "Choosing the denominator",
        "A product launch",
        "Sana says the checkout conversion rate is 3 percent, using all site visitors as the denominator.",
        [
          "Only visitors who added something to a basket can reach checkout.",
          "She recalculates: 1,200 checkouts divided by 9,600 basket sessions is 12.5 percent.",
          "Both numbers are correct, but they answer different questions, so she labels each one.",
          "She asks the AI to state the denominator in the chart caption every time.",
        ],
        "A percentage is meaningless until you say percent of what.",
      ),
      ex(
        "Cause from correlation",
        "When it goes wrong",
        "An AI summary says customers who used the new help chat spend 20 percent more, so the chat increases spend.",
        [
          "Alba asks who uses the chat. Engaged customers are more likely to try new features.",
          "They may spend more with or without the chat. The data cannot separate the two.",
          "She asks the AI to rewrite the claim as an association and to suggest a test, such as showing the chat to a random half of customers.",
          "The final slide says customers who used chat spent 20 percent more, which may reflect who chooses to use it.",
        ],
        "Say what you observed. Claim cause only when a design, such as a randomised test, supports it.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which check gives the strongest evidence that a revenue figure is right?",
        options: [
          "The notebook reruns from top to bottom without errors and gives the same number twice",
          "The AI explains its method step by step and says it double-checked the arithmetic",
          "The figure matches an independent source, like the finance ledger, within rounding",
          "The chart looks smooth, with no spikes or gaps that would make a reader suspicious",
        ],
        answer: 2,
        explain: "Agreement with an independent source is evidence. Clean reruns, confident explanations and smooth charts are not.",
      },
      {
        type: "sort",
        title: "Which check would catch this?",
        bins: ["Reconcile a total", "Count rows each step", "Check the denominator"],
        items: [
          { text: "Revenue is 4 times the finance figure", bin: 0 },
          { text: "A filter quietly removed 800 rows", bin: 1 },
          { text: "A 'conversion rate' that divides by all visitors", bin: 2 },
          { text: "Segment totals do not add up to the grand total", bin: 0 },
          { text: "Row count after a join is higher than before", bin: 1 },
        ],
        explain: "Different checks catch different failures, so use all three habits.",
      },
    ],
    recap: [
      "Wrong joins, denominators, double counts and causal claims are the common errors.",
      "Count rows at each step and reconcile totals to an independent source.",
      "Ask the AI to list ways the result could be wrong, then test the likely ones.",
      "Write down what the data cannot tell you.",
    ],
    vocab: [
      { term: "Reconciliation", def: "Checking that a number matches another number from an independent source." },
      { term: "Denominator", def: "The number you divide by, which defines what a percentage is a percentage of." },
      { term: "Confounder", def: "A hidden factor that affects both things you compare, creating a misleading link." },
    ],
    tryIt: "Take one number you reported recently and recompute it a different way, such as in a spreadsheet or from a second source.",
  },

  "ai-for-data-analysis/telling-the-story-with-data": {
    hook: "You have a correct finding. Why might your audience still do nothing with it?",
    goals: [
      "Lead a data summary with the finding and recommendation",
      "Write a chart title that states the point",
      "Use AI to draft a summary without letting it overstate the evidence",
    ],
    examples: [
      ex(
        "Answer first",
        "A leadership update",
        "Lina must report on a pricing test in two minutes to the executive team.",
        [
          "She opens with the answer: the 5 percent price rise cut orders by 1 percent and raised revenue by about 4 percent.",
          "Then one chart, titled 'A 5 percent price rise raised revenue about 4 percent'.",
          "Then caveats: the test ran 3 weeks in 2 regions.",
          "She ends with a request: extend the test to two more regions before a company-wide change.",
        ],
        "Lead with what you found, support it with one clear chart, state limits, then ask for the decision.",
      ),
      ex(
        "Same data, three audiences",
        "Hospital admin team",
        "Omar has the same finding about missed appointments for a director, a clinic manager and the front-desk staff.",
        [
          "For the director: missed appointments cost an estimated 40 hours a week of clinic time, so reminders are worth testing.",
          "For the clinic manager: Monday morning slots have the highest miss rate, so consider overbooking rules with the team.",
          "For the front desk: here is the reminder call script and when to use it.",
          "He gives the AI only aggregated, de-identified numbers, and a staff member responsible for patient privacy approves the use.",
        ],
        "Same facts, different framing. Keep numbers identical and keep sensitive data out of unapproved tools.",
      ),
      ex(
        "The summary that said 'proves'",
        "When it goes wrong",
        "Tariq asks an AI to summarise a finding and the draft says the new onboarding email proves retention rose 15 percent.",
        [
          "The data compared people who opened the email with those who did not, a self-selected group.",
          "Tariq rewrites the prompt: use only these verified facts, include the caveat, and do not add numbers.",
          "The new draft says openers were retained 15 percent more often and recommends a randomised test.",
          "He checks every number in the draft against his verified table before sharing.",
        ],
        "Give AI verified facts and a caveat to include. Then check each number and each strong word.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which chart title is best?",
        options: [
          "Average order value by customer segment, January to June, in US dollars",
          "Order values are interesting: returning and new customers differ across the half",
          "Returning customers spend 22 percent more per order than new customers",
          "Chart 3: Average order value for returning and new customers, all months",
        ],
        answer: 2,
        explain: "A title that states the finding lets a viewer get the point without extra explanation. A label only says what the chart contains.",
      },
    ],
    recap: [
      "Lead with the finding and recommendation, then evidence, then caveats.",
      "One message per chart, stated in the title.",
      "Give AI verified facts, include the caveat, forbid new numbers.",
      "Check every number and strong word like proves or causes before sharing.",
    ],
    vocab: [
      { term: "Caveat", def: "A stated limit on what the result can tell you." },
      { term: "Takeaway", def: "The single point you want your audience to remember." },
      { term: "De-identified", def: "Data with names and details that could identify a person removed." },
    ],
    tryIt: "Take your latest analysis and write its first sentence so that it contains the finding, one number and the recommended action.",
  },
};
