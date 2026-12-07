import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, trace, cel, lesson } from "./_helpers";

export const FIELD_2: Record<string, Lesson[]> = {
  "coding-agents-for-excel": [
    lesson("why-a-coding-agent-beats-copy-paste", "Why a coding agent beats copy-paste", 0, 10, [
      card(
        "A chatbot talks about your file. An agent works on it.",
        [
          "Copy-paste AI looks like this: you paste 30 rows into a chat, it suggests a formula, you paste the formula back, it breaks on row 4,000, and you start again. The AI never saw your real file, so it guesses at your column names, your date formats and your blanks.",
          "A coding agent runs in a terminal or an IDE with access to a folder. It can open the .xlsx with Python (pandas to read tables, openpyxl to read and write cells, formulas and formatting), look at the real headers, run its own code, read the error, fix it and run again. It works on all 40,000 rows, not a 30-row sample.",
          "That power needs rules. The agent can overwrite files, so you work on a copy, you tell it which folder it may touch, and you check its output against something it did not produce: a total you know, or rows you read yourself. The agent is fast. You are the reviewer.",
        ],
        "think",
        [
          { label: "Copy-paste loop", text: "You paste a sample, AI guesses columns, you paste back a formula, it fails on real data, repeat." },
          { label: "Agent loop", text: "Agent opens the real file, inspects headers, writes code, runs it, reads the error, fixes it, shows you the result." },
        ],
      ),
      compare(
        "Same task, two ways of working",
        [
          "Copy-paste chat",
          "Here are 5 rows of my sales export (pasted). Write me an Excel formula for total revenue by region.",
          "Try =SUMIF(B:B, \"North\", D:D). Replace North with your region name and D with your revenue column. (It guessed that region is column B and revenue is column D. In your real file, revenue is column F and some rows say \"north \" with a trailing space, so the totals come out low and you cannot tell why.)",
        ],
        [
          "Coding agent",
          "In ./work/ there is sales_export.xlsx (a copy, not the original). Inspect the sheets and headers first. Then add a Region Summary sheet with total revenue by region using SUMIFS formulas, not pasted values. Do not edit the Data sheet. Tell me anything odd you find.",
          "Opened sales_export.xlsx: sheet 'Data', 41,208 rows, headers in row 1 (Region, Rep, Date, Units, Revenue). Found: 212 Region values have trailing spaces ('north '), 31 Revenue cells are text like '1,204.50'. I did not change the Data sheet. I added 'Region Summary' with =SUMIFS(Data!E:E, Data!A:A, A2) and listed the 2 issues in a Notes block so you can decide how to handle them.",
        ],
        "The agent looked before it wrote, found problems a sample could never show, left the source sheet alone and told you what it noticed. That is the habit to keep.",
      ),
      trace(
        "A coding agent opens a workbook for the first time",
        [
          ["user", "Copy budget.xlsx to work/budget_v2.xlsx and tell me what is in it. Do not change anything yet."],
          ["call", "bash: mkdir -p work && cp budget.xlsx work/budget_v2.xlsx", "The first move is a copy. The original budget.xlsx is never opened for writing."],
          ["call", "python: import openpyxl; wb = openpyxl.load_workbook('work/budget_v2.xlsx'); [(ws.title, ws.max_row, ws.max_column) for ws in wb]"],
          ["result", "[('Summary', 18, 6), ('Actuals', 2431, 9), ('Mapping', 74, 3)]"],
          ["call", "python: pd.read_excel('work/budget_v2.xlsx', sheet_name='Actuals', nrows=5)"],
          ["result", "Columns: Date | Dept | GL Code | Description | Amount | Currency ... Date is parsed as text in 140 rows."],
          ["think", "Summary has formulas that point at Actuals. If I add rows or reorder columns in Actuals I could break them. I should report first and ask."],
          ["human", "Agent: 'Summary uses SUMIFS on Actuals!E:E. Before I touch Actuals, do you want me to keep the column order exactly as is?'", "A good agent stops when a change could break something downstream."],
          ["final", "Read-only inspection done: 3 sheets, 2,430 data rows, 140 text dates, formulas in Summary depend on Actuals column E. Nothing was modified. Waiting for your decision on column order."],
        ],
        {
          at: 7,
          question: "The agent noticed Summary formulas depend on a column in Actuals. What is the best next step?",
          options: [
            "Reorder the columns anyway because the data will look neater",
            "Pause and ask, because moving a column can silently break the formulas that read it",
            "Delete the Summary sheet so nothing can break",
          ],
          answer: 1,
          explain: "Spreadsheets are webs of dependencies. A pause to confirm is cheap, and a silently wrong Summary can reach a manager.",
        },
        "Read the agent's tool calls like a lab notebook: what it did, what it saw, what it decided.",
      ),
      sort(
        "Hand it to the agent, or keep it with you?",
        ["Good for an agent", "Keep with a human"],
        [
          ["Merge 12 monthly exports into one table and flag duplicate invoice numbers", 0],
          ["Rewrite 300 formulas to use XLOOKUP instead of VLOOKUP", 0],
          ["Decide whether a 40,000 dollar variance is an error or a real change", 1],
          ["Build a macro that formats a weekly report the same way every time", 0],
          ["Approve the final numbers before the board pack goes out", 1],
          ["Feed a file full of customer names and card numbers to a tool your IT team has not approved", 1],
        ],
        "Agents are great at repeatable, checkable mechanics. People own judgment, sign-off and anything about sensitive data and approved tools.",
      ),
      quiz(
        "Before an agent edits your monthly workbook, which setup is safest?",
        [
          "Work on a dated copy in a separate folder and keep the original untouched",
          "Let it edit the original, since Excel has an undo button",
          "Email the file to yourself and edit whichever copy opens first",
        ],
        0,
        "A script that saves over a file cannot be undone with Ctrl+Z. A copy costs nothing and makes every mistake recoverable.",
      ),
      cel("Agent Wrangler", 30, "You know when an agent beats copy-paste and how to keep it on a leash."),
    ]),

    lesson("formulas-the-agent-writes-you-verify", "Formulas the agent writes, you verify", 1, 11, [
      card(
        "Ask for the formula and the explanation",
        [
          "Agents are good at Excel formulas: XLOOKUP to fetch a value by key, SUMIFS to total with several conditions, LET to name a sub-result so a long formula reads like a recipe, and dynamic array functions like FILTER, UNIQUE and SORT that spill results into neighbouring cells. These need a current Microsoft 365 or recent Excel version, so say which one you have.",
          "A formula you do not understand is a liability. Ask the agent to explain it piece by piece, to say what it assumes (exact match? blanks? text vs numbers?) and to give a test case with a known answer. Then check the answer yourself.",
          "Spot-check three kinds of rows: a typical one, an edge case (blank, zero, duplicate key), and the largest row. Then reconcile: the sum of the parts must equal a total you can get a different way, such as a pivot table or the figure in the source system.",
        ],
        "think",
        [
          { label: "XLOOKUP", text: '=XLOOKUP(A2, Prices[SKU], Prices[Price], "MISSING")  looks up A2 in the SKU column and returns "MISSING" if not found, instead of #N/A.' },
          { label: "SUMIFS", text: "=SUMIFS(Sales[Revenue], Sales[Region], $A2, Sales[Month], B$1)  sum range comes first, then pairs of range and condition." },
          { label: "LET", text: "=LET(rev, SUMIFS(...), cost, SUMIFS(...), (rev-cost)/rev)  names two results so the margin formula is readable." },
        ],
      ),
      compare(
        "Accept the formula, or interrogate it?",
        [
          "Paste and move on",
          "Write a formula that gets the unit price from the Prices sheet for each SKU in column A.",
          "=VLOOKUP(A2, Prices!A:B, 2, TRUE)\n\n(You paste it down 5,000 rows. It looks fine. But the final argument TRUE means approximate match, which only works on a sorted list, so some SKUs return the price of a different product. Nothing errors, so nobody notices until an invoice is wrong.)",
        ],
        [
          "Ask, then verify",
          "Write a formula for the unit price of each SKU in column A from Prices (SKU in column A, price in column B). Use exact match, return \"MISSING\" when not found, explain each argument, list your assumptions, and give me 3 test SKUs with expected answers I can check.",
          "=XLOOKUP(A2, Prices!A:A, Prices!B:B, \"MISSING\", 0)\n\nArguments: lookup value A2; where to look (Prices column A); what to return (Prices column B); text if not found; 0 means exact match.\nAssumptions: SKUs are unique in Prices and have no trailing spaces. If SKUs are stored as numbers in one sheet and text in the other, the match will fail.\nTests: SKU 1001 should give 4.50, SKU 2040 should give 12.00, SKU 9999 (not in Prices) should show MISSING.",
        ],
        "Ask for exact-match behaviour, a not-found value, stated assumptions and test cases. Then run the tests. A formula that never errors can still be wrong.",
      ),
      makeover(
        "Rewrite this weak request so the agent builds a Summary sheet you can trust.",
        "Make me a summary of sales by region and month.",
        "Done! I added a sheet with totals. (It used hard-coded numbers pasted as values, put regions in a different order from your report, and quietly skipped 212 rows where region has a trailing space. There is no way to tell.)",
        "The better prompt tells the agent to use live SUMIFS formulas (not pasted values), keep the Data sheet untouched, name the sheet and layout, handle blanks/trailing spaces or report them, and add a reconciliation check that the Summary grand total equals the Data total.",
        "Mention formulas not values, which sheet to leave alone, the layout, odd data to report, and a check total.",
      ),
      quiz(
        "A SUMIFS grand total on the Summary is 1,284,300 but a pivot table on the same data says 1,301,900. What do you do first?",
        [
          "Trust the SUMIFS, since the agent wrote it and it ran without errors, and treat the pivot as the odd one out",
          "Add 17,600 as a manual adjustment line so the Summary and the pivot agree, and note it for next month",
          "Hunt for the 17,600 gap: look for rows the SUMIFS skips, like blanks, text numbers and misspelled regions",
        ],
        2,
        "A gap means some rows fall outside your conditions. Find them. Plugging the difference hides the problem and it will return next month.",
      ),
      sort(
        "Which check catches which problem?",
        ["Spot-check a row", "Reconcile a total", "Read the formula"],
        [
          ["Pick the largest invoice and confirm its lookup price by hand", 0],
          ["Compare SUMIFS grand total against a pivot table of the same data", 1],
          ["Notice a lookup uses approximate match (TRUE) on an unsorted list", 2],
          ["Check a row with a blank cost to see if the margin shows 100 percent", 0],
          ["Confirm the count of rows in the report equals the count in the source", 1],
          ["See that a range is $A$2:$A$500 but your data runs to row 5,000", 2],
        ],
        "Use all three: reading finds logic mistakes, spot-checks find edge cases, reconciliation finds missing or double-counted rows.",
      ),
      cel("Formula Skeptic", 35, "You let the agent write the formula and you decide whether it is right."),
    ]),

    lesson("cleaning-messy-data-with-python", "Cleaning messy data with Python", 2, 11, [
      card(
        "Messy exports are where agents save hours",
        [
          "Exports from accounting, CRM and HR systems arrive with merged header cells, a title block above the real headers, dates that are half text, numbers stored as text with commas and currency signs, trailing spaces, and duplicate rows. Cleaning by hand takes hours and cannot be repeated next month.",
          "A coding agent writes a pandas script: read with the right header row, strip text, convert types, drop exact duplicates, and write a clean sheet to a NEW file. The script is the record of what changed, and you can rerun it on next month's export.",
          "Cleaning decisions are judgment calls. Is a blank amount zero or missing? Are two near-identical vendor names one vendor? Make the agent log every change with counts (for example '212 trailing spaces trimmed, 31 text amounts converted, 14 duplicates removed') and keep removed rows in a separate sheet instead of deleting them.",
        ],
        "think",
        [
          { label: "Never", text: "Overwrite the export, delete rows with no record of which, or fill blanks with guessed values." },
          { label: "Always", text: "Write to a new file, log counts per step, keep rejected rows in a 'Removed' sheet, and compare row counts before and after." },
        ],
      ),
      trace(
        "Cleaning a vendor export with pandas",
        [
          ["user", "vendor_export.xlsx has a title block and messy columns. Clean it into work/vendor_clean.xlsx. Keep the original. Log every change with counts."],
          ["call", "python: raw = pd.read_excel('vendor_export.xlsx', header=None); raw.head(8)"],
          ["result", "Rows 0-2 are a title and report date. Headers are on row 3: Vendor | Invoice # | Date | Amount | Status. 2,904 rows below."],
          ["call", "python: df = pd.read_excel('vendor_export.xlsx', header=3, dtype={'Invoice #': str}); df['Vendor'] = df['Vendor'].str.strip()", "Invoice numbers are read as text so leading zeros like 00417 survive."],
          ["call", "python: df['Amount'] = pd.to_numeric(df['Amount'].astype(str).str.replace(r'[$,]', '', regex=True), errors='coerce'); df['Amount'].isna().sum()"],
          ["result", "37 amounts could not be converted (values like 'TBD' and '-')."],
          ["guard", "Not filling these with 0. A TBD invoice is not a zero invoice. Moving the 37 rows to a 'Needs review' sheet instead.", "Choosing not to guess is the safe behaviour."],
          ["call", "python: dupes = df[df.duplicated(['Vendor','Invoice #','Amount'], keep='first')]; len(dupes)"],
          ["result", "14 exact duplicates. Row count: 2,904 in = 2,853 clean + 37 needs review + 14 duplicates."],
          ["final", "Saved work/vendor_clean.xlsx with sheets Clean (2,853), Needs review (37), Removed duplicates (14), and Change log. 2,904 = 2,853 + 37 + 14, so every row is accounted for. Original untouched."],
        ],
        {
          at: 6,
          question: "37 amounts say 'TBD' or '-'. What should the agent do with them?",
          options: [
            "Set them to 0 so the column is all numbers",
            "Set them to the column average so totals look reasonable",
            "Set them aside for a human to review and say how many there were",
          ],
          answer: 2,
          explain: "Zero and averages are invented numbers that flow into totals. Quarantining and counting keeps the data honest.",
        },
      ),
      quiz(
        "After cleaning, the clean file has 2,853 rows but the export had 2,904. What proves nothing was lost by accident?",
        [
          "The script ran with no errors, the clean file opens, and the first rows look sensible",
          "The counts add up: clean + review + removed = original, and removed rows are saved where you can read them",
          "The agent says it is confident and lists the 51 rows it dropped as duplicates in its summary",
        ],
        1,
        "Row-count reconciliation is the cheapest and strongest cleaning check. A confident summary is not evidence.",
      ),
      sort(
        "Safe cleaning step or risky guess?",
        ["Safe step", "Risky guess"],
        [
          ["Trim leading and trailing spaces from vendor names", 0],
          ["Treat 'Acme Corp' and 'Acme Corporation' as the same vendor and merge them without asking", 1],
          ["Read invoice numbers as text to keep leading zeros", 0],
          ["Replace blank amounts with the average amount", 1],
          ["Move unparseable dates to a review sheet and count them", 0],
          ["Delete every row that has any blank cell", 1],
        ],
        "Mechanical fixes that cannot change meaning are safe. Anything that invents or merges information needs a human decision and a log.",
      ),
      makeover(
        "Rewrite this so the agent cleans the file without overwriting or guessing.",
        "Clean up this spreadsheet.",
        "I cleaned the file and saved it. (It saved over the original, deleted 60 rows it considered junk, and filled blank amounts with 0. You cannot see which rows were removed.)",
        "The better prompt says to work on a copy or write a new file, name what to fix (headers, spaces, number and date types, duplicates), forbids guessing blanks (set aside for review), asks for a log of counts per step, and wants removed rows kept in a separate sheet with a row-count reconciliation.",
        "Cover: new file, what to fix, what not to guess, a counts log, removed rows kept, and rows in = rows out.",
      ),
      cel("Data Janitor", 35, "You turn a messy export into a clean file and prove every row is accounted for."),
    ]),

    lesson("automating-workbooks-with-scripts", "Automating workbooks with scripts", 3, 11, [
      card(
        "Python, Office Scripts or VBA?",
        [
          "Three tools automate Excel. Python (openpyxl, pandas) works on files from outside Excel: great for merging, cleaning and batch jobs across many workbooks. Office Scripts are TypeScript scripts that run inside Excel on the web and can be started from Power Automate. VBA is the older macro language inside desktop Excel, saved in .xlsm files, still everywhere in finance teams.",
          "An agent can write any of them, and it can explain old VBA you inherited, line by line. But a macro runs with your permissions on your files. Read it before you run it, look for anything that deletes, overwrites, sends email or touches other files, and run it first on a copy.",
          "Know the limits of each route. openpyxl writes formulas but does not calculate them; Excel does that when the file opens. Loading with data_only=True returns stored results, which can be empty if the file was never calculated. And saving with openpyxl can drop things it does not understand, such as some charts, images or macros (keep_vba=True helps for .xlsm). Test the saved file in Excel.",
        ],
        "think",
        [
          { label: "Python", text: "Best for many files, heavy cleaning, anything outside Excel." },
          { label: "Office Script", text: "Best for repeatable steps inside Excel on the web, can be triggered by a flow." },
          { label: "VBA", text: "Best for existing desktop macros and buttons in .xlsm files." },
        ],
      ),
      compare(
        "Asking for a macro",
        [
          "Vague request",
          "Write a VBA macro to tidy my sheet.",
          "Sub Tidy()\n  Cells.ClearContents\n  ' ... \nEnd Sub\n\n(It guessed what 'tidy' meant and the first line clears every cell in the active sheet. Run on the wrong sheet, this deletes the data with no undo.)",
        ],
        [
          "Specific, with limits",
          "Write a VBA macro for sheet 'Data' only. It should trim spaces in column B, set column D to number format #,##0.00, and sort by column A. It must not delete or clear anything and must stop with a message if the sheet 'Data' is missing. Add a comment on each block. I will run it on a copy.",
          "Sub TidyData()\n  Dim ws As Worksheet\n  On Error Resume Next\n  Set ws = ThisWorkbook.Worksheets(\"Data\")\n  On Error GoTo 0\n  If ws Is Nothing Then MsgBox \"Sheet 'Data' not found\": Exit Sub\n  ' Trim column B ... (loop, trims each cell)\n  ' Format column D as #,##0.00\n  ' Sort by column A ascending\nEnd Sub\n\nNothing here deletes data. The only writes are trimming text in B, a number format on D and a sort of the used range.",
        ],
        "Name the sheet, the exact actions, and what the macro must never do. Then read the code before running it on a copy.",
      ),
      trace(
        "Agent adds a safe 'Save a copy' step to a macro workflow",
        [
          ["user", "monthly_close.xlsm has a macro that refreshes figures. Add a step so it saves a dated backup before it changes anything. Do not run it."],
          ["call", "read: vba/Module1.bas  (exported from the workbook)"],
          ["result", "Sub RefreshClose() ... Range(\"B2:B900\").ClearContents ... ActiveWorkbook.Save ... End Sub"],
          ["think", "This macro clears a range and then calls ActiveWorkbook.Save on the original. If anything fails halfway, the original is already damaged."],
          ["call", "edit: vba/Module1.bas  insert at top of RefreshClose: ThisWorkbook.SaveCopyAs ThisWorkbook.Path & \"\\backup_\" & Format(Date, \"yyyymmdd\") & \".xlsm\""],
          ["guard", "I will not run the macro. I do not have Excel here and it would modify files. Please test it on a copy."],
          ["human", "You: import the module into a copy of the workbook, run it, and confirm a backup file appears.", "Some verification only a person with Excel can do."],
          ["final", "Edited Module1.bas to call SaveCopyAs with a date stamp before clearing B2:B900. Not executed. Also noted: the macro ends with ActiveWorkbook.Save, which overwrites the open file, you may want to remove it."],
        ],
        {
          at: 5,
          question: "Why does the agent decline to run the macro?",
          options: [
            "It cannot read VBA",
            "A macro changes real files, and the agent has no Excel here to test it safely, so a human tests it on a copy",
            "Macros never work the first time",
          ],
          answer: 1,
          explain: "An honest agent says what it did not verify. That is far better than claiming it tested something it could not run.",
        },
      ),
      quiz(
        "Your team uses Excel on the web and wants a script that a scheduled flow can start. Which fits best?",
        [
          "An Office Script",
          "A VBA macro in an .xlsm file",
          "A pandas script run by hand",
        ],
        0,
        "Office Scripts run in Excel on the web and can be called from Power Automate. VBA lives in desktop files and does not run there.",
      ),
      sort(
        "Read this before running: what could go wrong?",
        ["Fine to run on a copy", "Stop and check first"],
        [
          ["ws.Range(\"A1:A5\").Value = \"Test\" on a sheet you named", 0],
          ["Kill \"C:\\Reports\\\" & name & \".xlsx\"", 1],
          ["wb.Save() in openpyxl on a copy in work/", 0],
          ["A macro that emails the workbook to a list of addresses", 1],
          ["Cells.ClearContents on whichever sheet is active", 1],
          ["Adding a header row formatting loop to a copied file", 0],
        ],
        "Deleting files, clearing broad ranges and sending email are the lines to stop on. Narrow edits to a copy are low risk.",
      ),
      cel("Macro Reader", 35, "You can ask an agent for automation and read it like a reviewer."),
    ]),

    lesson("building-a-reusable-report", "Building a reusable report", 4, 12, [
      card(
        "One script, every month",
        [
          "The goal of all this is a report you can rerun. A reusable report has four parts: an input folder where the new export lands, a script that cleans and summarises it, an output file with formulas (not pasted values) and a checks sheet, and a short README that says how to run it and what to verify.",
          "Ask the agent to build the whole thing, then make it prove itself. The checks sheet should show things like row count in vs out, grand total vs the source total, number of rows flagged for review, and the date range covered. A report that fails a check should say so loudly rather than produce a nice-looking wrong number.",
          "Keep the humans in the loop. A person approves the numbers before they leave the building, files stay in approved storage, and customer or employee personal data is not pasted into tools your organisation has not approved. Version the output by month: report_2026-10.xlsx, never 'final_final2'.",
        ],
        "think",
        [
          { label: "Folder layout", text: "inputs/  scripts/  outputs/  README.md  (originals in inputs/ are read-only, outputs get a month in the name)" },
          { label: "Checks sheet", text: "Rows in vs out | Total vs source | Rows flagged | Date range | Run date" },
        ],
      ),
      trace(
        "Agent builds the monthly sales report and checks itself",
        [
          ["user", "Build a monthly report script. Input: inputs/sales_2026-10.xlsx. Output: outputs/report_2026-10.xlsx with a Region Summary (SUMIFS formulas) and a Checks sheet. Never write into inputs/."],
          ["call", "bash: chmod -R a-w inputs/ && python scripts/build_report.py inputs/sales_2026-10.xlsx", "The agent makes inputs read-only before running, so a bug cannot overwrite the source."],
          ["result", "Rows read: 18,442. Rows after cleaning: 18,391. Flagged for review: 38. Removed duplicates: 13. (18,391 + 38 + 13 = 18,442)"],
          ["call", "python: compare Data!Revenue total (clean rows) vs SUM of Region Summary using LibreOffice-recalculated copy"],
          ["error", "Check failed: Region Summary total 2,418,730.00 vs Data total 2,431,205.50. Difference 12,475.50."],
          ["think", "A gap means some rows are not matched by any region row. Looking for regions in Data that are not in the summary list."],
          ["call", "python: set(df['Region']) - set(summary_regions)"],
          ["result", "{'North-East'}  (the summary lists 'Northeast'). 9 rows, total 12,475.50."],
          ["human", "Agent: 'Region naming differs. Should North-East map to Northeast? I will not guess.'", "A one-line human decision fixes a silent error."],
          ["final", "After your OK, added a mapping table for region names. Rebuilt. Checks sheet: totals match to the cent, rows reconcile, 38 rows flagged for review. README written with run steps. inputs/ was never modified."],
        ],
        {
          at: 5,
          question: "The check fails by 12,475.50. What is the most useful thing for the report script to do?",
          options: [
            "Produce the report anyway and hide the difference",
            "Fail loudly with the difference so someone can find the unmatched rows",
            "Round the total so the check passes",
          ],
          answer: 1,
          explain: "A check exists to stop wrong numbers. Hiding or rounding the gap defeats it, and the cause here was a real naming mismatch.",
        },
        "Notice that the check, not the agent's confidence, found the problem.",
      ),
      makeover(
        "Rewrite this so the agent builds a report you can rerun next month and trust.",
        "Make me a monthly sales report in Excel.",
        "Here is a report with this month's numbers. (The numbers are pasted values, there is no script, next month you would start over, and nothing shows whether the data was complete.)",
        "The better prompt asks for a rerunnable script plus README, an inputs/outputs folder layout with the input kept read-only, live formulas in the output, a Checks sheet (row counts, total vs source, flagged rows), a month in the output filename, and says a person reviews before sharing.",
        "Include: rerunnable script, read-only inputs, formulas not values, a checks sheet, dated filename, human review.",
      ),
      quiz(
        "Which README line is the most useful for whoever runs the report next month?",
        [
          "Built with an AI coding agent and tested on last month's data; message the author with any questions",
          "Open the workbook and refresh everything; if the numbers look reasonable, send the report on",
          "Put the export in inputs/, run build_report.py, then confirm all five checks on the Checks sheet say PASS",
        ],
        2,
        "A good README gives exact steps and the pass criteria, so the next person does not need to guess or ask.",
      ),
      sort(
        "What belongs on the Checks sheet?",
        ["Yes, include", "No, skip"],
        [
          ["Rows read from the export vs rows in the report", 0],
          ["Grand total in the report vs total in the source system", 0],
          ["A decorative company logo", 1],
          ["Count of rows flagged for human review", 0],
          ["Date range of the data, to catch a missing week", 0],
          ["Passwords for the source system so the next person can log in", 1],
        ],
        "Checks prove completeness and accuracy. Never store credentials in a workbook or README.",
      ),
      cel("Report Builder", 40, "You can build a monthly report that rechecks itself every time it runs."),
    ]),
  ],

  "ai-for-data-analysis": [
    lesson("asking-a-good-data-question", "Asking a good data question", 0, 9, [
      card(
        "Start with the decision, not the dataset",
        [
          "A vague question gets a vague analysis. 'Look at the sales data' invites an agent to make charts of everything and hand you whatever pattern shows up. A good data question names the decision it will inform, the metric, the population, the time window and what you will do if the answer is X or Y.",
          "Define every word that could mean two things. 'Active user' might mean logged in this month or made a purchase. 'Revenue' might be gross, net of refunds, or recognised. If you do not define it, the AI will pick, and you will not know which.",
          "Before running anything, ask the AI to restate the question and list its assumptions. Disagreements are cheap to fix at this stage and expensive after the slide deck is made.",
        ],
        "think",
        [
          { label: "Vague", text: "Why are sales down?" },
          { label: "Sharp", text: "Did net revenue per order fall in Q3 vs Q2 for returning customers in the UK, and was it price, volume or refunds?" },
        ],
      ),
      compare(
        "Vague vs sharp question",
        [
          "Vague",
          "Analyze our customer data and find insights.",
          "Here are 10 insights! 1. Customers in the South buy more. 2. Weekends are busier. 3. Older accounts have more orders. (Each statement is true of something, none is tied to a decision, and 'South' and 'older' mean whatever the AI chose.)",
        ],
        [
          "Sharp",
          "We are deciding whether to extend free shipping to all orders. Using orders.csv (one row per order, columns order_id, customer_id, order_date, subtotal, shipping, refunded), compare average subtotal for orders that paid shipping vs got free shipping, Jan to Jun 2026, excluding refunded orders. First restate the question and your assumptions. Do not run anything yet.",
          "Question: is the average subtotal of free-shipping orders higher than shipping-paid orders, Jan-Jun 2026, refunded excluded? Assumptions: free shipping = shipping equals 0; refunded is a true/false column; each row is one order. Caveat: this compares different customers, so a gap would show association, not that free shipping causes bigger baskets. Questions for you: should orders under 5 dollars be excluded as test orders?",
        ],
        "A sharp question names the decision, the columns, the filters and the window, and lets the AI check assumptions before any analysis happens.",
      ),
      makeover(
        "Sharpen this question before an agent touches the data.",
        "Which of our products are doing best?",
        "Product A is doing best. (It ranked by units sold, ignoring that Product B has far higher revenue and Product C has the best margin. 'Best' was never defined.)",
        "The better prompt defines 'best' as a specific metric (revenue, margin or units), names the time window and filters, states the decision it supports, and asks the AI to restate the question and list assumptions before analysing.",
        "Pick a metric for 'best', a time window, what decision this feeds, and ask for assumptions first.",
      ),
      quiz(
        "A manager asks 'how many active customers do we have?' What should you do first?",
        [
          "Count everyone with an account that is not closed, then footnote the definition in the report",
          "Ask the AI to count customers with recent activity and use whatever definition it picks",
          "Agree on a definition of active, such as one paid order in the last 90 days, then count",
        ],
        2,
        "The number depends entirely on the definition. Two correct analyses with two definitions give two different answers.",
      ),
      cel("Question Framer", 25, "You ask data questions that can actually be answered."),
    ]),

    lesson("sql-with-an-ai-partner", "SQL with an AI partner", 1, 11, [
      card(
        "Give the AI the schema, then read the SQL",
        [
          "AI writes SQL well when it knows your tables. Paste the schema (table names, column names, types, how tables join) and a few example rows with sensitive columns removed. Without it, the AI invents column names that look plausible and do not exist.",
          "Treat the query as a draft to review. Check four things: the join keys and join type, the WHERE filters, the GROUP BY columns, and what happens to NULLs. Ask the AI to explain each clause in plain words and to say how many rows each step should return.",
          "Run it on a small slice first (LIMIT 100, or one month). Use a read-only database account for AI-assisted work so a bad query can only look, never change or delete.",
        ],
        "think",
        [
          { label: "Review checklist", text: "Join keys right? One row per what? Filters correct? NULLs handled? Row count sensible?" },
        ],
      ),
      trace(
        "An agent writes and tests a SQL query, then catches its own fan-out",
        [
          ["user", "Revenue by customer segment for 2026. Tables: orders(order_id, customer_id, order_date, total), order_items(item_id, order_id, sku, qty), customers(customer_id, segment). Read-only connection."],
          ["call", "sql: SELECT c.segment, SUM(o.total) AS revenue FROM orders o JOIN customers c ON c.customer_id = o.customer_id JOIN order_items i ON i.order_id = o.order_id WHERE o.order_date >= '2026-01-01' GROUP BY c.segment;"],
          ["result", "Consumer 9,840,200 | Business 6,115,730 | Education 1,402,115"],
          ["call", "sql: SELECT SUM(total) FROM orders WHERE order_date >= '2026-01-01';", "A reconciliation query: the segment totals must add up to this."],
          ["result", "4,310,945"],
          ["error", "Mismatch: segment revenue sums to 17,358,045 but orders total is 4,310,945."],
          ["think", "Joining order_items multiplies each order row by its number of items, so each order total is added once per item. I do not need order_items for revenue by segment at all. Remove that join."],
          ["call", "sql: SELECT c.segment, SUM(o.total) AS revenue FROM orders o JOIN customers c ON c.customer_id = o.customer_id WHERE o.order_date >= '2026-01-01' GROUP BY c.segment;"],
          ["result", "Consumer 2,448,300 | Business 1,598,445 | Education 264,200 (sums to 4,310,945)"],
          ["final", "Fixed. The first version joined order_items and counted each order total once per line item, so revenue was inflated about 4 times. After removing the join, segments sum exactly to the orders total of 4,310,945."],
        ],
        {
          at: 6,
          question: "Segments sum to far more than the orders total. What is the most likely cause?",
          options: [
            "A join to a table with several rows per order repeated each order total",
            "The database rounded the numbers",
            "Education customers are counted twice by design",
          ],
          answer: 0,
          explain: "A join fan-out: one order matched many items, so SUM(total) added the order total once per item. Reconciling to the source total caught it.",
        },
        "The AI got a reconciliation query right here because the prompt asked for one. Always do.",
      ),
      quiz(
        "A query joins customers to orders and then takes COUNT(*) per customer. Some customers have no orders and show a count of 1. What is happening?",
        [
          "The join duplicated those customers' rows, so the fix is to add DISTINCT to the count and recheck",
          "Those customers have one order each with no order_id, so the data has missing values to fix",
          "The LEFT JOIN keeps customers with no orders as one NULL row, and COUNT(*) counts it; COUNT(o.order_id) gives 0",
        ],
        2,
        "COUNT(*) counts rows, and the outer join produced one row for the customer. Counting a column from the joined table ignores NULLs.",
      ),
      sort(
        "Review this AI-written SQL: fine or suspicious?",
        ["Looks fine", "Suspicious"],
        [
          ["Uses table and column names that appear in the schema you provided", 0],
          ["Joins two tables on a column with a different name that you never mentioned", 1],
          ["Joins a one-to-many table and then SUMs a column from the 'one' side", 1],
          ["Runs only SELECT statements on a read-only connection", 0],
          ["Contains DELETE or UPDATE when you asked for a report", 1],
          ["Includes a sanity query comparing the total to a known source total", 0],
        ],
        "Invented names, fan-out joins and write statements are the classic problems. A reconciliation query is the best sign of care.",
      ),
      makeover(
        "Rewrite this so the AI writes SQL you can review safely.",
        "Write a query for monthly revenue.",
        "SELECT month, SUM(revenue) FROM sales GROUP BY month; (There is no table called sales and no column called revenue in your database. The query cannot run, and it is easy to patch it into something that runs but is wrong.)",
        "The better prompt includes the schema (tables, columns, join keys), defines revenue and the date range, asks for the SQL plus a plain-English explanation of each clause and the expected grain (one row per month), asks for a reconciliation query, and says SELECT only.",
        "Paste the schema, define revenue, state the grain, ask for explanation and a check query, SELECT only.",
      ),
      cel("Query Reviewer", 35, "You use AI to write SQL and you check the joins before you trust the numbers."),
    ]),

    lesson("notebooks-and-charts-with-an-agent", "Notebooks and charts with an agent", 2, 10, [
      card(
        "Notebooks keep the work visible",
        [
          "A Jupyter notebook mixes code, output and notes in one document, which makes an agent's work easy to follow: load the data, look at it, clean it, analyse it, chart it. Ask the agent to put a short markdown note above each step saying what it is doing and why, so you can review it like a lab notebook.",
          "Always start with a look at the data: df.shape, df.dtypes, df.describe(), and counts of missing values. Most bad analyses come from skipping this step, for example a date column loaded as text, or a value of 9999 that really means 'unknown'.",
          "Charts are persuasive, which makes bad charts dangerous. Choose the chart for the question: lines for change over time, bars for comparing categories, scatter for the relationship between two numbers. Label axes and units, start bars at zero, and say what the chart does not show.",
        ],
        "think",
        [
          { label: "First cell", text: "df = pd.read_csv('orders.csv', parse_dates=['order_date'])\ndf.shape, df.dtypes, df.isna().sum()" },
          { label: "Chart rule", text: "Bars start at zero. Lines can zoom, but say so. One message per chart, in the title." },
        ],
      ),
      compare(
        "A chart that persuades vs one that informs",
        [
          "Misleading",
          "Make a bar chart showing our growth this quarter.",
          "plt.bar(['Q2','Q3'], [96.4, 97.1]); plt.ylim(96, 97.5)\n\n(The y-axis starts at 96, so a 0.7 percent change looks like the bar doubled. The chart title says 'Huge growth!'. Every number is true and the picture is misleading.)",
        ],
        [
          "Honest",
          "Chart revenue for Q2 and Q3 as bars with the y-axis starting at 0, labelled in thousands of dollars, with the percentage change in the title. If the change is within normal month-to-month variation, say so in a note under the chart.",
          "plt.bar(['Q2','Q3'], [96.4, 97.1]); plt.ylim(0, 110); plt.ylabel('Revenue ($ thousands)'); plt.title('Q3 revenue up 0.7% vs Q2')\n\nNote added: monthly revenue moved by about 3 percent either way in the last year, so a 0.7 percent change is within normal variation.",
        ],
        "Both charts use the same numbers. The honest one starts at zero, labels units and says how big the change really is.",
      ),
      trace(
        "An agent works in a notebook and notices a data problem",
        [
          ["user", "Using orders.csv, chart monthly order count for 2025 and 2026. Start by inspecting the data."],
          ["call", "python: df = pd.read_csv('orders.csv', parse_dates=['order_date']); df.shape, df['order_date'].min(), df['order_date'].max()"],
          ["result", "(48,210 rows) 2025-01-02 to 2026-11-18"],
          ["call", "python: df.groupby(df.order_date.dt.to_period('M')).size()"],
          ["result", "2026-03: 1,904 | 2026-04: 211 | 2026-05: 2,011 (other months about 1,800 to 2,100)"],
          ["think", "April 2026 is about a tenth of normal. This looks like a data gap, not a real drop. I should flag it before charting it as a trend."],
          ["guard", "Not charting April as a real dip. Checking daily counts first.", "Pausing on an outlier instead of storytelling around it."],
          ["call", "python: df[df.order_date.between('2026-04-01','2026-04-30')].groupby(df.order_date.dt.day).size()"],
          ["result", "Orders exist for April 1-6 only. Nothing from April 7 to April 30."],
          ["final", "Chart made, with April 2026 marked as 'data missing after Apr 6' and excluded from the trend line. Suggest asking the data owner whether an export failed. Please confirm before the chart is shared."],
        ],
        {
          at: 6,
          question: "April has about 211 orders vs about 1,900 in other months. What should the agent conclude?",
          options: [
            "Sales collapsed in April, so write a story about why",
            "It may be missing data, so inspect the days and flag it before drawing conclusions",
            "Remove April silently so the chart looks smooth",
          ],
          answer: 1,
          explain: "A sudden, extreme drop is more often a data problem than a real event. Check, flag and ask the data owner. Silent removal hides it.",
        },
      ),
      quiz(
        "Which chart type best shows how weekly website visits changed over 52 weeks?",
        [
          "A line chart with weeks on the x-axis",
          "A pie chart with 52 slices",
          "A scatter plot of visits against the visit's own row number with random colours",
        ],
        0,
        "Lines are built for change over time. A 52-slice pie cannot be read.",
      ),
      cel("Chart Checker", 30, "You make charts that inform and you catch the data problems behind them."),
    ]),

    lesson("checking-the-analysis", "Checking the analysis", 3, 11, [
      card(
        "Your job is to catch what the AI can't see",
        [
          "AI-written analysis can run without errors and still be wrong. The common failures are wrong joins (duplicates from fan-out, rows lost to an inner join), wrong denominators (percent of what?), double counting, a filter that quietly removed rows, comparing different periods, and mixing up correlation with cause.",
          "Build a habit of checks. Reconcile totals against a source you trust. Compare row counts before and after each step. Recompute one number a different way, by hand or in a spreadsheet. Check units and time zones. Look at the 5 largest and 5 smallest values. Ask what would be true if the finding were wrong, then look for that.",
          "Then ask the AI to attack its own analysis: 'List five ways this result could be wrong, and a check for each.' It is good at brainstorming risks and you choose which ones to test. Finally, write down what the data cannot tell you.",
        ],
        "think",
        [
          { label: "Rows in vs out", text: "orders: 48,210 | after join: 48,210 | after filter: 41,390 (why did 6,820 rows go?)" },
          { label: "Different way", text: "Total from pandas vs total from a pivot table vs the finance system." },
        ],
      ),
      sort(
        "Which error is this?",
        ["Wrong join", "Wrong denominator", "Cause claimed from correlation"],
        [
          ["Total revenue doubled after joining to the line items table", 0],
          ["Conversion rate of 12 percent computed using all visitors, though only logged-in visitors can convert", 1],
          ["Cities with more ice cream sales have more drownings, so ice cream is dangerous", 2],
          ["Customers dropped when an inner join silently removed those with no orders", 0],
          ["Churn rate of 3 percent computed with total customers ever, not customers at the start of the month", 1],
          ["Users who open the new feature spend more, so the feature makes them spend more", 2],
        ],
        "Name the error and you know the check: reconcile rows, fix the denominator, or look for a confounder or run a test.",
      ),
      quiz(
        "An analysis says customers who used the new help chat have 20 percent higher spend. What is the most careful reading?",
        [
          "The chat probably helps, but with no test group the size is uncertain; roll it out and watch spend",
          "They are associated, but engaged customers may use chat and spend more anyway, so test before claiming cause",
          "The 20 percent is likely overstated; subtract a few points for noise and report the lower figure",
        ],
        1,
        "Self-selection is a classic confounder. Association is a finding worth noting, not proof the feature works.",
      ),
      chat(
        "Ask the AI to red-team an analysis. Paste or describe a finding (for example 'average order value rose 8 percent after the redesign') and ask for the ways it could be wrong plus a check for each.",
        "The learner's message states a specific finding or analysis and asks the AI for ways it could be wrong (such as wrong joins, denominators, seasonality, outliers, data gaps, selection or correlation versus cause) together with a concrete check for each, rather than just asking whether it is right.",
        "Our analysis says average order value rose 8 percent after the site redesign. List 5 ways this could be wrong and a check for each.",
        "State the finding, then ask for failure modes and a concrete check for each one.",
      ),
      trace(
        "Verifying a revenue number before it goes in a deck",
        [
          ["user", "The notebook says Q3 revenue is 4.31 million. Verify it before I put it on a slide."],
          ["call", "python: df.shape, df.order_id.is_unique, df.order_id.duplicated().sum()"],
          ["result", "(18,391 rows, order_id unique: False, duplicated: 26)"],
          ["think", "26 order IDs appear twice. They might be true duplicates or a split payment. I should look at them rather than drop them."],
          ["call", "python: df[df.order_id.duplicated(keep=False)].sort_values('order_id').head(6)"],
          ["result", "Pairs of rows with identical order_id, date and total. 13 pairs. Total of the extra copies: 12,475.50."],
          ["call", "python: independent check, sum of totals in finance_ledger.csv for Q3 = 4,298,470"],
          ["result", "Notebook total 4,310,945 minus 12,475.50 duplicates = 4,298,469.50. Ledger: 4,298,470.00 (50 cent rounding difference)."],
          ["final", "The 4.31 million figure included 13 duplicated orders worth 12,475.50. Corrected Q3 revenue is 4,298,469.50, matching the finance ledger to within 50 cents. Recommend 4.30 million on the slide, and a note to the data owner about the duplicate rows."],
        ],
        {
          at: 6,
          question: "After finding the duplicates, what gives the most confidence in the corrected total?",
          options: [
            "The agent says it is probably right now",
            "It matches an independent source, the finance ledger, to within rounding",
            "The notebook runs without errors",
          ],
          answer: 1,
          explain: "Agreement with an independent source is real evidence. A running notebook and a confident tone are not.",
        },
      ),
      cel("Analysis Auditor", 40, "You find the error before your audience does."),
    ]),

    lesson("telling-the-story-with-data", "Telling the story with data", 4, 10, [
      card(
        "A finding that nobody understands changes nothing",
        [
          "Good data stories lead with the answer. Start with what you found and what you recommend, then give the one or two numbers that prove it, then the caveats. Executives rarely need the method, and everyone needs the limits.",
          "A strong chart carries one message, and the title says it: 'Returning customers spend 22 percent more per order' beats 'Average order value by segment'. Remove clutter, highlight the one bar or line that matters, and use plain words for units.",
          "AI is useful for drafts: a summary in three audiences' languages, a speaker note, a plain-language caption. But you own the claims. Check every number in the text against your verified table, keep the caveats in, and never let a draft say 'proves' or 'causes' when you only showed an association. Do not paste confidential or personal data into tools your organisation has not approved.",
        ],
        "think",
        [
          { label: "Structure", text: "Answer first. Evidence second. Caveats third. Ask or recommendation last." },
          { label: "Title test", text: "If someone only reads the chart title, do they get the point?" },
        ],
      ),
      compare(
        "Summary for a leader: two drafts",
        [
          "Overstated draft",
          "Write a one-paragraph summary of this analysis for the leadership team.",
          "Our new onboarding emails drove a 15 percent increase in retention and prove the programme works. We should expand it immediately. (The analysis compared customers who happened to open the emails with those who did not. Nothing was randomised. The draft turned an association into proof.)",
        ],
        [
          "Calibrated draft",
          "Write a 4-sentence summary for leadership from these verified facts only: customers who opened the onboarding emails had 15 percent higher 60-day retention (n = 3,200 vs 4,100). Not randomised; openers may be more engaged to begin with. Lead with the finding, include the caveat, and recommend a small A/B test before expanding. Do not add numbers I did not provide.",
          "Customers who opened our onboarding emails stayed 15 percent more often at 60 days (3,200 openers vs 4,100 non-openers). Because people chose whether to open them, this may reflect more engaged customers rather than the emails themselves. We recommend a randomised test on a small group before expanding the programme.",
        ],
        "Give the AI only verified facts, name the caveat, and forbid new numbers. The summary then says what you can support and no more.",
      ),
      makeover(
        "Rewrite this chart title and caption so the message is clear and honest.",
        "Title: Average order value by segment. Caption: (none)",
        "A grouped bar chart with five equal-looking bars and a rainbow palette. The viewer has to work out the point alone.",
        "The better version has a title that states the finding with a number (for example returning customers spend more per order), highlights the key bar, labels units and period, and adds a caption with the sample size or a caveat.",
        "State the finding in the title, highlight one thing, add units, period and a caveat.",
      ),
      quiz(
        "Which opening line is best for a one-page data summary to a busy director?",
        [
          "We tested free shipping and found some interesting differences between new and returning customers, summarised below",
          "Free shipping lifted basket size about $4, only for new customers; I recommend extending it to them first",
          "Attached is the full analysis with the cleaning steps, the test design and every cut of the data we explored",
        ],
        1,
        "Lead with the finding and the recommendation, scoped to what the data supports. The method can sit in an appendix.",
      ),
      cel("Data Storyteller", 30, "You turn verified numbers into a clear, honest story."),
    ]),
  ],
};
