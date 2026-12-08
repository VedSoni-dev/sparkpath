import type { Piece } from "@/lib/types";

export const MAKES_B3: Record<string, Piece> = {
  // getting-great-output
  "getting-great-output/draft-critique-redraft": {
    title: "A critique brief for your own writing",
    goal: "Write the critique request you'll reuse: what the piece must achieve, who reads it, and the three things the AI should judge it on.",
    why: "A critique is only as sharp as the goal behind it. \"Make it better\" gets polish. \"Does a busy reader know what I want by line two?\" gets a real verdict you can act on.",
    prompts: [
      "Here is my draft of [piece]. Its job is to [goal] for [reader]. Critique it against that job only. Name the three biggest weaknesses and quote the lines they come from.",
      "Now redraft it fixing only weaknesses 1 and 3. Leave everything else exactly as written.",
      "Which of your three criticisms is least important for my reader, and why?",
    ],
    checklist: [
      "It names the reader and what the piece must make them do or understand",
      "It asks the AI to quote the lines it criticises",
      "I picked which criticisms to act on instead of fixing all of them",
    ],
    placeholder: "My piece is a [kind] for [reader]. Judge it on: 1) ... 2) ... 3) ... Quote the exact lines.",
    feeds: 2,
  },
  "getting-great-output/three-options-then-mix": {
    title: "A three-options ask with a mix plan",
    goal: "Write a prompt that asks for three clearly different versions of something you need, then note which parts of each you'd keep.",
    why: "Taste shows up when you compare. Three versions that really differ in tone or structure let you say what you like, and a mix plan makes that choice specific.",
    prompts: [
      "I need [the thing] for [reader]. Give me three versions that differ in tone: one formal, one warm, one bold. Label them 1, 2, 3 and keep each short.",
      "Combine the opening of 2 with the ending of 3, and keep the middle of 1. Show only the result.",
      "Why did you make version 3 so different from version 1? What did you trade away?",
    ],
    checklist: [
      "The three versions differ in a way I can name, not just in wording",
      "My mix plan says which part comes from which version",
      "I dropped at least one part I was tempted to keep",
    ],
    placeholder: "Keep from 1: ...\nKeep from 2: ...\nKeep from 3: ...\nCut: ...",
    feeds: 1,
  },
  "getting-great-output/let-it-interview-you": {
    title: "An interview-first prompt",
    goal: "Write the prompt that makes the AI interview you one question at a time about a piece you need, then draft only when it has enough.",
    why: "Good writing comes from real details only you have. A good interview prompt tells the AI to ask, not guess, and to stop and say what's still missing.",
    prompts: [
      "I need to write [piece] for [reader]. Interview me one question at a time. Ask about specifics, not opinions. Don't draft until you've asked at least six questions.",
      "Before you draft, tell me what you still don't know that would make this piece better.",
    ],
    checklist: [
      "It says one question at a time",
      "It tells the AI not to draft until it has enough real detail",
      "I picked a piece I actually need, not a practice topic",
    ],
    placeholder: "I need to write [piece] for [reader]. Interview me one question at a time. Ask for [kinds of detail]. Don't draft until...",
    feeds: 0,
  },
  "getting-great-output/long-documents": {
    title: "A plan for a long document",
    goal: "Write a step-by-step plan for a real long document of yours: what to ask first, which sections to dig into, and what you'll check yourself.",
    why: "Long text hides things in the middle. A good plan asks for a short summary with a stated purpose, then goes section by section, and checks the details that matter against the original.",
    prompts: [
      "I'm attaching [document]. I need it for [purpose]. First give me a five-line summary for that purpose, and list which sections you'd read closely and why.",
      "Now answer this about section [X] only, quoting the exact sentence you rely on: [question].",
    ],
    checklist: [
      "The plan starts with a summary that says what the summary is for",
      "It names the sections I'll go back to and read myself",
      "It asks for quotes so I can check claims against the original",
    ],
    placeholder: "Step 1: ask for a summary for [purpose].\nStep 2: ask about sections [..].\nStep 3: I check [..] myself.",
    feeds: 0,
  },
  "getting-great-output/projects-memory-instructions": {
    title: "Your three standing instructions",
    goal: "Write three short custom instructions for your AI: your tone, what you dislike in its answers, and what it should always ask before starting.",
    why: "Standing instructions work when they are specific and short. \"Be helpful\" does nothing. \"Never open with praise, and keep answers under 150 words\" changes every reply.",
    prompts: [
      "Here are three examples of writing I like and one I hate: [paste]. Describe my tone in three lines I can save as custom instructions.",
      "Here are my draft instructions: [paste]. Which line is too vague to change anything, and how would you sharpen it?",
    ],
    checklist: [
      "Each line is specific enough that I could see whether the AI followed it",
      "One line says what I dislike, not only what I want",
      "I tried the instructions on a real request and kept what worked",
    ],
    placeholder: "1. Tone: ...\n2. Never: ...\n3. Before you start, always ask me: ...",
    feeds: 3,
  },
  "getting-great-output/when-to-start-fresh": {
    title: "A restart summary you can paste",
    goal: "Write the short summary that carries a messy long chat into a fresh one: the goal, what's decided, and what to avoid repeating.",
    why: "A fresh chat only helps if you carry over the right things. A good restart note holds decisions and dislikes, and leaves behind the wrong turns that confused the AI.",
    prompts: [
      "This chat has gone off track. Write a 100-word restart note for a new chat: my goal, what we decided, what I rejected, and the mistake to avoid repeating.",
      "Here is my restart note: [paste]. What is missing that a fresh AI would need to continue well?",
    ],
    checklist: [
      "It states the goal in one sentence",
      "It lists what I already decided and what I rejected",
      "It leaves out the wrong turns instead of repeating them",
    ],
    placeholder: "Goal: ...\nDecided: ...\nRejected: ...\nDon't repeat: ...",
    feeds: 3,
  },

  // research-and-fact-checking
  "research-and-fact-checking/why-ai-makes-things-up": {
    title: "A claim written down precisely",
    goal: "Pick one claim you've seen and write it exactly: the words, where you saw it, and the one specific part you will check.",
    why: "Fact-checking starts with a claim narrow enough to test. \"Coffee is bad for you\" can't be checked. \"A study showed 3 cups raises heart risk 20%\" can.",
    prompts: [
      "Here is a claim I saw: [claim]. Break it into the separate things it asserts so I can pick one to check. Don't say whether it's true.",
      "Which part of this claim is easiest to check, and which part is most likely to be exaggerated?",
    ],
    checklist: [
      "I copied the claim word for word",
      "I wrote where I saw it and when",
      "I picked one specific part to check, not the whole thing",
    ],
    placeholder: "The claim, exactly: ...\nWhere I saw it: ...\nThe part I'll check: ...",
    feeds: 0,
  },
  "research-and-fact-checking/ai-with-web-search": {
    title: "A record of what the AI said and why",
    goal: "Ask an AI with search about your claim, then write down its answer, its sources, and anything that looks invented or too tidy.",
    why: "Search makes an answer easier to check, not safe to trust. Keeping the AI's answer next to your doubts is how you notice where it sounds sure but has nothing behind it.",
    prompts: [
      "Search the web: is this claim true? [claim]. Give your answer in three sentences, then list every source with its link and what it says.",
      "Which parts of your answer come from a source you found and which are your own inference? Mark each one.",
    ],
    checklist: [
      "I saved the AI's answer and each source link",
      "I flagged at least one thing I couldn't confirm",
      "I noted which parts were the AI's inference, not a source's words",
    ],
    placeholder: "AI's answer: ...\nSources it gave: ...\nLooks shaky: ...",
    feeds: 1,
  },
  "research-and-fact-checking/reading-citations": {
    title: "A citation check card",
    goal: "Write a three-step check you'll run on every source an AI gives you, then run it on one real citation and record the result.",
    why: "A citation is a claim, not proof. A good check is quick enough that you'll actually do it: does the link open, can you trust the source, does the page say what the AI says.",
    prompts: [
      "Here is a source an AI gave me: [link or title]. What should I look for on that page to confirm it says what was claimed? Give me three things to check.",
      "Help me judge this source: [name]. Who runs it, how would I tell if it's reliable, and what would make me doubt it?",
    ],
    checklist: [
      "The card has exactly the checks I'd really do: link opens, source trustworthy, page says it",
      "I ran it on one real citation and wrote the result",
      "It says what I do when a check fails",
    ],
    placeholder: "1. Does it open? ...\n2. Who is behind it? ...\n3. Does the page say it? ...\nIf any fails: ...",
    feeds: 1,
  },
  "research-and-fact-checking/the-two-source-rule": {
    title: "Two independent sources for your claim",
    goal: "Find two sources for your claim that did not copy each other, and write why each counts as independent.",
    why: "Two sources only help if they came to the same fact separately. Five sites repeating one press release is still one source, and the AI agreeing with itself is zero.",
    prompts: [
      "I'm checking this claim: [claim]. Suggest the kinds of sources that would confirm it independently, such as primary data or a different organisation. Don't give me a verdict.",
      "Here are two sources: [A], [B]. Could one be copying the other? What would show me?",
    ],
    checklist: [
      "Each source has a link and a one-line summary of what it says",
      "I wrote why they are independent of each other",
      "Neither source is the AI itself",
    ],
    placeholder: "Source 1: [link] says ...\nSource 2: [link] says ...\nWhy independent: ...",
    feeds: 2,
  },
  "research-and-fact-checking/checking-numbers-and-quotes": {
    title: "Every number and quote, traced",
    goal: "List each number and quote in your claim and trace every one to where it first appeared, marking it matches, off, or can't find.",
    why: "Precision looks like proof, so it's where errors hide. A number that's slightly off or a quote that's been trimmed can flip a meaning. Tracing to the original takes minutes.",
    prompts: [
      "List every number, date and direct quote in this text: [paste]. For each, tell me what original source I should check it against. Don't confirm them yourself.",
      "This quote is attributed to [person]: [quote]. What would I need to find to confirm they said it, and in what context?",
    ],
    checklist: [
      "Every number and quote has its own line",
      "Each line points to the original, not to someone repeating it",
      "I marked at least one as matches, off, or can't find",
    ],
    placeholder: "\"20% rise\" -> original: [link], says 12%. OFF.\n\"Quote\" -> original: ... matches.",
    feeds: 2,
  },
  "research-and-fact-checking/deep-research-tools": {
    title: "A deep-research brief for a topic",
    goal: "Write the request you'd give a deep research tool for a topic you don't know yet, including what you want mapped and what you'll check afterwards.",
    why: "A long report feels authoritative, which is the risk. A good brief says what decision it's for and asks for disagreements and gaps, so you know where to dig yourself.",
    prompts: [
      "Research [topic] so I can [decision or purpose]. Map the main viewpoints, where experts disagree, and what's uncertain. Give sources for each major claim.",
      "From your report, pick the five claims I should verify myself before relying on it, and say why each is risky.",
    ],
    checklist: [
      "It says what the research is for",
      "It asks for disagreements and uncertainty, not just a tidy answer",
      "I listed claims from the report I'll check myself",
    ],
    placeholder: "Topic: ...\nI need it to: ...\nShow me: viewpoints, disagreements, gaps.\nI'll verify: ...",
    feeds: 3,
  },

  // files-screenshots-and-voice
  "files-screenshots-and-voice/ask-questions-about-a-pdf": {
    title: "A question to ask your own document",
    goal: "Choose a real document you've been avoiding and write the exact question you'll ask it, plus the page you'll check the answer against.",
    why: "Good document questions are specific and ask for the page. \"Summarise this\" gets fluff. \"What's the cancellation fee and where does it say so?\" gets something you can verify.",
    prompts: [
      "I've attached [document]. Answer this: [specific question]. Quote the exact sentence and give the page number so I can check it.",
      "What in this document is easy to miss but could cost me money or time? Quote it.",
    ],
    checklist: [
      "My question is specific enough to have one right answer",
      "I asked for the quote and page number",
      "I wrote down what I'll check in the original myself",
    ],
    placeholder: "Document: ...\nMy question: ...\nI'll check page ... for ...",
    feeds: 0,
  },
  "files-screenshots-and-voice/explain-a-screenshot": {
    title: "A screenshot question with a next step",
    goal: "Take a screenshot of something confusing and write the question that gets you a clear next step, after you've hidden anything private.",
    why: "A screenshot plus \"what is this?\" gets a lecture. Saying what you're trying to do and what you've tried gets a next click. And always check the image for private details first.",
    prompts: [
      "This screenshot shows [what it is]. I'm trying to [goal] and I already tried [what]. What exactly should I click or change next? Give steps.",
      "Is anything in this screenshot private, like an email, name or number, that I should hide before sharing it?",
    ],
    checklist: [
      "I said what I'm trying to do, not just what I see",
      "I checked the screenshot for private details first",
      "The question asks for one clear next step",
    ],
    placeholder: "What's on screen: ...\nWhat I'm trying to do: ...\nWhat I already tried: ...\nAsk: what's my next step?",
    feeds: 1,
  },
  "files-screenshots-and-voice/turn-data-into-a-chart": {
    title: "A chart that makes one point",
    goal: "Take a small real table from your life and write the ask for a chart that makes one clear point, naming the chart type and the title.",
    why: "A good chart says one thing. Pick the point first, then the chart type that shows it, and give it a title that states the point, not just \"Spending by month\".",
    prompts: [
      "Here is my data: [paste table]. I want to show that [one point]. Which chart type shows that best, and what should the title say? Then give steps or code to make it.",
      "What's misleading about this chart choice? Could the same data say something different?",
    ],
    checklist: [
      "I wrote the one point the chart should make",
      "The title states the point in plain words",
      "I checked the chart's numbers against my table",
    ],
    placeholder: "My data: ...\nThe point: ...\nChart type: ...\nTitle: ...",
    feeds: 2,
  },
  "files-screenshots-and-voice/voice-conversations": {
    title: "A voice brief for thinking out loud",
    goal: "Write the opening you'd say to a voice assistant for a real need: your situation, what you want back, and how long the answer should be.",
    why: "Speaking tempts you to ramble. A good voice opening is short and clear, says what kind of help you want, and asks for a spoken answer that's easy to follow without a screen.",
    prompts: [
      "I'll be talking, not typing. I need help with [situation]. Keep answers under 30 seconds, ask me one question at a time, and at the end give me a three-point recap.",
      "Based on what I just said, what did you hear as my main goal? Say it back in one sentence.",
    ],
    checklist: [
      "It says what I need in my first sentence",
      "It sets an answer length so I can follow it by ear",
      "I noted what I'd double-check before acting on it",
    ],
    placeholder: "My situation: ...\nWhat I want back: ...\nKeep answers: short, one question at a time.\nI'll double-check: ...",
    feeds: 3,
  },
  "files-screenshots-and-voice/translate-anything": {
    title: "A translation request with context",
    goal: "Write a translation request for a real message: who it's for, what tone it needs, and which parts you'll have a person double-check.",
    why: "Word-for-word translation can sound rude or odd. Telling the AI who reads it and how formal to be gets natural wording, and anything official still needs a human check.",
    prompts: [
      "Translate this into [language] for [person and relationship]. Tone: [polite, warm, formal]. Tell me anything that might sound rude or odd and offer a safer option.",
      "Translate your version back into English so I can check it still says what I meant.",
    ],
    checklist: [
      "I said who it's for and the tone I need",
      "I translated it back to English to check the meaning",
      "I wrote which parts a real speaker should check before I send",
    ],
    placeholder: "Message: ...\nFor: ... (tone: ...)\nCheck back in English: ...\nA person should check: ...",
    feeds: 3,
  },

  // assistants-with-superpowers
  "assistants-with-superpowers/connectors-in-plain-english": {
    title: "A one-job handoff, in your words",
    goal: "Describe one recurring job you'd hand to an assistant: what triggers it, what it needs to see, and what done looks like.",
    why: "A job that's vague can't be handed over safely. Naming the trigger, the inputs and the finish line also shows exactly how much access the assistant really needs.",
    prompts: [
      "I want an assistant to handle [recurring job]. Ask me questions until you know when it happens, what it needs to look at, and what a finished job looks like.",
      "From my answers, write the job as a short handoff note. Then tell me the least access it would need.",
    ],
    checklist: [
      "It says how often the job happens",
      "It lists what the assistant would need to see",
      "It describes what done looks like in a way I could check",
    ],
    placeholder: "Job: ...\nHappens: ...\nNeeds to see: ...\nDone means: ...",
    feeds: 0,
  },
  "assistants-with-superpowers/what-mcp-means-for-you": {
    title: "A connector shortlist and what each sees",
    goal: "List the tools your assistant would need to connect for your job and, for each, what it would be able to see and do.",
    why: "A standard plug is handy and also easy to over-use. Writing down what each connection exposes keeps you choosing access on purpose, not clicking Allow because it was offered.",
    prompts: [
      "For this job: [job], which of my tools would an assistant need to connect: [list tools]? For each, say what it could see and what it could change.",
      "Which of those connections could I skip by pasting the information in by hand instead?",
    ],
    checklist: [
      "Each tool has a line for what the assistant could see",
      "Each tool says whether it could also change things",
      "I crossed out at least one connection I don't need",
    ],
    placeholder: "Calendar: sees ... can change ...\nEmail: sees ... can change ...\nSkip: ...",
    feeds: 1,
  },
  "assistants-with-superpowers/memory-what-it-remembers": {
    title: "A remember and forget list",
    goal: "Write two lists for your assistant: facts it may remember about you for this job, and things it must never keep.",
    why: "Memory saves repeating yourself and also stores things you forgot you said. A good list remembers preferences and routines, and refuses health, money and other people's details.",
    prompts: [
      "I'm setting memory rules for an assistant that helps with [job]. Suggest what's useful to remember and what I should never let it store. Explain the risk of each.",
      "Here is my forget list: [paste]. What sensitive kinds of information have I missed?",
    ],
    checklist: [
      "The remember list is things that actually save me time",
      "The never-keep list names kinds of information, not just \"private stuff\"",
      "I know where to see and delete what it has stored",
    ],
    placeholder: "May remember: ...\nNever keep: ...\nTo review it, I go to: ...",
    feeds: 1,
  },
  "assistants-with-superpowers/artifacts-little-apps": {
    title: "A small tool you'd use this week",
    goal: "Describe a small app or checklist you'd actually use for your job, then test one run with real inputs and note what to fix.",
    why: "A little tool is only good if it fits your real routine. Specify what goes in and what comes out, then try it with true data to see what the first version missed.",
    prompts: [
      "Build me a small [checklist, calculator, shortlist tool] for [job]. Inputs: [what I'll enter]. Output: [what I want to see]. Keep it to one screen.",
      "I tried it with [real example] and [problem]. Fix only that, and don't change anything else.",
    ],
    checklist: [
      "It says what I put in and what I get out",
      "I tested it with a real example, not made-up data",
      "I wrote down one thing it got wrong or left out",
    ],
    placeholder: "Tool: ...\nInput: ...\nOutput: ...\nTest run result: ...\nFix next: ...",
    feeds: 2,
  },
  "assistants-with-superpowers/agents-that-browse-and-click": {
    title: "A browsing task with stop points",
    goal: "Write a browsing job for an agent, such as comparing options, with the exact point where it must stop and ask before clicking anything final.",
    why: "An agent with a mouse can fill a cart as easily as read a page. A safe task names a read-only goal, and puts a hard stop before paying, sending, or signing in.",
    prompts: [
      "Browse [sites] and compare [options] for [need]. Report a table with prices and links. Do not log in, buy, submit forms, or click anything that commits me. Ask first.",
      "List every step you would take on this task and mark which ones change something.",
    ],
    checklist: [
      "The task is read-only unless I say otherwise",
      "It names the actions the agent must stop and ask before",
      "I decided what I'll verify on the real page",
    ],
    placeholder: "Compare: ...\nReport as: ...\nStop and ask before: paying, logging in, submitting, sending.",
    feeds: 3,
  },
  "assistants-with-superpowers/staying-in-control-approvals": {
    title: "Your approval rules for an assistant",
    goal: "Write three lists for your assistant: what it may do alone, what needs your yes first, and what it must never do.",
    why: "Good rules are about consequences. Reading and drafting are low risk. Sending, spending, deleting and sharing are hard to undo, so those need your yes every time.",
    prompts: [
      "My assistant handles [job] with access to [tools]. Suggest what it may do alone, what needs my approval, and what it should never do. Explain why for each.",
      "Here are my rules: [paste]. Describe the worst mistake they still allow.",
    ],
    checklist: [
      "Sending, spending, deleting and sharing are all on the ask-first or never list",
      "Every item names an action, not a feeling",
      "I found the worst thing my rules still allow",
    ],
    placeholder: "Alone: ...\nAsk me first: ...\nNever: ...",
    feeds: 3,
  },

  // privacy-and-safety
  "privacy-and-safety/what-never-to-paste": {
    title: "Your never-paste list with swaps",
    goal: "Write the kinds of information you will not put into a chat, with a safe swap for each, using your own life and work as examples.",
    why: "A rule you can use mid-task beats a vague worry. The swap matters most: \"replace names with Client A\" keeps the help and drops the risk.",
    prompts: [
      "I use AI for [work or life tasks]. List the kinds of information I should never paste in, and for each give a safe way to ask the same question without it.",
      "Here is a request I was about to send: [paste]. Rewrite it with the private details swapped out.",
    ],
    checklist: [
      "Each item names a specific kind of information, like account numbers or a client's name",
      "Each item has a swap I could do in ten seconds",
      "I tested the list on one real request I'd have sent",
    ],
    placeholder: "Never paste: [account numbers] -> swap: [Account X]\nNever paste: ... -> swap: ...",
    feeds: 0,
  },
  "privacy-and-safety/privacy-settings-that-matter": {
    title: "Your settings check-up notes",
    goal: "Open the privacy settings of the AI tool you use most and write what each setting does, what you chose, and why.",
    why: "Defaults are made for the company's convenience. A check-up works when you write the choice down, so in six months you can tell whether it changed or you forgot.",
    prompts: [
      "I use [tool]. What privacy settings should I look for, like chat history, memory, and using my chats to improve models? Tell me what to check, and don't assume my options.",
      "Here is what my settings page says: [paste]. Explain each option in plain words and what the safer choice usually is.",
    ],
    checklist: [
      "I looked at my real settings page, not a guess",
      "I wrote what I changed and what I left alone, with a reason",
      "I added a date to check again",
    ],
    placeholder: "Tool: ...\nChat history: ... (chose ... because ...)\nTraining on my chats: ...\nCheck again on: ...",
    feeds: 1,
  },
  "privacy-and-safety/ai-scams-and-voice-clones": {
    title: "Your scam rules and code word",
    goal: "Write your personal scam defence: a family code word, a callback rule, and the red flags you'll stop on.",
    why: "Under pressure you won't think clearly, so decide now. A code word and a rule like \"I always call back on the number I already have\" work even when the voice sounds perfect.",
    prompts: [
      "Help me design a scam defence for [me and my family]. Suggest a code word system, a callback rule, and the top red flags in urgent money requests. Keep it short enough to memorise.",
      "Here are my rules: [paste]. Play a scammer who sounds like a relative and try to get past them.",
    ],
    checklist: [
      "The code word was chosen by me and isn't guessable from social media",
      "The callback rule says which number I use",
      "The red flags are things I could spot in a real call",
    ],
    placeholder: "Code word: (share only in person)\nBefore sending money I: ...\nRed flags: urgency, secrecy, ...",
    feeds: 2,
  },
  "privacy-and-safety/sharing-chats-safely": {
    title: "A before-you-share checklist",
    goal: "Write the checks you'll do before sharing any AI chat or link, then run them on one real chat of yours.",
    why: "A share link can reach more people than you expect. The habit that protects you is rereading the whole chat for private details, then choosing who can open it.",
    prompts: [
      "Read this chat: [paste]. List anything private or identifying I should remove before sharing it, like names, numbers, places or work details.",
      "What questions should I ask myself about who can open a shared link, and how long it stays open?",
    ],
    checklist: [
      "The checklist includes rereading the whole chat, not just the top",
      "It says how I'll check who can open the link",
      "I ran it on one real chat and removed something",
    ],
    placeholder: "Before I share: 1) reread everything 2) remove names and numbers 3) check who can open it 4) ...",
    feeds: 3,
  },
  "privacy-and-safety/family-settings": {
    title: "A household AI agreement",
    goal: "Write a short agreement for your household about AI: which tools are fine, what's off limits, and which settings you'll turn on.",
    why: "Settings help, but talking helps more. A rule people helped write is one they'll follow, and it should cover what to do when something feels wrong, not only what's banned.",
    prompts: [
      "Help me draft a short household agreement about AI for [who lives in my home, ages]. Include what's allowed, what's off limits, and what to do if something upsetting appears.",
      "Which settings should I check in [tool] for a [age] user? Tell me where to look, don't assume.",
    ],
    checklist: [
      "It has what to do if something feels wrong, not just a list of bans",
      "Every rule is one a family member could explain back",
      "I listed the real settings I'll turn on and for which tool",
    ],
    placeholder: "We use AI for: ...\nWe don't: ...\nIf something feels wrong: ...\nSettings I'll turn on: ...",
    feeds: 3,
  },

  // thinking-with-ai-not-instead-of-it
  "thinking-with-ai-not-instead-of-it/over-reliance-traps": {
    title: "An honest map of how you use AI",
    goal: "List three ways you already use AI and mark each as helping, neutral, or a trap, with the sign that tells you which.",
    why: "A trap feels like a shortcut. The sign is that you can't do the task without it, or you stopped checking. Naming the sign is how you catch it early.",
    prompts: [
      "I use AI for [list]. For each, ask me one question to find out whether I'm still doing the thinking or just accepting answers. Don't judge until I answer.",
      "Based on my answers, which use is most likely a trap and what is a small change that would fix it?",
    ],
    checklist: [
      "Each of the three uses is something I really do",
      "Each one is marked helping, neutral, or trap, with a reason",
      "I named one small change for the trap",
    ],
    placeholder: "1. [use]: trap/neutral/helping because ...\n2. ...\n3. ...\nChange: ...",
    feeds: 0,
  },
  "thinking-with-ai-not-instead-of-it/make-it-argue-back": {
    title: "A decision, argued against",
    goal: "Take a real decision, ask the AI for the strongest case against it, and write what changed in your thinking and what didn't.",
    why: "AI tends to agree with you. Asking it to argue back is only useful if you then decide which objections are real, so the writing is your verdict on each.",
    prompts: [
      "I'm leaning toward [decision] because [reasons]. Argue against it as a smart sceptic who wants me to succeed. Give the three strongest objections, no flattery.",
      "Which of those objections would change your mind if you were me, and what fact would settle it?",
    ],
    checklist: [
      "The decision is a real one in my life or work",
      "I answered each objection: valid, weak, or need to find out",
      "I said what changed or why nothing did",
    ],
    placeholder: "Decision: ...\nObjection 1: ... -> valid / weak because ...\nWhat changed: ...",
    feeds: 1,
  },
  "thinking-with-ai-not-instead-of-it/spotting-bias": {
    title: "A bias check on one AI answer",
    goal: "Pick one AI answer about people or a debated topic and write what's assumed, what viewpoints are missing, and what you'd change.",
    why: "Bias is often what's left out. A good check asks who the answer assumes, who it ignores, and then tries a swapped version to see if the answer shifts.",
    prompts: [
      "Here is an answer you gave me: [paste]. What does it assume about the people involved, and which viewpoints or groups are missing?",
      "Rewrite the same question with [a different person, place or side], and show me whether the answer changed.",
    ],
    checklist: [
      "I tested a swapped version and compared the two answers",
      "I named at least one missing viewpoint",
      "I said what I'd change in the answer before using it",
    ],
    placeholder: "Answer I checked: ...\nAssumes: ...\nMissing: ...\nWhen I swapped [X], it ...\nI'd change: ...",
    feeds: 2,
  },
  "thinking-with-ai-not-instead-of-it/keeping-your-own-voice": {
    title: "A voice guide from your own writing",
    goal: "Write a short guide to how you really sound, with phrases you use, phrases you'd never write, and the rule you'll apply to AI drafts.",
    why: "Smooth AI writing sounds like everyone. A voice guide built from your real messages lets you spot the lines that aren't yours and cut them.",
    prompts: [
      "Here are three things I wrote: [paste]. Describe my voice: sentence length, words I favour, how I open and close. Quote examples from my text.",
      "Here's an AI draft: [paste]. Mark every line that doesn't sound like my voice guide, and say why.",
    ],
    checklist: [
      "It quotes real phrases I actually use",
      "It lists words or habits I'd never write",
      "I tested it by marking up one AI draft",
    ],
    placeholder: "I sound like: ...\nI often say: ...\nI'd never write: ...\nWhen AI drafts for me, I cut: ...",
    feeds: 3,
  },
  "thinking-with-ai-not-instead-of-it/when-not-to-use-ai": {
    title: "Your no-AI list with reasons",
    goal: "Write the tasks you'll do without AI and the reason for each: practice, judgement, presence, or someone else's rules.",
    why: "Skipping AI is a skill choice. If the struggle is how you learn, or the call needs you in the room, a reason written down makes it easier to hold the line.",
    prompts: [
      "My work and life include [list of tasks]. Help me sort them into: use AI freely, use AI carefully, and do without AI. Ask me why before you decide each one.",
      "For the tasks I put under do-without-AI, what would I lose if I used it anyway?",
    ],
    checklist: [
      "Each no-AI task has a reason, not just a feeling",
      "At least one is because I'm still learning the skill",
      "I included any place where a rule or policy says no AI",
    ],
    placeholder: "No AI for: [task] because ...\nAI carefully for: ...\nAI freely for: ...",
    feeds: 3,
  },

  // core-work-skills
  "core-work-skills/emails-and-messages": {
    title: "Your kickoff message for a real project",
    goal: "Write the email or chat message that starts your next project: what it is, what you need, from whom, and by when.",
    why: "A good kickoff can be answered without a reply asking what you meant. Lead with the ask and the date, and leave the AI's polite filler out.",
    prompts: [
      "Draft a message to [person] about [project]. I need [specific thing] by [date]. Make the ask the first line and keep it under 120 words. No filler.",
      "Here is my draft: [paste]. What question would the reader have to ask me before they could act?",
    ],
    checklist: [
      "The ask and the date are in the first two lines",
      "A reader could act without replying to ask what I meant",
      "I cut every line that sounds like it could be about anyone",
    ],
    placeholder: "Hi [name], I need [thing] from you by [date] so that [reason]. Here's what I know so far: ...",
    feeds: 0,
  },
  "core-work-skills/meeting-notes-and-action-items": {
    title: "Real meeting notes as actions",
    goal: "Turn the messy notes from a real meeting into decisions, action items with owners and dates, and open questions.",
    why: "Notes only matter if someone knows what to do next. An action without an owner is a wish, so make the AI mark gaps as unknown instead of guessing who's responsible.",
    prompts: [
      "Here are my raw notes from [meeting]: [paste]. List decisions, action items with owner and date, and open questions. If an owner or date is unclear, write unknown.",
      "Which action items depend on each other, and what is the first one that could get stuck?",
    ],
    checklist: [
      "Every action has an owner or says unknown",
      "I checked the actions against what was really said",
      "The open questions are listed, not guessed at",
    ],
    placeholder: "Decided: ...\nActions: [owner] to [do] by [date]\nOpen: ...",
    feeds: 1,
  },
  "core-work-skills/docs-and-reports": {
    title: "A summary written for one reader",
    goal: "Take a real document and write a summary for a named reader, with a line saying what that reader must decide or do.",
    why: "A summary for your boss and one for a new hire should look different. The good one picks what matters to that reader and ends with what they need to do.",
    prompts: [
      "Summarise [document] for [reader] who needs to [decision]. Maximum 120 words. Start with the conclusion, and end with what they need to do.",
      "Now rewrite it for [different reader]. Show me what you changed and why.",
    ],
    checklist: [
      "It names the reader and what they must decide",
      "The conclusion comes first",
      "I checked every fact in the summary against the document",
    ],
    placeholder: "For: [reader]\nBottom line: ...\nKey facts: ...\nWhat you need to do: ...",
    feeds: 2,
  },
  "core-work-skills/spreadsheets-and-formulas": {
    title: "A formula request you can test",
    goal: "Write the plain-words request for a formula you really need, with your column layout and three test rows where you know the right answer.",
    why: "A formula that looks right can be quietly wrong. Giving the AI your layout and testing against rows you can answer by hand is how you build trust in it.",
    prompts: [
      "My sheet has columns: [A: what, B: what, C: what]. I want [plain-words goal]. Write the formula for [spreadsheet tool] and explain each part in one line.",
      "Here are three rows and the answers I expect: [paste]. Does your formula give these? Walk through it.",
    ],
    checklist: [
      "I described my real columns and what each holds",
      "I picked test rows where I know the correct answer",
      "I checked what happens with an empty or odd cell",
    ],
    placeholder: "Columns: A = ..., B = ...\nI want: ...\nTest rows: row 2 should give ..., row 5 should give ...",
    feeds: 2,
  },
  "core-work-skills/slides-from-an-outline": {
    title: "A deck outline with one message each",
    goal: "Write the outline for a real presentation: the audience, the point to land, and one headline per slide that states a message.",
    why: "Slides are a story, not a pile of topics. A strong outline lets you read just the headlines and still get the argument, so trim any slide that doesn't help it.",
    prompts: [
      "I'm presenting to [audience] for [minutes]. I want them to [decision or belief]. Propose a slide outline: one headline per slide that states a message, not a topic.",
      "Which slide in this outline could I cut without losing the argument, and why?",
    ],
    checklist: [
      "I can read the headlines alone and follow the point",
      "Each slide has one message",
      "I cut at least one slide that didn't serve the decision",
    ],
    placeholder: "Audience: ...\nThey should: ...\n1. [headline as a sentence]\n2. ...",
    feeds: 2,
  },
  "core-work-skills/plans-and-project-tracking": {
    title: "A two-week plan with what could slip",
    goal: "Lay out the next two weeks of a real project: milestones, who's needed when, and the one or two things most likely to slip.",
    why: "AI doesn't know who is on holiday or what the boss will change. A good plan marks the risky dates and the people you depend on, so you can warn them early.",
    prompts: [
      "My project is [goal], due [date]. People involved: [names and roles]. Constraints: [holidays, approvals]. Draft a two-week plan with milestones, who's needed when, and what could slip.",
      "Which dependency in this plan is the most fragile, and what's my backup if it fails?",
    ],
    checklist: [
      "It uses my real dates and constraints, not generic weeks",
      "Each milestone has a person attached",
      "It names what is most likely to slip and what I'll do about it",
    ],
    placeholder: "Week 1: ...\nWeek 2: ...\nNeeded from others: ...\nMost likely to slip: ... Backup: ...",
    feeds: 3,
  },
  "core-work-skills/research-briefs": {
    title: "A one-page brief with a risk table",
    goal: "Write a one-page brief for a real project: the goal, key facts you've checked, the risks, and a small table of tasks, owners and status.",
    why: "A brief is for deciding what to do next, not for being right about everything. Mark each fact as checked or not, so the reader knows what to trust.",
    prompts: [
      "Help me write a one-page brief on [topic] for [reader]. Include the goal, five key facts with a source or note if unverified, risks, and open questions.",
      "Add a small table of tasks with owner and status. Mark what I still have to confirm myself.",
    ],
    checklist: [
      "Each key fact is marked checked or still to check",
      "The risks are specific to my project",
      "The task table has an owner and status on every row",
    ],
    placeholder: "Goal: ...\nKey facts (checked?): ...\nRisks: ...\nTasks: [task] | [owner] | [status]",
    feeds: 2,
  },

  // monday-at-acme
  "monday-at-acme/triage-30-emails": {
    title: "Your inbox triage rules",
    goal: "Write the rules you'd give an assistant for sorting your inbox into do now, this week, delegate and ignore, with a reason for each.",
    why: "Triage is a judgement about consequences. A good rule says who and what counts as urgent for you, and an assistant should flag the unclear ones instead of guessing.",
    prompts: [
      "Sort these emails into do now, do this week, delegate, ignore, with a one-line reason each: [paste]. My priorities are [list]. Mark anything unclear as unsure.",
      "Which of the emails you put in ignore could hurt me if it was actually important?",
    ],
    checklist: [
      "Each bucket has a rule I could explain to a colleague",
      "The assistant flags unsure ones instead of guessing",
      "I checked its ignore pile for anything that matters",
    ],
    placeholder: "Do now: from [people] or about [topics]\nThis week: ...\nDelegate: ...\nIgnore: ...\nUnsure: ask me",
    feeds: 0,
  },
  "monday-at-acme/prep-for-the-client-call": {
    title: "Half-page prep for a real call",
    goal: "Write a half-page prep for an important call of yours: the goal, three questions to ask, and the one thing you must not forget.",
    why: "Prep is deciding what you want from the call. Questions that reveal what the other person needs beat a list of topics, and one must-not-forget keeps you from drifting.",
    prompts: [
      "I have a call with [person or client] about [topic]. My goal is [goal]. Suggest three questions that reveal what they need, and one risk I might forget.",
      "Here is what I know about them: [notes]. What would they be worried about that I haven't mentioned?",
    ],
    checklist: [
      "It starts with my goal for the call",
      "The three questions are things I can't answer from my notes",
      "The must-not-forget is one specific item",
    ],
    placeholder: "Goal: ...\nAsk: 1) ... 2) ... 3) ...\nDon't forget: ...",
    feeds: 1,
  },
  "monday-at-acme/fix-the-broken-budget-sheet": {
    title: "A fix log for a numbers sheet",
    goal: "Write what was wrong in a real sheet of yours, how you found it, how you fixed it, and how you checked the total afterwards.",
    why: "Fixing numbers without knowing the plan behind them just moves the error. A fix log makes you state what the sheet should show, and then prove the fix with a check.",
    prompts: [
      "Here are the notes about what this sheet should show: [paste]. Before touching it, tell me what each section is meant to total and what would look wrong.",
      "I changed [what]. How can I check the total still adds up without rebuilding the sheet?",
    ],
    checklist: [
      "It says what the sheet is meant to show",
      "It names the specific cell or formula that was wrong",
      "It includes a check I ran after the fix",
    ],
    placeholder: "The sheet should show: ...\nWhat was wrong: ...\nHow I fixed it: ...\nHow I checked: ...",
    feeds: 2,
  },
  "monday-at-acme/turn-notes-into-a-deck": {
    title: "A deck's three points, in order",
    goal: "From your own messy notes, write the three points a deck should make, in order, with the decision you want from the audience.",
    why: "Notes have content but no order. Choosing three points and the decision at the end forces you to cut the rest, which is what makes a deck persuasive.",
    prompts: [
      "Here are my notes: [paste]. The audience is [who] and I want them to decide [decision]. Propose three points in order and say what each slide would say. Tell me what to cut.",
      "Is there a point in my notes that works against the decision I want? Which one and why?",
    ],
    checklist: [
      "There are exactly three points and each is a full sentence",
      "The last slide asks for the decision",
      "I cut something I liked because it didn't serve the goal",
    ],
    placeholder: "Decision I want: ...\nPoint 1: ...\nPoint 2: ...\nPoint 3: ...\nCut: ...",
    feeds: 2,
  },
  "monday-at-acme/write-the-weekly-update": {
    title: "A weekly update your manager reads",
    goal: "Write your real weekly update: what's done, what's blocked, what's next, and the one thing you need from your manager.",
    why: "People skim updates, so blockers go near the top and the ask should be impossible to miss. An honest short update builds more trust than a long polished one.",
    prompts: [
      "Turn these bullets into a weekly update for [manager]: done: [..], blocked: [..], next: [..]. Under 120 words. Put what I need from them first.",
      "What in my update sounds like I'm hiding a problem? Suggest a plainer way to say it.",
    ],
    checklist: [
      "What I need from my manager is easy to find",
      "Blockers are stated plainly, not buried or softened",
      "I read it as my manager and it takes under a minute",
    ],
    placeholder: "Need from you: ...\nDone: ...\nBlocked: ...\nNext: ...",
    feeds: 3,
  },

  // connectors-and-mcp-for-non-coders
  "connectors-and-mcp-for-non-coders/connect-mail-drive-calendar-chat": {
    title: "An inventory of what's connected",
    goal: "List every tool connected to an AI or that you might connect, and what the AI can see in each, in your own words.",
    why: "You can't manage access you've forgotten about. An honest inventory shows what the AI could read today, and often surprises you about what you said yes to months ago.",
    prompts: [
      "I use [tools] with [AI assistant]. For each tool, what could a connected assistant typically see and do? Ask me what I've connected before assuming.",
      "Which of these connections could expose other people's information, not just mine?",
    ],
    checklist: [
      "Each tool says what the AI can see, not just its name",
      "I checked my real settings page to see what's actually connected",
      "I flagged any tool that holds other people's information",
    ],
    placeholder: "Calendar: connected? sees ...\nEmail: connected? sees ...\nFiles: ...\nHolds others' info: ...",
    feeds: 0,
  },
  "connectors-and-mcp-for-non-coders/what-the-ai-can-see-permissions": {
    title: "A least-access plan per tool",
    goal: "For each connected tool, write the narrowest access that still does the job, and what you'll cut.",
    why: "Read-only is enough for most helping jobs. Every extra power is something that can go wrong at 2am, so each one should have a reason written down.",
    prompts: [
      "For my job [job] using [tool], what's the minimum access an assistant needs: read only, or also write? What can I safely turn off?",
      "If this connection was misused, what's the worst it could do with the access I currently have?",
    ],
    checklist: [
      "Each tool has read only or read and write, with a reason",
      "I cut at least one power I don't need",
      "I wrote the worst thing each tool could do if misused",
    ],
    placeholder: "[Tool]: needs: read only. Cut: ... Worst case: ...",
    feeds: 1,
  },
  "connectors-and-mcp-for-non-coders/ask-across-all-your-tools": {
    title: "A multi-tool ask, step by step",
    goal: "Write a request that uses two of your tools in order, naming each step, the exact file or item, and where the result goes.",
    why: "Vague multi-tool asks send the assistant guessing. Naming the file, the step order and the destination makes it easy to check, and shows where you want to pause.",
    prompts: [
      "Do this in order: 1) find [exact file or email] in [tool A], 2) [summarise or extract what], 3) show me the result before you send or post anything to [tool B].",
      "Which step in my request could go wrong if two files have a similar name?",
    ],
    checklist: [
      "Each step names the tool and the exact item",
      "It ends with showing me the result before anything is sent or shared",
      "I picked a task I really have, not a demo",
    ],
    placeholder: "1. In [tool], find ...\n2. Pull out ...\n3. Show me first, then put it in [tool].",
    feeds: 1,
  },
  "connectors-and-mcp-for-non-coders/approving-actions-safely": {
    title: "Your approve, ask and never lists",
    goal: "Write three lists for connected tools: actions the AI may do alone, actions that need your yes, and actions it must never take.",
    why: "Approvals are fatigue-prone, so decide before the prompt arrives. Anything that sends, deletes or shares should be hard to approve on autopilot.",
    prompts: [
      "My assistant is connected to [tools]. Draft three lists: do alone, ask me first, never do. Base it on how hard each action is to undo.",
      "Pretend you asked me to approve [action]. What should I check on that request before saying yes?",
    ],
    checklist: [
      "Anything that sends, deletes or shares is on ask or never",
      "Each list item is an action I could recognise in a prompt",
      "I wrote what I check before clicking approve",
    ],
    placeholder: "Alone: ...\nAsk first: ...\nNever: ...\nBefore I approve: ...",
    feeds: 2,
  },
  "connectors-and-mcp-for-non-coders/disconnecting-and-checking-history": {
    title: "A monthly connection check routine",
    goal: "Write a ten-minute monthly routine to review your connected tools, scan the activity history, and disconnect what you no longer use.",
    why: "Access you forgot about is still access. A routine with a date and a short list gets done, while good intentions don't.",
    prompts: [
      "Draft a ten-minute monthly checklist for reviewing my AI connections to [tools]: what to look at, what odd activity looks like, and when to disconnect.",
      "What would suspicious activity look like in the history of [tool]? Give me examples to spot.",
    ],
    checklist: [
      "It has a day each month and takes ten minutes or less",
      "It says what odd activity looks like",
      "It says when I disconnect, in plain terms",
    ],
    placeholder: "On the 1st of each month:\n1. Open ...\n2. Look for ...\n3. Disconnect if ...",
    feeds: 3,
  },

  // automations-without-code
  "automations-without-code/spot-repeatable-work": {
    title: "The task worth automating, described",
    goal: "Pick one repeatable task from your week and describe it: how often, how long, what the input looks like, and what done looks like.",
    why: "Good candidates are boring, frequent and have a clear finish. If you can't describe done, a machine can't either, and a rare high-stakes task isn't a good first pick.",
    prompts: [
      "Here's my weekly list of tasks: [list]. Which are most worth automating? Rank by how often, how clear the steps are, and how bad a mistake would be.",
      "Ask me five questions about [task] so we can describe it clearly: inputs, steps, what done looks like, and what can go wrong.",
    ],
    checklist: [
      "It says how often it happens and how long it takes",
      "It shows what a typical input looks like",
      "Done is described so I could judge it from the output alone",
    ],
    placeholder: "Task: ...\nHappens: ... times a week, ... minutes each\nInput looks like: ...\nDone means: ...",
    feeds: 0,
  },
  "automations-without-code/scheduled-ai-tasks": {
    title: "A self-contained scheduled prompt",
    goal: "Write a prompt that could run on its own every week with nobody there to answer questions, including what to do when info is missing.",
    why: "A scheduled prompt can't ask what you meant. It has to carry its own context, ask for the exact format, and say what to do when something is missing or odd.",
    prompts: [
      "Write a prompt that runs every [day] and does [task]. Nobody will be there to answer questions, so include the context, the output format, and what to do if information is missing.",
      "What could make this prompt produce a wrong result with no one watching? Add a safeguard for each.",
    ],
    checklist: [
      "It makes sense with no other chat before it",
      "It says what format the output should be in",
      "It says what to do when information is missing",
    ],
    placeholder: "Every [day], do [task] using [info]. Output format: ... If anything is missing or odd, say so and stop.",
    feeds: 1,
  },
  "automations-without-code/trigger-ai-step-action": {
    title: "Your flow in three parts",
    goal: "Write one automation as trigger, AI step and action: what starts it, exactly what the AI is told to do, and what happens to the result.",
    why: "The AI step is where it goes wrong, so write it like a good instruction. The action is where it can hurt, so draft or notify before anything gets sent.",
    prompts: [
      "My flow: when [trigger], the AI should [job], then [action]. Write the AI step instruction clearly, with the exact output format, and tell me where it could fail.",
      "Should this action be automatic or save a draft for my review? Argue both sides for my case.",
    ],
    checklist: [
      "The trigger is a specific event I could spot, not \"when needed\"",
      "The AI step says exactly what to produce and in what format",
      "The action is reversible, or a human approves it first",
    ],
    placeholder: "Trigger: when ...\nAI step: read ... and produce ...\nAction: save as draft / notify me / ...",
    feeds: 1,
  },
  "automations-without-code/no-code-automation-tools": {
    title: "A tool choice with your deal-breakers",
    goal: "Write what you need from a no-code automation tool for your task, then rule one out and say why.",
    why: "Picking a tool is picking constraints: price, which apps connect, who can see your data. Your deal-breakers decide it faster than feature lists do.",
    prompts: [
      "I want to automate [task] connecting [apps]. What should I compare in no-code automation tools: cost at my volume, supported apps, where my data goes, and how easy it is to pause?",
      "Here are two tools I'm considering: [A], [B]. Ask me what my deal-breakers are before you compare them.",
    ],
    checklist: [
      "I listed deal-breakers like cost, data location, or a missing app",
      "I checked the tool's own pages for the facts, not just the AI's summary",
      "I ruled one option out and wrote why",
    ],
    placeholder: "I need: connects [apps], cost under ..., data stays ...\nDeal-breakers: ...\nRuled out: ... because ...",
    feeds: 1,
  },
  "automations-without-code/test-before-you-trust": {
    title: "A five-case test of your AI step",
    goal: "Run five real examples through your AI step by hand, including one odd one, and record what came out and whether you'd trust it.",
    why: "Five real cases teach more than any promise. The odd case shows how it fails, and where a mistake would cost you is where a human check belongs.",
    prompts: [
      "Here is my AI step instruction: [paste]. Here are five real inputs: [paste]. Run each and show the output next to the input, so I can judge them.",
      "Which of these five outputs would you worry about if no one checked it? What would make it fail?",
    ],
    checklist: [
      "All five inputs are real, and one is unusual",
      "I recorded the output of each, not just my overall feeling",
      "I wrote where a human must check before anything is sent",
    ],
    placeholder: "Case 1: input ... -> output ... OK/not OK\n...\nOdd case: ...\nHuman checks: ...",
    feeds: 2,
  },
};
