import type { Capstone } from "@/lib/types";

export const CAP_FLUENCY_HOW: Record<string, Capstone> = {
  "prompting-essentials": {
    name: "a personal prompt kit",
    kind: "project",
    hook: "Leave this course with five prompts you will actually reuse every week, each tested and tuned on a real task of yours.",
    goals: [
      "Pick the recurring tasks where a good prompt saves you real time",
      "Write, test and tighten a reusable prompt for each one",
      "Package them as a kit you can paste into any chat tool",
    ],
    brief: [
      "Most people retype the same vague request every week and get the same average answer. A prompt kit is the opposite: a short set of tested prompts for the things you really do, with blanks for the parts that change.",
      "You'll build it from your own life, not from examples. Each part ends with a prompt you've run at least once and improved after seeing the result. That test is the point: a prompt you haven't tried is a guess.",
      "Good kits are short. Five sharp prompts you use beat thirty you forget. When you finish, you'll have one document you can keep in your notes app and paste from.",
    ],
    bar: [
      { label: "Weak kit entry", text: "\"Write a professional email.\"" },
      { label: "Strong kit entry", text: "\"Reply to this email from [who]. I want to [goal]. Keep it under 120 words, warm but direct, and end with one clear next step. Here's the email: [paste]\"" },
    ],
    stages: [
      {
        title: "Where the time goes",
        goal: "List the five tasks you do every week where a better first draft would save you the most time.",
        why: "A kit is only worth building around tasks that repeat. Pick the boring, frequent ones, not the impressive rare ones.",
        prompts: [
          "Interview me with five quick questions about my week, then suggest five recurring tasks where a reusable prompt would save me time.",
          "Here's what my week looks like: [describe]. Which five tasks repeat most and would benefit from a saved prompt?",
        ],
        checklist: ["Every task on my list happens at least weekly", "Each one is specific (\"reply to customer refund emails\", not \"emails\")", "I cut anything I'd only use once"],
        placeholder: "1. Reply to refund requests from customers\n2. ...",
      },
      {
        title: "First drafts of the prompts",
        goal: "Write one prompt for each task, with a clear job, context, format and limits, and [blanks] for what changes.",
        why: "The parts that stay the same (tone, format, length) are what you save. The parts that change go in [brackets] so you can fill them in seconds.",
        prompts: [
          "Here are my five tasks: [paste]. For each, draft a reusable prompt with a clear task, context about me, the format I want, limits, and [blanks] for what changes.",
          "Make this prompt more specific without making it longer: [paste one prompt].",
        ],
        checklist: ["Each prompt says who it's for and what good looks like", "Each one has [blanks] for the parts that change", "None is longer than it needs to be"],
      },
      {
        title: "Test on real work",
        goal: "Run each prompt once on a real task. Write down what came back wrong and change the prompt to fix it.",
        why: "This is the step most people skip. The first run always shows you something you forgot to say.",
        prompts: [
          "I ran this prompt: [paste]. The answer was [too long / too stiff / missed X]. Rewrite the prompt so it doesn't happen again, and tell me what you changed.",
        ],
        checklist: ["I ran every prompt on something real, not a made-up example", "I changed at least two prompts after seeing the results", "I wrote a one-line note on what each fix was"],
        placeholder: "Prompt 1, fixed: ...\nWhat changed: it kept writing 300 words, so I added \"under 120 words\".",
      },
      {
        title: "The finished kit",
        goal: "Put the final prompts in order, each with a name, when to use it, and the prompt itself.",
        why: "A kit you can't scan in five seconds won't get used. Names and a one-line \"use when\" make it findable.",
        prompts: [
          "Format my final prompts as a kit: a short name, one line on when to use it, then the prompt. Don't change the wording of the prompts.",
        ],
        checklist: ["Every entry has a name and a \"use when\" line", "I can find the right prompt in five seconds", "The kit fits on one screen or one page"],
      },
    ],
    rubric: [
      "Every prompt in it has been tested on a real task.",
      "Someone else could use it without asking you questions.",
      "It's short enough that you'll actually open it next week.",
    ],
    recap: [
      "A prompt kit saves the parts of a request that never change and leaves blanks for the rest.",
      "Testing on real work is what turns a guess into a good prompt.",
      "Short, named and findable beats long and complete.",
    ],
    tryIt: "Pin the kit somewhere you'll see it. Next week, note which prompt you used most and which one you never touched.",
    badge: "Prompt Kit Builder",
  },
  "ai-101": {
    name: "your personal AI starter guide",
    kind: "project",
    hook: "Leave with a one-page guide that says which AI tool you'll use for what, what you'll never trust it with, and what you'll try this week.",
    goals: [
      "Explain what AI is, and what it is bad at, in your own words",
      "Pick the tool and plan that fit your real tasks",
      "Run a first useful session and decide what to do next",
    ],
    brief: [
      "Most people start with AI by typing something random, getting something odd, and drifting away. A starter guide fixes that. It is one page, written by you, that says what you'll use AI for, which tool, and where you'll stay careful.",
      "You'll build it from your own week: the chores you'd happily hand off, the jobs where a mistake would hurt, and a real first task you run before you finish.",
      "Good looks like something you'd stick on the fridge or keep in your notes app. Plain words, no jargon you couldn't explain to a friend.",
    ],
    bar: [
      { label: "Weak entry", text: "\"AI is a powerful tool that can help with many things.\"" },
      { label: "Strong entry", text: "\"I'll use it to draft replies to my landlord and plan meals. I won't trust it for medication doses or exact dates without checking.\"" },
    ],
    stages: [
      {
        title: "What AI is, my words",
        goal: "Write three or four sentences explaining what an AI chatbot is and how it differs from a search engine or an agent.",
        why: "If you can explain it simply, you'll know when to trust it. A vague idea of \"a smart computer\" is where bad surprises come from.",
        prompts: [
          "Explain what an AI chatbot is to someone who has never used one, in under 100 words, using an everyday comparison. Then tell me how it differs from Google search.",
          "I think a chatbot works like this: [your guess]. What's right and what's wrong about that? Be blunt.",
        ],
        checklist: ["I used no word I couldn't explain to a friend", "I said how it differs from a search engine", "I corrected anything the AI's version got me wrong"],
        placeholder: "A chatbot is a program that has read a huge amount of text and writes replies by predicting what fits...",
      },
      {
        title: "Great at, bad at",
        goal: "List three things you'll hand to AI and three things you'll check carefully or keep for yourself.",
        why: "AI is brilliant at drafting and explaining and unreliable at facts it can't see. Your own list makes that rule personal.",
        prompts: [
          "My week includes: [list of tasks]. Sort them into 'good fit for AI', 'use AI but double-check', and 'do it myself', with one line of reasoning each.",
          "Give me three examples of mistakes AI commonly makes that a beginner wouldn't notice.",
        ],
        checklist: ["Each item is a real task of mine, not a textbook example", "My 'check carefully' list says what I'll check", "I disagreed with the AI at least once"],
      },
      {
        title: "My tool and plan",
        goal: "Choose one main tool and say whether free is enough for now, with two reasons.",
        why: "Starting with one tool beats sampling five. Free plans cover most beginners, so a paid plan should have to earn its place.",
        prompts: [
          "I mostly want to [your tasks]. Compare ChatGPT, Claude and Gemini for that in a short table, and tell me whether the free plan is enough.",
          "What would make me hit the limits of a free plan, in plain terms?",
        ],
        checklist: ["I picked one main tool, not three", "My reasons come from my tasks, not from hype", "I know what would make me reconsider paying"],
      },
      {
        title: "First real session",
        goal: "Run one real task from your list, then note what worked, what didn't, and what you'll do next.",
        why: "A guide you haven't tested is a wish. One honest 10-minute trial shows what to change.",
        prompts: [
          "Help me with this real task: [task]. Ask me up to three questions first if you need more detail.",
          "Here is what you gave me: [paste]. What should I double-check before using it?",
        ],
        checklist: ["I used the result for something real", "I wrote down one thing that went wrong or surprised me", "I picked my next task for this week"],
        placeholder: "Task: reply to my landlord about the leak. Worked: tone. Fix: it invented a date, so I checked.",
      },
    ],
    rubric: [
      "A friend could read it and start using AI safely today.",
      "It names real tasks of yours, not generic ones.",
      "It says what you will not trust AI with.",
    ],
    recap: [
      "AI predicts useful text; it does not look things up unless it is told to.",
      "Draft and explain freely, verify anything that matters.",
      "One tool and one real task beat a pile of experiments.",
    ],
    tryIt: "Do the 'next task' from your guide in the next two days, then update the guide with what you learned.",
    badge: "AI Starter",
  },
  "getting-great-output": {
    name: "a polished piece, drafted with AI",
    kind: "project",
    hook: "Leave with one real document you need (an email, bio or proposal) taken from rough draft to something you're proud to send.",
    goals: [
      "Get better drafts by critiquing and redrafting instead of retyping",
      "Use options and interviews to pull out what you actually want",
      "Set up a project or custom instructions so the next one starts strong",
    ],
    brief: [
      "The first answer from an AI is a starting point, not a verdict. People who get great output run a loop: draft, say what's off, redraft, and often let the AI interview them first.",
      "You'll pick one real piece of writing you need this week: a cover letter, a message to a neighbour, a short bio, a proposal. You'll push it through each habit from the course until it sounds like you at your best.",
      "Good looks like a final version plus a short set of saved instructions so your next piece starts from here, not from zero.",
    ],
    bar: [
      { label: "Weak feedback", text: "\"Make it better.\"" },
      { label: "Strong feedback", text: "\"The second paragraph is stiff. Keep the facts, cut it to two sentences, and make it sound like I'm talking to a colleague I like.\"" },
    ],
    stages: [
      {
        title: "Pick the piece and interview",
        goal: "Choose a real piece of writing and let the AI interview you before it drafts anything.",
        why: "AI guesses what it doesn't know. An interview pulls out the details only you have, which is what makes the draft sound like you.",
        prompts: [
          "I need to write [what, for whom]. Interview me with up to five questions, one at a time, before you write anything.",
          "Before drafting, tell me what you'd need to know to make this specific to me.",
        ],
        checklist: ["The piece is something I truly need to send or use", "My answers had specifics (names, numbers, details)", "I stopped the interview when it got repetitive"],
      },
      {
        title: "Three options, then mix",
        goal: "Get three different drafts, then write down which parts of each you'll keep.",
        why: "One draft hides your choices. Three show you tones you didn't know you could pick from, and mixing them is faster than fixing one.",
        prompts: [
          "Using my answers, write three versions of this: one warm, one brief and direct, one formal. Label them.",
          "Take the opening of option 2 and the closing of option 1 and combine them smoothly.",
        ],
        checklist: ["The three options differ in more than a few words", "I can say which parts I'm keeping and why", "The mixed version doesn't contradict itself"],
        placeholder: "Keep: the direct opening from option 2. Cut: the long apology in option 1.",
      },
      {
        title: "Critique and redraft",
        goal: "Ask the AI to critique your mixed draft, then redraft once with your own specific notes added.",
        why: "A critique first, redraft second, gives you control. You decide which criticisms are right instead of accepting a silent rewrite.",
        prompts: [
          "Critique this draft honestly for clarity, tone and anything missing, in a list. Don't rewrite yet: [paste].",
          "Redraft using only these changes: [your notes]. Leave everything else as it is.",
        ],
        checklist: ["I rejected at least one critique that didn't fit", "My notes were specific, not 'make it better'", "The redraft still sounds like me"],
      },
      {
        title: "Final and saved setup",
        goal: "Write your final version, plus three lines of custom instructions for the next piece, like your tone and what you dislike.",
        why: "Custom instructions and projects save you from re-explaining yourself every time. This is how the first good result becomes a habit.",
        prompts: [
          "Based on what I kept and cut here, write three lines of custom instructions describing my writing style and preferences: [paste notes].",
          "Read my final version once more and flag anything that sounds generic or off.",
        ],
        checklist: ["I'd send this today without embarrassment", "My three lines describe me, not 'good writing'", "I know when I'd start a fresh chat instead of continuing"],
      },
    ],
    rubric: [
      "The final reads like you, not like a template.",
      "Every edit came from a specific note you made.",
      "Your saved instructions would improve the next piece.",
    ],
    recap: [
      "Critique first, then redraft, beats typing the request again.",
      "Options and interviews put your details into the draft.",
      "Saved instructions make good results repeatable.",
    ],
    tryIt: "Send the piece, then paste your three instruction lines into your tool's settings or a project and use them on the next one.",
    badge: "Output Editor",
  },
  "research-and-fact-checking": {
    name: "a fact-checked write-up of a claim",
    kind: "project",
    hook: "Leave with a short write-up of a real claim you heard, checked against sources, with a clear verdict and the evidence behind it.",
    goals: [
      "Spot where AI invents things and how to catch them",
      "Check a claim with two independent sources, including numbers and quotes",
      "Write up a verdict someone else can verify",
    ],
    brief: [
      "AI can write a confident paragraph about anything, including things that aren't true. Fact-checking means treating its answer as a lead, then confirming it elsewhere.",
      "You'll pick a real claim you've seen: a health tip in a group chat, a statistic in the news, a quote on a poster. You'll check it using AI with web search, read the citations yourself, and apply the two-source rule.",
      "Good looks like a one-page write-up: the claim, what you found, your sources with links, and a verdict (true, false, partly true, can't tell) that a skeptical friend would accept.",
    ],
    bar: [
      { label: "Weak check", text: "\"I asked ChatGPT and it said it's true.\"" },
      { label: "Strong check", text: "\"The CDC page and a 2023 review both give 12%, not the 30% in the post. The post's source link goes to a page that doesn't mention it.\"" },
    ],
    stages: [
      {
        title: "The claim, stated precisely",
        goal: "Write the claim exactly as you saw it, where it came from, and the specific part you'll check.",
        why: "Vague claims can't be checked. Narrowing to one number, quote or cause turns a feeling into something with an answer.",
        prompts: [
          "Help me turn this vague claim into one precise, checkable statement, and list what would count as evidence for or against it: [claim].",
          "Break this claim into separate parts I can check one by one: [claim].",
        ],
        checklist: ["It's one claim, not a bundle of three", "I wrote where I saw it and when", "Someone could say 'yes' or 'no' to it with evidence"],
        placeholder: "Claim: \"Drinking lemon water cures kidney stones\" (shared in a family group chat).",
      },
      {
        title: "What AI says, with salt",
        goal: "Ask AI with web search, record its answer and its cited sources, and flag anything that looks invented.",
        why: "You learn the most by seeing where the AI is confident but unsupported. Citations point you to evidence, they are not evidence themselves.",
        prompts: [
          "Search the web and tell me whether this is true, with links to the sources you used: [claim].",
          "What would be the strongest case against this claim, and who would argue it?",
        ],
        checklist: ["I opened at least two of the cited links myself", "I noted any link that didn't say what the AI claimed", "I wrote down what I still don't know"],
      },
      {
        title: "Two sources and the numbers",
        goal: "Find two independent sources, and check every number and quote against them.",
        why: "Two sources that copy each other count as one. Independent means they got the facts separately, ideally from the original data or document.",
        prompts: [
          "Find the original source of this number or quote and tell me if the claim matches it: [number/quote].",
          "Are these two sources independent, or does one just repeat the other? [paste links].",
        ],
        checklist: ["My two sources don't cite each other", "I traced numbers back to the original, not a repost", "Quotes are checked against the full text, not a snippet"],
        placeholder: "Source 1: the agency's own data page. Source 2: a peer-reviewed review. Number matches: 12% yes.",
      },
      {
        title: "Verdict and write-up",
        goal: "Write the final claim, your verdict, the evidence, and the links, in under 200 words.",
        why: "A verdict with no evidence is just another opinion. Linking your sources lets others check you.",
        prompts: [
          "Turn my notes into a short fact-check: claim, verdict (true, false, partly true, unproven), evidence in bullets, sources. Don't add facts I didn't give you: [notes].",
          "What is the weakest point of this write-up? Ask me hard questions.",
        ],
        checklist: ["Every statement in it traces to a source I opened", "The verdict word matches the evidence", "I'd be comfortable sharing it with the person who posted the claim"],
      },
    ],
    rubric: [
      "A skeptic could follow your links and reach the same verdict.",
      "Nothing in it came from AI alone.",
      "It's clear about what you couldn't confirm.",
    ],
    recap: [
      "AI answers are leads to follow, not facts to repeat.",
      "Two independent sources beat one confident one.",
      "Numbers and quotes need checking against the original.",
    ],
    tryIt: "Next time a surprising claim lands in a group chat, run it through your stages before replying.",
    badge: "Fact Checker",
  },
  "files-screenshots-and-voice": {
    name: "a personal paperwork helper kit",
    kind: "project",
    hook: "Leave with a set of ready-to-use requests for the PDFs, screenshots, data and languages you actually deal with, each tested on a real item.",
    goals: [
      "Ask good questions about a document or screenshot you have",
      "Turn a table of numbers into a chart you'd show someone",
      "Use voice and translation for a real conversation or message",
    ],
    brief: [
      "AI can read what you give it: a lease, a screenshot of an error, a spreadsheet, a spoken question. The skill is knowing what to ask and noticing when it misread.",
      "You'll pick one real item for each: a document, a screenshot, a small set of numbers, and something to translate or talk through by voice. You'll test a request on each and keep the one that worked.",
      "Good looks like a single page you can reuse: four requests, each with a note on what to check in the answer.",
    ],
    bar: [
      { label: "Weak request", text: "\"Summarize this PDF.\"" },
      { label: "Strong request", text: "\"This is my lease. What are the fees and deadlines I could miss, with page numbers so I can check them?\"" },
    ],
    stages: [
      {
        title: "Ask about a document",
        goal: "Pick a real PDF and write the question you'll ask, plus what you'll verify in the answer.",
        why: "Asking for page numbers and exact quotes keeps AI honest. A summary you can't trace is easy to misread.",
        prompts: [
          "Here is my document. Answer this question and quote the exact lines and page numbers that support each point: [question].",
          "List anything in this document that could cost me money or a deadline.",
        ],
        checklist: ["The question is something I need answered", "I checked at least one quoted line against the page", "I noted what the AI got wrong or missed"],
        placeholder: "Document: gym contract. Ask: how do I cancel and what does it cost? Checked: page 4 matches.",
      },
      {
        title: "Explain a screenshot",
        goal: "Take a real screenshot of something confusing and write the question that gets a clear next step.",
        why: "A good screenshot question says what you were trying to do. Without it, AI describes the picture instead of solving your problem.",
        prompts: [
          "I was trying to [goal] and got this screen. Explain what it means and give me the next step, one at a time.",
          "Which parts of this screenshot are you unsure about? Ask before assuming.",
        ],
        checklist: ["I hid private details (names, numbers) before sharing", "The next steps worked or I know where they didn't", "I'd reuse this wording for another screenshot"],
      },
      {
        title: "Numbers to a chart",
        goal: "Take a small real table (spending, steps, hours) and ask for a chart that makes one point clearly.",
        why: "The first chart is often cluttered. Deciding what single thing the chart should show is the taste part, and it's yours.",
        prompts: [
          "Here is my data: [paste]. Make a simple chart that shows [the one thing I want to see]. Tell me what it shows in one sentence.",
          "Is this the right type of chart for this data? Suggest a simpler one if not.",
        ],
        checklist: ["The chart makes one clear point", "I checked two numbers on it against my data", "Labels are readable without explanation"],
      },
      {
        title: "Voice and translation",
        goal: "Try a voice chat or translation for a real need, and write down what to double-check.",
        why: "Voice is fast but mishears names and numbers. Translation can sound right and still be wrong, so know what to confirm.",
        prompts: [
          "Translate this message into [language] in a polite tone, then translate it back to English so I can check it: [message].",
          "Quiz me by voice on [topic] for five questions, one at a time.",
        ],
        checklist: ["I tested it on something I really needed", "I checked names and numbers by hand", "I know when I'd ask a human instead"],
      },
    ],
    rubric: [
      "Each request names what you want and what to check.",
      "You tested every one on a real item.",
      "You'd reach for this page next time you have paperwork.",
    ],
    recap: [
      "Ask for quotes and page numbers so you can verify.",
      "Say what you were trying to do when you share a screenshot.",
      "Voice and translation are fast; names and numbers still need a human look.",
    ],
    tryIt: "Pick the next confusing letter or app screen you see and run it through the request that worked best.",
    badge: "Paperwork Pro",
  },
  "assistants-with-superpowers": {
    name: "a safe AI assistant setup plan",
    kind: "project",
    hook: "Leave with a written plan for one connected, memory-aware assistant job, including exactly what it may do alone and what needs your approval.",
    goals: [
      "Choose a connector or agent job that saves real time",
      "Decide what the assistant may remember and see",
      "Set approval rules so you stay in control",
    ],
    brief: [
      "Assistants can now read your calendar, remember your preferences, build little apps, and click through websites for you. That power is only useful if you decide the limits.",
      "You'll design one real job, like \"every Monday, summarize my week and draft a plan\" or \"find three dentists and shortlist them\". You'll say what it connects to, what it remembers, what it may do alone, and what always asks you first.",
      "Good looks like a one-page plan you could follow in your own tool today, with clear approval rules written in plain words.",
    ],
    bar: [
      { label: "Weak plan", text: "\"Let the assistant handle my email.\"" },
      { label: "Strong plan", text: "\"It may read my inbox and draft replies. It may never send, delete or accept invitations without me clicking approve.\"" },
    ],
    stages: [
      {
        title: "The job to hand over",
        goal: "Describe one recurring job, how often it happens, and what 'done' looks like.",
        why: "Pick a job that is repetitive, low-stakes and easy to check. Start there, not with your bank account.",
        prompts: [
          "I want an assistant to help with [task]. Ask me five questions to define the job, what done looks like, and what could go wrong.",
          "Suggest three small jobs for an AI assistant based on my week: [describe].",
        ],
        checklist: ["It repeats at least monthly", "I could check the result in two minutes", "A mistake would be annoying, not harmful"],
        placeholder: "Job: every Sunday, read my calendar and list conflicts for the week.",
      },
      {
        title: "Connections and memory",
        goal: "List which connectors it needs, what it should see, and what it should remember or forget.",
        why: "Every connection is access. Fewer is safer, and memory should hold preferences, not secrets.",
        prompts: [
          "For this job, which connectors does it need, and what is the minimum access that still works? Explain MCP in one sentence for my case: [job].",
          "Suggest what this assistant should remember about me, and what it should never store.",
        ],
        checklist: ["Each connection has a reason I can state", "I chose read-only wherever possible", "My memory list has no passwords, health or money details"],
      },
      {
        title: "A small app or agent run",
        goal: "Describe the output you'd like (a small checklist app, a shortlist, a summary) and test one run.",
        why: "Seeing one run shows you where the assistant misreads you. Judging the result is the director's job.",
        prompts: [
          "Make me a small interactive page for this: [job]. Keep it simple and tell me what each part does.",
          "Run the first step only and show me what you'd do before you do it.",
        ],
        checklist: ["I watched the run instead of walking away", "I noticed one thing it got wrong", "I can say what I'd change"],
      },
      {
        title: "Approval rules",
        goal: "Write the rules: what it may do alone, what needs your yes, and what it must never do.",
        why: "Rules written in advance beat decisions made while a click is pending. Money, messages and deletions should almost always ask.",
        prompts: [
          "Turn my job and limits into a plain-language approval policy with three lists: allowed alone, ask first, never. Here are my notes: [paste].",
          "What is the worst thing this assistant could do under these rules? Help me close the gap.",
        ],
        checklist: ["Anything that spends money or sends a message asks first", "'Never' includes at least one real item", "A family member could read these rules and understand them"],
      },
    ],
    rubric: [
      "The job is small enough that you'd really try it.",
      "Every permission has a reason.",
      "Spending, sending and deleting always need your yes.",
    ],
    recap: [
      "A connector is access, so give the least that works.",
      "Memory should hold preferences, not secrets.",
      "Approval rules belong in writing before the first run.",
    ],
    tryIt: "Run your job once with approvals on. Afterwards, tighten or loosen one rule based on what happened.",
    badge: "Assistant Overseer",
  },
  "privacy-and-safety": {
    name: "your AI privacy and safety checklist",
    kind: "project",
    hook: "Leave with a checklist for your own accounts: what you'll never paste, the settings you changed, and a plan for scams.",
    goals: [
      "Know what never to paste into a chat",
      "Change the privacy settings that matter in your own accounts",
      "Have a family plan for AI scams and voice clones",
    ],
    brief: [
      "Most AI risks are ordinary: pasting the wrong thing, leaving a setting on, or falling for a cloned voice on the phone. A checklist turns vague worry into three or four habits.",
      "You'll build yours from your real accounts. You'll check the settings in the tools you use, write your own never-paste list, and agree a code phrase and a rule for urgent calls with the people close to you.",
      "Good looks like something you could hand to a parent or partner: short, specific, and actually done, not just planned.",
    ],
    bar: [
      { label: "Weak rule", text: "\"Be careful with personal info.\"" },
      { label: "Strong rule", text: "\"No passwords, ID numbers, medical records, or other people's names plus details. Replace names with 'Person A' first.\"" },
    ],
    stages: [
      {
        title: "My never-paste list",
        goal: "Write the exact kinds of information you will not put into a chat, with a safe swap for each.",
        why: "A list is easier to follow than a feeling. Swaps (like 'Person A') let you still get help without handing over the detail.",
        prompts: [
          "Give me a practical never-paste list for someone who uses AI for [my uses], with a safe way to ask for help without the sensitive part.",
          "Show me how to rewrite this request so it has no private details: [paste example].",
        ],
        checklist: ["It names specific types (passwords, ID numbers, medical records)", "Each one has a safe swap", "It fits on a sticky note"],
        placeholder: "Never: passwords, my full address, my kid's school. Swap: 'my child', 'a city near me'.",
      },
      {
        title: "Settings I changed",
        goal: "Open the privacy settings in the tool you use most, and record what you checked and changed.",
        why: "Defaults often let chats be used for training or kept in history. Seeing the actual switches is the step most people skip.",
        prompts: [
          "Walk me through checking privacy settings in [tool name]: training on my chats, history, memory and sharing links. One step at a time, and tell me what each choice means.",
          "What should I ask myself before turning on memory or connectors?",
        ],
        checklist: ["I actually opened the settings, not just read about them", "I can say what each change does", "I wrote the date so I know when to recheck"],
      },
      {
        title: "Scams and cloned voices",
        goal: "Write your scam rules: a family code word, a callback rule, and the red flags you'll watch for.",
        why: "Voice clones sound exactly like people you love. The defence is a rule that doesn't depend on whether it sounds real.",
        prompts: [
          "Describe how an AI voice-clone scam call typically goes and list the red flags in plain words.",
          "Help me design a family code phrase and a hang-up-and-call-back rule that older relatives could remember.",
        ],
        checklist: ["There is a code word that is not guessable from social media", "The rule says to hang up and call back on a known number", "I have told at least one person"],
      },
      {
        title: "Sharing and family settings",
        goal: "Decide how you'll share chats safely and which family or child settings you'll turn on.",
        why: "A shared link can be seen by anyone who has it. Kids' and family settings are cheap protection if you set them once.",
        prompts: [
          "Before I share this chat link, what should I check or remove? Here is what's in it: [describe].",
          "List the family or parental settings I should look at in [tool] and what each one does.",
        ],
        checklist: ["I removed or hid private details before sharing", "I know how to delete a shared link", "Any child using AI has a setting or rule that I can describe"],
      },
    ],
    rubric: [
      "Every line is something you've done or will do this week.",
      "A relative could follow it without asking you.",
      "It covers what you paste, your settings, and calls you can't verify.",
    ],
    recap: [
      "A never-paste list with safe swaps beats general caution.",
      "Settings only protect you once you've checked them.",
      "Verify urgent requests by calling back, whatever the voice sounds like.",
    ],
    tryIt: "Send the code-word rule to one relative today, and set a reminder to recheck your settings in three months.",
    badge: "Safety Setter",
  },
  "thinking-with-ai-not-instead-of-it": {
    name: "your own AI use rules",
    kind: "project",
    hook: "Leave with a personal one-page policy on when to use AI, when to push back on it, and when to leave it out.",
    goals: [
      "Notice the habits that make you lean on AI too much",
      "Use AI as a challenger, not just an answerer",
      "Protect your voice and decide where AI doesn't belong",
    ],
    brief: [
      "The risk with AI isn't only wrong answers. It's slowly outsourcing the thinking, the voice and the decisions that were yours. A short set of rules keeps you in charge.",
      "You'll look honestly at how you use AI now, practise making it argue against your own view, check an answer for bias, and write a rule for where AI doesn't belong in your life.",
      "Good looks like a policy you'd actually follow, with examples from your real week, not a list of virtues.",
    ],
    bar: [
      { label: "Weak rule", text: "\"Use AI responsibly.\"" },
      { label: "Strong rule", text: "\"Before I decide anything about money or health, I'll ask for the best case against my plan and read it.\"" },
    ],
    stages: [
      {
        title: "How I lean on it",
        goal: "List three ways you already use AI and mark each as helping, neutral or a trap.",
        why: "Over-reliance sneaks in through convenience: skipping the thinking you'd normally do. You can't change what you haven't named.",
        prompts: [
          "Ask me honest questions about how I use AI each week, then point out where I might be over-relying on it.",
          "What are the warning signs that I'm letting AI think for me? List five specific ones.",
        ],
        checklist: ["All three are real habits of mine", "I marked at least one as a trap", "I said what skill I'd lose if I kept doing it"],
        placeholder: "Writing replies to friends: trap. I've stopped noticing my own wording.",
      },
      {
        title: "Make it argue back",
        goal: "Take a real decision, ask AI to argue against it, and write what changed or didn't.",
        why: "AI tends to agree with you. Asking for the strongest opposing case is how you use it as a thinking partner.",
        prompts: [
          "I'm leaning towards [decision]. Play a smart, fair critic and give me the three strongest arguments against it. Don't be agreeable.",
          "What would someone who disagrees with me say I'm missing?",
        ],
        checklist: ["The decision is a real one", "At least one argument made me uncomfortable", "I wrote down whether I changed my mind and why"],
      },
      {
        title: "Spotting bias in an answer",
        goal: "Check one AI answer for bias or missing viewpoints and note what you'd change.",
        why: "Answers reflect the data they learned from. Asking who's missing is a quick way to see the gaps.",
        prompts: [
          "Here's an answer you gave me: [paste]. Whose perspective might be missing or underrepresented? Where might this lean one way?",
          "Rewrite this to include two other reasonable viewpoints, labelled clearly.",
        ],
        checklist: ["I found at least one thing missing", "I didn't assume the AI was neutral", "I'd make the same check on a news article"],
      },
      {
        title: "My voice and my no-go zones",
        goal: "Write three rules: where you'll keep your own voice, where AI never decides, and where you'll skip it entirely.",
        why: "Knowing where not to use AI is a skill. Some things (condolence messages, big decisions) should come from you.",
        prompts: [
          "Based on my notes, draft a one-page personal AI policy: where I use it, where I push back, where I keep it out. Keep my wording: [paste notes].",
          "Pressure-test my rules: where would I probably break them?",
        ],
        checklist: ["At least one rule is about something that matters to me", "Each rule is specific enough to break", "I'd be happy to show it to someone I trust"],
      },
    ],
    rubric: [
      "Your policy is based on your real habits.",
      "It includes where AI does not belong.",
      "You could still make your decisions if the AI were off.",
    ],
    recap: [
      "Over-reliance grows through small conveniences.",
      "Ask AI for the best case against you.",
      "Your voice and your big decisions are yours to protect.",
    ],
    tryIt: "Choose one rule and follow it strictly for a week, then note how it felt.",
    badge: "Independent Thinker",
  },
  "how-chatbots-think": {
    name: "an explainer of how chatbots work",
    kind: "project",
    hook: "Leave with a short explainer, written in your own words for one specific person, checked for mistakes by the AI.",
    goals: [
      "Explain tokens, next-word prediction and context in plain words",
      "Say why a chatbot can sound sure and still be wrong",
      "Check your own explanation and fix what you got wrong",
    ],
    brief: [
      "The best way to learn something is to explain it to someone else. You'll write a one-page explainer on how chatbots work for a real person: a parent, a coworker, a curious friend.",
      "You'll cover what a token is, how it predicts the next word, the difference between training and using, why it sounds so sure, and what a context window is. You write it, then the AI plays a strict checker and finds your mistakes.",
      "Good looks like an explainer that person would understand, with one everyday comparison, no jargon without a plain meaning, and no false claims.",
    ],
    bar: [
      { label: "Weak explainer", text: "\"AI thinks like a brain and knows everything it has read.\"" },
      { label: "Strong explainer", text: "\"It breaks your text into small pieces and predicts what piece most likely comes next, over and over. That's why it can sound smooth and be wrong.\"" },
    ],
    stages: [
      {
        title: "Who it's for",
        goal: "Pick the person you're explaining this to and write what they already know and what they're curious about.",
        why: "A good explanation is written for one person. Knowing their starting point decides which comparison will work.",
        prompts: [
          "Ask me five questions about the person I'm explaining chatbots to, so I can pitch it at the right level.",
          "Suggest three everyday comparisons for next-word prediction that would suit someone who [their interest].",
        ],
        checklist: ["I named a real person", "I know what they'd find confusing", "I picked one comparison to use"],
        placeholder: "For my dad, who thinks chatbots 'look things up'. He likes cooking, so maybe a recipe comparison.",
      },
      {
        title: "Tokens and next word",
        goal: "Write your own two or three paragraphs on tokens and next-word prediction.",
        why: "Putting it in your own words is where you find out what you actually understand. Don't copy the AI.",
        prompts: [
          "Don't write it for me. Quiz me: ask me to explain tokens and next-word prediction in my own words, then tell me what I got right and wrong.",
          "Here's my explanation: [paste]. Check it for factual mistakes and anything misleading, in a list.",
        ],
        checklist: ["It's in my own words", "I used one example from real text", "I fixed anything the checker flagged as wrong"],
      },
      {
        title: "Training, context, certainty",
        goal: "Write the part explaining training versus using, context windows, and why chatbots sound confident when wrong.",
        why: "These are the ideas that change how people behave: why it forgets, why it was last trained at some date, why you must verify.",
        prompts: [
          "Quiz me on the difference between training and using a model, and on what a context window is, one question at a time.",
          "Check my paragraph for mistakes, especially anything that implies AI looks things up or understands like a person: [paste].",
        ],
        checklist: ["I explained why it sounds sure without implying it knows", "I mentioned that long chats can push things out of memory", "My reader would know what to do differently after reading"],
      },
      {
        title: "Final explainer, checked",
        goal: "Put the explainer together, give it a title, and have the AI check the whole thing for errors.",
        why: "An explainer with a hidden mistake teaches the mistake. A final strict check is how you make it safe to share.",
        prompts: [
          "Act as a strict fact-checker. List any claim in this explainer that is false, misleading or oversimplified, and suggest a fix: [paste].",
          "Does this explainer make sense to someone who [their background]? What would confuse them?",
        ],
        checklist: ["No claim in it is false or overstated", "The person I picked could read it in under three minutes", "I'd be happy to answer their questions about it"],
      },
    ],
    rubric: [
      "The person you wrote it for would understand it.",
      "It's in your words and every claim survived the check.",
      "It explains why chatbots can be confidently wrong.",
    ],
    recap: [
      "Chatbots predict the next piece of text; they don't look things up by default.",
      "Training happened earlier; using is the conversation now.",
      "Confidence in tone says nothing about accuracy.",
    ],
    tryIt: "Send the explainer to the person it's written for and ask what they'd still like to understand.",
    badge: "Chatbot Explainer",
  },
  "models-and-modes": {
    name: "a model chooser for your tasks",
    kind: "project",
    hook: "Leave with a one-page chooser that matches your real tasks to the right size, mode and type of model.",
    goals: [
      "Tell when a small model is enough and when you need a big one",
      "Use reasoning, image, audio or local options on purpose",
      "Test your choices on a real task and record the results",
    ],
    brief: [
      "Using the biggest model for everything is slow and costly. Using the smallest for everything gets weak answers. A chooser says which to use when.",
      "You'll list your own tasks, try two settings on each, and note which one you'd pick and why. You'll also decide where reasoning mode, images, voice, open models or an on-device option fit.",
      "Good looks like a short table of your tasks with a pick for each and a one-line reason you tested yourself.",
    ],
    bar: [
      { label: "Weak entry", text: "\"Always use the smartest model.\"" },
      { label: "Strong entry", text: "\"Quick rewrites: small model, answers in seconds. Comparing two job offers with many numbers: reasoning mode.\"" },
    ],
    stages: [
      {
        title: "My tasks",
        goal: "List five real tasks, each with how much it matters and how fast you need it.",
        why: "The right model depends on stakes and speed. Writing both down is how you avoid defaulting to the same one.",
        prompts: [
          "Help me sort these tasks by difficulty, risk of error and how much speed matters: [list].",
          "Ask me questions about how I use AI, then propose a list of five different tasks.",
        ],
        checklist: ["All five are real tasks", "Each has a stakes level (low or high)", "I included a task involving something other than text"],
        placeholder: "1. Quick rewrite of a text message (low stakes, fast).",
      },
      {
        title: "Big vs small, reasoning or not",
        goal: "Run two of your tasks on a small and a big model (or reasoning on and off) and record which was better.",
        why: "Reasoning models take longer and are better at multi-step problems. For simple writing the extra time often buys nothing.",
        prompts: [
          "Explain in plain words what a reasoning mode does differently from a regular one, and when it's worth the wait.",
          "Here are the two answers I got: [paste]. Which is better for what I need, and why?",
        ],
        checklist: ["I compared real outputs, not reputations", "I noted time as well as quality", "My pick for each task has a reason"],
      },
      {
        title: "Images, audio, open, local",
        goal: "Decide where image, audio or video input fits, and whether an open model or an on-device one would suit any of your tasks.",
        why: "Open and on-device models matter when privacy, cost or offline use do. Not every task needs them, so say which don't.",
        prompts: [
          "What is the difference between open and closed models for a normal user, and what do I give up by running one on my own device?",
          "Which of my tasks would benefit from sharing a photo or voice, and which should stay on my device for privacy? [list].",
        ],
        checklist: ["I mentioned at least one trade-off (speed, quality, privacy or cost)", "I decided at least one task where I will NOT use a fancy option", "I know where my data goes in each option"],
      },
      {
        title: "My one-page chooser",
        goal: "Make your final table: task, model or mode, and why, plus one 'when to switch' note.",
        why: "A chooser you can scan in seconds gets used. The 'when to switch' note covers the day your first pick isn't good enough.",
        prompts: [
          "Format my picks as a table with columns: task, pick, reason, switch if. Don't change my choices: [paste].",
          "What's missing from this chooser that a typical week might need?",
        ],
        checklist: ["Every row is backed by something I tested", "A friend could use it without help", "It fits on one page"],
      },
    ],
    rubric: [
      "Each choice comes from testing, not reputation.",
      "It says when the cheaper option is enough.",
      "It covers privacy as well as quality.",
    ],
    recap: [
      "Bigger isn't always better; match the model to the stakes.",
      "Reasoning modes trade time for care on multi-step problems.",
      "Open and local options are about control, privacy and cost.",
    ],
    tryIt: "Use your chooser for a week and mark any row you'd change.",
    badge: "Model Matchmaker",
  },
  "how-machines-learn": {
    name: "a plain-language guide to how AI learns",
    kind: "project",
    hook: "Leave with a short guide, in your own words, on how machines learn from examples, feedback and people, and where bias creeps in.",
    goals: [
      "Explain learning from examples with something you've seen yourself",
      "Describe fine-tuning and human feedback without jargon",
      "Spot one real place bias could enter a system",
    ],
    brief: [
      "Machines learn from examples, not rules someone typed in. Once you see that, a lot of AI behaviour, good and bad, starts to make sense.",
      "You'll write a short guide for a specific person using your own example, like a spam filter, a photo app or a recommendation feed. You'll cover learning from examples, fine-tuning, feedback from people and where bias sneaks in, and the AI will check you for errors.",
      "Good looks like an explanation with one concrete example you could draw on a napkin, and one honest example of bias.",
    ],
    bar: [
      { label: "Weak line", text: "\"AI learns like a person does.\"" },
      { label: "Strong line", text: "\"Show it thousands of emails labeled spam or not spam, and it finds patterns. If the examples are mostly one kind of email, it will be bad at the rest.\"" },
    ],
    stages: [
      {
        title: "My example and my reader",
        goal: "Choose one everyday system (spam filter, photo tagging, movie suggestions) and the person you're explaining it to.",
        why: "One concrete example carries every idea in the guide. Pick one you've actually noticed misbehaving.",
        prompts: [
          "Ask me about the apps I use and suggest the best everyday example to explain machine learning to [my reader].",
          "How does [my example] learn from examples? Keep it to five plain sentences.",
        ],
        checklist: ["I've seen this system act oddly myself", "My reader will recognise it", "I can explain it without technical words"],
        placeholder: "Example: the photo app that groups pictures of my dog. Reader: my sister.",
      },
      {
        title: "Examples and fine-tuning",
        goal: "Write how it learns from examples, then how a general model gets fine-tuned for a specific job.",
        why: "Fine-tuning is just more focused examples on top of broad learning. A comparison makes it stick.",
        prompts: [
          "Quiz me on how learning from labelled examples works, then on what fine-tuning adds. Tell me what I got wrong.",
          "Give me one everyday comparison for fine-tuning (like training a new employee) and tell me where the comparison breaks down.",
        ],
        checklist: ["I used the example from stage 1", "I said what the examples are and who made the labels", "I fixed any mistake the checker flagged"],
      },
      {
        title: "Feedback from people",
        goal: "Explain how human feedback (thumbs up, rankings) changes what a chatbot says.",
        why: "People shape the style and safety of the model. It also means it can learn to please you rather than tell the truth.",
        prompts: [
          "Here's my paragraph on how human feedback shapes a chatbot: [paste]. Check it for errors and say what's oversimplified.",
          "Why might a model trained on human approval become too agreeable? Give a simple example.",
        ],
        checklist: ["I explained who gives the feedback and why it matters", "I mentioned the risk of pleasing rather than being accurate", "No false claim about 'real understanding'"],
      },
      {
        title: "Where bias sneaks in",
        goal: "Describe one realistic way bias could enter your example and what you'd do about it.",
        why: "Bias usually comes from missing or skewed examples, not from bad intent. Naming the source is the first step to fixing it.",
        prompts: [
          "In [my example], what kinds of data could be missing or skewed, and who would that hurt? Give three specific cases.",
          "Check my final guide for mistakes and unfair generalisations: [paste].",
        ],
        checklist: ["My bias example is specific, not a slogan", "I suggested at least one fix (more varied examples, checking results)", "The whole guide hangs together as one explanation"],
      },
    ],
    rubric: [
      "Your reader could repeat the main idea back to you.",
      "One real example runs through the whole guide.",
      "It treats bias as a data problem you can look for.",
    ],
    recap: [
      "Models learn patterns from examples, so the examples matter most.",
      "Fine-tuning and human feedback shape behaviour after the first training.",
      "Bias often enters through who and what is missing from the data.",
    ],
    tryIt: "Look for a recommendation or filter that gets you wrong this week and work out what examples it may have learned from.",
    badge: "Learning Explainer",
  },
  "what-s-new-in-ai": {
    name: "your personal AI news briefing",
    kind: "project",
    hook: "Leave with a one-page briefing on this month's AI releases: what changed for you, what to try, and what's hype.",
    goals: [
      "Pick the releases that actually matter to you",
      "Try one new feature on a real task",
      "Sort claims into real, partly real and hype",
    ],
    brief: [
      "New AI features arrive weekly and most don't matter to you. A briefing is how you cut through: three items, one real trial, and an honest hype score.",
      "You'll gather this month's releases, say what changed for your own tasks, try one thing, and rate the claims. Every date and capability gets checked against the company's own page, not a headline.",
      "Good looks like a one-page note you could send to a friend who asks 'what should I actually try?'.",
    ],
    bar: [
      { label: "Weak entry", text: "\"New model released, it's amazing.\"" },
      { label: "Strong entry", text: "\"Voice mode now handles interruptions. I tried it while cooking: good for timers, weak on exact recipe amounts.\"" },
    ],
    stages: [
      {
        title: "This month's releases",
        goal: "List three releases or updates from the past month, each with a source link and a one-line description.",
        why: "Linking the company's own announcement keeps you away from hype and misquotes.",
        prompts: [
          "Search the web for the most significant AI product updates in the past month for everyday users. Give me five, each with a link to the official announcement.",
          "Which of these are for developers only and which would a normal person notice?",
        ],
        checklist: ["Each item has an official link I opened", "The dates are within the last month", "I dropped items that only matter to developers"],
        placeholder: "1. Voice mode update (official blog, link).",
      },
      {
        title: "What changed for me",
        goal: "For each release, write whether it changes anything about your own tasks, and how.",
        why: "Most news doesn't affect you. Saying 'no change' is a useful answer too.",
        prompts: [
          "My main uses of AI are [list]. For each of these releases, tell me if it would change how I do anything, and be honest if not: [paste].",
          "What would be the smallest test of this feature on my real work?",
        ],
        checklist: ["I tied each item to a real task of mine", "At least one says 'no change for me'", "I chose one thing to try"],
      },
      {
        title: "Try it now",
        goal: "Try one new feature on a real task and write down what happened, good and bad.",
        why: "A claim you've tried is worth ten you've read. Record what failed so you can compare next month.",
        prompts: [
          "Help me test [feature] on this real task: [task]. Suggest what I should watch for.",
          "Here's what happened: [notes]. What would you conclude?",
        ],
        checklist: ["I tried it on something I needed", "I wrote one clear failure or limit", "I'd know whether to keep using it"],
      },
      {
        title: "Hype or real",
        goal: "Rate each claim: real, partly real, or hype, with one reason each, and finish the briefing.",
        why: "Launch posts promise a lot. Comparing the promise with what you saw is the skill that lasts past any single release.",
        prompts: [
          "Compare each company claim with my test results and rate it: real, partly real, or hype. Explain briefly: [paste].",
          "Turn my notes into a one-page briefing: releases, what changed for me, what I tried, hype rating. Keep my wording.",
        ],
        checklist: ["Each rating matches what I actually saw", "It's short enough to read in two minutes", "A friend could act on it today"],
      },
    ],
    rubric: [
      "Every release has an official source.",
      "It says what you tried and what you saw.",
      "A friend can skim it in two minutes and know what to do.",
    ],
    recap: [
      "Most releases don't change your week; find the ones that do.",
      "Try one thing yourself before believing a claim.",
      "Check dates and capabilities against the official page.",
    ],
    tryIt: "Set a monthly reminder to redo this briefing in 15 minutes.",
    badge: "AI News Filter",
  },
};
