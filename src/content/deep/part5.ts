import type { DeepCard } from "@/lib/types";

export const DEEP_5: Record<string, DeepCard[]> = {
  "monday-at-acme/triage-30-emails": [
    {
      type: "card",
      title: "Triage is a set of rules, not a mood",
      body: [
        "Good triage starts with sorting by what the message needs from you and by when. Four buckets cover most inboxes: act today, reply this week, read later, and archive. The hard part is writing the rules so that a stranger could apply them the same way you would.",
        "An assistant follows rules literally. If you say 'important stuff', it has to guess what important means to you. If you say 'anything from a client domain, or any message with a deadline in the next 48 hours', it can check each email against something concrete.",
        "Rules also need a tie-breaker for the messy middle. Tell it what to do with anything it is unsure about: leave it in the inbox and list it for you. A wrong archive hides a message. A wrongly flagged email costs you ten seconds.",
      ],
      example: [
        {
          label: "Rules that work",
          text: "Archive: newsletters, receipts, vendor promotions. Flag for today: anything from a client or from my manager, or mentioning a deadline this week. If unsure, leave it in the inbox and list it at the end.",
        },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Check the archive before you trust it",
      body: [
        "The first time you run a new set of rules, skim what got archived, not just what got flagged. Errors hide in the archive pile because nobody looks there again. Scan sender names and subjects for ten seconds and you will usually spot the one that does not belong.",
        "Watch for look-alikes. A receipt for a subscription is safe to archive. A message from a client that happens to contain the word 'receipt' or 'invoice' is not. Rules based on keywords alone can miss this, so base them on who sent it first and what it says second.",
        "If something was misfiled, do not just rescue it. Tell the assistant which rule failed and change the rule. Two or three rounds of this is how a rough sort becomes one you can rely on on a busy Monday.",
      ],
    },
  ],
  "monday-at-acme/prep-for-the-client-call": [
    {
      type: "card",
      title: "What a scheduling assistant actually checks",
      body: [
        "To find a slot, the assistant reads free and busy blocks from each person's calendar and looks for an overlap of the length you asked for. It can only see calendars it has been given access to, so a colleague who has not shared theirs will look free when they are not.",
        "Time zones are the most common trap. A slot that looks like 9am for you may be the middle of the night for a client. Ask it to show the proposed time in every attendee's zone, and confirm who is on the invite before anything is sent.",
        "Also state the purpose and the length. A 15-minute check-in and a 60-minute planning session need different slots, and the assistant cannot tell which one you mean unless you say so.",
      ],
      example: [
        {
          label: "Request",
          text: "Find 30 minutes with Keiko (client, London) and Imani (our PM) this week, mornings for me, show times in both zones, and do not book until I confirm.",
        },
      ],
    },
    {
      type: "card",
      title: "A one-page brief you can actually use",
      body: [
        "A call brief has a different job from meeting notes. It is written before the call to keep you focused: why the call exists, what you need out of it, what the other person likely cares about, and what you must not forget to ask.",
        "Give the assistant real material, such as the last email thread or the project status, and ask for goals and questions based on it. Without that, you get generic advice about 'building rapport' that you could have written yourself.",
        "Then edit it. The assistant does not know that Keiko is annoyed about last month's delay, or that the budget is not up for discussion. You add that context, and the brief becomes a tool instead of a template.",
      ],
      mood: "think",
    },
  ],
  "monday-at-acme/fix-the-broken-budget-sheet": [
    {
      type: "card",
      title: "Describe the symptom, not the wish",
      body: [
        "A broken spreadsheet usually fails in one of a few ways: a total that does not match the lines above it, a formula that returns an error, duplicated rows, or numbers stored as text so they do not add up. Each has a different fix, so the more precisely you name what you see, the faster the diagnosis.",
        "'Fix my sheet' gives the assistant nothing to test. 'Cell F20 should equal the sum of F2 to F19 but shows 41,200 when I get 43,700 by hand' tells it what to look at and what a correct answer looks like.",
        "Paste the formula and a few sample rows. It cannot see your screen. If you do not share the data, it will answer with general spreadsheet advice instead of an answer about your sheet.",
      ],
      example: [
        {
          label: "Vague",
          text: "Fix my budget sheet.",
        },
        {
          label: "Specific",
          text: "Total in F20 is 41,200 but the lines F2:F19 add up to 43,700 by my calculator. Formula in F20 is =SUM(F2:F15). What is wrong?",
        },
      ],
    },
    {
      type: "card",
      title: "Reconcile before you accept a fix",
      body: [
        "To reconcile means to compare two independent ways of getting the same number and see if they agree. Before the fix, work out one total by hand or with a calculator. After the fix, the sheet should land on that figure.",
        "No error message does not mean correct. In the example above, the original formula stopped at row 15 and ran without complaint. A fixed formula can also quietly break another cell that depends on it, so check one or two other totals, not just the one you changed.",
        "If the numbers still disagree, give the assistant the new symptom, including the new total it produced. Debugging is a loop: describe, try, compare, repeat, and each round narrows down where the problem is.",
      ],
      mood: "think",
    },
  ],
  "monday-at-acme/turn-notes-into-a-deck": [
    {
      type: "card",
      title: "A deck is an argument, not a pile of notes",
      body: [
        "Notes record what was said in the order it was said. A deck persuades someone to do something. The move from one to the other is choosing the decision you want, then keeping only the points that help the audience make it.",
        "That is why audience and goal matter more than slide count. The same notes make a different deck for a finance team who want risks and costs than for a customer who wants to see benefits. Tell the assistant who will sit in the room and what you want them to say yes to.",
        "Ask for headlines written as full statements, such as 'Delaying launch by two weeks cuts support tickets by half', not labels like 'Overview'. If you read only the headlines in order, they should tell the whole story.",
      ],
      example: [
        {
          label: "Prompt",
          text: "Here are my notes from the Q3 planning meeting. Outline 7 slides for the leadership team. Goal: get approval for the plan. Each slide: a headline that states the point, plus two bullets. Tell me which notes you left out.",
        },
      ],
    },
    {
      type: "card",
      title: "Cut hard, then check the story",
      body: [
        "The assistant tends to include everything, because dropping things feels risky. Your job is to be the editor. If a slide does not move the audience toward the decision, cut it or move it to an appendix.",
        "Ask it to list what it left out. That makes the cuts visible, so you can rescue anything important instead of wondering what vanished. Then read the headlines alone. If a headline is just a topic, rewrite it as a claim.",
        "Finally, check facts and numbers against your notes. A deck outline can quietly shift a figure or merge two decisions into one. Slides are repeated in other meetings long after you wrote them, so errors travel.",
      ],
    },
  ],
  "monday-at-acme/write-the-weekly-update": [
    {
      type: "card",
      title: "Why done, next, blocked works",
      body: [
        "A weekly update is read by someone with thirty other things to do. They want three answers fast: is anything wrong, do you need something from me, and what is coming. The structure of done, next, blocked answers all three in order of how little time they need to spend.",
        "Blockers belong at the top or in bold, not at the bottom of a paragraph. A blocker is the one part of the message that requires action from the reader. State what is blocked, since when, who can unblock it, and what it will delay.",
        "The assistant is good at tightening your bullets into clear sentences. It is not good at knowing what actually happened. Give it facts, including the awkward ones, and tell it not to add anything you did not say.",
      ],
      example: [
        {
          label: "Input",
          text: "Done: onboarding doc finished. Next: client demo Thursday. Blocked: legal has not signed off the contract, waiting since Monday, this delays the kickoff. Write 4 sentences for my manager, blocker first, no spin, add nothing I did not say.",
        },
      ],
    },
    {
      type: "card",
      title: "Honest does not mean harsh",
      body: [
        "The pull to soften bad news is strong, and AI tools make it worse, because their default tone is cheerful. A draft may turn 'two weeks behind' into 'making steady progress'. Read for words like 'on track', 'minor' and 'small hiccup' and ask whether they are true.",
        "Plain writing is kinder than vague writing. 'The supplier missed the delivery date, so the launch moves from the 12th to the 26th. I am asking for a faster alternative today' is calm, specific and gives your manager something to act on.",
        "A hidden problem usually grows. When it surfaces later, the damage is bigger, and so is the loss of trust. A short, accurate update each week is what makes people believe your green status when it is green.",
      ],
      mood: "think",
    },
  ],
  "connectors-and-mcp-for-non-coders/connect-mail-drive-calendar-chat": [
    {
      type: "card",
      title: "What actually happens when you connect a tool",
      body: [
        "Without a connector, an assistant only knows what you type or paste into the chat. With one, it can send a request to your calendar, drive, mail or chat app, get back real data, and use it in its answer. MCP, the Model Context Protocol, is a common standard for how those requests are made, so one assistant can talk to many tools the same way.",
        "Connecting usually means signing in to the tool and approving what the assistant may access. You are not copying your data into the assistant for good. It fetches what it needs when you ask, within the permission you gave.",
        "The assistant still decides what to look up based on your question. 'What is on Friday?' leads it to check your calendar. 'What is a kickoff meeting?' needs no lookup, so the connector is not used.",
      ],
    },
    {
      type: "card",
      title: "Which tool to connect first",
      body: [
        "Pick the tool where your questions are most often about your own data. For a busy manager that is the calendar: 'when am I free', 'what do I have tomorrow'. For someone who loses documents all the time, it is the drive.",
        "Start with one connector and use it for a week. You learn what it can and cannot do, and you are not granting access to five tools you have not tried. Mail and chat deserve extra care because they contain other people's messages as well as yours.",
        "A quick test of whether a question needs a connector: could a smart stranger answer it without seeing your account? If not, it needs access.",
      ],
      example: [
        { label: "Needs a connector", text: "Which meetings do I have with the design team next week?" },
        { label: "Does not", text: "What should a good meeting agenda include?" },
      ],
      mood: "think",
    },
  ],
  "connectors-and-mcp-for-non-coders/what-the-ai-can-see-permissions": [
    {
      type: "card",
      title: "Read, write and everything in between",
      body: [
        "Permissions describe verbs. Read lets the assistant see things. Write lets it create or edit them. Delete, send and share are separate, bigger powers, because they affect other people or cannot easily be undone. Many tools let you grant each one on its own.",
        "The reason to be strict is simple: an assistant can misunderstand a request, and a hidden instruction in a document or email can try to push it into doing something you did not intend. If it only has read access, the worst outcome is a wrong answer. If it can delete and send, the worst outcome is much worse.",
        "Also check scope, not just verbs. Access to one folder is far smaller than access to a whole drive, and one calendar is smaller than every calendar in your organization.",
      ],
    },
    {
      type: "card",
      title: "Read the consent screen like a contract",
      body: [
        "When a connector asks for permission, the screen lists what it wants. Read it. A weekly calendar summary needs to view events. If the screen also asks to 'manage', 'edit all' or 'access all files', stop and ask why.",
        "Start narrow and widen later. You can always grant more when a real task needs it, but a permission you forgot about stays quietly open. When you do add write access, add it for one tool, for one purpose, and watch the first few actions closely.",
        "Many workplaces also have a person who manages these tools. If a request asks for more access than your job needs, check with them before saying yes.",
      ],
      example: [
        { label: "Fits the job", text: "Job: weekly calendar summary. Grant: view events on my main calendar." },
        { label: "Too much", text: "Same job, but the screen asks to edit, delete and share events on all calendars." },
      ],
      mood: "think",
    },
  ],
  "connectors-and-mcp-for-non-coders/ask-across-all-your-tools": [
    {
      type: "card",
      title: "A request is a chain of steps",
      body: [
        "When you ask for something that spans tools, the assistant breaks it into steps: find, read, decide, act. 'Share the budget with the team' hides several choices. Which budget, since you may have three versions? Which team? Share as a link or an attachment? In which place?",
        "Where you are vague, the assistant fills the gap with a guess. That is fine when you are looking things up and risky when the last step sends something to other people. The more the final step affects others, the more precisely you should name it.",
        "Say each step in order, and name the file, the destination and the audience. Think of it as giving instructions to a new assistant on their first day.",
      ],
      example: [
        { label: "Vague", text: "Share the budget with the team." },
        { label: "Clear", text: "Find 'Q3 Budget v2' in my drive. Post the link in the #finance channel with one line saying it is ready for review. Show me the message before posting." },
      ],
    },
    {
      type: "card",
      title: "Draft first, then act",
      body: [
        "A strong habit for multi-tool work is to ask the assistant to prepare the final step instead of doing it. Have it draft the message, show the file it found, or list the people it would email. You review, then say go.",
        "This catches the two most common mistakes. The first is the wrong target, such as a similarly named file or a channel with the same name as a private one. The second is the wrong wording, like a post that reads fine to you but would confuse the team.",
        "Once you trust a workflow, you can loosen it, but keep the review on anything that sends, shares or deletes. A few seconds of checking is cheap compared to a message that has already gone out to the whole company.",
      ],
      mood: "think",
    },
  ],
  "connectors-and-mcp-for-non-coders/approving-actions-safely": [
    {
      type: "card",
      title: "How to read an approval request",
      body: [
        "An approval prompt is the assistant saying 'I want to do this, is that okay?'. Read it in three parts: the action (read, create, send, delete), the target (which file, which people), and whether it matches what you asked for. If any part is a surprise, that is your signal.",
        "Actions fall on a scale of reversibility. Reading a list of files changes nothing. A draft can be thrown away. A sent email, a shared link or a deleted file may be impossible to take back, and it may reach people who never agreed to anything.",
        "The more irreversible the action and the more people it reaches, the slower you should go. Counting the recipients on a send request takes five seconds and prevents a lot of grief.",
      ],
    },
    {
      type: "card",
      title: "When to deny, and what to say",
      body: [
        "Deny anything you did not ask for. An assistant that wants to delete files after you asked it to list them may have misread your request, or it may have been steered by text hidden in a document it read. You do not need to know which. Say no, then ask it to explain why it wanted to do that.",
        "Approving everything fast is a trap, because it makes the prompt meaningless. If you catch yourself clicking yes without reading, slow down or change the settings so that routine reads do not interrupt you and only risky actions do.",
        "After a denial, check what has already happened. Look at the tool's activity history to confirm nothing was changed before the prompt appeared. Then restate the task more narrowly.",
      ],
      example: [
        { label: "You asked", text: "List the files in the Events folder." },
        { label: "It requests", text: "Delete 12 files in the Archive folder. Deny, then ask: why did you want to delete those?" },
      ],
      mood: "oops",
    },
  ],
  "connectors-and-mcp-for-non-coders/disconnecting-and-checking-history": [
    {
      type: "card",
      title: "Why old connections are a quiet risk",
      body: [
        "Every connection is a door. You opened it for a reason, and when the reason ends, the door usually stays open. Old trial tools, finished projects and apps you forgot about can all still hold access to your mail, files or chat.",
        "That matters because access can be misused in ways you will not notice: a company that is later bought, an app with weak security, or an assistant that behaves differently after an update. Fewer connections means less to go wrong and less to review.",
        "Disconnecting is easy to reverse. If you need the tool again, you reconnect it. So the cost of removing access you do not need is close to zero, which makes it one of the cheapest safety habits there is.",
      ],
    },
    {
      type: "card",
      title: "A monthly review in ten minutes",
      body: [
        "Set a recurring reminder, then go through three steps. First, list every connected tool in your assistant's settings and in the settings of your main accounts, since some apps are connected from the other side. Second, for each one, ask whether you used it in the last month. Third, remove anything you cannot justify.",
        "Next, skim the activity history where the tool offers one. You are looking for actions you do not recognise: files opened at odd hours, items shared outside your organization, deletions you did not request. One odd entry is worth asking about.",
        "Write down what you changed. A short note makes the next review faster and helps if a coworker asks why a tool no longer works.",
      ],
      example: [
        { label: "Checklist", text: "1. List connected tools. 2. Remove anything unused for 30 days. 3. Check each remaining one for write access it does not need. 4. Skim recent activity for surprises. 5. Note the date." },
      ],
      mood: "think",
    },
  ],
  "automations-without-code/spot-repeatable-work": [
    {
      type: "card",
      title: "The test for a good automation candidate",
      body: [
        "A task is a good candidate when it has a clear trigger, the same steps each time, and a result you can check. 'Every time a form is submitted, copy the answers into the sheet' passes. 'Make customers happy' does not, because there is no fixed procedure behind it.",
        "Two numbers help you decide. How often do you do it, and how long does it take? A two-minute task done once a month is not worth building. A ten-minute task done every day adds up to over forty hours a year, and an automation that takes an afternoon to set up pays itself back quickly.",
        "Also look at the cost of a mistake. A wrong row in a sheet is easy to fix. A wrong message to a client or a wrong decision about a person is not, so those need a human to stay involved.",
      ],
    },
    {
      type: "card",
      title: "Write the steps down before you build",
      body: [
        "Describe the task as if teaching a new colleague: what starts it, what you look at, what you decide, what you produce, and where it goes. If you cannot write it in a few lines, the process is probably not stable enough to automate yet.",
        "Watch for steps that rely on your judgment, such as 'I just know which ones matter'. Those are the parts to keep human or to turn into explicit rules first. Automating a messy process only makes the mess happen faster.",
        "If a process is slow because it is confusing or has pointless steps, fix it before you automate it. Removing a step is often better than speeding it up.",
      ],
      example: [
        { label: "Task sheet", text: "Trigger: email from supplier with invoice attached. Steps: save PDF to 'Invoices', add supplier, date and amount to the tracking sheet. Done when: row exists. Frequency: about 15 a week, 3 minutes each." },
      ],
      mood: "think",
    },
  ],
  "automations-without-code/scheduled-ai-tasks": [
    {
      type: "card",
      title: "Why scheduled prompts need to stand alone",
      body: [
        "In a chat, a vague first message is fine because you can answer follow-up questions. A scheduled task runs while you are asleep or busy. If the prompt is unclear, the AI either guesses or produces something useless, and you find out at 9am when the result lands.",
        "A self-contained prompt names four things: the job, the sources it should look at, the format of the result, and what to do when there is nothing to report. That last one is often forgotten, and it is what stops the AI from inventing news to fill the space.",
        "Also remember that the AI only knows what it can reach. If it cannot open your sales sheet, it cannot summarise it. Check the data source is connected and still available before relying on the schedule.",
      ],
      example: [
        { label: "Vague", text: "Give me an update." },
        { label: "Self-contained", text: "Every Monday at 8am, read the 'Orders' sheet for the past 7 days. Write 5 bullets: total orders, biggest customer, anything unusual. If there are no new rows, say 'No new orders' and nothing else." },
      ],
    },
    {
      type: "card",
      title: "Decide where the result goes, and check on it",
      body: [
        "A summary nobody reads is wasted. Decide in advance where it arrives, such as an email, a chat channel or a document, and who sees it. Keep the first version private to you until you trust it.",
        "Scheduled tasks fail quietly. A password expires, a sheet is renamed, or a data source changes, and the task keeps running with nothing useful to read. Ask for the output to include the date range it covered, so an old or empty report is obvious.",
        "Review the first few runs against the real data. Once a month, spot check one result against the source. If the task matters, add a note to the output like 'Based on rows 2 to 48' so you can verify it in a minute.",
      ],
      mood: "think",
    },
  ],
  "automations-without-code/trigger-ai-step-action": [
    {
      type: "card",
      title: "What each part is allowed to do",
      body: [
        "A trigger is an event: a new email, a form response, a time on the clock, a file added to a folder. It should be specific. 'When any email arrives' will fire on newsletters and spam, so narrow it to 'when an email arrives from a client address' or 'with the label Support'.",
        "The AI step takes the input and produces something: a summary, a category, a draft, an extracted field. It does not perform the outcome. Keep its job small and its output predictable, such as 'urgent' or 'normal' rather than a free-form paragraph that the next step has to interpret.",
        "The action then uses that output: save a row, post a message, create a draft, send a notification. The action is where things change in the real world, so it deserves the most care.",
      ],
      example: [
        { label: "Flow", text: "Trigger: new form response. AI step: classify as 'urgent' or 'normal' and write a 2-sentence summary. Action: if urgent, post the summary in #support; otherwise add a row to the sheet." },
      ],
    },
    {
      type: "card",
      title: "Order, review steps and what can go wrong",
      body: [
        "Order matters. If the action runs before the AI step, it acts on raw input. If a review step is missing, a bad AI result goes straight out. Read the flow aloud as a sentence: 'When this happens, the AI does this, then this happens.' If it sounds wrong, it is wrong.",
        "Where a mistake is costly, add a review point between the AI step and the action. Saving a draft for a person to approve is safer than sending automatically. You can remove the review later once the results have proved reliable.",
        "Finally, think about odd input: an empty field, a very long message, a message in another language. The AI step will still produce something. Decide what the flow should do when the output looks wrong, for example send it to a person instead of failing silently.",
      ],
      mood: "think",
    },
  ],
  "automations-without-code/no-code-automation-tools": [
    {
      type: "card",
      title: "What these tools are doing under the hood",
      body: [
        "No-code automation tools such as Zapier, Make and n8n are visual builders. Each step is a block: a trigger that watches an app, then actions that call other apps. Behind the scenes they use the apps' official connections to read and write your data, which is why you sign in to each one.",
        "They differ in ways that matter more than the interface. Some are simple and quick for linear flows, others handle branching and loops, and some can be hosted on your own server. Pricing often depends on how many runs or steps you use, so a flow that is cheap at 50 runs a month can be expensive at 5,000.",
        "Features and prices change often, so check the current details on the tool's own site and read recent reviews from people with a similar workload before you decide on one.",
      ],
    },
    {
      type: "card",
      title: "Questions to ask before you build",
      body: [
        "Start with compatibility: does it have a connection to the exact apps you use, and does that connection support the specific action you need, such as 'add row' rather than just 'read sheet'? A tool that connects to your app but cannot do your task is no use.",
        "Then ask about failure. What happens if a step errors halfway, for example if the spreadsheet is locked? Can you see a log of runs, get an alert and re-run a failed one? Flows that fail without telling you are the most dangerous kind.",
        "Finally, think about data. A flow passes your content through another company's service, so check where data is stored and who can see it, especially for customer information. Build one small flow first and watch it run before you add more.",
      ],
      example: [
        { label: "Evaluation list", text: "Apps I need supported: ___. Needed actions: ___. Failure alerts: yes/no. Run history kept for: ___. Cost at 200 runs a month: ___. Approved by IT for customer data: yes/no." },
      ],
      mood: "think",
    },
  ],
  "automations-without-code/test-before-you-trust": [
    {
      type: "card",
      title: "Test each step, not just the ending",
      body: [
        "A flow can give a right-looking final result for the wrong reasons, or fail in a step you never looked at. Run the flow with a sample input and inspect what each step produced: what the trigger captured, what the AI returned, what the action received.",
        "Use test cases on purpose. Include a normal case, a messy case (typos, long text), an empty case, and one that should be rejected or sent to a person. AI steps are especially unpredictable on unusual input, so the odd ones teach you the most.",
        "Use fake or sample data at first, so a bug cannot reach a real customer. Only after it behaves on fake data should you try one real item, then a small batch.",
      ],
      example: [
        { label: "Test cases", text: "1. Normal: 'Where is my order #1042?' 2. Empty message. 3. 300 words of text with a pasted signature. 4. Angry message in capitals. 5. A message in Spanish. 6. Spam link." },
      ],
    },
    {
      type: "card",
      title: "Put a human where a mistake costs money",
      body: [
        "The rule is to review where the damage would be hard to undo: messages to customers, payments, deletions, anything legal or medical. A draft that waits for approval costs you thirty seconds. A wrong email sent to 400 customers can cost a client.",
        "Roll out in stages. Run the flow in draft mode for a week, compare its output to what you would have done, and count the misses. Move to automatic only for the parts with almost no errors, and keep reviewing the sensitive ones.",
        "Keep monitoring after launch. Add an alert for failures, and look at a few runs each week. Inputs drift and apps change, so a flow that worked in March can break in June without anyone noticing.",
      ],
      mood: "think",
    },
  ],
  "bringing-ai-to-your-team/writing-an-ai-policy": [
    {
      type: "card",
      title: "What a usable policy contains",
      body: [
        "A policy that people read fits on one page. It answers the questions employees actually have: Which tools can I use? What can I never paste into them? Do I need to check the output? Who do I ask when I am not sure? Everything else is detail that belongs in a longer guide.",
        "Data rules are the core. Sort information into levels, for example public, internal and restricted, and say which levels may go into which tools. Customer personal data, contracts, health records and unreleased financials are usually restricted. Be concrete with examples, because 'sensitive data' means different things to different people.",
        "Include a review rule and a named owner. Something like 'anything sent outside the company is checked by a person first' is simple and enforceable, and an owner gives people someone to ask.",
      ],
      example: [
        { label: "Skeleton", text: "1. Approved tools: ___ (request access: ___). 2. Never paste: customer personal data, contracts, passwords, unreleased numbers. 3. Check before sending anything external. 4. Say when AI helped on client work. 5. Unsure? Ask ___. 6. Review this policy every 6 months." },
      ],
    },
    {
      type: "card",
      title: "Draft with AI, own it with people",
      body: [
        "An assistant can produce a decent first draft quickly, especially if you give it team size, industry, the tools you use and the rules you already know you need. It will also include confident-sounding statements about law and compliance that it may get wrong or that do not apply where you work.",
        "That is why a responsible person must read it: someone in leadership, legal, IT or HR, depending on your organization. They decide what the rules are, check them against contracts and local requirements, and take responsibility for enforcing them.",
        "Before publishing, test the policy on two or three colleagues. Ask them to apply it to a real situation, such as pasting a client email into a chatbot. If they cannot tell what to do, the policy is too vague. Rewrite until they can.",
      ],
      mood: "think",
    },
  ],
  "bringing-ai-to-your-team/reviewing-ai-work": [
    {
      type: "card",
      title: "Why AI errors are hard to spot",
      body: [
        "AI writing is fluent, so errors do not look like errors. A made-up statistic, a wrong job title or a misattributed quote sits inside perfectly smooth sentences. The usual cues that make you doubt a human draft, such as awkward phrasing, are missing.",
        "Some mistakes are more likely than others. Numbers, dates, names, quotes, citations and links are the high-risk items, along with claims about law, medicine or money. Tone and phrasing matter, but a wrong figure in a client report causes far more damage than a stiff sentence.",
        "So review by risk. Spend your time on anything that points outside the text to the real world, and skim the rest. Verify each against the source, not against the AI.",
      ],
    },
    {
      type: "card",
      title: "Make review a process, not a hope",
      body: [
        "In a team, the failure is assumption: the writer thinks the editor will catch it and the editor assumes the writer checked. Decide in advance who is responsible for each part, and say it in the document or message, for example 'figures checked by Mei against the finance export'.",
        "A short checklist helps because it works when you are tired. Check numbers against source data, confirm names and titles, open every link, check quotes exist, read the tone as the recipient would, and make sure nothing confidential slipped in. A second person should check anything going to a client.",
        "When you review a colleague's work, ask 'who checked the numbers and sources?' instead of 'did you use AI?'. The first question improves the work and does not punish honesty.",
      ],
      example: [
        { label: "Client email checklist", text: "Names and titles right? Dates and amounts match the source? Links open? Any promise we cannot keep? Tone fits this client? Nothing confidential from another account? Sent to the right person?" },
      ],
      mood: "think",
    },
  ],
  "bringing-ai-to-your-team/measuring-time-saved": [
    {
      type: "card",
      title: "Count the whole workflow",
      body: [
        "The honest unit is the finished task, not the moment the AI replies. A report that takes 5 minutes to draft but 25 minutes to fact-check and fix is not a 5-minute task. Time saved is the old total minus the new total, with review, corrections and prompt-writing included.",
        "Start with a baseline. Before people use AI on a task, record roughly how long it takes now, using real examples from the last few weeks. Without a baseline, 'it feels faster' is the only evidence, and feelings are unreliable. People often overestimate savings on tasks they like to try.",
        "Pick a handful of tasks that happen often, such as meeting summaries, first drafts of client emails and spreadsheet clean-up, and track them for a month.",
      ],
      example: [
        { label: "Before", text: "Weekly client summary: 45 minutes, written from scratch." },
        { label: "After", text: "Prompt and paste 5 min + AI draft 1 min + check against notes and fix 15 min = 21 minutes. Saved: 24 minutes per summary, about 20 hours a year." },
      ],
    },
    {
      type: "card",
      title: "Report results you would defend",
      body: [
        "Report ranges and caveats, not a single heroic number. 'Meeting summaries dropped from about 30 to about 12 minutes across 20 samples; first drafts of contracts saved nothing because review took as long' is credible. 'AI saves everyone an hour a day' is not, and people will stop believing the rest.",
        "Include the failures. Tasks where AI did not help are valuable information, because they tell the team where to stop trying. Also note quality: if the faster version has more errors or a worse tone, the time saved is partly an illusion.",
        "Be careful about what the saved time is for. If the goal is to do more or better work, say so. Money savings claims need numbers from finance, not guesses. Revisit the measurement later, since people get faster with practice.",
      ],
      mood: "think",
    },
  ],
  "bringing-ai-to-your-team/training-coworkers": [
    {
      type: "card",
      title: "How adults actually learn a new tool",
      body: [
        "People adopt a tool when it solves a problem they have today. A session built around one task they did last week, such as summarising a long email thread, shows value right away and gives them something they can try again tomorrow. A feature tour leaves them impressed and unchanged.",
        "A good 20-minute session has four parts. Show one task start to finish in about five minutes. Let everyone do it on their own real material. Do a checking step together, where you compare the output with the source and find a mistake. Close with the team's rules on data and where to get help.",
        "Keep the group small enough to ask questions. Pair people up if you can, because explaining to a partner is the fastest way to learn.",
      ],
    },
    {
      type: "card",
      title: "Handling the sceptic and the over-enthusiast",
      body: [
        "Sceptics often have a point. They saw the AI get a fact wrong, or they worry about their job or about privacy. Do not argue. Agree that checking matters, then show a task where checking is easy and the time saving is clear, such as turning rough notes into an agenda they can verify in a minute.",
        "The over-enthusiast has the opposite risk: pasting everything in and sending whatever comes out. Their training is about review and data. Give them the rules on what must never be pasted and ask them to show how they checked their last result.",
        "Afterwards, keep a thread or channel for questions and ask people to share one prompt that worked. Then check in after two weeks to see who is still using it and what got in the way. That follow-up is where most programs succeed or fail.",
      ],
      example: [
        { label: "Session plan", text: "0-5 min: demo on a real thread. 5-15 min: everyone tries their own task. 15-18 min: spot one error together. 18-20 min: three data rules and where to ask." },
      ],
      mood: "happy",
    },
  ],
  "bringing-ai-to-your-team/shadow-ai-risks": [
    {
      type: "card",
      title: "Where the data goes is the whole issue",
      body: [
        "When you use an approved tool, your organization has usually checked the contract, the security setup and whether your data is used for training. When you use a personal account or a random extension, none of that is known. The text you paste may be stored, reviewed by the vendor, or used to improve a model, depending on the product and its settings.",
        "Browser extensions and meeting note-takers deserve special suspicion because their access is broad. An extension that can 'read all pages' sees your email, your internal tools and your banking tab. A note-taker that joins a client call records other people who never agreed to it.",
        "The risk is highest with customer data, contracts, source code and unreleased plans. Once data has left your control, you cannot reliably get it back, and you may not even know who now holds a copy.",
      ],
    },
    {
      type: "card",
      title: "Fix the cause, not the symptom",
      body: [
        "People use unapproved tools because the approved route is slow, missing or worse. If it takes six weeks to get access to the company assistant, a free chatbot will win. Banning tools without offering something usable pushes the behavior out of sight, where nobody can help.",
        "A better approach has three parts. Make an approved option quick to get. Explain the reasons in plain words, with one or two real examples of what could go wrong. And create an easy way to request a new tool, so that people can raise needs openly and get an answer within days.",
        "Ask the useful question of any tool: what happens to the data I put in, and is it approved for this kind of data? If nobody can answer, the answer for now is not to paste anything sensitive.",
      ],
      example: [
        { label: "Friendly note", text: "Hi team, if you use AI for work, please use our approved assistant, since it keeps client data protected. Found something better? Tell me and we will check it within a week, no blame." },
      ],
      mood: "think",
    },
  ],
  "image-generation/subject-style-light-framing": [
    {
      type: "card",
      title: "What each dial does, and what happens when you skip one",
      body: [
        "An image model turns your words into a picture by filling in everything you did not specify with its most likely guess. The four dials narrow those guesses. Subject says what is in the picture. Style says what kind of image it is, such as watercolour, photo or flat vector. Light sets the mood. Framing sets distance and angle.",
        "If you leave out light, you get flat, default lighting. If you leave out framing, you get a medium shot that is often centered and boring. The result can look fine but generic, because the model chose the most average option for every dial you skipped.",
        "Light is the dial people forget most. Words such as golden hour, overcast, candlelit, neon and backlit change the feeling more than extra detail does.",
      ],
      example: [
        { label: "Four dials", text: "Subject: a lighthouse on a cliff. Style: ink and watercolour. Light: stormy dusk with a single beam. Framing: low angle looking up." },
      ],
    },
    {
      type: "card",
      title: "Change one dial at a time",
      body: [
        "The best way to learn what each dial does is to hold three steady and change one. Keep the lighthouse, style and framing, and swap 'golden sunset' for 'thick fog at dawn'. You will see exactly how much light changes the picture, and you learn words that work.",
        "If a result is wrong, diagnose which dial failed. Wrong look? Fix the style. Wrong mood? Fix the light. Subject too small or too far away? Fix the framing. Adding many new details at once makes it impossible to tell what helped.",
        "Keep prompts focused. Piling in ten adjectives can confuse the model, and conflicting words such as 'bright midday' and 'moody night' leave it to pick. Aim for a short clear phrase for each dial.",
      ],
      mood: "happy",
    },
  ],
  "image-generation/editing-part-of-a-picture": [
    {
      type: "card",
      title: "Edit or regenerate: how to choose",
      body: [
        "A fresh generation starts from scratch, so everything can change, including parts you liked. An edit starts from your existing picture and changes only the region or element you point at. If you are happy with 80 percent of the image, an edit saves you from losing it.",
        "Use an edit when the composition is right and one thing is wrong: the background, a color, an unwanted object, a hand. Regenerate when the whole idea is off, such as the wrong pose, the wrong layout or the wrong mood throughout.",
        "Some tools edit by painting a mask over the area to change. Others work from a text instruction alone, where the model decides what to leave alone. Either way, you get better results by naming both the change and what must stay the same.",
      ],
      example: [
        { label: "Edit request", text: "Keep the cat, its pose and the lighting exactly the same. Replace only the background with a cosy library with warm lamps. Do not change the cat's fur color." },
      ],
    },
    {
      type: "card",
      title: "Look for side effects",
      body: [
        "Edits often leak. You change the background and the cat's face shifts slightly, the shadows no longer match, or the edges of the subject look cut out. Always compare the new version with the original, zooming in on faces, hands, text and edges.",
        "Small steps work better than big ones. Ask for one change, check it, then ask for the next. If you request a new background, a new outfit and a new color scheme in one go, the model may reinterpret the whole picture.",
        "Keep your good versions. After a few edits, quality can drift, and going back to an earlier version is often better than fixing a damaged one. When an edit keeps failing, start again with a prompt that includes the change from the beginning.",
      ],
      mood: "think",
    },
  ],
  "image-generation/keeping-a-character-consistent": [
    {
      type: "card",
      title: "Why the character changes, and what you can control",
      body: [
        "An image model has no memory of the last picture. Each generation is a fresh guess from your words, so any detail you leave open is filled differently each time. 'A girl with a backpack' fits thousands of faces, and you get a different one every run.",
        "The fix is to leave no open details that matter. Decide the traits that define your character, such as hair shape and color, glasses, clothing, a signature item and approximate age, and write them in a fixed order. The more specific and distinctive, the better, because 'a red scarf with white stripes' is easier to repeat than 'nice clothes'.",
        "Style must be locked too. If one prompt says 'cartoon' and the next says 'storybook illustration', the same description will look like two different people.",
      ],
      example: [
        { label: "Sheet", text: "Mila: 10-year-old girl, curly red hair in two puffs, round green glasses, yellow raincoat, one silver star badge. Flat storybook illustration, soft pastel colors." },
        { label: "Scene prompt", text: "Mila: [paste sheet]. Scene: she splashes in a puddle at night, streetlights glowing, medium shot." },
      ],
    },
    {
      type: "card",
      title: "Paste, don't paraphrase",
      body: [
        "Copy the character sheet and style line word for word into every prompt, then add only the new scene at the end. Rewording from memory feels harmless but is exactly how details drift: 'yellow raincoat' becomes 'a raincoat' and the model chooses blue.",
        "Keep a note with the sheet, the style line and a few outputs you liked. If your tool allows reference images, attach your best picture too. This helps a lot, though results are still not perfect, so expect small differences and plan to retry.",
        "Check each new picture against the sheet like a checklist: hair, glasses, clothes, badge, style. If one trait is missing, regenerate or edit that trait instead of rewriting the whole prompt. Very complex characters with many details are harder to keep stable, so a simpler design is often the smart choice for a long series.",
      ],
      mood: "happy",
    },
  ],
  "image-generation/logos-stickers-and-posters": [
    {
      type: "card",
      title: "Design for the smallest size it will be used",
      body: [
        "A logo or sticker is judged at thumbnail size: an app icon, a laptop lid, a small circle on a social profile. Fine detail, gradients and thin lines vanish there. So the prompt should ask for the opposite: one clear shape, flat colors, bold outlines and plenty of empty space around it.",
        "Limit the palette. Two or three colors is enough, and naming them avoids muddy mixes. A good test is to shrink the result to the size of your thumbnail, or squint at it. If you cannot tell what it is, simplify.",
        "Different formats have different needs. A sticker wants a thick border so it can be cut out. A logo needs to work in one color and on both light and dark backgrounds. A poster needs open space for a headline, so ask for a calm area at the top or bottom.",
      ],
      example: [
        { label: "Sticker prompt", text: "Sticker of a smiling avocado doing yoga, flat vector style, thick white border, bold black outline, three colors: green, brown, cream. Plain background." },
      ],
    },
    {
      type: "card",
      title: "Text and real business use",
      body: [
        "Image models draw letters as shapes, not as spelling, so words often come out misspelled, with extra letters or warped. The more text you request, the more chances to fail. Keep any text to one or two short words, and check every letter yourself.",
        "The reliable method is to generate the artwork with no text, then add the exact words in a design tool. You control the font, the spelling and the placement, and you can fix a typo in seconds. This matters for posters especially, where one wrong letter in the headline undermines the whole thing.",
        "For a real business logo, treat the AI image as a sketch. Raster images blur when enlarged, and AI logos can be unusually similar to existing ones. Have a designer redraw it as a clean vector and check that it does not copy something already in use.",
      ],
      mood: "think",
    },
  ],
  "image-generation/copyright-and-credit": [
    {
      type: "card",
      title: "The unsettled parts and the safe habits",
      body: [
        "The law on AI-generated images is still developing, and it differs between countries. Open questions include whether an AI image can be owned at all, and how the training of image models should be treated. Do not assume that because a tool produced the picture, you have clear rights to it.",
        "The things you control are more practical. Do not ask for someone else's character, logo or brand, even if the tool is willing, because the owner's rights do not disappear. Do not use a stranger's photo as the base for an ad. And read the tool's terms of use, which state what you may do with the images, including selling them.",
        "Describing a style in your own words, such as 'loose ink lines, pastel washes', is a safer habit than naming a living artist or a famous franchise.",
      ],
    },
    {
      type: "card",
      title: "Credit honestly, and know when to ask a professional",
      body: [
        "Labeling AI images builds trust. Viewers, teachers and clients feel misled if they discover that 'hand-drawn' art was generated. A short note such as 'made with AI, edited by me' is enough on most platforms. Contests, schools and publishers often have their own rules, and some ban AI art entirely, so read them before entering.",
        "For small, personal use, such as a class slide or a birthday card, the risk is low if you follow the habits above. For anything with money or reputation at stake, such as a brand identity, packaging, a book cover or merchandise, the risks grow.",
        "In those cases, check the terms of the tool, make sure nothing resembles an existing brand, and get advice from someone who knows the law where you live. Keep your prompts and dates, since they show how the image was made.",
      ],
      example: [
        { label: "Before you sell it", text: "Tool terms allow commercial use? No real brand, character or person in it? Not entered anywhere that bans AI? Labeled where required? Asked a professional if it is a brand or book cover?" },
      ],
      mood: "think",
    },
  ],
  "video-generation/thinking-in-shots": [
    {
      type: "card",
      title: "A shot has one job",
      body: [
        "Editors think of each shot as answering a single question for the viewer. Where are we? Who is this? What is she feeling? What just happened? A wide or establishing shot answers where. A medium shot shows people and action. A close-up shows emotion or an important detail. If a shot answers nothing, cut it.",
        "AI video tools work best on short, simple clips, often a few seconds each. A prompt that tries to cover a whole scene with several actions tends to go wrong in the middle. One shot with one action is much more likely to come out clean.",
        "That makes the shot list your real planning tool. Write each shot as one line with three parts: the type of shot, what we see in it, and the purpose it serves in the story.",
      ],
      example: [
        { label: "Shot list: baking bread", text: "1. Wide: sunlit kitchen, flour on the counter (where). 2. Medium: hands kneading dough (what). 3. Close-up: dough rising in the bowl (detail). 4. Medium: loaf comes out of the oven, steam (payoff)." },
      ],
    },
    {
      type: "card",
      title: "Pace and variety",
      body: [
        "Alternate shot sizes. Three wide shots in a row feel distant and three close-ups feel claustrophobic. A rhythm of wide, medium, close and then back out helps viewers follow what is happening and keeps interest.",
        "Think about duration too. Establishing shots can be a little longer, because the viewer needs time to take in the scene. Detail shots can be quick. A 20-second video with four shots gives about five seconds each, and that fits what most tools generate comfortably.",
        "Ask the assistant for the list, then edit it. Remove shots that repeat information, and make sure each one has a reason. Shot lists are cheap to change before you generate, and expensive to change afterwards.",
      ],
      mood: "happy",
    },
  ],
  "video-generation/describing-motion-and-camera": [
    {
      type: "card",
      title: "Two kinds of movement",
      body: [
        "In a video prompt, there is what moves inside the frame and there is how the frame itself moves. A dog running across a field is subject motion. A camera sliding along beside the dog is camera motion. If you blur them together, the model may move the wrong thing or add random motion.",
        "Name the camera moves with their standard terms. Pan turns the camera left or right from a fixed spot. Tilt turns it up or down. Zoom changes the lens, so things look closer without the camera moving. Tracking or dolly moves the camera itself through space, following or approaching the subject. A static shot is also a choice, and often the safest one.",
        "Add speed and direction too. 'Slowly pans right' and 'quickly pushes in' give very different feelings, and without those words the model simply picks a speed and direction for you.",
      ],
      example: [
        { label: "Mixed up", text: "A dramatic running scene, fast and cool." },
        { label: "Separated", text: "A runner in a red jacket sprints left along an empty beach at sunrise. The camera tracks alongside at waist height, steady, then slows to a stop." },
      ],
    },
    {
      type: "card",
      title: "Keep it simple, then iterate",
      body: [
        "Models struggle when asked for many movements at once. A fast zoom, a pan and a moving subject in one five-second clip often produces warping or confusion. Pick one main camera move per shot and keep the subject action small and clear.",
        "Slow movement tends to look more natural than fast movement, and short clips hide mistakes better. If a result jitters, try a simpler move or a static camera and let the subject carry the motion.",
        "Change one thing per attempt. If the camera went right when you wanted left, fix that word and leave the rest. Keep a note of phrases that work, such as 'slow push in' or 'low angle tracking shot', and reuse them across shots.",
      ],
      mood: "think",
    },
  ],
  "video-generation/storyboard-to-clip": [
    {
      type: "card",
      title: "Why separate clips stop matching",
      body: [
        "Each clip is generated independently. The model has no memory of the character, the street or the weather from the last one. Any detail you leave out is invented again, so a woman in a green hoodie in clip one may become a different woman in a red coat in clip two.",
        "Treat your storyboard notes as the story and a carry-over block as the continuity. The block is a short fixed description that you paste into every prompt: the character, the setting, the light and weather, and the visual style. Only the shot type, the action and the camera move change.",
        "If your tool accepts a reference image, using a still from a good clip as a reference helps even more. It is not perfect, so expect some drift.",
      ],
      example: [
        { label: "Carry-over block", text: "Ana: short black hair, green hoodie. Setting: city park, wet grass, light rain. Light: gray afternoon. Style: handheld, soft realistic color." },
        { label: "Box 4 prompt", text: "Wide shot: Ana walks out of the park gate holding a small muddy terrier, rain easing. Camera tracks slowly backward. 5 seconds. [paste block]" },
      ],
    },
    {
      type: "card",
      title: "Diagnosing a mismatch",
      body: [
        "When clips feel like different movies, compare the prompts side by side. Look for differences in clothing, time of day, weather, lens or style words. One changed word, such as 'sunny' for 'overcast', can shift the entire look.",
        "Fix the prompts, not the clips. Regenerate the one that is out of line using the carry-over block exactly. It is usually faster than trying to repair the mismatch in editing, although small color differences can be matched with color correction later.",
        "Also check continuity of action. If Ana is holding the dog in shot 4, shot 5 should not show her empty-handed. Read the storyboard as a story and make sure each prompt shows the situation at that moment.",
      ],
      mood: "think",
    },
  ],
  "video-generation/editing-ai-clips-together": [
    {
      type: "card",
      title: "Treat clips as raw footage",
      body: [
        "Almost no generated clip is perfect from first frame to last. The first and last moments often wobble, and the middle may have a glitch: an extra finger, a warped sign, a face that drifts. A video editor lets you trim to the best section, order the clips, and set the pace with cuts.",
        "Cut on action and keep shots short. If a clip has two good seconds and three poor ones, use the two. Viewers do not know what you left out, and shorter shots hide small flaws.",
        "Decide early whether a flaw is an edit problem or a prompt problem. If it affects the whole clip, such as the wrong costume or wrong camera direction, regenerate. If it appears for a moment or at the edges, trim it.",
      ],
      example: [
        { label: "Edit notes", text: "Clip 2: use 0:01 to 0:04, flicker at the end. Clip 3: sign is gibberish, cut away to the hands at 0:02. Clip 4: regenerate, wrong jacket color. Music under all, rain sound from clip 2 on." },
      ],
    },
    {
      type: "card",
      title: "Sound and cutaways do the heavy lifting",
      body: [
        "Sound makes video feel real. Music sets the mood, effects like footsteps and rain fill the world, and a clean voice track carries the story. Matching cuts to the beat or to a sound makes a sequence feel planned. Audience tolerance for visual flaws is much higher than for harsh or muddy audio.",
        "A cutaway is a shot of something else, such as hands, a clock, a window, the crowd, used between two shots. It resets the viewer's eye, so a slight change in a character's face between two clips is much less noticeable. Generate a few spare cutaways while you work, because they are short and easy to make.",
        "Finally, watch the full edit without stopping, ideally on a phone as well as a computer. Fix the biggest distraction first, and stop adding effects once the story reads clearly.",
      ],
      mood: "happy",
    },
  ],
  "video-generation/deepfake-rules": [
    {
      type: "card",
      title: "Consent, intent and likelihood of deceiving",
      body: [
        "Three questions separate acceptable from harmful use of a real person's likeness. Did they agree, clearly and knowing how it will be used? Is the purpose to entertain or inform rather than to humiliate or deceive? Could a reasonable viewer mistake it for real? A fake that fails any of these can hurt someone.",
        "Harm often comes from where the clip travels. A video made 'as a joke' for one group chat can be copied, stripped of context and shared with strangers, a school or an employer. The person in it may suffer real damage, and the maker may break school rules, platform rules or the law, which vary by place.",
        "Parody and satire that are clearly labeled and obviously not real are treated differently from realistic fakes, but the label has to travel with the content, and some uses are banned regardless.",
      ],
    },
    {
      type: "card",
      title: "Making and checking responsibly",
      body: [
        "If you use a real person, get their clear consent first, ideally in writing, covering what the video shows and where it will appear. Let them withdraw later. Avoid private individuals unless they are fully on board, and never create content that is sexual, humiliating or designed to deceive.",
        "Label AI video that could pass as real. A visible note such as 'AI-generated' is simple, and many platforms have their own labeling tools and rules. Do not remove labels or watermarks from content you share.",
        "When you meet a shocking clip, slow down. Search for the story on trusted news sources, check the original poster, and look for oddities in faces, hands, lip movement, lighting and audio. None of these signs is a guarantee, and good fakes may show none, so source checking matters more than spotting flaws.",
      ],
      example: [
        { label: "Before sharing", text: "Who posted it first? Do trusted outlets report it? Does anything look off in the mouth, hands or shadows? Does it make me angry fast? If it is unclear, do not share." },
      ],
      mood: "think",
    },
  ],
  "music-voice-and-podcasts/describing-a-song": [
    {
      type: "card",
      title: "What musicians mean by each word",
      body: [
        "Genre sets the family of sounds: indie pop, lo-fi hip hop, orchestral, folk. Mood is the feeling: hopeful, tense, playful. Tempo is speed, measured in beats per minute, where about 60 to 80 feels slow, 100 to 120 moderate and 140 or more energetic. Instruments decide the color: warm acoustic guitar sounds very different from bright synths.",
        "Use is the often-forgotten piece. Background music for a study video should be steady with few surprises, while a trailer needs build-up and a big finish. Telling the tool where the music will be heard helps it choose structure and energy.",
        "Describe the feel instead of naming an artist. It gives you more control over the result, and it avoids imitating a particular person's work too closely, which can cause trouble later.",
      ],
      example: [
        { label: "Weak", text: "Make me some music." },
        { label: "Strong", text: "Slow lo-fi hip hop, 75 bpm, mellow, soft piano and vinyl crackle, steady with no sudden changes, 2 minutes, background for studying." },
      ],
    },
    {
      type: "card",
      title: "Iterate like a producer",
      body: [
        "Your first result is a draft. Listen once for the overall feel, then once for specifics. Is the tempo right? Does the mood match? Are the instruments what you wanted? Change one or two words and generate again, rather than rewriting everything.",
        "Use contrast words to steer. 'Less busy', 'no vocals', 'warmer', 'more space between notes' and 'builds slowly' are all useful. If the result keeps going wrong in the same way, state it directly: 'no drums' works better than hoping the drums disappear.",
        "Also think about licensing and tool terms before you use the music publicly, especially for anything you sell or monetise. The rules differ between tools, so check the one you use.",
      ],
      mood: "happy",
    },
  ],
  "music-voice-and-podcasts/lyrics-with-ai-help": [
    {
      type: "card",
      title: "What AI is good at in a lyric",
      body: [
        "AI is useful for the mechanical parts of songwriting: lists of rhymes, near-rhymes, alternative words with the right number of syllables, title ideas, and ways to say one thing five different ways. It helps when you are stuck on a line or need options fast.",
        "It is weaker on what makes a lyric land, which is a specific detail from real life. Left alone, it produces smooth, general lines about 'dreams' and 'tonight' that sound like many other songs. The more concrete material you give it, the less generic it gets.",
        "So give it your raw material: the true story, the odd detail, the feeling you cannot name. Ask for line ideas around that, not for a finished song.",
      ],
      example: [
        { label: "Generic ask", text: "Write a chorus about missing home." },
        { label: "Specific ask", text: "My room back home smells like toast and my dad's old coat hangs by the door. Give me 8 chorus line ideas about missing that, each about 8 syllables, plain words, no clichés about 'dreams'." },
      ],
    },
    {
      type: "card",
      title: "Make the song yours",
      body: [
        "Treat the AI's lines as a pile of options. Highlight the one or two that feel true, and rewrite the rest in your own words. Read them out loud, because a line that looks fine on a page can be awkward to sing. Check the stresses fall on the beats of the melody.",
        "Cut clichés on purpose. Phrases like 'heart on fire' or 'broken wings' appear because the model has seen them thousands of times. Replace them with something only you could say.",
        "If you plan to share or release the song, remember that you are responsible for what is in it. Check that nothing resembles an existing song too closely, and be honest about how it was made where a platform or contest asks. A lyric with your real point of view is both better and safer.",
      ],
      mood: "think",
    },
  ],
  "music-voice-and-podcasts/ai-voices-and-consent": [
    {
      type: "card",
      title: "What voice cloning does and why consent is central",
      body: [
        "Modern voice tools can build a model of how a person sounds from a short sample. Used well, this helps: fixing a flubbed line in your own podcast, dubbing your video into another language, or restoring speech for someone who has lost theirs. Reputable tools often ask you to confirm that you have the speaker's permission.",
        "Real consent has three parts. It is informed, meaning the person knows what the voice will say and where it will be heard. It is specific, covering this use and not 'anything, forever'. And it can be withdrawn. A voice posted publicly online is not permission to clone it.",
        "The same technology powers scams, where a cloned voice phones a relative and asks for urgent money, and that is why informed permission and disclosure matter.",
      ],
      example: [
        { label: "Consent request", text: "Hi Sam, can I use an AI version of your voice to read the 20-second sponsor ad in episode 12? It would only be in that episode, labeled as AI, and I would delete it afterwards. Totally fine to say no, or to change your mind later." },
      ],
    },
    {
      type: "card",
      title: "When a call sounds like someone you know",
      body: [
        "Scam calls with cloned voices follow a pattern: urgency, secrecy and a request for money or codes. 'I am in trouble, do not tell anyone, send money now.' The voice may sound exactly right, so do not rely on it as proof.",
        "The safest move is to hang up and call the person back on a number you already have. Many families also agree on a code word that only they know. Do not send money, gift cards or crypto while you are still unsure, and do not share verification codes with anyone who calls you.",
        "If you publish AI voice content, say so. Listeners deserve to know when a voice is synthetic, and clear labeling protects you as well. For stock AI voices, still check the tool's terms, since rules about commercial use and disclosure vary.",
      ],
      mood: "oops",
    },
  ],
  "music-voice-and-podcasts/podcast-scripts-and-edits": [
    {
      type: "card",
      title: "Writing for the ear",
      body: [
        "Listeners cannot reread a sentence. Spoken scripts need short sentences, plain words, and one idea at a time. Long nested clauses that read fine in an essay lose listeners in audio. Signposts such as 'first', 'here's the twist' and 'so what does that mean?' help people keep their place.",
        "Models default to a written, formal style, so you have to ask for the spoken one. Say 'written to be read aloud', 'conversational', 'sentences under 15 words' and give the audience. Then read the script aloud yourself. Wherever you stumble, run out of breath or sound stiff, rewrite it.",
        "Also ask for structure: a hook in the first 20 seconds, two or three clear segments, and a closing line that tells the listener what to do or remember.",
      ],
      example: [
        { label: "Stiff", text: "Write a podcast script about urban beekeeping." },
        { label: "Spoken", text: "Write a 3-minute script for a friendly podcast host about urban beekeeping for complete beginners. Short sentences, plain words, a hook in the first 15 seconds, two segments, one funny moment. It must sound natural read aloud." },
      ],
    },
    {
      type: "card",
      title: "Using AI on the transcript, then verifying",
      body: [
        "With a transcript, AI can do real production work: find the three most quotable 30 to 60 second moments with timestamps, flag tangents over two minutes that you could cut, draft show notes and suggest titles. Ask for specifics, as 'make it better' returns generic advice.",
        "But summaries can go wrong. The tool may attribute a quote to the wrong speaker, round a number, or add a claim nobody made. Show notes with a mistake about a guest are embarrassing and can be unfair to them.",
        "Check every name, title, number, link and quote against the recording before publishing. Spot-check timestamps by listening. Then edit the language into your own voice, and keep the final call on what to cut with you, since the AI does not know which tangent your audience loves.",
      ],
      mood: "think",
    },
  ],
};
