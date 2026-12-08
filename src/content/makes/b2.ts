import type { Piece } from "@/lib/types";

export const MAKES_B2: Record<string, Piece> = {
  // make-a-game-with-ai
  "make-a-game-with-ai/describe-your-game": {
    title: "My game, in words",
    goal: "Write a short description of your own game so the AI can build it: what you see, what you do, and how you win.",
    why: "The AI builds what you say, not what you think. If you say what you see, what you do and how you win, the first try will be much closer.",
    prompts: [
      "I want to make a game about [my idea]. Ask me three short questions to find out what the player sees, what they do and how they win.",
      "Here is my game idea: [paste]. Tell me what is missing, in kid words.",
    ],
    checklist: ["It says what the player sees", "It says what the player does", "It says how you win or lose"],
    placeholder: "In my game you see... You move... You win when... You lose if...",
  },
  "make-a-game-with-ai/watch-the-ai-build-it": {
    title: "My director note",
    goal: "Write one short note to the AI builder that says what to build first and what to leave out for now.",
    why: "A good director picks one thing at a time. Start small, so you can see what the builder did and say yes or no.",
    prompts: [
      "I am the director of my game about [my idea]. Help me pick the very first small thing to build and one thing to wait on.",
      "Here is my note: [paste]. Is it small enough for a first build?",
    ],
    checklist: ["It asks for only one thing first", "It says one thing to wait on", "I could tell if the AI did it right"],
    placeholder: "First, please build... Do not add... yet.",
  },
  "make-a-game-with-ai/change-one-thing-at-a-time": {
    title: "My list of small changes",
    goal: "Turn your big wish list for your game into a list of tiny changes, one at a time, in the order you will ask.",
    why: "Ten changes at once means you cannot tell which one broke it. One small change, then look, then the next.",
    prompts: [
      "My game wish list is: [my wishes]. Help me split it into tiny changes, one per step, with the easiest first.",
      "Which of these changes could go wrong? [paste list]. Which should I do first?",
    ],
    checklist: ["Each step is only one change", "The easy ones come first", "I will look at the game after every step"],
    placeholder: "1. Make the player a bit bigger\n2. ...\n3. ...",
  },
  "make-a-game-with-ai/squash-bugs-by-explaining": {
    title: "A bug report that works",
    goal: "Write a bug report for something odd in your game: what you did, what you thought would happen, and what happened.",
    why: "The AI cannot see your screen. A clear report with three parts gets a fix much faster than saying it is broken.",
    prompts: [
      "My game has a bug. Here is what I did: [steps]. Help me write a clear bug report with what I expected and what happened.",
      "Here is my bug report: [paste]. What would you still need to know to fix it?",
    ],
    checklist: ["It says what I did before the bug", "It says what I thought would happen", "It says what happened instead"],
    placeholder: "I did... I thought... But instead...",
  },
  "make-a-game-with-ai/publish-to-the-class-arcade": {
    title: "My arcade check list",
    goal: "Make a check list for your game before you share it: does it work, is it kind, and is it free of personal facts?",
    why: "Sharing is a good moment to stop and check. A game for the class arcade should work, be kind, and keep your private facts safe.",
    prompts: [
      "I am going to share my game about [my idea] with my class. Help me make a short check list: does it work, is it kind, is it safe.",
      "Here is my check list: [paste]. What did I forget?",
    ],
    checklist: ["It checks that the game works from start to end", "It checks that nothing in it is unkind", "It checks there is no full name, address or school"],
    placeholder: "Before I share: I played it all the way. Everything is kind. I left out...",
  },

  // game-studio-jr
  "game-studio-jr/describe-it-build-it": {
    title: "A game director brief",
    goal: "Write one clear brief for your game: the player, the goal, and the one thing that makes it yours.",
    why: "A director says what they want, not how to code it. The best brief is short and has one special thing only your game has.",
    prompts: [
      "I want to make a game about [my idea]. Help me write a short brief: who the player is, what they try to do, and what is special.",
      "Here is my brief: [paste]. Make it shorter but keep the special part.",
    ],
    checklist: ["It says who the player is", "It says the goal", "It has one special thing only my game has"],
    placeholder: "You are a... Your goal is... What is special is...",
  },
  "game-studio-jr/make-it-move": {
    title: "How my player should feel",
    goal: "Write how your player should move: snappy or floaty, fast or slow, and why that fits your game.",
    why: "Two games can move the same distance and feel very different. Pick the feel on purpose, then you can ask for it.",
    prompts: [
      "My player in my game about [my idea] is a [player]. Help me pick words for how it should move: snappy or floaty, fast or slow.",
      "Here is how I want it to move: [paste]. Give me three words I can tell the builder.",
    ],
    checklist: ["It says snappy or floaty", "It says why that fits my game", "I tried it and felt the difference"],
    placeholder: "My player should feel... because...",
  },
  "game-studio-jr/add-a-score": {
    title: "My score and rewards plan",
    goal: "Plan how your game scores: what earns points, what costs you, and what makes a player say one more try.",
    why: "A score tells players how they are doing. Fair rules and small rewards make people want one more go.",
    prompts: [
      "My game is about [my idea]. Help me list what earns points, what takes them away, and one fun reward.",
      "Here is my score plan: [paste]. Is anything unfair?",
    ],
    checklist: ["It says what earns points", "It says what costs points or ends the game", "It would make a player try again"],
    placeholder: "You get points for... You lose when... A fun reward is...",
  },
  "game-studio-jr/make-it-yours-with-sliders": {
    title: "My best slider settings",
    goal: "Pick the sliders in your game, write your best setting for each, and say how each one changes the feel.",
    why: "Sliders let you test a feel in seconds. Writing down the best setting means you can find it again.",
    prompts: [
      "My game has sliders for [slider names]. Help me test each one: what to try, and what to look for.",
      "I want my game to feel [how]. Which sliders should I change?",
    ],
    checklist: ["I tried each slider up and down", "I wrote my best number for each", "I can say what each one changes"],
    placeholder: "Player speed: ... because it feels...\nFall speed: ... because...",
  },
  "game-studio-jr/share-it-with-a-grown-up": {
    title: "My playtest notes",
    goal: "Watch a grown-up play your game without helping, and write what they did, what confused them, and one fix.",
    why: "The best playtest is a quiet one. What you see them do tells you more than what they say.",
    prompts: [
      "I will watch someone play my game about [my idea]. Give me five things to look for while I stay quiet.",
      "Here are my notes: [paste]. Which one fix should I do first?",
    ],
    checklist: ["I stayed quiet while they played", "I wrote what they did, not what I hoped", "I picked just one fix"],
    placeholder: "They tried... They got stuck at... My one fix is...",
  },

  // my-first-agent
  "my-first-agent/plans-and-steps": {
    title: "My agent's job and plan",
    goal: "Pick a chore for your agent and write its plan in five or six small steps, in order.",
    why: "An agent works best with a plan of small steps. If a step is too big, it is hard to check.",
    prompts: [
      "I want an agent to help with [my chore]. Break it into five or six small steps in order, in kid words.",
      "Here is my plan: [paste]. Is any step too big? Split it.",
    ],
    checklist: ["It has five or six steps", "Each step is small and clear", "The steps are in the right order"],
    placeholder: "Job: ...\n1. ...\n2. ...",
    feeds: 0,
  },
  "my-first-agent/tools-calculator-map-paint": {
    title: "A tool for every step",
    goal: "For each step of your plan, name the tool your agent would use and why that tool fits.",
    why: "The right tool does what words cannot. A calculator for sums, a map for places. A wrong tool wastes time.",
    prompts: [
      "My agent's plan is: [steps]. For each step, which tool fits best: calculator, map, paint, search or calendar? Say why.",
      "Here are my tool picks: [paste]. Did I pick any wrong?",
    ],
    checklist: ["Every step has a tool", "I said why each tool fits", "I did not pick a tool just because it is cool"],
    placeholder: "Step 1: calculator, because...",
    feeds: 1,
  },
  "my-first-agent/agent-maze-race": {
    title: "My agent's maze walk",
    goal: "Walk your plan like a maze: write what the agent does at each turn and mark one wrong turn it could take.",
    why: "Walking the plan step by step shows where an agent could go wrong. Spot the wrong turn before it happens.",
    prompts: [
      "Here is my agent plan: [steps]. Pretend you are the agent. Walk it step by step and tell me where you could take a wrong turn.",
      "What could I add to my plan so the agent avoids that wrong turn?",
    ],
    checklist: ["I wrote what happens at every turn", "I marked one wrong turn", "I wrote how the agent avoids it"],
    placeholder: "Turn 1: it... Wrong turn: it could... To avoid it...",
    feeds: 2,
  },
  "my-first-agent/when-agents-get-stuck": {
    title: "My agent's stuck plan",
    goal: "Write what your agent does when a tool fails, an answer looks odd, or it is not sure.",
    why: "A good agent stops and says so. It does not guess. Telling it what to do when stuck keeps it safe.",
    prompts: [
      "My agent does [my chore]. Give me three ways it could get stuck and what a careful agent should do each time.",
      "Here is my stuck plan: [paste]. Does it ever just guess?",
    ],
    checklist: ["It covers a tool that fails", "It covers an answer that looks odd", "The agent stops and asks instead of guessing"],
    placeholder: "If a tool fails, the agent... If an answer looks odd...",
    feeds: 3,
  },
  "my-first-agent/agents-need-permission": {
    title: "My agent's permission rules",
    goal: "Make three lists for your agent: what it can do alone, what it must ask about first, and what it may never do.",
    why: "You are the boss. Big or hard-to-undo things need a yes from you first, and a no is always okay.",
    prompts: [
      "My agent helps with [my chore]. Help me sort what it can do alone, what it must ask about, and what it must never do.",
      "Here are my rules: [paste]. Is anything risky in the do-alone list?",
    ],
    checklist: ["Anything hard to undo is in the ask-first list", "There is at least one never rule", "Nothing risky is in the do-alone list"],
    placeholder: "Alone: ...\nAsk me first: ...\nNever: ...",
    feeds: 4,
  },

  // comic-creator
  "comic-creator/plan-your-panels": {
    title: "My four-panel story",
    goal: "Write your comic story in four panels, one sentence each: setup, build-up, twist, ending.",
    why: "A short story needs a twist. Plan the boxes first and the pictures get much easier to ask for.",
    prompts: [
      "I want a four-panel comic about [my idea]. Help me plan setup, build-up, twist and ending, one sentence each.",
      "Here is my story: [paste]. Is the twist a surprise?",
    ],
    checklist: ["It has four panels", "Panel three has a twist", "Each panel is just one sentence"],
    placeholder: "1. Setup: ...\n2. Build-up: ...\n3. Twist: ...\n4. Ending: ...",
    feeds: 0,
  },
  "comic-creator/keep-a-character-the-same": {
    title: "My character sheet",
    goal: "Write a character sheet: a name, three looks that never change, and how your character acts.",
    why: "Paste the same words in every prompt and your hero looks the same each time. Clear features work best.",
    prompts: [
      "My comic hero is [my hero]. Help me pick three clear looks, like colors and clothes, that I can repeat in every prompt.",
      "Here is my character sheet: [paste]. Which look is hard to draw the same way?",
    ],
    checklist: ["My character has a name", "I picked three looks that never change", "It says how my character acts"],
    placeholder: "Name: ...\nLooks: 1... 2... 3...\nActs: ...",
    feeds: 1,
  },
  "comic-creator/speech-bubbles": {
    title: "My speech bubbles",
    goal: "Write the words for every bubble in your comic, eight words or fewer each, in your hero's voice.",
    why: "Short words fit in the bubble and let the picture do the work. A voice makes your hero feel real.",
    prompts: [
      "My hero is [hero] and talks like [voice]. Suggest short bubbles, eight words or fewer, for this panel: [panel].",
      "Make these bubbles shorter: [paste]. Keep the voice.",
    ],
    checklist: ["Every bubble is eight words or fewer", "It sounds like my character", "The picture shows what the words do not need"],
    placeholder: "Panel 1: \"...\"\nPanel 2: \"...\"",
    feeds: 3,
  },
  "comic-creator/print-your-comic": {
    title: "My comic print check list",
    goal: "Write a title, the page layout, and a final check list for printing or sharing your comic.",
    why: "A last check catches odd things. Saying you made it with AI help is honest, and it is cool.",
    prompts: [
      "My comic is called [title] and has four panels. Help me make a check list to fix odd things before I print or share it.",
      "How should I say I made my comic with AI help? Give me one short, honest line.",
    ],
    checklist: ["It has a title", "It checks every panel for odd things", "It says the comic was made with AI help"],
    placeholder: "Title: ...\nLayout: ...\nCheck: panels in order, ...",
    feeds: 4,
  },

  // ai-music-and-voices
  "ai-music-and-voices/describe-a-beat": {
    title: "My beat brief",
    goal: "Describe your beat in words: the speed, the mood, three instruments, and what it is for.",
    why: "Music tools turn words into sound. The clearer your words, the closer you get to the beat in your head.",
    prompts: [
      "I want a beat for [what it is for]. Help me say the speed, the mood and three instruments in a short brief.",
      "Here is my beat brief: [paste]. Which words are too vague?",
    ],
    checklist: ["It says how fast it is", "It names three instruments", "It says what the beat is for"],
    placeholder: "A slow, calm beat with piano, soft drums and... for...",
    feeds: 0,
  },
  "ai-music-and-voices/write-lyrics-together": {
    title: "My lyrics, my best lines",
    goal: "Write four to eight lines about something you care about, and keep your best AI lines as your own choices.",
    why: "The AI can suggest rhymes. You decide what to keep. Your own ideas make the song feel like yours.",
    prompts: [
      "I want a song about [what I care about]. Give me five rhyming line ideas and I will pick the best.",
      "Here are my lyrics: [paste]. Which line sounds like it could be about anything?",
    ],
    checklist: ["It has four to eight lines", "At least one line is all mine", "I threw away lines that could be about anything"],
    placeholder: "Line 1...\nLine 2...",
    feeds: 1,
  },
  "ai-music-and-voices/voice-clones-need-permission": {
    title: "My voice rule",
    goal: "Write your voice rule: who may sing your song, what is okay to copy, and what needs a yes first.",
    why: "A voice belongs to a person. Ask first and take a no. A clear rule keeps your song kind.",
    prompts: [
      "I am making a song. Help me write a short voice rule about when I need someone's okay to use a voice like theirs.",
      "Here is my voice rule: [paste]. Is there a time it is not clear?",
    ],
    checklist: ["It says to ask first", "It says a no means no", "It says who sings my song"],
    placeholder: "I will only use a voice if... I will always ask... If they say no...",
    feeds: 2,
  },

  // ai-detective
  "ai-detective/is-this-bot-fair": {
    title: "My fairness guess",
    goal: "Pick one AI tool and write one sentence guessing where it might be unfair, and who it might be unfair to.",
    why: "A good detective starts with a guess you can test. A small, clear guess is better than a big one.",
    prompts: [
      "I want to check if [AI tool] is fair. Help me find one place it might treat people differently, in kid words.",
      "Here is my guess: [paste]. How can I make it easier to test?",
    ],
    checklist: ["It names one tool", "It says who it might be unfair to", "I could test it by changing just one thing"],
    placeholder: "I think [tool] might be unfair to... because...",
    feeds: 0,
  },
  "ai-detective/test-it-like-a-scientist": {
    title: "My bot test plan",
    goal: "Write a test plan: what you will change, what stays the same, and how many times you will ask.",
    why: "Change one thing and keep the rest the same. Then a different answer tells you something real.",
    prompts: [
      "I want to test if [tool] treats [group A] and [group B] the same. Help me write two questions that differ in only one detail.",
      "Here is my test plan: [paste]. Did I change more than one thing?",
    ],
    checklist: ["I change only one detail", "Everything else stays the same", "I will ask more than once"],
    placeholder: "I will change... I will keep... I will ask it... times.",
    feeds: 1,
  },
  "ai-detective/report-what-you-find": {
    title: "My bias report",
    goal: "Write a short report: your question, your test, what happened, what it might mean and what you cannot be sure of.",
    why: "Honest reports stick to what you saw. Saying what you are not sure about makes people trust you more.",
    prompts: [
      "I tested [tool] and saw: [my results]. Help me write a short report with what I saw and what I cannot be sure of.",
      "Here is my report: [paste]. Did I say anything I did not really see?",
    ],
    checklist: ["It only says what I really saw", "It says what I am not sure about", "It says who to tell if something looks unfair"],
    placeholder: "My question was... I tried... I saw... I am not sure about...",
    feeds: 3,
  },

  // ai-for-school-honestly
  "ai-for-school-honestly/tutor-and-quiz-modes": {
    title: "My tutor and quiz prompts",
    goal: "Write a tutor prompt and a quiz prompt for one real subject you are studying right now.",
    why: "A tutor asks you questions before it explains. A quiz tests what you can recall, not what you can look up.",
    prompts: [
      "Act as my tutor for [subject, topic]. Ask me one question at a time and wait for my answer before you explain anything.",
      "Quiz me on [topic] with ten questions, one at a time. Do not give the answer until I try. Tell me what I got wrong.",
    ],
    checklist: ["The tutor asks me before it explains", "The quiz waits for my answer", "Both name my real subject and topic"],
    placeholder: "Tutor: Act as my [subject] tutor...\nQuiz: Ask me...",
    feeds: 0,
  },
  "ai-for-school-honestly/research-with-citations": {
    title: "My research routine",
    goal: "Write your own routine for research with AI: how you ask, how you check each source, and how you cite it.",
    why: "AI can invent sources. A real citation is one you opened and read. A routine keeps you honest when you are rushed.",
    prompts: [
      "I am researching [topic] for [class]. Give me search ideas and key questions, not sources. How do I find real ones?",
      "Here is my research routine: [paste]. Where could a made-up source slip through?",
    ],
    checklist: ["Every source gets opened and read by me", "It says what I do when I cannot find a source", "It says how I cite and name the AI help"],
    placeholder: "1. Ask AI for leads, not facts.\n2. Open every source.\n3. ...",
    feeds: 1,
  },
  "ai-for-school-honestly/essay-feedback-without-cheating": {
    title: "My feedback line",
    goal: "Write your own line for essays: what you will ask AI for, what you never will, and the exact feedback prompt you will use.",
    why: "A coach tells you where your essay is weak. A ghostwriter hands over your thinking. Know which one you are asking for.",
    prompts: [
      "Here is my draft: [paste]. Do not rewrite it. Tell me the three weakest parts and ask me a question about each.",
      "Check my line between feedback and cheating: [paste]. Where might it blur?",
    ],
    checklist: ["It lists what I will not ask for", "The prompt tells the AI not to rewrite", "It matches my school's rules on AI"],
    placeholder: "I will ask for... I will never ask for... My feedback prompt is...",
    feeds: 2,
  },
  "ai-for-school-honestly/exam-plans-and-schedules": {
    title: "My two-week exam plan",
    goal: "Build a day-by-day plan for a real exam: study blocks, quiz days, rest, and your real busy times.",
    why: "AI cannot know your week unless you tell it. A good plan tests you, spaces topics out, and has rest.",
    prompts: [
      "My exam on [subject] is on [date]. Topics: [list]. I am busy on [days]. Make a two-week plan with quiz days and rest.",
      "Here is my plan: [paste]. Where is it too packed to actually do?",
    ],
    checklist: ["It works around my real busy days", "It has quiz days, not just reading", "It has rest and slack time"],
    placeholder: "Mon: topic A, 40 min.\nTue: ...\nSat: quiz day...",
    feeds: 3,
  },

  // create-with-ai
  "create-with-ai/video-thumbnails-and-edits": {
    title: "A video and thumbnail plan",
    goal: "Write the plan for one real video of yours: the hook, three beats, and a thumbnail with its words.",
    why: "Decide the point, the audience and the look first. A thumbnail has to read at tiny size: one subject, big shapes, few words.",
    prompts: [
      "I'm making a video about [topic] for [audience]. Suggest three hooks for the first five seconds, and what the thumbnail should show.",
      "Here is my video plan: [paste]. What would make someone scroll past it?",
    ],
    checklist: ["The hook works in five seconds", "The thumbnail has one subject and few words", "I can say who the video is for"],
    placeholder: "Hook: ...\nBeat 1: ...\nBeat 2: ...\nBeat 3: ...\nThumbnail: ...",
    feeds: 1,
  },
  "create-with-ai/music-and-voice": {
    title: "My sound brief and credit",
    goal: "Write the music or voice brief for one of your pieces, and say what is AI-made and what is yours.",
    why: "Mood, tempo and tone get you closer. Being clear about what the AI made and what you did is honest and protects you.",
    prompts: [
      "I need music for [piece], a [mood] feel. Help me write a brief with tempo, instruments and where it should rise or fall.",
      "Here is my sound brief: [paste]. Is there anything that copies a real artist or voice?",
    ],
    checklist: ["It names mood, tempo and instruments", "It does not copy a real person's voice", "It says what the AI made and what I made"],
    placeholder: "Mood: ... Tempo: ... AI made: ... I made: ...",
    feeds: 2,
  },
  "create-with-ai/build-a-portfolio": {
    title: "My portfolio page",
    goal: "Write your portfolio page: a short about-me with no personal details, then your three projects and what you did.",
    why: "Three projects you can talk about beat twenty you cannot. Say what YOU did, even if AI helped.",
    prompts: [
      "My three projects are [list]. Help me write one honest line for each about what I did and what the AI did.",
      "Here is my about-me: [paste]. Does it share anything personal I should cut, like my school or location?",
    ],
    checklist: ["Each project says what I did myself", "The about-me has no personal details", "It names only my best three"],
    placeholder: "About me: ...\nProject 1: ... What I did: ...",
    feeds: 3,
  },
  "create-with-ai/credit-and-copyright": {
    title: "My credits and rules",
    goal: "Write the credits for everything on your page, plus a check list for what you can and cannot use.",
    why: "Copyright covers songs, photos and drawings. Using someone's work without a yes can get your video taken down.",
    prompts: [
      "My page uses [images, music, tools]. Help me write a credits line for each and flag any I might not be allowed to use.",
      "Here is my copyright check list: [paste]. What kinds of things does it miss?",
    ],
    checklist: ["Everything on the page has a credit", "It says how I get permission", "It names where the AI helped"],
    placeholder: "Credits: photo by..., music from..., AI help: ...\nCheck: do I have a yes?",
    feeds: 4,
  },

  // code-an-app-with-an-agent
  "code-an-app-with-an-agent/idea-to-plan": {
    title: "My app in one page",
    goal: "Write a one-page plan: your app in one sentence, who it is for, and the three things it must do.",
    why: "A tiny app that works beats a big one that does not. Cut anything that is not in the smallest useful version.",
    prompts: [
      "My app idea is [idea] for [who]. Help me shrink it to the smallest useful version with only three things it must do.",
      "Here is my plan: [paste]. What could I cut and still have a useful app?",
    ],
    checklist: ["It names one person who would use it", "It has exactly three must-do things", "I cut at least one idea for later"],
    placeholder: "My app helps [who] to... It must: 1... 2... 3... Later: ...",
    feeds: 0,
  },
  "code-an-app-with-an-agent/build-with-a-coding-agent": {
    title: "My first three agent tasks",
    goal: "Write the first three tasks you will give the coding agent, one clear job each, from the screen to the first button.",
    why: "One clear task at a time lets you review what changed. If it is too big you cannot tell what went wrong.",
    prompts: [
      "My app is [app] with these features: [list]. Write three small tasks for a coding agent, in order, each doing just one thing.",
      "Here are my tasks: [paste]. Is any task still too big to review?",
    ],
    checklist: ["Each task does just one thing", "The order starts with the screen, then a button", "I can check each task by looking at the app"],
    placeholder: "Task 1: Make a screen that shows...\nTask 2: ...\nTask 3: ...",
    feeds: 1,
  },
  "code-an-app-with-an-agent/read-what-it-changed": {
    title: "My review of the agent's changes",
    goal: "Write a review of one agent change: what it did right, what it did wrong, and what surprised you.",
    why: "The summary says what the agent thinks it did. The diff shows what it did. Surprise files or deleted lines are the clue.",
    prompts: [
      "Here is a diff from my coding agent: [paste]. List every file and what changed, and flag anything I did not ask for.",
      "Here is my review: [paste]. What did I miss that a careful reader would catch?",
    ],
    checklist: ["I read the diff, not just the summary", "I found something the agent did that I did not ask for", "I decided to keep, fix or undo it"],
    placeholder: "Right: ...\nWrong: ...\nSurprise: ...\nDecision: keep / fix / undo.",
    feeds: 2,
  },
  "code-an-app-with-an-agent/ship-it-to-friends": {
    title: "My test invite and feedback log",
    goal: "Write a short invite to test your app and a feedback log for three testers, with what they tried and where they got stuck.",
    why: "Friends find what you cannot. Ask them to try one thing and watch, and check your app for private data before you share.",
    prompts: [
      "My app is [app] and is for [who]. Write a friendly three-line invite asking a friend to try one task and tell me where they got stuck.",
      "Here is my safety check before I share: [paste]. What private data could slip into a shared app?",
    ],
    checklist: ["The invite asks them to try one task", "The log has what they tried and where they got stuck", "I checked for private data before sharing"],
    placeholder: "Tester 1: tried... stuck at... Tester 2: ...",
    feeds: 3,
  },

  // ai-and-your-future
  "ai-and-your-future/jobs-that-are-changing": {
    title: "Two fields, task by task",
    goal: "Pick two fields you are curious about and list what AI changes and what it does not, task by task, in each.",
    why: "Tasks change before jobs do. Looking at the tasks is more useful than guessing whether a job survives.",
    prompts: [
      "List the main tasks of a [field] job. For each, say whether AI helps a lot, a little, or not at all, and why.",
      "Here is my take on [field]: [paste]. What am I missing about how this work is really done?",
    ],
    checklist: ["I split each field into tasks, not just the job name", "Each field has something AI does not change", "I checked at least one claim from the AI"],
    placeholder: "Field 1: [name]. Changes: ... Does not change: ...",
    feeds: 0,
  },
  "ai-and-your-future/skills-that-matter": {
    title: "My five skills to build",
    goal: "Choose five skills to build over the next year, mixing people skills, thinking skills and tool skills, with a first step for each.",
    why: "Tools change but some skills carry over. A skill with a first step you can start this week is a plan, not a wish.",
    prompts: [
      "I'm interested in [fields]. Suggest skills that will still matter, split into people, thinking and tool skills.",
      "Here is my list of skills: [paste]. Which ones will AI make less useful, and which more?",
    ],
    checklist: ["I have at least one of each: people, thinking, tool", "Each skill has a first step this week", "I did not just pick what the AI listed first"],
    placeholder: "People: ... first step: ...\nThinking: ...\nTool: ...",
    feeds: 1,
  },
  "ai-and-your-future/projects-for-college-apps": {
    title: "A project plan that proves it",
    goal: "Plan one real project for this year that shows two of your skills, with a first step you can do this week.",
    why: "A small project that solved a real problem says more than a list of clubs. A real first step beats a big idea.",
    prompts: [
      "I care about [interest] and want to show [two skills]. Suggest three small project ideas I could finish this year.",
      "Here is my project plan: [paste]. What would make a reader believe I really did it?",
    ],
    checklist: ["It solves a problem for a real person", "It shows two named skills", "It has a first step I can do this week"],
    placeholder: "Project: ... For: ... Shows: ... First step: ...",
    feeds: 2,
  },
  "ai-and-your-future/using-ai-on-applications-honestly": {
    title: "My rules for AI on applications",
    goal: "Write your own rules for using AI on essays and applications, and one line for how you would say it if asked.",
    why: "Applications exist so readers hear YOU. Rules written before you are stressed are easier to keep, and policies differ by school.",
    prompts: [
      "I'm applying to [schools or programs]. Help me list what is fine, a gray area, or not okay for AI use on an essay.",
      "Here are my rules: [paste]. Where would a reader think I crossed a line?",
    ],
    checklist: ["It says what I will do myself", "It matches the policy of my real schools", "I have a one-line honest answer if someone asks"],
    placeholder: "I will write the first draft myself. I may use AI to... I will not...",
    feeds: 3,
  },

  // deepfakes-scams-and-you
  "deepfakes-scams-and-you/spotting-fakes": {
    title: "My five-step fake check",
    goal: "Write your own five-step check for a suspicious image, video or voice message, that works even without spotting a flaw.",
    why: "No single clue works every time. Checking who posted it, where it came from and whether it pushes you works better.",
    prompts: [
      "I saw a [video, image or voice message] that felt off. Give me five checks that look beyond the picture itself.",
      "Here is my check: [paste]. How could a good fake still get past it?",
    ],
    checklist: ["It checks the source, not just how it looks", "It has a step for when something pushes me to act", "I tried it on a real example"],
    placeholder: "1. Who posted it?\n2. Where else is it?\n3. ...",
    feeds: 0,
  },
  "deepfakes-scams-and-you/blackmail-and-scam-scripts": {
    title: "My replies to pressure tricks",
    goal: "List the pressure tricks scammers use and write one short, safe reply for each that you could actually send.",
    why: "Scammers use fear, rush and secrecy. A reply ready ahead of time keeps you from reacting in panic.",
    prompts: [
      "List the common pressure tricks in scam messages to teens, like rush, secrecy and fear. Give an example of each, no real names.",
      "Here are my replies: [paste]. Does any give away info or keep the chat going?",
    ],
    checklist: ["Each trick has its own short reply", "No reply gives out private info", "Each reply ends the chat or sends me to an adult"],
    placeholder: "Trick: 'Do it now.' Reply: 'I will check with...'",
    feeds: 1,
  },
  "deepfakes-scams-and-you/what-to-do-and-who-to-tell": {
    title: "My first-hour plan and people",
    goal: "Write what you will do in the first hour after something scary happens, and who you would tell and what you would say first.",
    why: "It is not your fault, and you are not alone. A plan and a first sentence ready make it easier to ask for help.",
    prompts: [
      "If someone sends a fake image of me or threatens me, what are the first steps to take in the first hour? Keep it calm and clear.",
      "Here are the people I'd tell: [paste]. Help me write one first sentence to start the talk.",
    ],
    checklist: ["It says to stop replying and save proof", "It names real people, in order", "It has a first sentence I could really say"],
    placeholder: "First hour: stop, save proof, ... I'd tell: ... I'd start with: 'I need help with...'",
    feeds: 2,
  },

  // ai-and-your-mind
  "ai-and-your-mind/companion-bots": {
    title: "My honest note on companion bots",
    goal: "Write what companion bots are good for, what they cannot do, and one honest note on how you feel using one.",
    why: "Companion bots sound caring, but they do not know you. Being honest about how it feels keeps you in charge.",
    prompts: [
      "Give me an honest take on what an AI companion can and cannot be for a teen. Don't flatter me.",
      "Here is my note: [paste]. Is there anything I am not being honest with myself about?",
    ],
    checklist: ["It says one thing bots are good for", "It says one thing they cannot do", "It has one honest note about me, not everyone"],
    placeholder: "Good for: ... Cannot: ... How I feel when I use it: ...",
    feeds: 0,
  },
  "ai-and-your-mind/when-to-talk-to-a-real-person": {
    title: "My people-first list",
    goal: "Write your list of times a real person comes first, and the real people you would go to, with a way to reach them.",
    why: "Some things need a person. Naming the person ahead of time is easier than finding one when you feel low.",
    prompts: [
      "Help me list situations where talking to a real person is better than an AI, like feeling unsafe or very low. Keep it kind.",
      "Here is my list: [paste]. Is there a situation I left out, or a person that is hard to reach?",
    ],
    checklist: ["It names real people, not just 'someone'", "It includes feeling unsafe or very low", "It says what to do if the first person is not there"],
    placeholder: "A person comes first when... I'd go to... If they are not around...",
    feeds: 1,
  },
  "ai-and-your-mind/healthy-habits": {
    title: "My three AI habits",
    goal: "Pick three habits for when and how you use AI, such as time limits, off-hours and no-AI zones, and a way to track them.",
    why: "Apps are built to keep you using them. A habit you set yourself, with a number in it, is easier to keep.",
    prompts: [
      "I use AI for [uses] about [time] a day. Suggest three habits I could try, each with a clear number or time.",
      "Here are my habits: [paste]. Which is too vague to actually follow?",
    ],
    checklist: ["Each habit has a number or time in it", "It has a no-AI zone", "I can tell in a week if I kept it"],
    placeholder: "1. No AI after... 2. Max... a day. 3. Never for...",
    feeds: 2,
  },
  "ai-and-your-mind/dont-outsource-your-thinking": {
    title: "My think-first rule",
    goal: "Write your rule for when you think first before using AI, and one way to check you can still do it yourself.",
    why: "If AI does every hard part, you get the answer but not the skill. Think first, then use AI to check or stretch you.",
    prompts: [
      "I use AI for [tasks]. Which of these should I try on my own first to keep my skill? Be honest.",
      "Here is my think-first rule: [paste]. How could I check I can still do it without AI?",
    ],
    checklist: ["It says when I think first", "It names one skill I want to keep", "It has a way to test myself without AI"],
    placeholder: "I try it myself first when... Then I use AI to... Check: every month I...",
    feeds: 3,
  },

  // ai-101
  "ai-101/what-ai-actually-is": {
    title: "AI in my own words",
    goal: "Write three or four sentences that explain what an AI chatbot is, so a friend in your line of work could follow.",
    why: "If you can explain it plainly to someone in your world, you understand it. Skip jargon, use one example from your work.",
    prompts: [
      "Explain what an AI chatbot is to someone who works in [my field], in four sentences with one example from that work.",
      "Here is my explanation: [paste]. What would confuse someone new, and what is wrong?",
    ],
    checklist: ["A friend in my field could follow it", "It uses an example from my own work", "It says how it differs from a search engine"],
    placeholder: "An AI chatbot is... In my work, it would...",
    feeds: 0,
  },
  "ai-101/chatbots-assistants-agents": {
    title: "My chatbot, assistant, agent map",
    goal: "Sort five tasks from your own week into chatbot, assistant or agent help, and say why each fits.",
    why: "Knowing the level of help tells you what to trust and what to check. A chatbot talks, an assistant uses tools, an agent acts.",
    prompts: [
      "Here are five tasks from my week: [tasks]. For each, say whether a chatbot, assistant or agent fits, and what risk each has.",
      "Here is my sort: [paste]. Is any task better kept to myself?",
    ],
    checklist: ["Each task has a level and a reason", "I named the risk for the agent tasks", "At least one task I keep for myself"],
    placeholder: "Task: ... Level: chatbot because... Risk: ...",
    feeds: 1,
  },
  "ai-101/great-and-bad-at": {
    title: "My hand off, check, keep list",
    goal: "Make three lists from your own work: what you will hand to AI, what you will check carefully, and what you keep.",
    why: "AI is strong with words and shaky with facts. A clear split saves you time without letting errors through.",
    prompts: [
      "My work is [role]. Sort these tasks into hand to AI, check carefully, and keep myself: [tasks]. Explain each.",
      "Here are my three lists: [paste]. Which task is on the wrong list?",
    ],
    checklist: ["Every item comes from my real work", "The check list says how I will check", "I kept at least one task for myself"],
    placeholder: "Hand off: ...\nCheck carefully (by...): ...\nKeep: ...",
    feeds: 1,
  },
  "ai-101/tour-of-the-big-tools": {
    title: "My tool shortlist",
    goal: "Pick one chat tool, and one other kind of tool, to try for your work, and say what you will use each for.",
    why: "You do not need them all. One tool you use beats five you tried once. Match the kind of tool to the job.",
    prompts: [
      "My work is [role] and I want to [goal]. Which two kinds of AI tool would help most, and what would I use each for?",
      "Here is my shortlist: [paste]. What do I give up by leaving the others out?",
    ],
    checklist: ["Each tool has one named job", "I picked one main tool, not five", "I know what I will not use it for"],
    placeholder: "Main tool: ... for ... Second: ... for ... Not for: ...",
    feeds: 2,
  },
  "ai-101/free-vs-paid": {
    title: "My free or paid decision",
    goal: "Decide if the free plan is enough for you now, with two reasons and one thing that would make you upgrade.",
    why: "Plans and prices change. A decision with a trigger, like hitting a limit, beats paying out of guilt or fear of missing out.",
    prompts: [
      "I'd use AI for [tasks] about [how often]. Based on the plan page for [tool], what would free let me do and where might I hit a wall?",
      "Here is my decision: [paste]. What would I check on the plan page before I pay?",
    ],
    checklist: ["It has two reasons tied to my use", "It names the thing that would make me upgrade", "I checked the current plan page, not memory"],
    placeholder: "Free is enough for now because... I'd upgrade if...",
    feeds: 2,
  },
  "ai-101/your-first-ten-minutes": {
    title: "My first real session",
    goal: "Run one real task from your list with AI, then note what worked, what did not, and your next move.",
    why: "The fastest way to learn is a real task. Reply to what you got and say what to change, then write down what you learned.",
    prompts: [
      "I need to [real task]. Here is the context: [context]. Ask me what you need to know, then draft it.",
      "Here is what you gave me: [paste]. Make it [shorter, warmer, more specific], and keep the part that works.",
    ],
    checklist: ["I used a real task, not a test", "I replied at least once with what to change", "I wrote what I will do differently next time"],
    placeholder: "Task: ... Worked: ... Did not: ... Next time I will...",
    feeds: 3,
  },

  // prompting-essentials
  "prompting-essentials/say-the-task-clearly": {
    title: "My five repeat tasks",
    goal: "List the five tasks you do every week where a better first draft would save you the most time, each as a clear sentence.",
    why: "Good prompts start with a clear task. Pick work you repeat, so every hour you invest pays back many times.",
    prompts: [
      "My work is [role]. Ask me five questions to find the tasks I repeat weekly where a good first draft would save the most time.",
      "Here is my list: [paste]. Which one is vague, and how can I say it in one clear sentence?",
    ],
    checklist: ["Each task is one clear sentence", "I do each one at least every week", "I picked by time saved, not what sounds cool"],
    placeholder: "1. Write the weekly update to [who]\n2. ...",
    feeds: 0,
  },
  "prompting-essentials/give-context": {
    title: "My context block",
    goal: "Write a reusable context block about you, who you write for, and your limits, to paste into prompts.",
    why: "The AI does not know your situation. Two true sentences of context often turn a generic answer into a useful one.",
    prompts: [
      "Interview me with five short questions about my role, my audience, my tone and my limits. Then write a context block I can reuse.",
      "Here is my context block: [paste]. What is vague or missing?",
    ],
    checklist: ["It says who I am and who it is for", "It names my real limits, like time or tone", "I tested it and the answer got more specific"],
    placeholder: "I'm a [role] writing for [audience]. I need... Limits: ...",
    feeds: 1,
  },
  "prompting-essentials/show-an-example": {
    title: "My style sample prompt",
    goal: "Pick a short example of writing you like and write a prompt that says 'write like this' for one task of yours.",
    why: "Showing beats telling when you want a tone. Use only text you are happy to share, with private details removed.",
    prompts: [
      "Here is a sample I like: [paste]. Describe its tone, length and structure in five points I can reuse in prompts.",
      "Using that style, write [my task]. Keep to [length]. Tell me which parts you copied.",
    ],
    checklist: ["The sample has no private details", "The prompt says what to copy: tone, length or structure", "The result sounds more like me than before"],
    placeholder: "Write [task] in the style of this sample: [sample]. Match its... ",
    feeds: 1,
  },
  "prompting-essentials/ask-for-a-format": {
    title: "My format menu",
    goal: "For three of your tasks, pick the best shape for the answer, like a table, checklist or short email, and write it into the prompt.",
    why: "If you do not name the shape, you get whatever it picks. The right shape saves you from reformatting.",
    prompts: [
      "I do these tasks: [three tasks]. For each, what format would be most useful to read or use, and why?",
      "Here is my prompt: [paste]. Add a clear format line, with an example of the layout.",
    ],
    checklist: ["Each task has a named shape", "The shape fits how I will use the answer", "I did not need to reformat the result"],
    placeholder: "Task 1: a table with columns...\nTask 2: a 5-item checklist...",
    feeds: 1,
  },
  "prompting-essentials/set-limits": {
    title: "My limits line",
    goal: "Write a limits line for your tasks: length, tone and reading level, plus one thing the AI must not do.",
    why: "Without limits, AI rambles. A limit like 'under 120 words, for a busy manager' changes the words it picks.",
    prompts: [
      "For [task] aimed at [reader], suggest a limits line with length, tone, reading level and one thing to avoid.",
      "Here is my limits line: [paste]. Is any limit too loose to matter?",
    ],
    checklist: ["It has a number for length", "It names the reader and tone", "It has one thing the AI must not do"],
    placeholder: "Under [number] words. Tone: ... For: ... Do not...",
    feeds: 1,
  },
  "prompting-essentials/iterate-closer-but": {
    title: "My follow-up phrases",
    goal: "Take one weak AI answer and write the three follow-ups you would send, each saying what is right and what to change.",
    why: "The first answer is a draft. 'Closer, but shorter and less formal' beats 'try again' every time.",
    prompts: [
      "Here is an AI answer I got: [paste]. Help me write three follow-ups that each say what is right and what to change.",
      "My follow-up was: [paste]. How could it be more specific?",
    ],
    checklist: ["Each follow-up says what to keep", "Each follow-up says one specific change", "I tried them and the answer got better"],
    placeholder: "1. Closer, but make it... and keep...\n2. ...",
    feeds: 2,
  },
  "prompting-essentials/build-your-templates": {
    title: "My first prompt template",
    goal: "Turn one prompt that worked into a template with blanks, a name, and a note on when to use it.",
    why: "A template saves the structure and swaps the blanks. One you actually reuse is worth ten saved and forgotten.",
    prompts: [
      "Here is a prompt that worked for me: [paste]. Turn it into a template with [blanks] and a one-line note on when to use it.",
      "Here is my template: [paste]. Which blank could confuse me in a month?",
    ],
    checklist: ["It has clear [blanks] to fill in", "It has a name and a when-to-use note", "I used it on a second, different task"],
    placeholder: "Name: ...\nWhen: ...\nPrompt: Write a [type] for [reader] about [topic]...",
    feeds: 3,
  },
};
