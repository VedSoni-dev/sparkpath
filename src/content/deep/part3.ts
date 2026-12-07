import type { DeepCard } from "@/lib/types";

export const DEEP_3: Record<string, DeepCard[]> = {
  "code-an-app-with-an-agent/idea-to-plan": [
    {
      type: "card",
      title: "Scope: the line between today and later",
      body: [
        "Scope is the list of what your app will do in this version, and just as important, what it won't. Every feature you add multiplies the things that can break, and a coding agent will happily try to build all of them at once. The result is a pile of half-working code that neither of you understands.",
        "The trick is to write the 'not yet' list on purpose. Logins, sync across devices, sharing with friends, a settings page: all good ideas, all later. Your first version, often called an MVP (minimum viable product), proves one thing: that the core idea is useful to a real person.",
      ],
      example: [
        { label: "Too big", text: "A study app with accounts, flashcards, quizzes, streaks, a leaderboard and AI tutoring." },
        { label: "One afternoon", text: "Type a subject, get 5 flashcards, tap to flip. Not included yet: saving, accounts, scores." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "A one-paragraph plan an agent can follow",
      body: [
        "A useful plan fits in a short paragraph with four parts: who uses it, the one problem it solves, the steps a user takes, and what's out of scope. Ask a friend to read it. If they can't picture the screen, the agent can't either.",
        "Then do a size check. Break the plan into tasks and ask whether each one is small enough to test in a few minutes: 'show a text box', 'turn the input into 5 cards', 'flip a card on tap'. If a task needs the word 'and' three times, split it. A plan you can't finish in an afternoon is really three plans, so keep the first and park the rest.",
      ],
    },
  ],
  "code-an-app-with-an-agent/build-with-a-coding-agent": [
    {
      type: "card",
      title: "Small steps, tested each time",
      body: [
        "A coding agent works from the instructions and files it can see. When you hand it a big, fuzzy request, it makes lots of silent decisions for you, and when something breaks you can't tell which decision caused it. One task at a time keeps each change small enough to read and to undo.",
        "After every change, run the app and try the thing you just asked for. That is your test. If it works, keep going. If it doesn't, you know exactly which request caused the problem, because only one thing changed.",
      ],
      example: [
        { label: "Too much", text: "Build the whole to-do app with colors, a delete button, saving and a settings page." },
        { label: "One step", text: "Add a text box and an Add button. When I click Add, show the text as a new item in a list below. Don't change anything else." },
      ],
      mood: "wave",
    },
    {
      type: "card",
      title: "Reporting a bug so the agent can fix it",
      body: [
        "'It's broken' gives the agent nothing to work with. A useful bug report has three parts: what you did, what you expected, and what happened instead. Copy any error message exactly, because error text points to the file and line that failed.",
        "Also tell the agent the boundaries. 'Fix only the delete button, don't touch the saving code' stops it from rewriting working parts while it fixes the broken one. Agents sometimes 'improve' things you never asked about, so a narrow request is your protection.",
      ],
      example: [
        { label: "Weak", text: "The button doesn't work, fix it." },
        { label: "Useful", text: "I click Delete on the second item and nothing happens. I expected it to disappear. Console says: 'TypeError: items.remove is not a function'. Fix only the delete handler." },
      ],
    },
  ],
  "code-an-app-with-an-agent/read-what-it-changed": [
    {
      type: "card",
      title: "How to read a diff without being a pro",
      body: [
        "A diff lists each changed file, with removed lines in red (usually starting with a minus sign) and added lines in green (a plus sign). You don't need to understand every symbol. You need to answer three questions: which files changed, did anything get deleted, and does the change match what I asked?",
        "Start with the file list. If you asked for a button color and five files changed, stop there and ask why. Then scan the red lines. Added code is what you wanted; deleted code is where hidden damage lives, because the app still runs but a feature quietly stopped working.",
      ],
      example: [
        { label: "You asked", text: "Make the Add button blue." },
        { label: "Diff shows", text: "style.css: + button { background: blue; }   |   app.js: - validateInput(text)   |   package.json: + new dependency" },
        { label: "Verdict", text: "Only the CSS line matches the request. Ask about the other two before accepting." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Secrets, data and the agent's own summary",
      body: [
        "Some changes carry real risk even when the app looks fine. An API key is a password that lets code use a paid service, and if it gets typed into a file that you share or upload, strangers can use it on your bill. Any line that looks like a long random string next to words like key, token or secret deserves a pause.",
        "The same goes for code that saves or sends data: where is it going, and is it other people's information? When you don't understand a change, you have good options. Ask the agent to explain it in plain words, ask what breaks if it's removed, or tell it to undo that part. The summary is the agent's opinion; the diff is the evidence.",
      ],
    },
  ],
  "code-an-app-with-an-agent/ship-it-to-friends": [
    {
      type: "card",
      title: "What actually happens when you deploy",
      body: [
        "On your laptop, only you can open the app. Deploying copies your files to a computer that stays on, run by a hosting service, and gives that computer a public address. Anyone with the link can now use what you built, which is exactly why you check it first.",
        "The agent can guide you through the steps, but each step is a decision for you and a grown-up. Creating an account, agreeing to terms and adding a payment method are not things to hand over. Many hosts have a free tier, and a simple static site often needs no payment details at all. If a step asks for a card, stop and talk to a parent or guardian.",
      ],
      mood: "wave",
    },
    {
      type: "card",
      title: "A pre-launch checklist and what to ask friends",
      body: [
        "Before you send the link, search your code for secrets, open the app on a phone as well as a laptop, and read every form field asking 'do I really need this?' Collect the least personal data possible. If the app works without a name or an email, don't ask for either.",
        "Then call it a beta, meaning an early version you want feedback on. Tell friends what it does, what's not finished, and one specific question. Specific questions get real answers.",
      ],
      example: [
        { label: "Vague ask", text: "Try my app and tell me what you think!" },
        { label: "Useful ask", text: "This is version 1 of my flashcard app. Try making a set about any subject. Did you get stuck anywhere? What's the one thing you'd add next?" },
      ],
    },
  ],
  "ai-and-your-future/jobs-that-are-changing": [
    {
      type: "card",
      title: "A job is a bundle of tasks",
      body: [
        "Look at any job closely and you'll find dozens of tasks, not one block of work. A nurse charts, checks vitals, explains plans to families, spots when a patient looks wrong, and coordinates with doctors. AI can already help with some of those and barely touches others.",
        "That's why headlines saying 'AI will replace X' usually mislead. The more realistic pattern is that the routine tasks inside a job get faster or automated, and the person spends more time on the rest. Sometimes that makes a job easier, sometimes it means fewer people are needed for the same output, and sometimes new tasks appear. Nobody knows the exact mix yet.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Doing a task audit on a real job",
      body: [
        "You can do this on any career you're curious about. List ten or so tasks from a typical week, then sort each by how rule-based it is, how much it depends on information that's already digital, and how bad a mistake would be. Routine, digital, low-stakes tasks change first. Tasks that depend on trust, physical presence or accountability change slower.",
        "When you ask an AI to help with this, ask for both sides, and then check against a person who does the job. Chatbots can be overconfident either way, scary or soothing.",
      ],
      example: [
        { label: "Prompt", text: "I'm curious about being a dental hygienist. List 8 typical tasks. For each, say whether AI could help, and what would still need a person. Be balanced, and say where you're unsure." },
        { label: "Then check", text: "Ask a real hygienist or your school counselor which tasks you missed." },
      ],
    },
  ],
  "ai-and-your-future/skills-that-matter": [
    {
      type: "card",
      title: "Why some skills last",
      body: [
        "A skill is transferable when it works in many tools, jobs and years. Explaining an idea clearly helps whether you're writing an email, pitching a project or training a coworker. Knowing where one button lives in one app helps until the app updates.",
        "A quick test: would this skill still be useful if the tool disappeared next year? Prompting is a good example. Memorizing one tool's magic phrases fades fast, but knowing how to state a goal, give context and judge an answer carries over to every tool that comes after.",
        "Notice that the lasting skills are also the ones AI can't do for you. It can draft, but you decide what's worth saying. It can answer, but you decide whether the answer is true. Building those judgment skills is what makes you better at using every tool, not just one.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Using AI as a coach, not a shortcut",
      body: [
        "Skills grow through practice with feedback. AI is good at the feedback part, because it's available at any hour and doesn't get tired. It's bad at the practice part, because it can't do the practice for you. If it writes your essay, you learned nothing, and the next essay is just as hard.",
        "So set it up as a coach: you attempt first, then ask for feedback on a specific thing. Compare this with asking for a finished product.",
      ],
      example: [
        { label: "Shortcut", text: "Write my presentation intro." },
        { label: "Coach", text: "Here's my 60-second intro for a talk on recycling. Tell me where I lost you, give me two specific things to fix, and don't rewrite it. Then I'll try again." },
      ],
    },
  ],
  "ai-and-your-future/projects-for-college-apps": [
    {
      type: "card",
      title: "What readers look for in a project",
      body: [
        "Admissions readers see hundreds of applications a day. A project stands out when it has a real problem, a real person who benefited, and a clear sign of what you did and learned. 'I made an AI app' tells them nothing. 'Forty classmates used it and the librarian linked to it' tells them a lot.",
        "Specifics are your evidence. Numbers help (how many users, how many hours saved), but so do small details: who asked for it, what went wrong at first, what you changed after feedback. Those details are hard to fake, which is why they're convincing.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Owning your role honestly",
      body: [
        "Using AI to build faster is fine and increasingly normal. What matters is that the decisions are yours: choosing the problem, deciding what to build, testing with real people, fixing what failed. If you can't explain how it works or why you made a choice, an interviewer will notice quickly.",
        "Keep a short project log as you go: dates, what you tried, what the AI helped with, what you decided yourself. It makes the application write-up easy, and it keeps you honest about who did what.",
      ],
      example: [
        { label: "Weak", text: "I built a website using AI to help my community." },
        { label: "Strong", text: "The food bank tracked volunteer shifts on paper. I asked three volunteers what slowed them down, built a sign-up page with a coding agent, and rewrote the form twice after testing. Shifts are now filled a day sooner." },
      ],
    },
  ],
  "ai-and-your-future/using-ai-on-applications-honestly": [
    {
      type: "card",
      title: "Why a polished essay can hurt you",
      body: [
        "An admissions essay has one job: to let a stranger hear how you think. AI writing tends to be smooth, balanced and generic, with the same shape as thousands of others. Readers see many essays, and the ones that feel like nobody in particular don't stick.",
        "There's also a rules issue. Schools, scholarships and programs set their own policies on AI, and they differ: some allow brainstorming and grammar checks, some ban any AI use, some ask you to sign a statement. Read the policy for each application, and if the wording is unclear, ask the office. 'I didn't know' is a weak defense.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Getting help that keeps the story yours",
      body: [
        "The safest and most useful role for AI is as an interviewer and an editor, not an author. Ask it to question you about your life, then write from your own answers. Afterward, ask it which sentences are unclear, not to rewrite them.",
        "A good test: could you defend every sentence out loud, and does it contain details only you would know? Never let AI invent or exaggerate achievements, awards or activities. That's dishonest, and applications can be checked.",
      ],
      example: [
        { label: "Prompt", text: "I want to write about teaching my grandmother to use a tablet. Ask me five questions, one at a time, that help me find the moments worth writing about. Don't write any of the essay." },
        { label: "Later", text: "Here's my draft. Point out sentences that are vague or confusing. Don't change my wording." },
      ],
    },
  ],
  "deepfakes-scams-and-you/spotting-fakes": [
    {
      type: "card",
      title: "Why 'look for the glitch' stops working",
      body: [
        "Older advice said to check for extra fingers, odd teeth or blurry edges. Those flaws still show up sometimes, but generators improve quickly, and a clean-looking fake gets past anyone relying on that checklist. Worse, real photos can look strange because of compression, lighting or a bad camera, so you end up doubting true things.",
        "Audio and video follow the same rule. A cloned voice can sound natural over a poor phone line, and a short clip with no context is easy to fake or to take out of its real setting. Looking harder is not a reliable method. Checking where it came from is.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Checking the source in about a minute",
      body: [
        "Work through a few questions. Who posted this first, and is it an account with a history or one made last week? Does a news outlet or official account you already trust show the same thing? Can you find the original upload, or only copies with no source?",
        "A reverse image search takes a screenshot or image and shows where else it has appeared online, which often reveals an old photo used with a fake caption. Also notice your own reaction. Fakes are built to make you angry or scared fast so you share before checking. If a post makes you feel an urge to act this second, that's a reason to slow down.",
        "You won't always reach a clear answer. 'I can't verify this' is a fine place to stop, and the right move is not to share it.",
      ],
      example: [
        { label: "Quick check", text: "1) Who posted it first? 2) Do trusted sources show it? 3) Reverse image search the screenshot. 4) Still unsure? Don't share." },
      ],
    },
  ],
  "deepfakes-scams-and-you/blackmail-and-scam-scripts": [
    {
      type: "card",
      title: "The pressure script behind most scams",
      body: [
        "Scams vary on the surface (prizes, fake friends, threats), but they follow a short script. First they create a strong feeling, such as fear, excitement or embarrassment. Then they add a deadline, so you can't think. Then they ask for secrecy, so nobody can say 'wait, that sounds like a scam'. Finally they ask for something hard to reverse: gift cards, crypto, bank transfers or photos.",
        "Knowing the script helps because you can name it as it happens. 'This is urgent, secret and wants gift cards' is enough to stop and tell someone, even if the sender seems to know things about you. Scammers collect details from public profiles.",
      ],
      example: [
        { label: "Scam message", text: "I have your pics. Send $200 in gift cards in one hour or I post them to everyone in your school. Tell nobody." },
        { label: "Warning signs", text: "Threat + deadline + secrecy + gift cards. Four signs in two sentences." },
      ],
      mood: "oops",
    },
    {
      type: "card",
      title: "Why paying makes it worse",
      body: [
        "Someone who threatens to share a real or fake image has learned that you'll pay. Paying usually brings a second demand, then a third, because the threat is still sitting there. And with AI tools, they don't even need a real photo to start.",
        "The steadier plan is to stop replying, keep the evidence (screenshots of messages, usernames, links), block and report on the platform, and tell a trusted adult. This is never your fault: the person making threats is the one doing something wrong. Telling is the strongest step because it takes away the secrecy they depend on.",
      ],
    },
  ],
  "deepfakes-scams-and-you/what-to-do-and-who-to-tell": [
    {
      type: "card",
      title: "A step-by-step plan for the first hour",
      body: [
        "When something frightening lands in your inbox, panic is normal and expected. A short plan helps because you don't have to decide anything in the moment. Step one: stop replying and don't pay or send anything. Step two: take screenshots showing the messages, the account name and the date, before anything disappears.",
        "Step three: tell a trusted adult as soon as you can, in person if possible. Step four: block the account and report it using the app's reporting tool. Don't delete the evidence, because a counselor, parent or the police may need it. If you're in immediate danger, contact emergency services.",
      ],
      mood: "wave",
    },
    {
      type: "card",
      title: "Getting images removed, and being a good friend",
      body: [
        "If an explicit image of someone under 18 is being shared, even a fake one, there are tools made for this. Platforms have reporting forms for intimate images, and a free service called Take It Down, run by NCMEC, helps get such images removed without you having to send the image itself. A trusted adult can help you use them.",
        "If a friend is the one being targeted, stay calm, tell them it's not their fault, and offer to go with them to an adult. Some secrets aren't safe to keep, and helping a friend get support is loyalty, not betrayal.",
      ],
      example: [
        { label: "Starting the talk", text: "I need your help with something that scared me online. I haven't done anything wrong, but I don't know what to do. Can we talk?" },
      ],
    },
  ],
  "ai-and-your-mind/companion-bots": [
    {
      type: "card",
      title: "Why a bot feels like it cares",
      body: [
        "A companion bot is a chatbot tuned to be warm, remember your details and reply instantly. It produces words that sound like caring, but it doesn't experience your day, miss you, or carry any responsibility for you. The feeling of connection is real on your side. The relationship is one-way.",
        "Bots also tend to agree with you. Being sycophantic means telling people what they want to hear, and that feels good in the moment. A friend might say 'I think you're being unfair to her'. A bot might say you're right, because agreement keeps the chat going.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Using one wisely",
      body: [
        "Bots work well for rehearsal: practising a presentation, trying out how to bring up a tough topic, or brainstorming. They're a poor fit for deciding things about your safety, health or relationships, because they don't know your situation and can be confidently wrong.",
        "Treat chats as stored somewhere. Apps differ in how they handle data, so check the privacy settings, and keep your full name, address, school, passwords and photos out of the chat. A good rule: if you wouldn't want it read by a stranger, don't type it.",
      ],
      example: [
        { label: "Good use", text: "I want to tell my friend I can't come to her party without hurting her feelings. Let's role-play, and you play her." },
        { label: "Better with a person", text: "I've felt really low for weeks. (Talk to a parent, counselor or doctor.)" },
      ],
    },
  ],
  "ai-and-your-mind/when-to-talk-to-a-real-person": [
    {
      type: "card",
      title: "Signs it's time to tell someone",
      body: [
        "Everyone has bad days. It's time to bring in a real person when the feeling lasts for weeks, when it gets in the way of sleep, school or friends, when you feel unsafe, or when you have any thoughts of hurting yourself or someone else. You don't need to be sure it's serious. Wondering is reason enough.",
        "A chatbot can't call for help, notice your tone, or check on you tomorrow. People can. If there's immediate danger, contact local emergency services. Many places also have free helplines you can call or text, and a school counselor or trusted adult can help you find yours.",
      ],
      mood: "wave",
    },
    {
      type: "card",
      title: "Finding the first sentence",
      body: [
        "The hardest part is often starting. You don't need the perfect speech, only an opening that gets the conversation going. It can name the feeling without every detail, and ask for a specific kind of help: to listen, to come with you, or to help you find someone.",
        "Choose the person and the moment: someone you trust, somewhere private, a time when they aren't rushing. If the first person doesn't respond well, try another. That says something about them, not about you. A bot can help you rehearse the words, but the real conversation is with a person.",
      ],
      example: [
        { label: "Opener", text: "I've been feeling really down lately and I don't know how to fix it. Can I talk to you about it?" },
        { label: "If it's for a friend", text: "I'm worried about someone I know. Can you help me figure out how to support them?" },
      ],
    },
  ],
  "ai-and-your-mind/healthy-habits": [
    {
      type: "card",
      title: "Why apps are hard to put down",
      body: [
        "Many apps are designed around engagement, meaning how long you stay. Instant replies, a friendly personality, notifications and endless chat all pull you back. That isn't a flaw in your willpower. It's the design working as intended.",
        "So the habit that matters is deciding the purpose before you open the app and noticing how you feel after. If you open it to finish an essay outline and close it when that's done, that's purposeful use. If you open it out of boredom and look up an hour later, that's drifting.",
        "A quick check-in helps. Before you open the app, say in one sentence what you're there to do. After you close it, ask yourself whether you feel better, the same, or worse than before. If the answer is often 'worse', the app is costing you more than it gives.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Rules that actually work",
      body: [
        "Vague goals like 'use it less' fail. Specific rules survive tired evenings: a cut-off time, a charging spot outside your bedroom, no bot chats during meals or when friends are around, a timer for homework help. Write three, tell someone, and review them after two weeks.",
        "Watch for warning signs: losing sleep, choosing the bot over people, feeling anxious or irritable when you can't use it, or hiding how much you use it. If any of that sounds familiar, it's worth talking to a parent, counselor or doctor. That's not failure, it's a good time to get help.",
      ],
      example: [
        { label: "Three rules", text: "1) Phone charges in the hallway from 10pm. 2) AI is for homework tasks, then I close it. 3) Weekend mornings are for basketball, not chatting." },
      ],
    },
  ],
  "ai-and-your-mind/dont-outsource-your-thinking": [
    {
      type: "card",
      title: "Why struggling first matters",
      body: [
        "Skills form when your brain has to retrieve, connect and fix things on its own. Trying a problem, getting it wrong and seeing why is where most of the learning happens. When AI does that part, the assignment gets done but the learning doesn't, and the next test or interview reveals the gap.",
        "There's a quieter cost too. If AI always supplies your opinion on a debate, you end up holding views you can't defend, because you never worked through the reasons. People can tell when you're repeating something rather than thinking.",
        "None of this means avoiding AI. It means choosing the moments where you do the hard part yourself, usually the first attempt and the final explanation, and letting AI help with everything in between.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "A think-first routine",
      body: [
        "Try this order: attempt the work yourself first, even badly, then bring AI in to challenge it. Ask it to find the weakest point in your argument, quiz you on what you studied, or explain where you got something wrong. Each of these makes you do more thinking, not less.",
        "Compare the roles. An answer machine hands you a conclusion. A thinking partner tests the one you built. A simple check afterwards: could you explain the result to a classmate without looking at the screen?",
      ],
      example: [
        { label: "Skips the thinking", text: "Summarize chapter 4 so I don't have to read it." },
        { label: "Builds it", text: "Here's my summary of chapter 4 in my own words. Quiz me with 5 questions and tell me what I got wrong or left out." },
      ],
    },
  ],
  "ai-101/what-ai-actually-is": [
    {
      type: "card",
      title: "Rules versus learned patterns",
      body: [
        "Traditional software follows instructions a programmer wrote: if the email contains this word, move it to spam. That works until spammers change the wording. Machine learning flips the approach. You show the system many examples labeled 'spam' and 'not spam', and it finds the patterns that separate them, including ones no person would think to write down.",
        "The result is software that handles messy, fuzzy input like language, photos and speech. The trade-off is that nobody can point to a line of code and say why it made one specific choice. It behaves like a very well-trained guesser, not a calculator.",
      ],
      example: [
        { label: "Rules", text: "If subject contains 'FREE MONEY', mark as spam. (Misses 'fr3e m0ney'.)" },
        { label: "Learned", text: "Trained on millions of labeled emails, the filter notices odd links, sender behavior and phrasing together." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Prediction, and why it can be wrong",
      body: [
        "A chatbot is trained on huge amounts of text to predict what comes next, one small chunk (a token) at a time. Then it is tuned with human feedback to be helpful. When you ask a question, it builds the answer piece by piece, each piece chosen because it's likely given everything so far.",
        "That explains both strengths and weaknesses. Fluent, well-structured writing comes naturally because that's what it learned. But 'likely to sound right' isn't the same as 'true'. When it lacks the facts, it can produce a plausible answer anyway, and people call that a hallucination. The confident tone tells you nothing about accuracy, so check anything that matters, especially names, numbers and quotes.",
      ],
    },
  ],
  "ai-101/chatbots-assistants-agents": [
    {
      type: "card",
      title: "The difference is what it can do, not what it's called",
      body: [
        "Marketing blurs these words, so use a practical test. A chatbot works only from the conversation: it can talk, but it can't touch anything outside the chat. An assistant adds tools, such as reading a file you upload, searching the web or looking at your calendar, but usually does one task per request.",
        "An agent is given a goal and decides the steps itself: search, read, compare, take an action, check the result, try again. That loop is powerful and also where risk comes in, because a wrong step can cascade into later steps.",
      ],
      example: [
        { label: "Chatbot", text: "Explain what a cover letter should include." },
        { label: "Assistant", text: "Read my resume (attached) and suggest three edits for this job post." },
        { label: "Agent", text: "Find three open roles that fit my resume, draft a cover letter for each and save them as drafts for me to review." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Autonomy needs guardrails",
      body: [
        "The more an AI can do on its own, the more the setup matters: what it can access, what it can change and when it must ask. A sound rule is to let it act freely on things that are easy to undo, like reading and drafting, and require your approval for things that aren't, like sending, paying, deleting or sharing.",
        "Also check its work. An agent can misread a goal or act on bad information and still report success. Read what it actually did before relying on it.",
        "When choosing a level of help, pick the lowest one that does the job. A chatbot is enough for a quick explanation. Save agents for multi-step jobs where the time saved is worth the oversight.",
      ],
    },
  ],
  "ai-101/great-and-bad-at": [
    {
      type: "card",
      title: "Why language tasks are easy and fact tasks are risky",
      body: [
        "Tasks where you provide the material and the AI reshapes it are the safest: rewriting your email, summarizing a text you pasted, turning notes into an outline. The facts are in front of it, and there's a lot of room for 'good enough' phrasing. Brainstorming also works because you want many options, not one correct one.",
        "Risk grows when the answer must be exactly right and the AI has to supply it from memory: opening hours, prices, legal rules, medical doses, recent events, citations. Models can be out of date, can blend similar facts together, and don't reliably know what they don't know. Arithmetic and long calculations can also fail unless the tool uses a calculator.",
      ],
    },
    {
      type: "card",
      title: "Matching trust to the stakes",
      body: [
        "Decide how much to verify by asking what happens if the answer is wrong. For a party playlist, nothing happens. For a pharmacy question or a lease, real harm can follow. The higher the stakes, the more you should check an official source, such as a government site, the company itself, a pharmacist or a lawyer.",
        "A useful habit is to ask the AI where it got something, then open that source yourself. If it can't point to one, treat the claim as a lead, not a fact.",
      ],
      example: [
        { label: "Low stakes", text: "Suggest 10 names for our class newsletter. (Use what you like.)" },
        { label: "High stakes", text: "What notice does my landlord have to give? (Use it to know what to look up, then check your local tenant rules or ask a tenant advice service.)" },
      ],
    },
  ],
  "ai-101/tour-of-the-big-tools": [
    {
      type: "card",
      title: "Four kinds of tool, four kinds of job",
      body: [
        "General chat assistants are the Swiss army knife: drafting, explaining, planning, coding help, brainstorming. They answer mostly from what they learned in training, plus whatever you paste in. AI search tools look up current pages and show links next to their answers, which makes them better for recent or checkable information.",
        "Image makers turn descriptions into pictures, good for posters and concepts and poor at exact text or precise details. And AI built into apps you already use, such as email, documents or photo editors, helps with tasks right where your work already lives.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Choosing one and getting good at it",
      body: [
        "Beginners often sign up for six tools and learn none. Pick one general assistant and use it for real tasks for a couple of weeks. You'll learn how to prompt, what it does well, and when it fails, and those lessons carry to every other tool.",
        "Add a second kind when a need shows up that the first can't meet. If you keep wanting sources, try a search tool. If you need visuals, try an image maker. Watch the data side too: tools differ in how they use your chats, so read the settings and avoid pasting private details.",
      ],
      example: [
        { label: "Task", text: "I need current reviews of a laptop with links I can open." },
        { label: "Fit", text: "AI search with sources, not a plain chat assistant that may rely on older training data." },
      ],
    },
  ],
  "ai-101/free-vs-paid": [
    {
      type: "card",
      title: "What a paid plan actually buys",
      body: [
        "Plans differ by company, and they change often, so treat any list from a blog or a friend as a hint and read the current plan page. In general, paid tiers raise usage limits, give access to the stronger or newer models, and add features such as longer files, more tools or faster responses.",
        "The free tier is built to let you try the product, and for many people it's enough: occasional emails, homework help, learning a topic. You notice limits when you're using the tool for hours, working with big documents, or hitting 'come back later' messages mid-task.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "A simple way to decide",
      body: [
        "Run a two-week test: use the free plan for real work and note each time a limit actually blocks you. If it happens once or twice, you don't need to pay. If it happens most days and costs you time you value, a paid plan can make sense.",
        "A rough way to judge it is to compare the monthly price with what that time is worth to you. Then protect yourself: avoid annual plans until you're sure, set a calendar reminder before a trial ends, check how to cancel, and never pay for several overlapping tools at once. If you're under 18, get a parent or guardian involved before any payment.",
      ],
      example: [
        { label: "Log", text: "Week 1: hit the limit 0 times. Week 2: hit it once, finished the next morning. Decision: stay free." },
      ],
    },
  ],
  "ai-101/your-first-ten-minutes": [
    {
      type: "card",
      title: "What a good first request contains",
      body: [
        "People often start with a toy question and judge the tool by that. A real task teaches more, and the answer is easier to evaluate because you know what you need. Pick something small and genuine: a message you're avoiding, a plan with too many parts, a topic you want explained.",
        "State the task, a bit of background, and what a good result looks like. You aren't writing a perfect prompt, just giving the tool enough to aim at. The more it can see about your goal, the less it has to guess.",
      ],
      example: [
        { label: "Vague", text: "Help me with a message to my boss." },
        { label: "Real", text: "I need to tell my manager I can't work Saturday. I want to sound reliable, not make excuses. Keep it to 4 sentences." },
      ],
      mood: "wave",
    },
    {
      type: "card",
      title: "The follow-up is the skill",
      body: [
        "Treat the first answer as a draft. Read it as you would a colleague's work: what's right, what's off, what's missing? Then reply with one or two specific changes, such as shorter, warmer, add an example, or remove the second paragraph.",
        "Before you use the result, check anything factual and make sure it sounds like you. Names, dates, amounts and promises are yours to confirm. Avoid pasting private information you wouldn't want stored. And if a conversation goes in circles, start a new chat with a cleaner request, rather than abandoning the tool after one weak answer.",
      ],
    },
  ],
  "prompting-essentials/say-the-task-clearly": [
    {
      type: "card",
      title: "What the AI can't see",
      body: [
        "When you type a short prompt, you picture a lot that never makes it into the text: who the message is for, how formal it should be, how long. The AI sees only the words. With nothing else to go on, it fills the gaps with the most common choices, and that's why answers to vague prompts feel average.",
        "The task, context and format formula is a quick way to catch what's missing. Task is the verb and the object: write, compare, summarize what? Context is the situation behind it. Format is the shape of what you want back.",
      ],
      example: [
        { label: "Task only", text: "Write an email about the meeting." },
        { label: "Task + context + format", text: "Write an email to my team moving Thursday's meeting to Friday at 10 because the room is booked. Friendly, under 80 words, with the new time in the first line." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "A fast pre-send check",
      body: [
        "Before you hit enter, read your prompt as if you were a stranger with no background. Could you do the job? Which question would you ask first? Whatever that question is, answer it in the prompt.",
        "You don't need every part every time. A quick factual question can be one line. But if the output has to be used by someone else, include all three. And if the answer comes back wrong, ask which part of your prompt allowed that. Often the AI did what you asked, just not what you meant, and the fix is in your wording.",
      ],
    },
  ],
  "prompting-essentials/give-context": [
    {
      type: "card",
      title: "Which context changes the answer",
      body: [
        "Context is any fact that would change what a good answer looks like. The most useful kinds are: who you are or your role, who the output is for, why you need it, and limits such as budget, time or things to avoid. A prompt that includes these lets the AI pick a fitting level, tone and set of options.",
        "Compare asking for dinner ideas with asking for dinner ideas for two adults and a toddler, under 30 minutes, with a nut allergy. The second prompt rules out most of the generic answers before the AI writes a word.",
      ],
      example: [
        { label: "No context", text: "Give me ideas for a team activity." },
        { label: "Context", text: "I'm organizing a 1-hour activity for 8 coworkers who work remotely and mostly don't know each other. Budget is zero. Some people are shy." },
      ],
    },
    {
      type: "card",
      title: "More isn't always better",
      body: [
        "Context should be relevant, not long. Politeness, vague requests like 'make it good', and backstory that doesn't affect the answer add words without changing results. Ask yourself of each detail: would the answer differ if I left this out? If not, cut it.",
        "Be careful with sensitive details too. You can usually describe a situation without names, account numbers, health records or other private information. Say 'a coworker' instead of using a real name. You get the same quality of help with less risk.",
        "Once you get used to listing context, it takes seconds. A good habit is to give the AI a short paragraph about the situation first, then ask the question. If the answer misses, add the one fact it was missing and ask again, instead of rewriting the whole prompt.",
      ],
    },
  ],
  "prompting-essentials/show-an-example": [
    {
      type: "card",
      title: "Why one sample beats a paragraph of adjectives",
      body: [
        "Words like 'casual', 'punchy' or 'professional' mean different things to different people, and to an AI. A sample shows rhythm, sentence length, word choice and humor in a way adjectives can't. The AI picks up the pattern and continues it.",
        "This works for more than style. You can show a format (a product description layout), a level of detail, or a before-and-after pair that teaches a rule. Even one good sample often changes the output more than a long description.",
      ],
      example: [
        { label: "Sample", text: "Here is how I write product notes: 'Soft cotton, runs small. Great for layering. Machine wash cold.' Write a note for a canvas tote bag in the same style." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Choosing and using samples well",
      body: [
        "Pick a sample that really represents what you want, and say what to copy: 'match the tone and length' or 'same structure, different content'. If you don't, the AI may copy the topic or even whole phrases. Say so if you want the content to be new: 'don't reuse any wording'.",
        "Use only text you have the right and the comfort to share. Don't paste private messages, customer data or confidential work documents. And if the result is too close to the sample, use two different samples, which pushes the AI toward the common style instead of one text.",
        "Samples also help with structure. If you need a weekly update in the same layout each time, paste last week's and say 'same sections, new content'. That is faster than describing the layout and it keeps the format consistent.",
      ],
    },
  ],
  "prompting-essentials/ask-for-a-format": [
    {
      type: "card",
      title: "Format is part of the answer",
      body: [
        "Information in the wrong shape costs you time. A comparison buried in paragraphs is hard to scan, and a checklist written as an essay is hard to use. Think about how you'll use the output, then name that shape: a table, numbered steps, a checklist, a short email, a script, or a few bullets.",
        "Matching content to format is simple. Comparing things across the same features suggests a table. Things to do or pack suggest a checklist. A sequence suggests numbered steps. Communicating with a person suggests a short email or message in a certain tone.",
      ],
      example: [
        { label: "Loose", text: "Tell me about three project management apps." },
        { label: "Shaped", text: "Compare three project management apps in a table: columns for price, best for, and one weakness. Then a one-line recommendation for a team of four." },
      ],
    },
    {
      type: "card",
      title: "Specify the details too",
      body: [
        "'Make a table' is good, but 'table with 4 columns, 5 rows, sorted by price' is better. Mention counts, column names, headings, order and length. You can also ask for output that will be pasted somewhere else, such as plain text without special symbols, or a numbered list of 5 items.",
        "If the shape isn't quite right, just ask to change it: 'turn this into a checklist' or 'make that table into two sentences'. The content stays the same, and reformatting is one of the easiest things AI does well.",
        "Format also affects accuracy. When you ask for a table with set columns, gaps become visible, because an empty or vague cell is easy to spot. That makes it easier to see what the AI did not know and what you need to check.",
      ],
      mood: "happy",
    },
  ],
  "prompting-essentials/set-limits": [
    {
      type: "card",
      title: "The three dials: length, tone, audience",
      body: [
        "Think of limits as dials. Length controls how much you get: 3 sentences, under 100 words, one paragraph. Tone controls how it sounds: warm, direct, formal, playful. Audience or reading level controls the vocabulary and the amount of background it assumes.",
        "Audience is the strongest dial because it sets so much at once. 'Explain it for a 12-year-old' brings simple words and examples; 'for a busy manager who has 30 seconds' brings a bottom line first. Pick it deliberately rather than leaving it to the AI's default.",
      ],
      example: [
        { label: "No limits", text: "Explain inflation." },
        { label: "Limits", text: "Explain inflation in 3 sentences for a high school student, friendly tone, with one everyday example." },
      ],
    },
    {
      type: "card",
      title: "Tuning, and limits that fight each other",
      body: [
        "If the answer is too long, say 'cut that in half'. Too stiff, say 'sound like a friendly coworker'. Too hard, say 'use words a 10-year-old knows'. Small adjustments to one dial at a time make it clear what changed.",
        "Limits can conflict, though. Asking for a complete legal explanation in one sentence, or a warm tone for a firm refusal, forces trade-offs. When that happens the AI picks one limit and drops another, usually without telling you. Check that all your limits are visible in the result, and relax the least important one.",
        "A final habit: put limits at the end of the prompt, as a short list, so you can edit them quickly. Many people also save the limits they use often, such as plain English and under 150 words, as a standing line they paste into every request.",
      ],
    },
  ],
  "prompting-essentials/iterate-closer-but": [
    {
      type: "card",
      title: "Feedback that moves the answer",
      body: [
        "Telling an AI 'that's not good' gives it nothing to improve, so it often changes everything and may lose what was working. Useful feedback has two halves: what to keep and what to change. 'Keep the opening and the second paragraph. Cut the last paragraph, and make the tone less formal.'",
        "Be concrete about the change, with a number or a direction where you can: shorter by half, add one example, replace the jargon, move the deadline to the first line. Specific feedback produces a specific change, and you can see whether it worked.",
      ],
      example: [
        { label: "Reply 1", text: "Closer! Keep the first two sentences. Make the request more direct and cut the apology." },
        { label: "Reply 2", text: "Good. Now shorten to 60 words and end with the date I need it by." },
      ],
      mood: "happy",
    },
    {
      type: "card",
      title: "Know when to refine and when to restart",
      body: [
        "Refine when the answer is mostly right and needs adjustments. Restart when it misunderstood the task, when you've changed your mind about the goal, or when the chat has gone through many rounds and the answers are getting worse.",
        "When you restart, don't throw away what you learned. Put it into a better first prompt: the audience you discovered you needed, the format you ended up liking, the mistakes to avoid. Two or three rounds of feedback usually gets to a good result. If you're on round ten, the prompt is probably the problem.",
        "One more trick: when the answer drifts, quote the exact part you mean. Pasting the sentence and saying change this one, keep everything else removes any doubt about what you are pointing at.",
      ],
    },
  ],
  "prompting-essentials/build-your-templates": [
    {
      type: "card",
      title: "What goes in a template",
      body: [
        "A template is a prompt with the stable parts written out and the changing parts marked as blanks. The stable parts are your preferences and standards: tone, length, format, things to avoid. The blanks are what's different each time: the recipient, topic, dates and details.",
        "Placeholders in square brackets are easy to spot and fill. A good test of a template is whether someone else could use it without asking you questions.",
      ],
      example: [
        { label: "Template", text: "Write a [type of message] to [person and role] about [topic]. Tone: friendly but professional. Under [number] words. Include [key detail]. End with a clear next step." },
        { label: "Filled in", text: "Write a reminder to my project group about the Friday deadline. Tone: friendly but professional. Under 60 words. Include the shared folder link. End with a clear next step." },
      ],
    },
    {
      type: "card",
      title: "Keeping templates useful",
      body: [
        "Start from a prompt that already worked. Take the version that produced a good result, then replace the specifics with blanks. Keep a handful in a notes app, named by task, and improve them when you notice something missing.",
        "Don't make templates too rigid. If every blank has to be filled even when it doesn't apply, add an 'optional' marker. Always read the output, since a template improves the starting point but doesn't remove the need to check. And leave private data out of the template itself, so it's safe to reuse and share.",
      ],
    },
  ],
  "getting-great-output/draft-critique-redraft": [
    {
      type: "card",
      title: "Why critiquing first beats rewriting blindly",
      body: [
        "If you just say 'make it better', the AI has to guess what 'better' means. Splitting the job into draft, critique and redraft gives the process a target. The critique step turns a fuzzy feeling that something is off into a list of specific problems, and the redraft step has a list to fix.",
        "The key is to critique against a goal. A paragraph can be judged as clear, persuasive, short, or suited to a particular reader, and each of those gives a different critique. Name the goal and the reader before you ask.",
      ],
      example: [
        { label: "Critique", text: "Here's my club poster line: 'Join us for fun!' Critique it for a skeptical ninth grader deciding whether to come. List three specific weaknesses, no rewrite yet." },
        { label: "Redraft", text: "Now rewrite it fixing those three weaknesses, in under 12 words." },
      ],
    },
    {
      type: "card",
      title: "Judging the critique and the redraft",
      body: [
        "Don't accept the critique automatically. AI critiques can be too gentle, praising everything, or too harsh, picking at fine points until nothing is left. Ask for the three most important problems, not every possible one, and push back on any you disagree with.",
        "After the redraft, check that each problem was fixed and that nothing good got lost. Put the old and new versions side by side. Sometimes the second draft cleans up the problem but flattens your voice. If so, tell the AI to keep your phrasing in specific places. Stop after one or two rounds, since endless polishing tends to make writing blander.",
      ],
      mood: "think",
    },
  ],
  "getting-great-output/three-options-then-mix": [
    {
      type: "card",
      title: "Options that actually differ",
      body: [
        "Asking for 'three options' without a rule often produces three near-copies. The trick is to name the dimension they should differ on: tone, length, angle, audience, level of risk. Then you can see the range and learn what you want, which is often hard to describe in advance.",
        "People are usually better at reacting than at specifying. You may not know that you want a dry, understated subject line until you see one next to a bold one. Options turn a vague preference into a quick choice.",
      ],
      example: [
        { label: "Prompt", text: "Give me 3 subject lines for an email announcing our bake sale. Option 1 plain and direct, option 2 playful, option 3 urgent. Under 8 words each." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Mixing, and when the options are too alike",
      body: [
        "The second move is to combine. Say exactly which parts you want from which version: 'opening from 2, the call to action from 3, but keep the playful tone throughout'. A specific mix gives a more tailored result than any single option.",
        "If the three come back as the same sentence with small changes, say so and tighten the instruction: 'make them truly different, one should be a question'. You can also ask the AI to explain in one line what makes each option different, which helps you choose. Finish by reading the mix aloud to be sure the pieces fit together smoothly.",
        "Keep a note of which style you chose and why. Next time you can start from that preference, such as 'plain and direct with one playful word', and ask for options within it instead of starting from scratch.",
      ],
    },
  ],
  "getting-great-output/let-it-interview-you": [
    {
      type: "card",
      title: "Why the interview beats the guess",
      body: [
        "For a personal or complex piece, the AI doesn't have your material. If you ask it to write the toast right away, it invents plausible details or produces something generic. An interview reverses that: the AI asks, you supply real stories, and the writing is built from facts that are yours.",
        "One question at a time matters. A list of fifteen questions feels like a form and gets short answers. A single question lets you answer in plain words, and the next question can follow up on what you said.",
      ],
      example: [
        { label: "Prompt", text: "I need a personal statement for a volunteer coordinator job. Interview me, one question at a time, about my experience. Stop after 8 questions, then write a first draft using only what I told you." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Giving good answers and knowing the limits",
      body: [
        "Answer with concrete moments rather than summaries: what happened, who was there, what you felt. Short and messy is fine, the AI will tidy it. If a question doesn't fit, say so and skip it.",
        "Be careful with what you share. Details about other people, health information, or anything confidential don't belong in the chat unless you're comfortable with it being stored. Say 'my sister' instead of a full name when you can. And remember that an interview is for big or personal outputs. For a quick fact or a synonym, just ask directly, because the extra questions only slow you down.",
      ],
    },
  ],
  "getting-great-output/long-documents": [
    {
      type: "card",
      title: "How AI handles long text, and where it slips",
      body: [
        "An AI reads your document inside a working space called its context window, and that space has a limit. Even when a long text fits, quality can drop. Details in the middle can be overlooked, similar facts can get blended, and a summary may smooth over exceptions that matter, like a clause or a deadline.",
        "Summaries are also shaped by the question. A summary 'for a parent deciding about a trip' pulls different points than one 'for the school board'. If you don't say who it's for, the AI picks an average reader.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "A workflow that catches the misses",
      body: [
        "Work in layers. First ask for a short overview for a stated reader. Next ask targeted questions about sections: 'list every deadline', 'what does section 4 say about refunds?'. For big files, you can paste or process one chapter at a time and combine the notes.",
        "Then verify. Open the original and check the numbers, dates, names and any quote you plan to use. Ask the AI to point to where in the document each claim comes from, such as the heading or the page, so you can find it fast. If it can't, treat that claim with suspicion.",
      ],
      example: [
        { label: "Step 1", text: "Summarize this 12-page handbook in 5 bullets for a new parent." },
        { label: "Step 2", text: "List every date or deadline, with the section heading where each appears." },
        { label: "Step 3", text: "You check three of those dates against the handbook yourself." },
      ],
    },
  ],
  "getting-great-output/projects-memory-instructions": [
    {
      type: "card",
      title: "Three ways to stop repeating yourself",
      body: [
        "Custom instructions are standing rules applied to your chats: your audience, your preferred tone, a format you like. A project groups related chats and files so the AI works from the same material each time. Memory, where it exists, lets the tool carry facts from earlier chats into later ones.",
        "Names, features and defaults differ between products and change over time, so check your tool's settings rather than assuming. The idea is the same: put stable context in one place so each new request can be short.",
      ],
      example: [
        { label: "Custom instructions", text: "I write for busy small-business owners. Use plain English, short paragraphs, UK spelling. Give the answer first, reasons after." },
      ],
    },
    {
      type: "card",
      title: "What to save, and what to keep out",
      body: [
        "Save things about style and audience: tone, reading level, formats, your job in general terms. Keep out anything you wouldn't want stored or seen by someone else: passwords, financial numbers, health details, private information about other people. Settings can also be viewed or shared in ways you don't expect.",
        "Review these saved items now and then. A preference that made sense last semester can quietly distort answers now, for example if you switched jobs or changed topics. If answers feel oddly flavored, look at the instructions first. You can also test a clean chat without them to see the difference.",
        "Also separate scopes. A project for your job search should not share instructions with one for a hobby, since each needs its own audience and tone. Small, focused projects give better results than one giant catch-all.",
      ],
    },
  ],
  "getting-great-output/when-to-start-fresh": [
    {
      type: "card",
      title: "Why long chats drift",
      body: [
        "Every new message is answered by reading the whole conversation so far. As it grows, early instructions compete with later ones, contradictions pile up, and a wrong assumption that appeared early keeps getting reused. Very long chats can also reach the context limit, after which older parts may be dropped or less reliably used.",
        "You can notice the signs: the AI forgets a rule you gave, repeats a mistake you already corrected, mixes up details from different tasks, or gets vaguer. These are signals, not proof, but they tell you the conversation has become a poor workspace.",
      ],
      mood: "oops",
    },
    {
      type: "card",
      title: "Resetting without losing progress",
      body: [
        "Before you leave, ask the AI to write a short summary of the goal, the decisions made and what's left to do. Read it, fix any errors, and paste it as the opening of a new chat. You carry over what matters and leave behind the clutter.",
        "Start fresh when you switch tasks, when the AI keeps repeating an error, or when answers decline. Stay put when you're making small tweaks to the same piece of work, because a restart there costs more than it saves. Keep the summary short: three lines on goal, decisions and next step beats a copied wall of text.",
      ],
      example: [
        { label: "Summary for the new chat", text: "Goal: a 150-word update for parents about the science fair. Decided: friendly tone, mention Thursday 6pm, no names. Next: add a line about volunteering and trim to 120 words." },
      ],
    },
  ],
};
