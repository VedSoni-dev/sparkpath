import type { Capstone } from "@/lib/types";

export const CAP_WORK_CREATIVE: Record<string, Capstone> = {
  "core-work-skills": {
    name: "a first-week work pack",
    kind: "project",
    hook: "Leave with a real pack for one live project: the kickoff email, meeting actions, a short brief, a tracker and a plan.",
    goals: [
      "Turn one real project into clear messages, notes and a plan with AI drafting the first pass",
      "Check AI output against the facts before it goes to anyone",
      "Hand your team one document they can act on without a meeting",
    ],
    brief: [
      "Pick one project you are actually working on, or about to start. The pack covers the full loop of a work week: a message that gets a reply, notes that end in owners and dates, a short brief, a simple tracker and a plan for the next two weeks.",
      "It is for your manager and teammates. Good means they can read it in five minutes and know who does what by when. Every number and name is one you checked yourself.",
      "AI writes the rough version. You decide what is true, what is missing and what to cut.",
    ],
    bar: [
      { label: "Weak action item", text: "\"Follow up on the vendor thing soon.\"" },
      { label: "Strong action item", text: "\"The vendor confirms the vendor quote by Thursday 5pm; you send the signed PO Friday.\"" },
    ],
    stages: [
      {
        title: "The kickoff message",
        goal: "Write the email or chat message that starts your project: what it is, what you need, from whom, by when.",
        why: "A good message names one ask and one date. If the reader has to reply with a question, the message failed.",
        prompts: [
          "Draft a short kickoff email. Project: [what]. Audience: [who]. I need [one specific thing] from them by [date]. Tone: [warm and direct]. Under 120 words.",
          "Here is my draft: [paste]. Tighten it and make the ask impossible to miss.",
        ],
        checklist: ["The ask is in the first two lines", "There is a date, not \"soon\"", "It sounds like me, not like a template"],
        placeholder: "Subject: Q3 vendor review, need your quote by Thu\n\nHi team, ...",
      },
      {
        title: "Meeting notes to actions",
        goal: "Turn one real set of messy meeting notes into decisions, action items with owners and dates, and open questions.",
        why: "Notes nobody acts on are noise. The only useful output of a meeting is who does what by when.",
        prompts: [
          "Here are my rough notes: [paste]. Pull out decisions made, action items (owner, task, due date) and open questions. Mark anything where the owner or date is unclear instead of guessing.",
        ],
        checklist: ["Every action has one owner and a date", "Anything the AI guessed is marked or fixed", "I could send this without rereading the original notes"],
        placeholder: "Decisions: ...\nActions: Owner | Task | Due\nOpen questions: ...",
      },
      {
        title: "One-page brief and tracker",
        goal: "Write a one-page brief with the goal, key facts and risks, and a small table tracking tasks, owners and status.",
        why: "Reports lose readers by page two. Lead with the answer, then give the evidence, and keep the tracker small enough to update in two minutes.",
        prompts: [
          "Write a one-page brief from these facts: [paste]. Start with a two-sentence summary, then key facts, then risks. List any claim you are unsure of.",
          "Make a tracker table with columns Task, Owner, Due, Status for these tasks: [paste]. Suggest a formula for days left.",
        ],
        checklist: ["The first two sentences tell a busy reader everything", "Every figure matches my source", "The tracker has no task without an owner"],
      },
      {
        title: "The two-week plan",
        goal: "Lay out the next two weeks: milestones, who is needed when, and what could slip.",
        why: "A plan is a set of choices about order. Showing what could slip is what makes your manager trust the dates.",
        prompts: [
          "Turn these tasks into a two-week plan with three milestones. Tasks: [paste]. Deadline: [date]. Flag the two things most likely to slip and why.",
        ],
        checklist: ["Each milestone is something I can check was done", "The riskiest dependency is named", "The deadline still holds if one thing slips a day"],
      },
    ],
    rubric: [
      "Everyone named in it knows what they owe and by when.",
      "I checked every name, date and number against the source.",
      "A manager could read it in five minutes and not ask for a meeting.",
    ],
    recap: [
      "The best work writing has one ask, one owner and one date per item.",
      "AI drafts fast; you are the one who knows what is true.",
      "A small plan with named risks earns more trust than a big one without.",
    ],
    tryIt: "Send the kickoff message and the action list to your team this week, and notice which questions come back.",
    badge: "Work Pack Builder",
  },

  "monday-at-acme": {
    name: "a Monday handoff for Acme Co",
    kind: "project",
    hook: "Leave with one document that carries your Monday at Acme: the email triage, call prep, a fixed budget note and the weekly update.",
    goals: [
      "Sort a flooded inbox into what needs you today, what can wait and what to delegate",
      "Prepare a short, honest brief for a client call and a clean weekly update",
      "Say exactly what you checked and what the AI could not know",
    ],
    brief: [
      "You are covering a Monday at Acme Co. Your teammates are Rosa Delgado, Imani Cole and Sam. You will write the handoff note you would give them at 5pm: what you handled, what is waiting on whom and what is next.",
      "Use the facts you collected in the lessons: the thirty emails, the client call, the budget sheet and the deck. If you skipped a lesson, invent plausible details and mark them as made up.",
      "Good means a teammate could take over tomorrow morning without calling you.",
    ],
    bar: [
      { label: "Weak update", text: "\"Worked on emails and the budget. Call went fine. More next week.\"" },
      { label: "Strong update", text: "\"Done: replied to the 9 urgent emails. Blocked: budget total is off by $2,400 until Imani confirms the travel line. Next: client sends feedback Wednesday; Rosa reviews the deck Thursday.\"" },
    ],
    stages: [
      {
        title: "Inbox triage",
        goal: "Sort the Monday emails into do now, do this week, delegate and ignore, with a one-line reason each.",
        why: "Triage is about deciding what not to do. The AI can sort fast, but only you know whose email can wait.",
        prompts: [
          "Here are my 30 email subject lines and senders: [paste]. Sort them into Do now (before 10am), This week, Delegate (to Rosa, Imani or Sam) and Skip. One line of reasoning each.",
        ],
        checklist: ["Do now has at most five items", "Every delegated item names who and why them", "I changed at least one thing the AI sorted wrongly"],
        placeholder: "Do now: client budget question (deadline today)\nDelegate to Sam: ...",
      },
      {
        title: "Client call prep",
        goal: "Write a half-page prep for the client call: goal, three questions to ask, and the one thing you must not forget.",
        why: "Call prep is for the quiet moment before. Short and ranked beats thorough, because you will glance at it, not read it.",
        prompts: [
          "I have a call with [client] about [topic]. What I know: [paste]. Write a half-page prep: the goal of the call, three questions to ask, likely pushback and my answer, and one thing to get agreed before hanging up.",
        ],
        checklist: ["I know the single outcome I want from the call", "The pushback answers are things I can truthfully say", "It fits on half a page"],
      },
      {
        title: "Budget and deck notes",
        goal: "Describe what was wrong in the budget sheet, how you fixed it, and the three points the deck makes.",
        why: "Someone will inherit your sheet. A fix nobody can trace is a fix nobody trusts.",
        prompts: [
          "The budget sheet had these problems: [describe]. Write a short note: what was wrong, what I changed, and how to check the total is right.",
          "Turn these notes into a three-point deck outline with a headline per slide: [paste].",
        ],
        checklist: ["A teammate could verify the fix without asking me", "The deck points are in the order a client will care about", "I did not state a number I did not check"],
      },
      {
        title: "The weekly update",
        goal: "Write the update to your manager: done, blocked, next, and one thing you need from them.",
        why: "Managers skim. Done, blocked and next in that order answers the three questions they are really asking.",
        prompts: [
          "Write a weekly update from these notes: [paste]. Use Done, Blocked, Next and One ask. Under 150 words, plain language, no filler.",
        ],
        checklist: ["Blocked names a person and a date", "There is exactly one ask", "Nothing in it is a surprise to Rosa, Imani or Sam"],
      },
    ],
    rubric: [
      "A teammate could pick up Tuesday without calling me.",
      "Everything the AI guessed is checked or marked.",
      "The update says what is blocked, not just what went well.",
    ],
    recap: [
      "Triage is deciding what to skip, and the AI cannot know that for you.",
      "Prep and updates are short on purpose: they are read in seconds.",
      "A handoff is complete when the next person has no questions.",
    ],
    tryIt: "Use the same four parts on your own next Monday, and send your real manager the update format.",
    badge: "Monday Handoff",
  },

  "connectors-and-mcp-for-non-coders": {
    name: "a connected-tools approval policy",
    kind: "project",
    hook: "Leave with a one-page policy for your own connected AI tools: what it may see, what it may do alone and what always needs your yes.",
    goals: [
      "List what each connected tool can see and decide if that is more than the job needs",
      "Sort AI actions into allowed alone, ask first and never",
      "Set a routine for checking history and disconnecting what you stopped using",
    ],
    brief: [
      "When you connect mail, drive, calendar and chat to an AI, it can answer questions across all of them and sometimes act. That is useful and also a lot of access. You will write the rules you will actually follow.",
      "The policy is for you, or for a small team that shares tools. Good means a new person could read it and know what to approve and what to refuse.",
      "You decide each line. AI helps you spot risks you did not think of.",
    ],
    bar: [
      { label: "Weak rule", text: "\"Be careful with sensitive things.\"" },
      { label: "Strong rule", text: "\"The AI may read my calendar and drive. It may draft emails but never send. Anything that deletes, shares outside the company or spends money needs my tap each time.\"" },
    ],
    stages: [
      {
        title: "What is connected",
        goal: "List every tool you have connected or might, and what the AI can see in each.",
        why: "You cannot set limits on access you have not mapped. Most surprises come from forgotten connections.",
        prompts: [
          "I use these tools: [mail, drive, calendar, chat, others]. For each, list what an AI connected to it could read, and what it could change, in plain language.",
        ],
        checklist: ["Every tool I use at work is on the list", "For each I wrote read and change separately", "I found at least one thing I did not expect"],
        placeholder: "Mail: reads all my mail since 2019; can draft and send.\nDrive: ...",
      },
      {
        title: "Least access needed",
        goal: "For each tool, decide the narrowest access that still does the job, and cut the rest.",
        why: "If a task needs only your calendar, the AI does not need your mail. Less access means less that can go wrong.",
        prompts: [
          "Here is what each connection is used for: [paste]. Suggest the minimum access for each and what I could safely disconnect.",
        ],
        checklist: ["Each tool has a stated reason to be connected", "I named at least one connection to remove or narrow", "Private folders and personal mail are out of reach"],
      },
      {
        title: "Approval rules",
        goal: "Write three lists: things the AI may do alone, things it must ask first, and things it may never do.",
        why: "Safe actions are the ones you can undo. Anything that sends, deletes, shares or spends belongs in ask first or never.",
        prompts: [
          "Based on my tools [paste], propose rules in three lists: allowed alone, ask me first, never. Explain what could go wrong for each ask-first item.",
        ],
        checklist: ["Nothing irreversible is in allowed alone", "Sending, deleting and sharing are in ask first or never", "I could explain each rule to a coworker"],
      },
      {
        title: "Check and disconnect routine",
        goal: "Set a monthly check: review the activity history, spot odd actions and disconnect what you stopped using.",
        why: "A policy you never revisit rots. A fixed date and three questions keep it alive.",
        prompts: [
          "Write a ten-minute monthly checklist for reviewing what my connected AI tools did, with three red flags to look for and what to do if I see one.",
        ],
        checklist: ["The check has a real date in my calendar", "It names what a red flag looks like", "It says what I do first when I find one"],
      },
    ],
    rubric: [
      "Every connection has a reason and a limit.",
      "Nothing that cannot be undone happens without my yes.",
      "I would actually follow it on a busy day.",
    ],
    recap: [
      "Access is cheap to give and hard to take back, so start narrow.",
      "Reading is safer than acting; sending, deleting and sharing need your yes.",
      "A short monthly check keeps a policy true.",
    ],
    tryIt: "Open the settings of one connected tool today and remove one permission you found you did not need.",
    badge: "Safe Connector",
  },

  "automations-without-code": {
    name: "an automation I trust",
    kind: "project",
    hook: "Leave with a fully designed, tested automation spec for one repeatable task, ready to build in a no-code tool.",
    goals: [
      "Pick a task worth automating and say why",
      "Design the trigger, the AI step and the action in plain language",
      "Test it on real samples and decide what still needs a human",
    ],
    brief: [
      "Most automation fails because the task was never clear, not because the tool was hard. You will design one automation from your own work: what starts it, what the AI does with the input and what happens next.",
      "It is for you, or the colleague who will build it in a tool like Zapier, Make or n8n. Good means they could build it without asking you anything.",
      "You will test it with five real examples on paper before trusting it with a live inbox.",
    ],
    bar: [
      { label: "Weak spec", text: "\"Use AI to handle my customer emails automatically.\"" },
      { label: "Strong spec", text: "\"When an email arrives in support@, the AI labels it Refund, Shipping or Other and drafts a reply for Refund only. A person approves every draft before it sends.\"" },
    ],
    stages: [
      {
        title: "The task worth automating",
        goal: "Pick one repeatable task and describe it: how often, how long, what the input looks like, what done looks like.",
        why: "Automate the boring, frequent and low-risk. A task that happens twice a year or needs judgment every time is a poor candidate.",
        prompts: [
          "Here is my week: [describe]. Which tasks repeat, take over ten minutes and carry low risk if the AI gets one wrong? Rank the top three.",
        ],
        checklist: ["It happens at least weekly", "A mistake would be annoying, not harmful", "I can describe a finished result in one sentence"],
        placeholder: "Task: sort incoming invoices by supplier. About 15 a week, 20 minutes total.",
      },
      {
        title: "Trigger, AI step, action",
        goal: "Write the flow in three parts: what starts it, what the AI is told to do and what happens with the result.",
        why: "The AI step is the only fuzzy part. Everything around it should be exact so that when something fails, you know where.",
        prompts: [
          "Design an automation for this task: [describe]. Give me the trigger, the exact AI instruction with the output format, and the action. Keep it to those three steps.",
        ],
        checklist: ["The trigger is an event, not a feeling", "The AI instruction names the output format", "The action is specific, like \"add a row\", not \"handle it\""],
      },
      {
        title: "Test on five real cases",
        goal: "Run five real examples through the AI step by hand, including one odd one, and record what came out.",
        why: "Testing on paper costs ten minutes. Testing in a live account can email a customer wrongly.",
        prompts: [
          "Here is my AI instruction: [paste]. Run it on these five real inputs: [paste]. Show the output for each and flag where the instruction was ambiguous.",
        ],
        checklist: ["At least one example was messy or unusual", "I recorded what went wrong, not only what worked", "I changed the instruction after the test"],
      },
      {
        title: "Guardrails and handoff",
        goal: "Decide where a human checks, what the automation must never do and how you will know if it breaks.",
        why: "Trust is earned by watching it. A human approval step at the start costs little and can be removed later.",
        prompts: [
          "For this automation [paste spec], list where a human should approve, three things it must never do, and a simple way to notice it has stopped working.",
        ],
        checklist: ["Anything customer-facing waits for a person", "I wrote down what \"broken\" looks like", "Someone else could build it from this page"],
      },
    ],
    rubric: [
      "It automates a task I actually repeat.",
      "I tested it on real examples before trusting it.",
      "A person still checks anything that reaches a customer.",
    ],
    recap: [
      "Good automations are boring, frequent and low-risk.",
      "Exact triggers and actions surround one fuzzy AI step.",
      "Test on paper first and keep a human in the loop at the start.",
    ],
    tryIt: "Build it in a free tool tier with the approval step on, and review its first ten runs by hand.",
    badge: "Automation Designer",
  },

  "bringing-ai-to-your-team": {
    name: "a small-team AI playbook",
    kind: "project",
    hook: "Leave with a ready-to-share playbook: an AI use policy, a review checklist, a time-saved measure and a first training session.",
    goals: [
      "Write a short AI policy people will actually read",
      "Define how AI work gets reviewed before it ships",
      "Plan how to measure time saved and teach coworkers without lecturing",
    ],
    brief: [
      "Your team is already using AI, officially or not. A playbook gives them clear lines: what is fine, what needs a check and what is off limits.",
      "You write it for a team of 3 to 30, for your manager to approve and your coworkers to follow. Good means one to two pages, plain language and examples drawn from your real work.",
      "AI drafts and plays devil's advocate. You decide which rules match your team's actual risks.",
    ],
    bar: [
      { label: "Weak policy line", text: "\"Employees should use AI responsibly.\"" },
      { label: "Strong policy line", text: "\"Never paste customer names, contracts or unreleased numbers into a public AI tool. Use the company account for anything with client data.\"" },
    ],
    stages: [
      {
        title: "The AI use policy",
        goal: "Write the policy: what is fine, what needs approval, what is never allowed, and who to ask.",
        why: "People break vague rules by accident. Specific examples of data and tools are what make a policy usable.",
        prompts: [
          "Draft a one-page AI use policy for a team of [number] in [type of work]. We handle [kind of data]. Include fine, ask first, never, and who to ask. Plain language, concrete examples.",
        ],
        checklist: ["It names which kinds of data must stay out", "A new hire could follow it without explanation", "It fits on one page"],
        placeholder: "Fine: drafting emails, summarizing public articles.\nAsk first: ...\nNever: ...",
      },
      {
        title: "Reviewing AI work",
        goal: "Write a short checklist everyone runs before AI-assisted work leaves the team.",
        why: "AI errors look confident. A shared checklist makes checking a habit instead of a mood.",
        prompts: [
          "Write a five-point review checklist for AI-assisted work in [my team's kind of work]. Cover facts, names and numbers, tone, sources and confidentiality.",
        ],
        checklist: ["Each point is something a person can check yes or no", "It includes verifying numbers and quotes", "It asks who is responsible for the final version"],
      },
      {
        title: "Measuring time saved",
        goal: "Define a simple, honest way to track whether AI helps: what you measure, how often and what counts.",
        why: "Claimed savings that nobody measures lose credibility fast. Count the editing and checking time too.",
        prompts: [
          "Design a two-week experiment to measure time saved by AI on [task]. Include a before baseline, what to log per task and how to count review time.",
        ],
        checklist: ["Review and fixing time is counted", "There is a baseline from before AI", "I would believe the result if someone else reported it"],
      },
      {
        title: "Training and shadow AI",
        goal: "Plan a 45-minute team session and a way to surface the AI tools people already use quietly.",
        why: "People hide AI use when they fear blame. Make it safe to say what they use, and teach on their real tasks.",
        prompts: [
          "Plan a 45-minute AI session for my team [describe]. Use their real tasks, include one hands-on exercise, and add a friendly way to ask what tools people already use without blame.",
        ],
        checklist: ["The exercise uses a real task from our week", "Admitting current AI use is clearly safe", "There is one follow-up in 30 days"],
      },
    ],
    rubric: [
      "My coworkers could follow it without asking me.",
      "The rules match the real risks of our data.",
      "It encourages honest use instead of hiding it.",
    ],
    recap: [
      "Specific rules about data and tools beat general advice to be careful.",
      "Review is a shared habit, and time saved should include checking time.",
      "People share what they use when it is safe to.",
    ],
    tryIt: "Send the one-page policy to your manager as a draft and ask for two edits.",
    badge: "Team AI Lead",
  },

  "image-generation": {
    name: "a four-image set with credits",
    kind: "project",
    hook: "Leave with four finished images for one small project, a style guide that keeps them consistent and honest credit notes.",
    goals: [
      "Describe subject, style, light and framing so an image matches what you pictured",
      "Keep a look and a character consistent across several images",
      "Credit AI's part and check copyright before you share",
    ],
    brief: [
      "You will make a small visual set: four images for something real, like a poster series, a set of stickers, a book cover and three interior pictures, or a shop's social posts. A short style guide holds them together.",
      "It is for anyone who sees them with your name on. Good means the four look like one family and you can say what the AI did and what you decided.",
      "Write the prompts and notes here. Run them in your image tool and keep the results for the set.",
    ],
    bar: [
      { label: "Weak prompt", text: "\"A cool dragon, fantasy art.\"" },
      { label: "Strong prompt", text: "\"A small green dragon reading a map, soft morning window light, flat paper-cut style, muted teal and cream, centered, plenty of empty space at the top for a title.\"" },
    ],
    stages: [
      {
        title: "The idea and the look",
        goal: "Decide what the four images are for and write a style guide: palette, medium, mood and what to avoid.",
        why: "A set is held together by decisions made before any picture. Without them, four prompts give four strangers.",
        prompts: [
          "I am making four images for [project]. Help me write a short style guide: palette, medium, light, mood, framing and three things to avoid. Ask me questions first.",
        ],
        checklist: ["The palette is named in actual colors", "There is a medium, like watercolor or flat vector", "I listed at least two things to avoid"],
        placeholder: "Style: flat paper-cut, muted teal and cream, soft light, lots of space.\nAvoid: glossy 3D, text in the image.",
      },
      {
        title: "Prompts for four images",
        goal: "Write one prompt per image with subject, style, light and framing, reusing the style guide wording.",
        why: "Repeating the same style phrases in every prompt is the cheapest way to keep a set consistent.",
        prompts: [
          "Using this style guide: [paste], write four image prompts for these subjects: [list]. Each should name subject, light and framing, and reuse the style wording exactly.",
        ],
        checklist: ["Every prompt includes the shared style phrase", "Each says what is in focus and where", "I can picture the result before running it"],
      },
      {
        title: "Fixes and consistency",
        goal: "After running the prompts, note what was off and write the fix, including a method for keeping a character the same.",
        why: "The first result is a draft. Naming what is wrong (hands, color, mood) gives you words for the next attempt.",
        prompts: [
          "My image came out wrong: [describe]. Rewrite the prompt to fix it. Also give me a short character description I can paste into every prompt so the same character appears.",
        ],
        checklist: ["I named what was off in specific words", "The character description is short and pasteable", "The four images look like one family"],
      },
      {
        title: "Credits and rights",
        goal: "Write the credit line and a short note on what AI did, what you decided and what you checked about rights.",
        why: "Being honest about AI's part protects you and builds trust. Do not imitate a living artist or reuse a brand's logo.",
        prompts: [
          "Write a short credit note: images made with an AI image tool [name], concept, prompts and selection by me. Add a checklist of rights questions before I publish, such as use of living artists' names, logos and real people.",
        ],
        checklist: ["The credit says what AI did and what I did", "No prompt copies a living artist or a brand", "I checked the tool's terms for my kind of use"],
      },
    ],
    rubric: [
      "The four images clearly belong together.",
      "I can say which choices were mine.",
      "Nothing in it borrows a real artist's style or someone's logo.",
    ],
    recap: [
      "Subject, style, light and framing are four dials you control.",
      "A shared style phrase and character description keep a set consistent.",
      "Credit AI's part honestly and check rights before publishing.",
    ],
    tryIt: "Post the set with the credit line and see whether people ask how you made it.",
    badge: "Image Set Maker",
  },

  "video-generation": {
    name: "a 20-second AI video plan",
    kind: "project",
    hook: "Leave with a finished shot-by-shot plan for a short AI video: storyboard, shot prompts, edit notes and a disclosure line.",
    goals: [
      "Break an idea into shots with a clear camera and motion for each",
      "Write prompts that give controlled, believable motion",
      "Use AI video responsibly: label it and never fake a real person",
    ],
    brief: [
      "AI clips are short and unpredictable, so the skill is planning. You will design a 20-second video of six or fewer shots for something real: a product teaser, a school project, a fan film.",
      "It is for the person who will generate and edit the clips, probably you. Good means each shot is described so exactly that you waste few retries.",
      "No real person's face or voice appears unless it is you with consent.",
    ],
    bar: [
      { label: "Weak shot", text: "\"A cool shot of a city at night.\"" },
      { label: "Strong shot", text: "\"Slow push-in on a rain-wet street at night, neon reflections, one person with a yellow umbrella walks away from camera, 4 seconds, steady.\"" },
    ],
    stages: [
      {
        title: "The idea in shots",
        goal: "Write the 20-second story in four to six shots, one line each, with a reason each shot is there.",
        why: "A video is a sequence of choices. If a shot has no reason, cut it. Short clips punish padding.",
        prompts: [
          "My video: [idea, audience]. Break it into five shots of about four seconds each. For each, say what the viewer should understand or feel.",
        ],
        checklist: ["Each shot has a reason to exist", "The story makes sense with the sound off", "The total is about 20 seconds"],
        placeholder: "1. Wide: empty cafe at dawn (calm)\n2. Close: hands pour coffee (craft)...",
      },
      {
        title: "Camera and motion prompts",
        goal: "Write the exact prompt for each shot: subject, camera move, motion, light and duration.",
        why: "Video models do best with one clear movement per shot. Say what moves and how the camera moves, and keep the rest still.",
        prompts: [
          "Turn these shots into prompts: [paste]. Each needs subject, one camera move (static, push-in, pan or tracking), one subject motion, lighting and a duration under 5 seconds.",
        ],
        checklist: ["Each prompt has one camera move and one action", "Light and mood match across shots", "I avoided anything the model would likely mangle, like readable text"],
      },
      {
        title: "Editing plan",
        goal: "Plan how the clips join: order, cuts, length, sound and what you do when a clip fails.",
        why: "Editing is where AI clips become a film. Cutting on motion and keeping a consistent look hides small flaws.",
        prompts: [
          "I have these clips: [list]. Suggest an edit order, where to cut on motion, music or sound mood and a fallback if one clip does not come out.",
        ],
        checklist: ["Every cut has a reason", "I have a plan B for the weakest shot", "Sound is decided, not an afterthought"],
      },
      {
        title: "Rules and disclosure",
        goal: "Write a short note on consent, what is real and what is generated, and the label you will put on the video.",
        why: "Realistic fake footage of real people can hurt them. Labeling and consent are not optional extras.",
        prompts: [
          "Write a two-line disclosure for this AI-made video and a checklist: no real person's likeness without consent, no fake news style footage, platform label rules.",
        ],
        checklist: ["No real person is imitated without permission", "The disclosure is easy to see", "I would be comfortable showing the plan to the person who appears in it"],
      },
    ],
    rubric: [
      "Every shot earns its place in 20 seconds.",
      "Someone else could generate the clips from my prompts.",
      "Viewers will know it is AI-made and nobody is faked.",
    ],
    recap: [
      "Plan shots, not scenes: one camera move and one action each.",
      "Edit decisions turn clips into a story.",
      "Consent and labeling are part of the work.",
    ],
    tryIt: "Generate the first two shots and revise only the prompts until they match your storyboard.",
    badge: "Shot Planner",
  },

  "music-voice-and-podcasts": {
    name: "a podcast episode plan",
    kind: "project",
    hook: "Leave with a ready-to-record episode: a hook, a script, a short music cue brief, a voice consent note and a credits list.",
    goals: [
      "Describe music and mood so a tool gets close to what you hear",
      "Write and edit a script that sounds spoken, not written",
      "Handle AI voices with consent and credit what AI did",
    ],
    brief: [
      "You will plan one short episode of three to five minutes about something you care about: a hobby, a local story, a how-to. Every piece is real: script, intro music brief, voice plan and credits.",
      "It is for listeners, and for any guest or voice you use. Good means it sounds like a person, and listeners can tell what is human and what is AI.",
      "Your ear decides. AI proposes lyrics, scripts and sound descriptions, and you cut what does not sound like you.",
    ],
    bar: [
      { label: "Weak music brief", text: "\"Make a nice intro song.\"" },
      { label: "Strong music brief", text: "\"A 10-second intro: warm acoustic guitar, light shaker, medium tempo around 95 BPM, friendly and curious, no vocals, ends on a clean stop.\"" },
    ],
    stages: [
      {
        title: "The episode idea",
        goal: "Decide the topic, the one thing a listener will take away and the structure in three beats.",
        why: "Audio cannot be skimmed, so one clear idea and a simple order matter more than in text.",
        prompts: [
          "I want to make a 4-minute episode about [topic] for [listeners]. Suggest three angles, then outline the best one in a hook, three beats and a close.",
        ],
        checklist: ["I can state the takeaway in one sentence", "The hook would make me keep listening", "It fits the length with room to breathe"],
        placeholder: "Takeaway: you can fix a flat bike tire in 5 minutes.\nHook: ...",
      },
      {
        title: "Script for the ear",
        goal: "Write the script in spoken sentences, with short lines and marks for pauses.",
        why: "Written prose sounds stiff aloud. Read every line out loud and cut anything you stumble on.",
        prompts: [
          "Turn this outline into a spoken script of about 500 words: [paste]. Short sentences, contractions, a pause marker where I should breathe. Keep my own phrases: [paste].",
        ],
        checklist: ["I read it aloud and nothing made me stumble", "It sounds like me, not a news anchor", "No sentence needs a second breath to finish"],
      },
      {
        title: "Music and voice plan",
        goal: "Write a music brief for the intro and decide who or what voices each part, with consent.",
        why: "A cloned voice is a person's identity. Use only your own voice or one someone has agreed to, in writing.",
        prompts: [
          "Write a music brief for this episode [describe mood]: tempo, instruments, length and what to avoid. Then a short consent note for any AI voice or guest I use.",
        ],
        checklist: ["The music brief names tempo and instruments", "Any voice beyond mine has written consent", "I chose which parts stay human on purpose"],
      },
      {
        title: "Credits and disclosure",
        goal: "Write the episode credits and a spoken line that says plainly where AI was used.",
        why: "Listeners trust you more when you say it. A single sentence is enough.",
        prompts: [
          "Write episode show notes with credits: written and hosted by me, music generated with [tool], script drafted with AI and edited by me. Add a one-sentence spoken disclosure.",
        ],
        checklist: ["The disclosure is in the episode itself, not only the notes", "Credits say what AI did and what I did", "Everyone named has agreed to be named"],
      },
    ],
    rubric: [
      "It sounds like a person talking, in my voice.",
      "No voice is used without consent.",
      "Listeners are told plainly where AI helped.",
    ],
    recap: [
      "Audio needs one clear idea and spoken-style sentences.",
      "Describe music with tempo, instruments and mood.",
      "Consent and disclosure keep voices and credit honest.",
    ],
    tryIt: "Record the script on your phone, no editing, and listen back for the lines that still sound written.",
    badge: "Episode Planner",
  },

  "writing-with-ai": {
    name: "a short story with process notes",
    kind: "project",
    hook: "Leave with a finished 600-word story in your own voice, plus process notes and an honest line on how AI helped.",
    goals: [
      "Brainstorm with AI without letting it take over your voice",
      "Revise in passes: structure first, then sentences",
      "Say clearly where AI helped and where you did not use it",
    ],
    brief: [
      "You will write one short story of about 600 words. AI can suggest ideas, questions and feedback, but the sentences that stay are yours.",
      "It is for a reader who knows nothing about your process. Good means it has a person, a want, a turn and an ending that costs something, and it sounds like you and nobody else.",
      "The final piece includes process notes and a disclosure line, the way a careful writer credits a helper.",
    ],
    bar: [
      { label: "Weak opening", text: "\"It was a dark and stormy night and the hero felt many emotions.\"" },
      { label: "Strong opening", text: "\"The night the power went out, my grandfather found the one box of birthday candles in the house and refused to tell me why.\"" },
    ],
    stages: [
      {
        title: "Premise and voice",
        goal: "Pick one premise from your own ideas and describe the voice you want in three adjectives and one sample sentence.",
        why: "AI offers the most common idea first. Your voice is the thing it cannot supply, so decide it before any drafting.",
        prompts: [
          "I want to write a short story about [rough idea]. Ask me five questions that make it more specific and personal, but do not suggest plot yet.",
          "Give me ten unusual premises that start from this detail: [detail]. Avoid chosen-one and twist-ending stories.",
        ],
        checklist: ["The premise has a specific detail only I would pick", "I named my voice in three words", "I rejected at least one AI idea and can say why"],
        placeholder: "Premise: ...\nVoice: dry, warm, a little sad.\nSample sentence: ...",
      },
      {
        title: "Outline and first draft",
        goal: "Outline in five beats (setup, want, turn, cost, end) and write the first draft yourself.",
        why: "A draft written by you, even a rough one, keeps your rhythm in the piece. AI is better at fixing than at beginning.",
        prompts: [
          "Here is my five-beat outline: [paste]. Point out any beat that is weak or missing, without rewriting it.",
          "Here is my draft: [paste]. Tell me where the story loses momentum.",
        ],
        checklist: ["The main character wants something specific", "Something changes at the turn", "Most of the words in the draft are mine"],
      },
      {
        title: "Edit in passes",
        goal: "Revise in three passes, each with one job: structure, sentence-level rhythm, then cutting.",
        why: "Fixing everything at once means fixing nothing. One job per pass makes the edit visible.",
        prompts: [
          "Act as an editor, not a rewriter. For my draft [paste], give structural notes only: pacing, character, ending. No line edits yet.",
          "Now give me three sentences that sound flat and ask me questions that help me rewrite them myself.",
        ],
        checklist: ["I rewrote flagged lines in my own words", "I cut at least 10 percent", "The ending costs the character something"],
      },
      {
        title: "Final story and disclosure",
        goal: "Paste the final story, then add three lines of process notes and one disclosure line.",
        why: "Disclosing is part of craft. Readers and teachers trust a clear note more than a vague one.",
        prompts: [
          "Help me write a plain disclosure line. What AI did: [list]. What I did: [list]. Keep it to one sentence, no apology and no overclaiming.",
        ],
        checklist: ["The story is under 650 words and finished", "The disclosure matches what actually happened", "It still sounds like me when I read it aloud"],
        placeholder: "Process: AI asked questions on premise and flagged slow pacing. All sentences are mine.\nDisclosure: ...",
      },
    ],
    rubric: [
      "I can point to lines that only I would have written.",
      "The story has a want, a turn and a cost.",
      "The disclosure is accurate and brief.",
    ],
    recap: [
      "AI questions help more than AI sentences.",
      "Edit in passes, one job each.",
      "A short, honest disclosure is part of the finished piece.",
    ],
    tryIt: "Read the story to one person and watch where they look away. That is your next edit.",
    badge: "Story with Credits",
  },

  "design-and-presentations": {
    name: "a short pitch deck and brand kit",
    kind: "project",
    hook: "Leave with a six-slide pitch deck outline, a one-page brand kit and a checklist that stops it looking AI-made.",
    goals: [
      "Turn an outline into a deck with a clear point per slide",
      "Sketch a screen or page before you build it",
      "Make AI-assisted design look chosen, not generic",
    ],
    brief: [
      "You will design a pitch for something real: a small project, a club, a product idea, a proposal at work. The deliverable is the deck text, a rough layout for one key slide or screen and a small brand kit.",
      "It is for the people you want to convince. Good means each slide makes one point, the brand kit gives you fixed choices and the whole thing could not be mistaken for a default template.",
      "AI writes the first pass and suggests layouts. You make the choices that give it a face.",
    ],
    bar: [
      { label: "Weak slide", text: "\"Our Solution: Innovative, Scalable and Impactful (five bullets)\"" },
      { label: "Strong slide", text: "\"Pickup lockers cut missed deliveries in half at our building. (One photo, one number, no bullets.)\"" },
    ],
    stages: [
      {
        title: "Deck from an outline",
        goal: "Write six slides: a headline that states the point, and what proof or picture goes on each.",
        why: "A good headline is a full sentence that says the takeaway. If the slide title is a topic, the slide has no point yet.",
        prompts: [
          "Turn this outline into a six-slide pitch: [paste]. For each slide give a headline that states the point as a sentence, and the one proof or visual that belongs on it.",
        ],
        checklist: ["Every headline is a claim, not a topic", "Each slide has one idea", "I could present the deck from the headlines alone"],
        placeholder: "1. Our building loses 12 packages a month\n2. ...",
      },
      {
        title: "Wireframe the key slide",
        goal: "Describe a rough layout for the most important slide or screen: what goes where and why.",
        why: "Sketching boxes before polishing prevents rework. Place the most important thing where the eye lands first.",
        prompts: [
          "Describe a simple wireframe for this slide or screen: [what it must communicate]. Say what goes top, middle and bottom, and what size the main item should be. Offer two layouts.",
        ],
        checklist: ["The main point is the biggest thing", "There is empty space on purpose", "I picked between two options and know why"],
      },
      {
        title: "A small brand kit",
        goal: "Define two colors, two fonts, a logo rule and a tone of voice in a few lines.",
        why: "A brand is a set of decisions you keep making the same way. Fewer choices look more intentional.",
        prompts: [
          "Create a mini brand kit for [project, audience, feeling]: two colors with hex codes, one heading font and one body font, a logo placement rule and three words describing the voice. Explain each choice in a line.",
        ],
        checklist: ["There are only two colors and two fonts", "The voice words match the audience", "I changed at least one thing the AI picked"],
      },
      {
        title: "Not looking AI-made",
        goal: "Review the deck for generic tells and write the fixes you will make.",
        why: "Default gradients, stock icons and filler phrases signal low effort. Real photos, specific numbers and plain words signal care.",
        prompts: [
          "Review my deck text and brand kit [paste] for generic or AI-sounding signs: vague phrases, stock imagery, too many bullets. List fixes with specific replacements.",
        ],
        checklist: ["Every vague phrase has a number or example instead", "At least one image is mine or specific to this project", "A stranger would not guess a template made it"],
      },
    ],
    rubric: [
      "Each slide makes one point I can say in a sentence.",
      "The look is built on a few choices I made.",
      "It would not be mistaken for a default template.",
    ],
    recap: [
      "Headlines that are sentences carry the argument.",
      "Wireframe first, then polish.",
      "Fewer, firmer choices read as designed.",
    ],
    tryIt: "Show the six headlines to someone and ask them to say what the pitch is. If they cannot, rewrite slide one.",
    badge: "Pitch Designer",
  },

  "creator-workflows": {
    name: "a creator week with credits",
    kind: "project",
    hook: "Leave with a two-week content calendar, one idea turned into ten formats, thumbnail and caption drafts, and a note on keeping your voice.",
    goals: [
      "Plan a content calendar you can actually keep",
      "Turn one core idea into several formats without sounding repeated",
      "Stay recognisably yourself and say honestly how AI helped",
    ],
    brief: [
      "Pick the thing you make or want to make: videos, a newsletter, a shop, a hobby page. You will produce a plan for two weeks that you can start tomorrow.",
      "It is for you and your audience. Good means a calendar with realistic output, a repurposing plan from one idea and captions and thumbnails that sound like you, not like every other creator.",
      "AI takes the repetitive parts. The taste and the voice stay yours.",
    ],
    bar: [
      { label: "Weak caption", text: "\"Hey guys! Check out my new video! Link in bio! #viral #fyp\"" },
      { label: "Strong caption", text: "\"I fixed my bike's flat in 4 minutes with a trick my dad taught me. Steps in the video; the second one trips everyone up.\"" },
    ],
    stages: [
      {
        title: "The two-week calendar",
        goal: "Plan two weeks of posts at a pace you can really keep, with a topic and a purpose for each.",
        why: "A calendar you abandon by day four is worse than a small one you finish. Decide the rhythm first, then fill it.",
        prompts: [
          "I make [type of content] about [topic] for [audience]. I have [hours] a week. Plan a two-week calendar with realistic output and a purpose for each post (teach, show, ask, invite).",
        ],
        checklist: ["The number of posts fits the hours I have", "Each post has a different purpose", "There is one slack slot for when things slip"],
        placeholder: "Mon: short tip (teach)\nThu: behind the scenes (show)...",
      },
      {
        title: "One idea, ten formats",
        goal: "Take your best idea and plan how it becomes a post, a thread, a short video and more, each with a different angle.",
        why: "Repurposing is not copy-paste. Each format needs its own hook and length, or audiences see the same thing five times.",
        prompts: [
          "My core idea: [paste]. Turn it into ten pieces: for each give the format, the angle and the hook line. Make no two hooks alike.",
        ],
        checklist: ["Each format has its own hook", "At least three feel different, not shorter copies", "I cut the ones that bored me"],
      },
      {
        title: "Thumbnails and captions",
        goal: "Write thumbnail concepts and captions for three posts that fit your voice.",
        why: "People decide in a second. One clear image and one specific line beats a busy thumbnail and a vague caption.",
        prompts: [
          "For this post: [paste], give three thumbnail concepts (one clear subject, big readable words under five words, high contrast) and three caption options in a [warm, dry, curious] voice.",
        ],
        checklist: ["Thumbnail words are under five and readable small", "The caption includes something specific only I would say", "No clickbait that the post does not deliver on"],
      },
      {
        title: "Voice and AI credit",
        goal: "Write your voice rules and a line saying how AI helps your workflow.",
        why: "Audiences stay for you, not for polish. A short list of your phrases and limits protects that, and honesty about tools keeps trust.",
        prompts: [
          "From these posts of mine: [paste three], describe my voice in five rules, including phrases I use and ones I never do. Then help me write one honest sentence about how I use AI.",
        ],
        checklist: ["The rules sound like me, not a brand", "I listed things I will never let AI write", "The AI line is truthful and short"],
      },
    ],
    rubric: [
      "I can keep up the calendar for two weeks.",
      "Each format feels made for its place, not copied.",
      "It sounds like me, and I told people how AI helps.",
    ],
    recap: [
      "A small calendar you finish beats a big one you drop.",
      "Repurposing means new hooks, not pasted copies.",
      "Voice rules and honest credit protect what makes you worth following.",
    ],
    tryIt: "Post the first item from the calendar today and note which line you rewrote.",
    badge: "Creator Planner",
  },
};
