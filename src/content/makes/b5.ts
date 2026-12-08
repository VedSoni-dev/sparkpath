import type { Piece } from "@/lib/types";

export const MAKES_B5: Record<string, Piece> = {
  // accessibility-and-ai
  "accessibility-and-ai/reading-help-and-dyslexia-tools": {
    title: "Your reading-help prompt",
    goal: "Write a reusable prompt that turns any hard text into the version you can read comfortably.",
    why: "Reading help is personal. A good prompt names what actually helps you (short sentences, key point first, a glossary) so you never have to explain it twice.",
    prompts: [
      "I find [kind of text, like work emails or articles] hard to read because [what trips me up]. Write a prompt I can paste above any text that rewrites it the way I need.",
      "Here's my reading prompt: [paste]. Add an option so I can ask for a summary first, or bullet points, with one short word.",
      "Rewrite this paragraph using my prompt and tell me which of my rules you used: [paste a paragraph].",
    ],
    checklist: [
      "It names what makes text hard for me, not just 'make it simpler'",
      "It says what format I want first (summary, bullets or short sentences)",
      "I tried it on a real text and kept the meaning intact",
    ],
    placeholder: "Rewrite the text below for me. Put the main point first. Use short sentences. Explain any hard word in brackets. Keep...",
    feeds: 1,
  },
  "accessibility-and-ai/describing-images": {
    title: "An image-description routine",
    goal: "Write how you will ask AI to describe images, and the steps you take to check the answer.",
    why: "A description is only useful if it includes what you need and you know when to doubt it. Naming the purpose and the check is the whole skill.",
    prompts: [
      "I want to use AI to describe [kind of image, like charts, photos or screenshots] for [purpose]. Write a prompt that asks for the details I'd need.",
      "What details do AI image descriptions often get wrong, and how can I check them for [kind of image]?",
    ],
    checklist: [
      "My ask says why I need the description, not just 'describe this'",
      "I wrote one way to check it, and a case where I'd ask a person",
      "I tried it on a real image and fixed what was missing",
    ],
    placeholder: "When I need an image described I'll say what it's for. Then I'll check...\nFor [important image type] I'll ask a person because...",
    feeds: 2,
  },
  "accessibility-and-ai/focus-and-planning-for-adhd": {
    title: "A startable daily plan",
    goal: "Turn one task you keep avoiding into tiny, concrete steps you can actually start today.",
    why: "A plan helps when the first step takes two minutes and feels obvious. Cut anything that sounds like a wall, and keep the list short enough to see at once.",
    prompts: [
      "I keep putting off [task]. I have [time or energy] today. Break it into tiny first steps, each under 10 minutes, with the easiest one first.",
      "Here is my brain dump: [paste]. Turn it into a short ordered list of no more than 6 steps, and tell me what to drop.",
      "Add a break and a reminder to this plan so I don't lose the thread: [paste plan].",
    ],
    checklist: [
      "The first step takes under five minutes and needs no decisions",
      "The list is short enough to read without scrolling",
      "I changed or removed at least one step the AI suggested",
    ],
    placeholder: "1. Put the kettle on and open the file (2 min)\n2. Write three bullet points, no polishing (10 min)\n3. Break, then...",
    feeds: 3,
  },
  "accessibility-and-ai/voice-control": {
    title: "Your voice shortcuts list",
    goal: "Write five things you will do by voice this week, with the exact words you'll say and a backup if it fails.",
    why: "Voice works when you pick tasks where speaking beats typing and plan for misheard words. A short list you can try tonight beats a long list you forget.",
    prompts: [
      "I want to use voice for [tasks, like notes, messages or searching]. Suggest five voice commands that fit my day and tell me how each could go wrong.",
      "Which of these tasks is a bad fit for voice, and why? [paste my list]",
    ],
    checklist: [
      "Each shortcut has the exact words I'll say",
      "Each one has a backup for when it mishears me",
      "I tried at least two today and noted what happened",
    ],
    placeholder: "1. Dictate a note: 'Hey [assistant], note that...'. If it mishears: check the text before sending.\n2. ...",
    feeds: 2,
  },

  // teaching-with-ai
  "teaching-with-ai/lesson-plans-in-minutes": {
    title: "A lesson plan you'd teach",
    goal: "Get a draft plan for a real upcoming lesson, then rewrite it until it sounds like your class.",
    why: "A good plan has one clear aim and honest timing. AI fills the blank page fast, but only you know which activity your students will actually do.",
    prompts: [
      "Draft a [length] lesson for [grade and subject] on [topic]. Include one objective, timed activities, materials, and one question that shows if students got it.",
      "Here is my plan: [paste]. Where is the timing unrealistic for [class size and mood]?",
      "Give me two different warm-up ideas for this lesson that need no materials.",
    ],
    checklist: [
      "There is one objective I could say in a sentence",
      "The timings add up to the real lesson length",
      "I replaced at least one activity with something that fits my students",
    ],
    placeholder: "Objective: Students can...\nMaterials: ...\n0-5 min: ...\n5-20 min: ...\nCheck for understanding: ...",
    feeds: 0,
  },
  "teaching-with-ai/differentiating-for-every-student": {
    title: "Three versions of one task",
    goal: "Adapt one task from your lesson for students who need support, students ready for more, and language learners.",
    why: "Good differentiation keeps the same goal and changes the path. If the harder version asks for a different skill, it's a different lesson, not an extension.",
    prompts: [
      "Here is my task: [paste]. Make a version with more support, one with more challenge, and one for English learners. Keep the learning goal the same.",
      "Check these three versions: do they all aim at the same objective? [paste]",
    ],
    checklist: [
      "All three versions aim at the same objective",
      "The support version still asks students to think, not just copy",
      "I read each version aloud and fixed anything a real student would trip on",
    ],
    placeholder: "Support: sentence starters and an example...\nChallenge: ...\nLanguage support: key words with pictures, shorter text...",
    feeds: 1,
  },
  "teaching-with-ai/rubrics-and-feedback": {
    title: "A student-friendly rubric",
    goal: "Write a four-level rubric for one real assignment, in words a student would use, with a short model comment per level.",
    why: "A rubric is good when a student can see what to do next. Words like 'good' or 'excellent' tell them nothing; describe what the work shows instead.",
    prompts: [
      "Draft a four-level rubric for [assignment] for [grade]. Describe what the work looks like at each level in student-friendly words, not labels.",
      "Write a two-sentence comment for each level that names one strength and one next step. Keep it kind and specific.",
    ],
    checklist: [
      "Each level describes what the work shows, not just 'better' or 'worse'",
      "A student could read it and know their next step",
      "I tested it on one real or imagined piece of work",
    ],
    placeholder: "Level 4: Your claim is clear and every reason has a fact.\nLevel 3: ...\nComment for level 3: You...",
    feeds: 2,
  },
  "teaching-with-ai/quizzes-and-activities": {
    title: "A five-question quiz, checked",
    goal: "Draft a five-question quiz for your lesson and mark which questions you checked yourself for accuracy and fairness.",
    why: "Quiz questions go wrong quietly: two right answers, a trick wording, a wrong fact. Your check is the part the AI cannot do for you.",
    prompts: [
      "Write five quiz questions on [topic] for [grade], mixing recall and thinking. Give the answer and why each wrong option is wrong.",
      "Review these questions for unclear wording, two correct answers, or anything a student could read unfairly: [paste]",
    ],
    checklist: [
      "I checked every answer against a source I trust",
      "No question has two defensible answers",
      "I marked which questions I verified and which I rewrote",
    ],
    placeholder: "Q1 (checked, kept): ...\nQ2 (rewrote, the answer was wrong): ...\nQ3 ...",
    feeds: 3,
  },

  // designing-for-the-ai-era
  "designing-for-the-ai-era/assignments-ai-cant-shortcut": {
    title: "An assignment that shows the thinking",
    goal: "Redesign one real assignment so the process is visible: drafts, an in-class step, a personal example and a short talk-through.",
    why: "AI can write a generic answer, but it can't be in your room or know your students' lives. Good redesign asks for the thinking along the way.",
    prompts: [
      "My assignment is: [paste]. Suggest how to redesign it so students show drafts, a personal connection and a short talk-through, without more marking for me.",
      "Which parts of my redesigned assignment could still be done well by AI alone? [paste]",
    ],
    checklist: [
      "It asks for something AI cannot know, like a class moment or personal example",
      "There is a checkpoint before the final version",
      "The extra marking time is realistic for me",
    ],
    placeholder: "Original task: ...\nNew steps: 1. In-class outline. 2. Draft with a personal example. 3. Two-minute talk-through.",
    feeds: 0,
  },
  "designing-for-the-ai-era/teaching-students-to-use-ai-well": {
    title: "Good use and crossing the line",
    goal: "Write two worked examples for your assignment: one good use of AI and one that crosses the line, with a short rule for each.",
    why: "Students follow examples more than rules. Showing a concrete good case and a concrete bad one answers the questions they won't ask out loud.",
    prompts: [
      "For this assignment: [paste]. Give one example of a student using AI well and one that crosses the line. Explain the difference in two sentences.",
      "Turn those into three short rules a [grade] student would remember.",
    ],
    checklist: [
      "Both examples are about my actual assignment",
      "The line is clear enough that a student could argue it either way less",
      "The rules are short enough to fit on a slide",
    ],
    placeholder: "Good: A student asks AI to quiz them on their draft, then fixes the weak points themselves.\nCrosses the line: ...",
    feeds: 1,
  },
  "designing-for-the-ai-era/detection-myths": {
    title: "Your note on AI detectors",
    goal: "Write a short note on why you won't rely on detectors, and what you'll do instead if you suspect misuse.",
    why: "A fair process starts with a conversation about the work, not a score. Knowing your steps ahead of time protects honest students and keeps you calm.",
    prompts: [
      "Explain in plain words why AI detectors can wrongly flag honest students, in a way I could share with [students, parents or colleagues].",
      "Help me draft three questions I could ask a student to talk through their own work if I'm unsure.",
    ],
    checklist: [
      "It says why a detector score is not proof",
      "It lists what I will do first if I suspect misuse",
      "It protects a student who did nothing wrong",
    ],
    placeholder: "I won't use detector scores as proof because...\nIf I'm unsure, I'll first...\nI'll ask the student to...",
    feeds: 2,
  },
  "designing-for-the-ai-era/classroom-ai-policies": {
    title: "Your one-page class AI policy",
    goal: "Write a one-page policy for your class: what's allowed, what's not, how to cite AI, what happens if broken, and when you'll review it.",
    why: "A policy works when a student can find their answer in ten seconds. Explain the reason behind each rule, so it feels fair instead of random.",
    prompts: [
      "Draft a one-page AI policy for my [grade and subject] class. Allowed: [list]. Not allowed: [list]. Include how to cite AI and what happens if the rules are broken.",
      "Read my policy as a confused student and tell me which sentence you'd misread: [paste]",
    ],
    checklist: [
      "Each rule says why it exists",
      "A student could cite AI use after reading it once",
      "It says when I'll review the policy and how students can raise questions",
    ],
    placeholder: "Allowed: ...\nNot allowed: ...\nHow to cite: 'I used [tool] to... and then I...'\nIf the rules are broken: ...\nReviewed: ...",
    feeds: 3,
  },

  // running-sparkpath-in-class
  "running-sparkpath-in-class/classes-and-join-codes": {
    title: "Your class join message",
    goal: "Write the short message that tells your students how to join your class, with steps in order and who to ask for help.",
    why: "A join message works when it's short and the steps are in the order students do them. If three students are lost, the message was the problem.",
    prompts: [
      "Write a join message for my [grade] class to join Sparkpath. Steps in order: [your steps]. Make it short and friendly, and say who to ask for help.",
      "Read this as a student who has never used the site. What would confuse you? [paste]",
    ],
    checklist: [
      "The steps are numbered in the order students do them",
      "It says exactly who to ask if the code doesn't work",
      "I read it aloud and cut anything students don't need",
    ],
    placeholder: "Hi everyone! To join our class:\n1. Go to...\n2. Enter the code...\nStuck? Ask [name or place].",
    feeds: 0,
  },
  "running-sparkpath-in-class/assigning-paths": {
    title: "A first-month assignment plan",
    goal: "Pick a path for your class and write what students should finish each week and why.",
    why: "A month plan is good when each week has one clear target and a reason students would care about. Too many lessons a week becomes a chore.",
    prompts: [
      "My class is [grade, level, goals]. I have [minutes per week] for this. Suggest a weekly plan for the first month, with one clear target per week and why it matters.",
      "Which week of my plan is most likely to slip, and what's a lighter backup? [paste]",
    ],
    checklist: [
      "Each week has one target a student could check off",
      "The plan fits the real minutes my class has",
      "It says why students are doing it, in words they'd accept",
    ],
    placeholder: "Week 1: Finish lessons 1-3 so everyone has a first win.\nWeek 2: ...\nWhy: ...",
    feeds: 1,
  },
  "running-sparkpath-in-class/reading-the-dashboard": {
    title: "A five-minute weekly dashboard routine",
    goal: "Write the routine you'll do each week to read the dashboard, with an action for each pattern you might see.",
    why: "A dashboard only helps if it changes what you do. Pair every pattern (stuck, skipped, racing ahead) with one small action you can take in class.",
    prompts: [
      "I check my class progress grid once a week. Suggest patterns to look for and one small action for each, for a class of [size and age].",
      "Make this routine fit in five minutes: [paste]",
    ],
    checklist: [
      "Each pattern has one action, not just 'keep an eye on it'",
      "The whole routine fits in five minutes",
      "I picked a fixed day and time to do it",
    ],
    placeholder: "Friday, 5 minutes:\n1. Look for students with no progress this week: send a kind nudge.\n2. Look for a lesson many got stuck on: ...",
    feeds: 2,
  },
  "running-sparkpath-in-class/tutor-and-safety-settings": {
    title: "Your tutor and safety choices",
    goal: "Write down the tutor and safety settings you'll choose, why, and what you'll tell students and families about them.",
    why: "Settings feel less scary when you can explain them. A choice with a reason, plus a plain sentence for families, builds trust before anyone has to ask.",
    prompts: [
      "Help me write a short, plain note for families about the AI tutor and safety settings I've chosen: [list settings]. Be honest about what it can and can't do.",
      "What questions might a worried parent or a curious student ask about these settings?",
    ],
    checklist: [
      "Each setting has a reason I could say aloud",
      "The note for families is honest about limits",
      "It says who to contact with a concern",
    ],
    placeholder: "Settings I chose: ...\nWhy: ...\nWhat I'll tell students: ...\nWhat I'll tell families: ...",
    feeds: 3,
  },

  // parents-guide-to-ai
  "parents-guide-to-ai/talking-to-kids-about-ai": {
    title: "Three questions to start the talk",
    goal: "Write three open questions for your child and a two-sentence explanation of AI that fits their age.",
    why: "A good opener is curious, not a quiz. Listen first, and explain only after you hear what they already think and do.",
    prompts: [
      "My child is [age]. Write three friendly, open questions to ask about how they use or think about AI, and a two-sentence explanation of what AI is at their level.",
      "Which of my questions might sound like I'm checking up on them? Rewrite those. [paste]",
    ],
    checklist: [
      "Each question starts with curiosity, not judgment",
      "My explanation uses words my child already knows",
      "I'll listen before I explain",
    ],
    placeholder: "1. What's the coolest thing you've seen AI do?\n2. ...\nIn one breath: AI is a computer program that...",
    feeds: 0,
  },
  "parents-guide-to-ai/family-controls": {
    title: "Our devices and controls list",
    goal: "List the devices and apps your child uses, the control you'll set on each, and what your child will be told about it.",
    why: "Controls work best when your child knows about them and why. A list also shows gaps: the app you forgot, the setting never turned on.",
    prompts: [
      "My child is [age] and uses [devices and apps]. For each, list the parental controls worth checking and what to say to my child about them.",
      "What am I likely to have missed on this list? [paste]",
    ],
    checklist: [
      "Every device and app my child uses is on it",
      "Each has one control I'll actually set this week",
      "I wrote what my child will hear about each one",
    ],
    placeholder: "Tablet: screen-time limit, content filter. Tell them: 'This keeps bedtime easy.'\nChat app: ...",
    feeds: 1,
  },
  "parents-guide-to-ai/homework-rules-at-home": {
    title: "Our AI homework rules",
    goal: "Write the AI and homework rules for your home: what's fine, what isn't, and what your child says if they used it.",
    why: "Kids stick to rules they understand. Frame AI as a helper that explains, not one that does the work, and make telling you easy, not scary.",
    prompts: [
      "My child is [age]. Write simple home rules for using AI on homework: what's fine, what isn't, and a calm line they can say if they used it.",
      "Give me two examples of good AI help and two examples that cross the line, for [subject].",
    ],
    checklist: [
      "It names at least one thing that's fine and one that isn't",
      "There is a no-trouble way for my child to say they used AI",
      "I could explain every rule in one sentence",
    ],
    placeholder: "Fine: asking AI to explain a step, or quiz me.\nNot fine: copying its answer.\nIf I used it, I say: 'I used AI to...'",
    feeds: 2,
  },
  "parents-guide-to-ai/companion-bots-and-wellbeing": {
    title: "Our plan for chat companions",
    goal: "Write how you'll talk about chat companions, the warning signs you'll watch for, and who to contact if you're worried.",
    why: "Companion bots can feel like friends. A calm plan, made before you need it, helps you respond with care and not alarm.",
    prompts: [
      "My child is [age]. Help me write a short, calm talk about AI chat companions: what they are, what they can't be, and how to tell me if something feels off.",
      "List warning signs that a child is leaning too hard on a chatbot, and what a parent can do first.",
    ],
    checklist: [
      "I wrote what I'll say, in my own words",
      "The warning signs are things I could actually notice",
      "I listed a real person or service to contact if I'm worried",
    ],
    placeholder: "What I'll say: ...\nSigns I'll watch for: ...\nIf I'm worried I'll talk to: ...",
    feeds: 3,
  },

  // vibe-coding-101
  "vibe-coding-101/describe-an-app": {
    title: "A one-screen app spec",
    goal: "Write what your small app does, who it's for, and what it deliberately does not do, in one screen of words.",
    why: "A small app is easier to build when you also say what it won't do. The not-list keeps the agent from adding things you never wanted.",
    prompts: [
      "I want a small app for [who] to [do what]. Help me tighten this into a one-screen spec: what it does, who it's for, and three things it will not do.",
      "Which part of my spec is vague enough that an agent would guess? [paste]",
    ],
    checklist: [
      "A stranger could picture the screen from my words",
      "It names the one person it's for",
      "It lists at least two things the app will not do",
    ],
    placeholder: "[App name] helps [who] to [do what].\nOn screen: ...\nIt will not: ...",
    feeds: 0,
  },
  "vibe-coding-101/change-one-thing-at-a-time": {
    title: "A five-change log",
    goal: "Plan five small changes to your app, each as one ask, with what you expect to see after it.",
    why: "One change per ask means you know what broke. Writing the expected result first trains your eye to notice when the app did something else.",
    prompts: [
      "My app is [short description]. Suggest five small changes, one at a time, in a good order. For each, write the ask and what I should see afterwards.",
      "Split this ask into smaller ones: [paste]",
    ],
    checklist: [
      "Each change is a single ask",
      "Each has an expected result I can check by looking",
      "The order means each change builds on a working app",
    ],
    placeholder: "1. Ask: Add a title at the top. Expect: the title shows, nothing else moves.\n2. Ask: ...",
    feeds: 1,
  },
  "vibe-coding-101/fix-bugs-by-describing": {
    title: "A bug report the AI can act on",
    goal: "Write one real bug report for your app: what you did, what you expected, what happened and what you've tried.",
    why: "A good report lets someone else see the bug without guessing. The more exact the steps, the less the agent has to invent.",
    prompts: [
      "Turn my messy note into a bug report with steps, expected, actual, and what I've tried: [paste what you saw].",
      "What extra detail would you need to fix this bug? [paste report]",
    ],
    checklist: [
      "The steps could be repeated by someone who has never seen my app",
      "Expected and actual are on separate lines",
      "It says what I already tried",
    ],
    placeholder: "Steps: 1. Open the page. 2. Type... 3. Click...\nExpected: ...\nActual: ...\nI already tried: ...",
    feeds: 2,
  },
  "vibe-coding-101/make-it-look-good": {
    title: "A look-and-feel brief",
    goal: "Write a short design brief for your app: the mood, colours, spacing and who it's for, with three concrete fixes.",
    why: "Words like 'make it nice' give nothing to work with. Naming a feeling and a few specific details gets a design that looks chosen, not generic.",
    prompts: [
      "My app is [description] for [audience]. Suggest a mood in three words, a small palette, and three specific visual fixes I can ask for.",
      "Rewrite my brief so each line is something I could check by looking at the screen: [paste]",
    ],
    checklist: [
      "It names a mood and at least two concrete choices, like colour or spacing",
      "It says who the screen is for",
      "I can check each fix by looking at the app on my phone",
    ],
    placeholder: "Mood: calm, clear, friendly.\nColours: ...\nFix 1: more space between ...\nFix 2: ...",
    feeds: 3,
  },
  "vibe-coding-101/deploy-to-a-real-link": {
    title: "A launch check for your live link",
    goal: "Write a short checklist to run on your live app link, and a note of what to look for first.",
    why: "Apps behave differently once live. A short checklist run on the real link, on a real phone, catches the embarrassing stuff before a friend does.",
    prompts: [
      "My app is [description] and will be live at [link]. Write a short launch checklist I can run in ten minutes, including phone and a stranger's test.",
      "What commonly breaks when a small app goes from my computer to the web?",
    ],
    checklist: [
      "Every item can be checked in under a minute",
      "It includes opening the link on a phone",
      "It includes asking one other person to try it",
    ],
    placeholder: "Live link: ...\n1. Opens on my phone\n2. The main button works\n3. A friend can use it without help\n4. ...",
    feeds: 4,
  },

  // ai-coding-ides
  "ai-coding-ides/editor-files-terminal-tour": {
    title: "Your workspace map",
    goal: "Describe your editor layout in words: what lives in the files, terminal, source control and AI panel, and what you check first when something looks wrong.",
    why: "Knowing where to look is half of debugging. A one-page map keeps you calm when the screen shows something unexpected.",
    prompts: [
      "I use [editor]. Help me write a one-page map of my workspace: what each panel is for, and what I should check first when [kind of problem] happens.",
      "Quiz me on my own workspace map so I find the gaps: [paste]",
    ],
    checklist: [
      "Each panel has one line saying what I use it for",
      "It says what I check first when something looks wrong",
      "It matches my actual screen, not a tutorial's",
    ],
    placeholder: "Files (left): ...\nTerminal (bottom): ...\nSource control: ...\nIf something looks wrong, I first check ...",
    feeds: 0,
  },
  "ai-coding-ides/autocomplete-vs-chat-vs-agent": {
    title: "When I use which AI mode",
    goal: "Write a rule for when you use autocomplete, chat or agent mode, based on one task you tried in each.",
    why: "The right mode saves time and the wrong one makes a mess. Your own rule, from real tries, beats any general advice.",
    prompts: [
      "I tried [task] with autocomplete, chat and agent mode. Results: [notes]. Help me turn that into a short rule for when to use each.",
      "Where would my rule steer me wrong? [paste]",
    ],
    checklist: [
      "It names a real task I tried in each mode",
      "It says when NOT to use agent mode",
      "I can apply it to my next task without rereading anything",
    ],
    placeholder: "Autocomplete when: ...\nChat when: ...\nAgent when: ... but never when ...\nFrom my try: ...",
    feeds: 1,
  },
  "ai-coding-ides/git-in-15-minutes": {
    title: "My before-and-after-AI routine",
    goal: "Write the exact steps you do before and after every AI edit so any change can be reviewed or thrown away.",
    why: "A safe routine is boring and specific. If you always commit before the agent starts, nothing it does can hurt you.",
    prompts: [
      "I use [editor and AI tool] on [kind of project]. Write a short git routine for before and after an AI edit, with the exact commands, so I can always undo.",
      "What step in my routine will I most likely skip, and how do I make it harder to skip? [paste]",
    ],
    checklist: [
      "It has exact commands, not just 'commit your work'",
      "It says how to throw away a bad change",
      "It has a step for reading the diff before I keep anything",
    ],
    placeholder: "Before: git status, then git commit -m 'checkpoint'\nAfter: git diff, read it, then keep or git restore .\n...",
    feeds: 2,
  },
  "ai-coding-ides/how-ai-coding-tools-work": {
    title: "A same-task trial notes page",
    goal: "Try one small task in two tools and write down how each gathered context and applied edits.",
    why: "Differences show up in behaviour, not feature lists. Which files did it look at, and did it ask before changing things?",
    prompts: [
      "I'll try the same task, [task], in [tool A] and [tool B]. Give me five things to watch and write down, such as which files it read and how it applied edits.",
      "Here are my notes: [paste]. What do they say about how each tool handles context?",
    ],
    checklist: [
      "Both tools got exactly the same task",
      "I noted which files or context each one used",
      "I noted how each applied edits and whether it asked first",
    ],
    placeholder: "Task: ...\nTool A: looked at ..., changed ..., asked before ...\nTool B: ...",
    feeds: 3,
  },
  "ai-coding-ides/picking-your-tool": {
    title: "My pick and re-check date",
    goal: "Make a decision: which tool, which settings, what you won't let it do, and a date to re-check.",
    why: "A decision with a reason and an end date is easier to live with. Tools change quickly, so say what would make you switch.",
    prompts: [
      "Here's what I learned about [tool A] and [tool B] for [my kind of work]: [notes]. Help me write a one-page decision with settings, limits and a re-check date.",
      "Play devil's advocate: what is the strongest case for the tool I didn't pick? [paste]",
    ],
    checklist: [
      "It names one tool and the main reason",
      "It lists at least one thing I won't let the AI do",
      "It has a real date and a trigger for re-checking",
    ],
    placeholder: "My pick: ... because ...\nSettings: ...\nI won't let it: ...\nRe-check on: ... or if ...",
    feeds: 4,
  },

  // working-with-coding-agents
  "working-with-coding-agents/plan-before-code": {
    title: "A feature plan you edited",
    goal: "Write the goal and constraints for a real feature, get the agent's plan, and mark your edits to it.",
    why: "A plan is cheap to fix and code isn't. Your edits show where the agent guessed wrong, which is where the taste lives.",
    prompts: [
      "I want to add [feature] to [project]. Constraints: [list]. Before any code, explain your plan: which files you'd touch and why.",
      "Here's the plan: [paste]. What's risky or missing? Don't write code yet.",
    ],
    checklist: [
      "The goal fits in one sentence",
      "The constraints include at least one thing it must not touch",
      "I changed something in the agent's plan and wrote why",
    ],
    placeholder: "Goal: ...\nConstraints: ...\nAgent plan: ...\nMy edits: removed step 3 because ...",
    feeds: 0,
  },
  "working-with-coding-agents/small-tasks-win": {
    title: "A plan cut into agent-sized tasks",
    goal: "Split your plan into four to eight tasks, each with allowed files, a done check and a test.",
    why: "An agent does best with one goal and a way to check it. A task you can verify in one look is a task you can trust.",
    prompts: [
      "Split this plan into 4 to 8 small tasks: [paste]. For each give the files it may touch, how I'll know it's done, and a test.",
      "Which of these tasks is still too big or too fuzzy? Suggest how to split it. [paste]",
    ],
    checklist: [
      "Each task has one goal",
      "Each has a done check I can verify without reading all the code",
      "Each lists files the agent may touch",
    ],
    placeholder: "Task 1: Add the empty form. Files: form.tsx. Done: the form shows. Test: renders without error.\nTask 2: ...",
    feeds: 1,
  },
  "working-with-coding-agents/reading-diffs": {
    title: "A diff-reading checklist",
    goal: "Write the questions you ask of any diff before you accept it, starting with how big it is compared to your ask.",
    why: "Reading a diff well is a skill of noticing. A big diff for a small ask is the first alarm, so build your habits around the alarms.",
    prompts: [
      "Here's a diff and my original ask: [paste both]. Tell me what's out of proportion, and what I should have noticed first.",
      "Turn what we found into a short checklist of questions I can ask of every diff.",
    ],
    checklist: [
      "It starts by comparing diff size to my ask",
      "It includes a question about files I didn't expect to change",
      "I tried it on one real diff",
    ],
    placeholder: "1. Is the diff the size I expected?\n2. Any files I didn't mention?\n3. ...",
    feeds: 3,
  },
  "working-with-coding-agents/tests-as-guardrails": {
    title: "Three tests that guard a feature",
    goal: "Write three test cases for your feature in plain words, including one nasty edge case, before the agent codes.",
    why: "Tests are your rules the agent can't argue with. Pick cases that would hurt most if they broke, not the easy ones.",
    prompts: [
      "My feature: [describe]. Suggest five test cases in plain words, including edge cases, and which three matter most.",
      "Turn these three test cases into tests in [language and framework]. Don't change my feature code. [paste]",
    ],
    checklist: [
      "Each test says the input and the expected result",
      "One test covers an edge or nasty case",
      "I wrote them before asking the agent to build",
    ],
    placeholder: "1. Empty input -> shows a helpful message.\n2. A very long name -> ...\n3. ...",
    feeds: 1,
  },
  "working-with-coding-agents/steering-when-stuck": {
    title: "My stuck-agent playbook",
    goal: "Write the steps you'll take when an agent repeats a failing attempt or drifts, including when to stop and restart.",
    why: "When an agent loops, more of the same won't help. A fixed playbook gives you a calm next move: change the approach, shrink the task or start clean.",
    prompts: [
      "An agent kept [describe the loop]. Help me turn this into a short playbook: how to spot the loop, what to try, and when to restart.",
      "What signs show an agent has drifted from my goal? Give me three I can watch for.",
    ],
    checklist: [
      "It says how many tries before I change course",
      "It lists a different move to try, not 'ask again'",
      "It says when I stop and start a fresh session",
    ],
    placeholder: "Stuck if: the same error appears 3 times.\nThen: stop, state the goal again, narrow the task...\nRestart when: ...",
    feeds: 3,
  },
  "working-with-coding-agents/context-files": {
    title: "Your project context file",
    goal: "Write the CLAUDE.md or AGENTS.md for your project: commands, conventions, boundaries and what to never do.",
    why: "A context file is your standing instructions. Keep it short and specific: the commands to run and the lines not to cross, not a project essay.",
    prompts: [
      "My project is [describe] in [stack]. Draft a short context file with how to run, test and build, our conventions, boundaries and 'never do' rules.",
      "Which lines in this file are vague or too long to be followed? [paste]",
    ],
    checklist: [
      "It has the exact commands to run and test",
      "It has at least two never-do rules specific to my project",
      "I cut every line that would be true of any project",
    ],
    placeholder: "Run: npm run dev\nTest: npm test\nConventions: ...\nNever: edit the migrations folder, ...",
    feeds: 2,
  },
  "working-with-coding-agents/subagents-and-parallel": {
    title: "A parallel-work split",
    goal: "Pick two tasks from your plan that can run in parallel, and write a brief for each helper.",
    why: "Parallel work only pays when the pieces don't touch the same files. A good brief tells each helper what to do, what to leave alone and what to report.",
    prompts: [
      "Here are my tasks: [paste]. Which two could run in parallel without touching the same files? Explain why, and flag any that can't.",
      "Write a brief for a helper agent on this task: [paste]. Include what it must not touch and what to report.",
    ],
    checklist: [
      "The two tasks touch different files",
      "Each brief says what the helper must not touch",
      "Each says what the helper reports back",
    ],
    placeholder: "Helper 1: Task ... May touch: ... Must not touch: ... Report: ...\nHelper 2: ...",
    feeds: 1,
  },
  "working-with-coding-agents/reviewing-agent-prs": {
    title: "Your agent PR review checklist",
    goal: "Write the checklist you apply to any agent-written pull request, then run it on your feature's PR.",
    why: "Agent code deserves the same bar as human code, plus checks for its habits: extra files, skipped tests, confident wrong claims.",
    prompts: [
      "Here is the description of an agent-written PR: [paste]. List what I should check before merging, including the usual agent habits.",
      "Turn these into a checklist of seven yes/no questions I can reuse: [paste]",
    ],
    checklist: [
      "Every item is a yes/no question",
      "It includes checking tests actually ran and passed",
      "I applied it to one real PR and wrote what it caught",
    ],
    placeholder: "1. Does the diff match the ask in size?\n2. Did tests run and pass?\n3. Any files I don't recognise?\nResult on my PR: ...",
    feeds: 4,
  },

  // mcp-deep-dive
  "mcp-deep-dive/tools-resources-prompts": {
    title: "Server purpose and its three kinds",
    goal: "State what your server is for, then sort what it offers into tools (actions), resources (data to read) and prompts (templates).",
    why: "A server with a clear purpose is easier to trust and use. Sorting by kind forces you to say which things act and which just inform.",
    prompts: [
      "I want an MCP server for [purpose]. Suggest what it should offer, sorted into tools (actions), resources (data to read) and prompts (reusable templates).",
      "What on this list is out of scope for the purpose? [paste]",
    ],
    checklist: [
      "The purpose fits in one sentence",
      "Every item is sorted as tool, resource or prompt, with a reason",
      "I cut at least one thing that doesn't serve the purpose",
    ],
    placeholder: "Purpose: Lets an AI app ...\nTools: ...\nResources: ...\nPrompts: ...\nLeft out: ...",
    feeds: 0,
  },
  "mcp-deep-dive/connecting-servers": {
    title: "A connection checklist",
    goal: "Write the steps and checks to connect one MCP server to your AI app, including how you'll know it worked.",
    why: "Connecting is a trust moment. A short checklist keeps you from skipping the check that tells you what the server can actually do.",
    prompts: [
      "I want to connect [server] to [AI app]. Write a short checklist: how to add it, what to verify afterwards, and what I should look at before enabling tools.",
      "What could go wrong when connecting a server I found online? Give me five checks.",
    ],
    checklist: [
      "It says how I'll confirm the server connected",
      "It has a step to read the list of tools before enabling",
      "It has a step for what to do if something looks off",
    ],
    placeholder: "1. Add the server config for ...\n2. Confirm it appears as connected\n3. Read each tool and its description\n4. ...",
    feeds: 4,
  },
  "mcp-deep-dive/permissions-and-trust": {
    title: "A permissions table",
    goal: "Write a table of what your server can read, write and reach, why it needs each, and what a user must approve.",
    why: "Every permission is a promise. If you can't say why a tool needs access, it probably shouldn't have it.",
    prompts: [
      "My server has these tools: [list]. Make a table: what each can read, write and reach, why it needs that, and what the user must approve.",
      "Which of these permissions could I remove or narrow? [paste]",
    ],
    checklist: [
      "Each row has a reason, not just a permission",
      "Anything that writes or reaches the network needs approval",
      "I removed or narrowed at least one permission",
    ],
    placeholder: "Tool | Reads | Writes | Reaches | Why | Approval\nsearch_notes | notes folder | nothing | nothing | find notes | none\n...",
    feeds: 2,
  },
  "mcp-deep-dive/build-your-own-mcp-server": {
    title: "Tool definitions for your server",
    goal: "Write each tool's name, description, inputs and output shape, including limits and what happens on error.",
    why: "The AI chooses tools by reading your descriptions. A clear name and one honest sentence about when to use it works better than clever code.",
    prompts: [
      "My server is for [purpose]. Write tool definitions: name, a one-sentence description of when to use it, inputs, output shape, limits and error cases. Tools: [list].",
      "Read these tool descriptions as an AI that has never seen them. Which two would you confuse? [paste]",
    ],
    checklist: [
      "Each description says when to use the tool",
      "Each lists its inputs and what it returns",
      "Each says what happens on bad input or too much data",
    ],
    placeholder: "Tool: find_note\nUse when: the user asks about a note by topic.\nInput: query (text, max 100 chars)\nReturns: ...\nErrors: ...",
    feeds: 1,
  },
  "mcp-deep-dive/test-it-in-the-inspector": {
    title: "A test log for each tool",
    goal: "Write the test plan for every tool: one good input, one bad input and one edge case, with the result you expect.",
    why: "Tools fail in odd ways. Deciding the expected result before you run it is what turns poking around into testing.",
    prompts: [
      "For this tool: [paste definition]. Suggest a good input, a bad input and an edge case, with the result I should expect for each.",
      "Here are my test results: [paste]. Which ones show a real problem?",
    ],
    checklist: [
      "Every tool has a good, a bad and an edge input",
      "I wrote the expected result before running it",
      "I recorded what actually happened, including failures",
    ],
    placeholder: "Tool: find_note\nGood: 'meeting' -> 2 notes\nBad: '' -> clear error\nEdge: 10,000 characters -> ...\nActual: ...",
    feeds: 3,
  },
  "mcp-deep-dive/publish-and-share": {
    title: "README and release checklist",
    goal: "Write the README and release checklist for your server: install steps, config example, permissions, limits and a version.",
    why: "People trust what they can understand. An honest README with limits listed is more welcome than one that promises everything.",
    prompts: [
      "My server does [purpose] with these tools: [list]. Draft a README with install steps, a config example, permissions it uses, known limits and a version.",
      "Follow this README as a first-time user. Where do you get stuck? [paste]",
    ],
    checklist: [
      "A stranger could install it with only the README",
      "It lists what the server can read and change",
      "It lists known limits, not just features",
    ],
    placeholder: "# [Server name] v0.1\nWhat it does: ...\nInstall: ...\nConfig: ...\nPermissions: ...\nKnown limits: ...",
    feeds: 4,
  },

  // build-with-the-api
  "build-with-the-api/your-first-api-call": {
    title: "A feature spec in plain words",
    goal: "Define one small AI feature: what goes in, what comes out, and what a good result looks like.",
    why: "An API feature starts as a clear input and output. If you can't describe a good answer, you can't test for one.",
    prompts: [
      "I want a feature that takes [input] and returns [output] for [user]. Help me write the input, output and three examples of a good result.",
      "What could the user send that would break this feature? List five.",
    ],
    checklist: [
      "The input and output are both described in one line",
      "I wrote an example of a good result",
      "I named one input that could go wrong",
    ],
    placeholder: "Input: ...\nOutput: ...\nGood result looks like: ...\nCould go wrong when: ...",
    feeds: 0,
  },
  "build-with-the-api/system-prompts": {
    title: "A system prompt for your feature",
    goal: "Write the system prompt that fixes your feature's role, rules and tone, then test it with one tricky message.",
    why: "A system prompt is standing law. Specific rules and a single tone beat a long list of hopes, and a tricky test shows the gaps.",
    prompts: [
      "My feature is [describe]. Draft a system prompt: role, three rules, tone and what to do when the user asks something off-topic.",
      "Here's my system prompt: [paste]. Try to break it with a tricky user message, then tell me which rule failed.",
    ],
    checklist: [
      "It has a role, concrete rules and a tone",
      "It says what to do with off-topic or unsafe requests",
      "I tested it with at least one message meant to break it",
    ],
    placeholder: "You are ... for [user]. Rules:\n1. ...\n2. ...\nIf asked something else, ...",
    feeds: 0,
  },
  "build-with-the-api/streaming": {
    title: "A streaming yes or no",
    goal: "Decide whether your feature should stream its answers, and write the reason from your user's point of view.",
    why: "Streaming is for waiting. If the user stares at a spinner for ten seconds, show words. If the reply is a short label, it adds work and no value.",
    prompts: [
      "My feature returns [kind of output, length] to [user in what setting]. Should it stream? Give me the case for and against.",
      "What would the user see if the stream stops halfway? Suggest how to handle it.",
    ],
    checklist: [
      "The decision is explained from the user's view",
      "It says what happens if the stream breaks halfway",
      "I considered who is waiting and for how long",
    ],
    placeholder: "Stream: yes/no.\nBecause the user waits ... seconds and sees ...\nIf it breaks: ...",
    feeds: 2,
  },
  "build-with-the-api/tool-use": {
    title: "Does this feature need tools?",
    goal: "Decide which tools, if any, your feature needs, and write each one's name, purpose and what it returns.",
    why: "A tool is a power you hand the model. Add one only when the feature can't work without fresh data or an action, and say what it must never do.",
    prompts: [
      "My feature is [describe]. Does it need tools? If yes, suggest one to three, each with name, purpose, inputs and what it returns. If no, say why.",
      "What's the worst thing the model could do with each of these tools? [paste]",
    ],
    checklist: [
      "I said yes or no with a reason",
      "Each tool has a name, a purpose and a return shape",
      "I wrote what each tool must never do",
    ],
    placeholder: "Needs tools: yes.\nlookup_order(order_id) returns status and date. Must never: change an order.\n...",
    feeds: 2,
  },
  "build-with-the-api/structured-output": {
    title: "An output contract",
    goal: "Write the exact output shape your code needs, the validation rules, and what your code does if it doesn't match.",
    why: "If your code reads the answer, the format is a contract. Decide what happens when it breaks, because sooner or later it will.",
    prompts: [
      "My feature returns [describe]. Draft a JSON shape with field names, types and allowed values, plus validation rules my code should enforce.",
      "What should my code do if the model returns something that doesn't match? Suggest a retry and a fallback.",
    ],
    checklist: [
      "Every field has a name, type and allowed values",
      "There are validation rules for at least two fields",
      "It says what happens when the output doesn't match",
    ],
    placeholder: "{ \"summary\": text up to 200 chars, \"tags\": 1-3 words each }\nIf invalid: retry once, then show ...",
    feeds: 1,
  },
  "build-with-the-api/images-in-text-out": {
    title: "An image-input decision",
    goal: "Decide whether your feature should accept images, and write the rules for what's allowed and what you do with them.",
    why: "Images add power and risk: privacy, size, blurry photos. A clear yes or no, with rules, beats an open door.",
    prompts: [
      "My feature is [describe]. Would images help the user? If so, suggest rules for size, content and privacy, and what to do with a blurry image.",
      "What private information might show up in images users send to [feature]? How should I handle it?",
    ],
    checklist: [
      "I said yes or no with a reason tied to the user",
      "If yes, there are rules on size, type and privacy",
      "It says what happens with a blurry or wrong image",
    ],
    placeholder: "Images: no, because text is enough.\nOR Images: yes, max ... MB, no faces, if blurry ask for another photo.",
    feeds: 2,
  },
  "build-with-the-api/caching-and-cost": {
    title: "A cost estimate and one saving",
    goal: "Estimate your feature's cost per request and per month, find one saving, and set a limit for launch.",
    why: "A cost you can say in numbers is a cost you can control. One saving and one hard limit keep a good idea from becoming a surprise bill.",
    prompts: [
      "My feature sends about [input size] and gets about [output size] per request, with [requests per day]. Walk me through estimating monthly cost with [model pricing].",
      "Suggest three ways to cut this cost without making answers worse, and which I'd try first.",
    ],
    checklist: [
      "I wrote cost per request and per month, with my assumptions",
      "I named one saving I'll try",
      "I set a limit and said what users see when it's hit",
    ],
    placeholder: "Per request: ... tokens in, ... out, about $...\nPer month at ... requests: $...\nSaving: ...\nLimit: ...",
    feeds: 4,
  },

  // rag-chat-with-your-docs
  "rag-chat-with-your-docs/embeddings-in-plain-terms": {
    title: "Your document set and 12 questions",
    goal: "List the documents your bot will use, and write 12 questions: some answerable, some not covered, some needing two passages.",
    why: "A good question set is your test. Include questions the bot should refuse and ones that need two sources, so it can't succeed by luck.",
    prompts: [
      "My documents are: [list]. Suggest 12 test questions: some answerable from one passage, some needing two, and some not covered at all.",
      "Which of my questions are too easy, or accidentally match a document's title? [paste]",
    ],
    checklist: [
      "The documents are listed by name, with what each covers",
      "At least three questions are not covered by the documents",
      "At least three need information from two passages",
    ],
    placeholder: "Documents: ...\n1. (one passage) ...\n5. (two passages) ...\n9. (not covered) ...",
    feeds: 0,
  },
  "rag-chat-with-your-docs/chunking": {
    title: "Chunking choices, justified",
    goal: "Decide chunk size, overlap and what each chunk keeps (title, source, date), and say why for your documents.",
    why: "There's no best chunk size. Too small loses context and too big buries the answer, so match your documents' shape and say why.",
    prompts: [
      "My documents are [describe: length, headings, tables]. Suggest chunk size, overlap and metadata to keep, and explain the trade-off for each.",
      "What kind of question would fail with my chunking? [paste choices]",
    ],
    checklist: [
      "I gave a size and overlap with a reason from my documents",
      "Each chunk keeps its source and one more helpful detail",
      "I named a question type that my choice handles badly",
    ],
    placeholder: "Chunk size: ... because my docs are ...\nOverlap: ...\nMetadata: source, section title, date\nWeak spot: ...",
    feeds: 1,
  },
  "rag-chat-with-your-docs/search-and-ranking": {
    title: "A retrieval check sheet",
    goal: "Run your questions through search only and record which passages came back and whether the right one ranked near the top.",
    why: "Check retrieval before blaming the answer. If the right passage doesn't come back, no prompt can save the reply.",
    prompts: [
      "Here are my test questions and the passages that came back: [paste]. Which retrieval looks wrong, and what might be the cause?",
      "Suggest three small changes that could help the right passage rank higher.",
    ],
    checklist: [
      "Every test question has a recorded result",
      "I marked whether the right passage was in the top results",
      "I wrote one change to try for the misses",
    ],
    placeholder: "Q1: right passage ranked 1st. OK.\nQ2: not in top 5. Try: smaller chunks / rewrite the question.\n...",
    feeds: 2,
  },
  "rag-chat-with-your-docs/citing-sources": {
    title: "Your answer prompt and citation rules",
    goal: "Write the answer prompt: how to cite, what to do when passages don't answer, and how to handle conflicting sources.",
    why: "Citations make an answer checkable, and an honest 'I don't know' makes a bot trustworthy. Say what to do before it has to guess.",
    prompts: [
      "Draft an answer prompt for a bot that answers only from retrieved passages. It must cite passage IDs, say when the passages don't answer, and flag conflicts.",
      "Test my prompt with a question that isn't covered. What should the answer look like? [paste prompt]",
    ],
    checklist: [
      "It says how to cite, with a format I can check",
      "It tells the bot what to say when the passages don't answer",
      "It tells the bot what to do when two sources disagree",
    ],
    placeholder: "Answer only from the passages below. Cite like [2]. If the passages don't answer, say...\nIf they conflict, ...",
    feeds: 3,
  },
  "rag-chat-with-your-docs/when-rag-fails": {
    title: "A failure log with fixes",
    goal: "Write down where your bot fails (stale docs, tables, vague questions, conflicts) and what a user should do about each.",
    why: "Honest limits are a feature. A user who knows the bot weakness can work around it, and you know where to improve next.",
    prompts: [
      "Here are wrong answers my bot gave: [paste]. For each, was it a retrieval miss or a bad answer from good passages? How would I tell?",
      "Turn these failures into a short 'known limits' list with advice for the user.",
    ],
    checklist: [
      "Each failure says whether retrieval or the answer broke",
      "Each has advice a user could follow",
      "It includes a failure I found by testing, not guessing",
    ],
    placeholder: "Failure: asked about 2023 pricing, got 2021 doc. Cause: stale docs. User should: check the date shown.\n...",
    feeds: 4,
  },

  // building-agents
  "building-agents/the-agent-loop": {
    title: "One job, done and stop rules",
    goal: "Define your agent's single job, what counts as done, and the limits that stop it (steps, time, cost).",
    why: "An agent with a fuzzy job wanders. A clear finish line and a hard stop turn a clever loop into something you can leave running.",
    prompts: [
      "I want an agent that [job] for [user]. Help me state its single job, what 'done' looks like, and limits for steps, time and cost.",
      "What could make this agent loop forever? Suggest stop rules for each case.",
    ],
    checklist: [
      "The job fits in one sentence",
      "Done is something I could check, not 'when it feels finished'",
      "There are limits on steps, time and cost",
    ],
    placeholder: "Job: ...\nDone when: ...\nStops after: ... steps, ... minutes, $...",
    feeds: 0,
  },
  "building-agents/designing-tools": {
    title: "Your agent's tool specs",
    goal: "Specify each tool your agent gets: name, what it does, inputs, what it returns, and whether it only reads or changes things.",
    why: "Tools are the agent's hands. A clear name and honest description make it pick the right one, and 'read-only' is a safety label, not decoration.",
    prompts: [
      "My agent's job is [job]. Suggest the smallest set of tools it needs, each with name, purpose, inputs, return value, and whether it reads or changes something.",
      "Which two of these tools could be confused with each other? Rewrite them to be clearly different. [paste]",
    ],
    checklist: [
      "Every tool is marked read-only or changes something",
      "Each has a name and description that say when to use it",
      "I cut at least one tool the agent doesn't need",
    ],
    placeholder: "search_tickets(query) -> list of ticket titles. Read-only.\nclose_ticket(id) -> confirmation. Changes data, needs approval.",
    feeds: 1,
  },
  "building-agents/memory": {
    title: "A memory decision sheet",
    goal: "Decide what your agent keeps between steps and between runs, and what it must forget.",
    why: "Memory helps and harms. Keep only what the next run needs, and forget what's private, stale or likely to mislead it.",
    prompts: [
      "My agent does [job]. Suggest what it should remember within one run, what across runs, and what it should never store.",
      "What could go wrong if this agent remembers a wrong fact? How would I notice? [paste memory list]",
    ],
    checklist: [
      "I separated within-a-run from between-runs memory",
      "It lists something the agent must not store",
      "It says how a wrong memory gets fixed or removed",
    ],
    placeholder: "Within a run: the plan, what's done so far.\nBetween runs: user preferences.\nNever store: ...\nFix a wrong memory by: ...",
    feeds: 2,
  },
  "building-agents/planning-multi-step-tasks": {
    title: "Your agent's planning rules",
    goal: "Write how your agent writes, follows and updates its plan, including when it must stop and re-plan.",
    why: "A plan is a living note. Say when to check progress and when a surprise should trigger a fresh plan rather than pushing on.",
    prompts: [
      "My agent does [job]. Write planning rules: how it drafts a plan, checks each step, and when it must re-plan or ask me.",
      "Here's an agent plan for a real task: [paste]. Which steps have no check, and what check would you add?",
    ],
    checklist: [
      "Each step in the plan has a way to check it worked",
      "It says what triggers a re-plan",
      "It says when the agent asks me instead of guessing",
    ],
    placeholder: "1. Write a plan of 3-7 steps first.\n2. After each step, check: ...\n3. Re-plan if ...\n4. Ask me if ...",
    feeds: 2,
  },
  "building-agents/multi-agent-setups": {
    title: "One agent or a team?",
    goal: "Decide whether your agent job needs more than one agent, and write each role and what they hand each other.",
    why: "More agents mean more places to fail. Split only when roles really differ, and write down who owns the final answer.",
    prompts: [
      "My agent's job is [job]. Would one agent do, or would an orchestrator with workers be better? Make the case both ways.",
      "If I split it, define each agent's role, tools, and what it passes on. Who owns the final answer?",
    ],
    checklist: [
      "I picked one agent or several, with a reason",
      "If several, each role has its own tools and a clear handoff",
      "One agent is named as owning the final answer",
    ],
    placeholder: "Decision: one agent, because ...\nOR Orchestrator: ... Worker A: ... Worker B: ... Hand-off: ...",
    feeds: 1,
  },
  "building-agents/human-approval-steps": {
    title: "An approval gate list",
    goal: "List every action your agent can take by risk: automatic, needs approval, or never allowed, and write the approval message the human sees.",
    why: "An approval is only useful if the person can say yes or no in seconds. Show what will happen, what it affects and how to undo it.",
    prompts: [
      "My agent can [list actions]. Sort them into automatic, needs approval, and never allowed, with a one-line reason each.",
      "Write the approval message a person sees before [risky action]. Short, plain, with what will change and how to undo it.",
    ],
    checklist: [
      "Every action sits in one of the three groups",
      "Anything irreversible or visible to others needs approval",
      "The approval message says what changes and how to undo it",
    ],
    placeholder: "Automatic: read files.\nNeeds approval: send email to a customer.\nNever: delete data.\nMessage: 'I'm about to ... This will ... Undo by ...'",
    feeds: 3,
  },
};
