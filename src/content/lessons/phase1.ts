import type { Lesson } from "@/lib/types";

/** Playable lessons, keyed by course slug. Units without a lesson show as "coming soon". */
export const PHASE1: Record<string, Lesson[]> = {
  "talking-to-chatbots": [
    {
      slug: "what-is-a-chatbot",
      title: "What is a chatbot?",
      unit: 0,
      minutes: 6,
      steps: [
        {
          type: "card",
          title: "Meet the chatbot",
          mood: "wave",
          body: [
            "A chatbot is a computer program you can talk to. You type or say something, and it answers.",
            "It learned by reading tons and tons of writing, so it is really good with words.",
          ],
        },
        {
          type: "card",
          title: "It is not a person",
          mood: "think",
          body: [
            "A chatbot has no feelings, no body and no brain like yours.",
            "It works by guessing which words should come next. It guesses really, really well, so it can sound like a person. But it is a tool, like a very clever calculator for words.",
          ],
        },
        {
          type: "quiz",
          question: "Which one is a chatbot?",
          options: ["A program you type to, and it types back", "A robot vacuum that rolls around and cleans", "A calculator that answers sums for you"], answer: 0,
          explain: "A chatbot talks with words. The vacuum and the calculator are machines too, but they don't chat.",
        },
        {
          type: "chat",
          goal: "Say hi to Chat Buddy and ask it one question about animals.",
          check: "The learner asked any question about an animal or animals.",
          placeholder: "Hi! What is the fastest animal?",
          hint: "Try something like: What do sloths eat?",
        },
        {
          type: "quiz",
          question: "How did the chatbot learn to talk?",
          options: ["By a person typing every answer ahead of time", "By reading lots and lots of writing", "By watching videos of people talking"], answer: 1,
          explain: "Chatbots learn patterns from huge amounts of text. No magic, just lots of reading!",
        },
        { type: "celebrate", badge: "First Chat", xp: 20, line: "You talked to a chatbot and know what it really is." },
      ],
    },
    {
      slug: "ask-clear-questions",
      title: "Ask clear questions",
      unit: 1,
      minutes: 7,
      steps: [
        {
          type: "card",
          title: "Bots need clear asks",
          mood: "think",
          body: [
            "A chatbot can't see your face or guess what you mean. It only knows the words you type.",
            "Clear questions get clear answers. Mushy questions get mushy answers.",
          ],
          example: [
            { label: "Mushy", text: "tell me stuff" },
            { label: "Clear", text: "What do pandas eat?" },
          ],
        },
        {
          type: "sort",
          title: "Clear or confusing? Tap a card, then tap where it goes.",
          bins: ["Clear", "Confusing"],
          items: [
            { text: "How many legs does a spider have?", bin: 0 },
            { text: "thing about bugs", bin: 1 },
            { text: "What is the biggest planet?", bin: 0 },
            { text: "help", bin: 1 },
            { text: "Why is the sky blue?", bin: 0 },
            { text: "idk stuff pls", bin: 1 },
          ],
          explain: "Clear questions say exactly what you want to know.",
        },
        {
          type: "chat",
          goal: "Ask Chat Buddy a clear question about space.",
          check: "The question is clear and about a specific space topic, such as a planet, the moon, a star, rockets or astronauts.",
          placeholder: "How hot is the sun?",
          hint: "Name one thing in space: the Moon, Mars, a rocket…",
        },
        { type: "celebrate", badge: "Clear Asker", xp: 20, line: "Clear questions, clear answers. Nice!" },
      ],
    },
    {
      slug: "add-details",
      title: "Add details: who, what, how long",
      unit: 2,
      minutes: 8,
      steps: [
        {
          type: "card",
          title: "Details make it better",
          mood: "happy",
          body: [
            "When you ask for something, add details. Three magic ones are WHO, WHAT and HOW LONG.",
            "Who is it about? What happens? How long should it be?",
          ],
        },
        {
          type: "compare",
          title: "Watch the difference",
          a: {
            label: "No details",
            prompt: "make me a story",
            reply: "Once upon a time there was a person. They went somewhere. Then they came home. The end.",
          },
          b: {
            label: "With details",
            prompt: "Write a funny 5-sentence story about a dragon who is scared of the dark.",
            reply:
              "Ember was the biggest dragon in Pebble Valley, but every night she hid under her blanket. \"Dragons breathe fire,\" laughed her brother. \"Just make a night light!\" So Ember sneezed a tiny flame into a jar. Now she has the coolest lamp in the valley, and it only smells a little bit like toast.",
          },
          takeaway: "Same chatbot, way better story. The only change was the details.",
        },
        {
          type: "chat",
          goal: "Ask Chat Buddy for a story. Say WHO it's about, WHAT happens, and HOW LONG it should be.",
          check:
            "The learner asks for a story AND names a character (who) AND says something that happens or a problem (what) AND gives a length such as a number of sentences or 'short'.",
          placeholder: "A 4-sentence story about a cat who…",
          hint: "Who + what + how long. Like: a 3-sentence story about a penguin who wants to fly.",
        },
        {
          type: "quiz",
          question: "\"Write a funny story about a cat.\" Which detail is missing?",
          options: ["How long it should be", "Who it's about", "Nothing is missing"],
          answer: 0,
          explain: "It has a who (a cat) and a kind of story (funny), but not how long.",
        },
        { type: "celebrate", badge: "Detail Detective", xp: 30, line: "Who, what, how long. You've got the magic three." },
      ],
    },
    {
      slug: "when-the-bot-is-wrong",
      title: "When the bot is wrong",
      unit: 5,
      minutes: 6,
      steps: [
        {
          type: "card",
          title: "Bots can be wrong",
          mood: "oops",
          body: [
            "Chatbots are guessers. Sometimes they guess wrong, and they can sound totally sure while being wrong!",
            "Making something up is called a hallucination. It happens to every chatbot.",
          ],
        },
        {
          type: "card",
          title: "Be a checker",
          mood: "think",
          body: [
            "If something sounds surprising, check it. Ask a grown-up, look in a book, or use a trusted website.",
            "Checking with a second place is called using a second source.",
          ],
        },
        {
          type: "sort",
          title: "A bot said these. True or made up?",
          bins: ["True", "Made up"],
          items: [
            { text: "Spiders have 8 legs.", bin: 0 },
            { text: "The moon is made of cheese.", bin: 1 },
            { text: "Penguins fly to school every morning.", bin: 1 },
            { text: "Water freezes when it gets very cold.", bin: 0 },
            { text: "Every zoo has a three-headed cat.", bin: 1 },
          ],
          explain: "A bot can say silly things in a serious voice. Always check!",
        },
        {
          type: "quiz",
          question: "The bot tells you something surprising. What do you do?",
          options: ["Check it with a second source", "Believe it, because the bot sounds sure", "Tell everyone right away"],
          answer: 0,
          explain: "Sounding sure is not the same as being right.",
        },
        { type: "celebrate", badge: "Fact Checker", xp: 25, line: "You know bots can be wrong and how to check." },
      ],
    },
  ],

  "draw-with-words-2": [
    {
      slug: "who-where-when",
      title: "Who + where + when",
      unit: 0,
      minutes: 7,
      steps: [
        {
          type: "card",
          title: "You are the director",
          mood: "wave",
          body: [
            "A picture has three slots: WHO, WHERE and WHEN. Change just one slot and the whole picture changes.",
            "Try it. Keep the same hero and place, then swap the time of day.",
          ],
          example: [
            { label: "When = noon", text: "A fox in a forest at noon." },
            { label: "When = night", text: "A fox in a forest at night." },
          ],
        },
        {
          type: "picture",
          goal: "Make a picture of a dragon on a beach at night. Then make it again with a different time and see what changes.",
          chips: true,
          mustIncludeAny: ["dragon"],
          hint: "Pick Dragon, then Beach, then Night. Try Day next.",
        },
        {
          type: "sort",
          title: "Which slot is each card? Tap a card, then tap where it goes.",
          bins: ["Who", "Where", "When"],
          items: [
            { text: "A sleepy owl", bin: 0 },
            { text: "A snowy hill", bin: 1 },
            { text: "At sunrise", bin: 2 },
            { text: "On the moon", bin: 1 },
            { text: "A tiny turtle", bin: 0 },
            { text: "In winter", bin: 2 },
          ],
          explain: "Who is the hero, where is the place, and when is the time. Each one is a slot you can swap.",
        },
        {
          type: "quiz",
          question: "Your picture is a bunny in a meadow at noon. You want it to feel calm and sleepy. Which one change helps most?",
          options: ["Change when to evening", "Change who to a lion", "Add ten more animals"],
          answer: 0,
          explain: "Swapping the time of day changes the light and the mood while the hero and place stay the same.",
        },
        { type: "celebrate", badge: "Scene Director", xp: 25, line: "You changed one slot and changed the whole picture." },
      ],
    },
    {
      slug: "pick-a-style",
      title: "Pick a style",
      unit: 1,
      minutes: 7,
      steps: [
        {
          type: "card",
          title: "Same idea, different style",
          mood: "happy",
          body: [
            "A style is how a picture looks: like a crayon drawing, a cartoon, pixel art, or a watercolour painting.",
            "Add a style word, and the whole picture changes.",
          ],
          example: [
            { label: "Plain", text: "a dog in a park" },
            { label: "With style", text: "a dog in a park, crayon drawing" },
          ],
        },
        {
          type: "picture",
          goal: "Type your own picture and add a style word: crayon, cartoon, pixel art, watercolour or clay.",
          chips: false,
          mustIncludeAny: ["crayon", "cartoon", "pixel", "watercolor", "watercolour", "clay", "comic", "painting"],
          hint: "Try: a happy turtle on a skateboard, cartoon style",
        },
        {
          type: "quiz",
          question: "An AI made a picture from your words. Who made it?",
          options: ["Only you, since the idea was yours", "Only the AI, since it drew every line", "You and the AI, working together"], answer: 2,
          explain: "Your idea, the AI's drawing. It's fair to say AI helped.",
        },
        { type: "celebrate", badge: "Style Star", xp: 25, line: "You can change a whole picture with one word." },
      ],
    },
  ],

  "kind-and-safe": [
    {
      slug: "keep-secrets-secret",
      title: "Keep secrets secret",
      unit: 0,
      minutes: 4,
      steps: [
        {
          type: "card",
          title: "Some things stay private",
          mood: "think",
          body: ["Your home address, your school, and your phone number are private.", "Don't tell them to a chatbot. Ask a grown-up first."],
        },
        {
          type: "sort",
          title: "Okay to tell a chatbot?",
          bins: ["Okay", "Ask a grown-up"],
          items: [
            { text: "Your favourite colour", bin: 0 },
            { text: "Your home address", bin: 1 },
            { text: "Your school's name", bin: 1 },
            { text: "Your favourite animal", bin: 0 },
            { text: "Your phone number", bin: 1 },
            { text: "A joke you like", bin: 0 },
          ],
          explain: "Fun stuff is fine. Private stuff stays private.",
        },
        {
          type: "quiz",
          question: "A chatbot asks where you live. What do you do?",
          options: ["Don't say, and tell a grown-up", "Tell it your address", "Tell it your school instead"],
          answer: 0,
          explain: "Keep it secret and tell a grown-up. Good job!",
        },
        { type: "celebrate", badge: "Secret Keeper", xp: 20, line: "You keep private things private." },
      ],
    },
  ],

  "real-or-pretend": [
    {
      slug: "pictures-can-be-made-up",
      title: "Pictures can be made up",
      unit: 0,
      minutes: 4,
      steps: [
        {
          type: "card",
          title: "AI can make pretend pictures",
          mood: "wave",
          body: ["AI can make pictures of things that never happened.", "Some look real! So we ask: could this be real, or is it pretend?"],
        },
        {
          type: "sort",
          title: "Could it be real, or is it pretend?",
          bins: ["Could be real", "Pretend"],
          items: [
            { text: "A dog wearing a space helmet on the moon", bin: 1 },
            { text: "A cat sleeping on a sofa", bin: 0 },
            { text: "A house made of jelly", bin: 1 },
            { text: "Kids playing football in a park", bin: 0 },
            { text: "A whale flying over a city", bin: 1 },
          ],
          explain: "If it seems impossible, it's probably pretend.",
        },
        { type: "celebrate", badge: "Real or Pretend Pro", xp: 20, line: "You can tell real from pretend." },
      ],
    },
  ],

  "ai-101": [
    {
      slug: "what-ai-actually-is",
      title: "What AI actually is",
      unit: 0,
      minutes: 8,
      steps: [
        {
          type: "card",
          title: "AI, in one sentence",
          mood: "wave",
          body: [
            "AI is software that learns patterns from huge numbers of examples, instead of following rules a person wrote line by line.",
            "Generative AI, like chatbots and image makers, uses those patterns to make new things: text, pictures, code, audio.",
          ],
        },
        {
          type: "card",
          title: "How a chatbot answers",
          mood: "think",
          body: [
            "A chatbot reads your message and predicts the most useful next words, one small piece at a time.",
            "That's why it's great with language and ideas, but can confidently get facts wrong. It's predicting, not looking things up, unless it has a search tool.",
          ],
        },
        {
          type: "quiz",
          question: "Why can a chatbot state something false with total confidence?",
          options: ["It predicts likely words instead of checking facts", "It looks facts up but sometimes opens the wrong page", "It copies the tone of confident people online"], answer: 0,
          explain: "Prediction can sound confident even when it's wrong. Verify facts that matter.",
        },
        {
          type: "chat",
          goal: "Ask the assistant to explain something you've always wondered about, in 3 sentences or fewer.",
          check: "The learner asks for an explanation of a topic and sets a length limit (such as a number of sentences or 'briefly').",
          placeholder: "Explain how noise-cancelling headphones work in 3 sentences.",
          hint: "Pick any topic and add a length: '…in 3 sentences'.",
        },
        { type: "celebrate", badge: "AI Basics", xp: 30, line: "You know what AI is, and why it can be wrong." },
      ],
    },
    {
      slug: "chatbots-assistants-agents",
      title: "Chatbots vs assistants vs agents",
      unit: 1,
      minutes: 8,
      steps: [
        {
          type: "card",
          title: "Three levels of help",
          mood: "happy",
          body: [
            "Chatbot: talks with you. It answers, explains, writes.",
            "Assistant: a chatbot with tools. It can read your files, search the web, check your calendar.",
            "Agent: works toward a goal over many steps, using tools on its own and checking with you before big actions.",
          ],
        },
        {
          type: "sort",
          title: "Which one is doing this?",
          bins: ["Chatbot", "Assistant", "Agent"],
          items: [
            { text: "Answers a question about history", bin: 0 },
            { text: "Reads your PDF and summarises it", bin: 1 },
            { text: "Finds a meeting time, books it and emails everyone", bin: 2 },
            { text: "Writes a poem", bin: 0 },
            { text: "Searches the web and cites sources", bin: 1 },
            { text: "Fixes a bug, runs the tests and opens a pull request", bin: 2 },
          ],
          explain: "More tools and more steps mean more power, and more need for you to check its work.",
        },
        {
          type: "quiz",
          question: "An agent is about to send an email to your whole company. What should good agents do first?",
          options: ["Ask you to approve it", "Send it fast", "Send it to a random person to test"],
          answer: 0,
          explain: "Good agents pause for approval before actions that are hard to undo.",
        },
        { type: "celebrate", badge: "Agent Spotter", xp: 30, line: "You can tell a chatbot from an agent." },
      ],
    },
  ],

  "prompting-essentials": [
    {
      slug: "say-the-task-clearly",
      title: "Say the task clearly",
      unit: 0,
      minutes: 9,
      steps: [
        {
          type: "card",
          title: "The simple formula",
          mood: "think",
          body: [
            "Most weak prompts are missing the basics. Use: Task + Context + Format.",
            "Task: what you want done. Context: who it's for and why. Format: length, tone, structure.",
          ],
          example: [
            { label: "Weak", text: "write an email" },
            {
              label: "Strong",
              text: "Write a short, friendly email to my landlord asking to fix the kitchen tap this week. Three sentences, polite but clear.",
            },
          ],
        },
        {
          type: "makeover",
          task: "Rewrite this prompt so the AI knows who the email is to, what it's about, and the tone or length.",
          weak: "write an email",
          weakReply:
            "Subject: Hello\n\nHi,\n\nI hope you're doing well. I wanted to reach out regarding a matter. Please let me know your thoughts.\n\nBest regards",
          check: "The improved prompt names a recipient, states the purpose or content of the email, and sets a tone or length.",
          hint: "Who's it to? What's it about? How should it sound?",
        },
        {
          type: "quiz",
          question: "Which part of the formula is \"in a table with 3 columns\"?",
          options: ["Format", "Task", "Context"],
          answer: 0,
          explain: "Format tells the AI how the answer should be shaped.",
        },
        { type: "celebrate", badge: "Prompt Fixer", xp: 30, line: "Task + Context + Format. Your prompts just levelled up." },
      ],
    },
    {
      slug: "give-context",
      title: "Give context: who, why, for whom",
      unit: 1,
      minutes: 8,
      steps: [
        {
          type: "card",
          title: "Context is the secret sauce",
          mood: "happy",
          body: [
            "The AI doesn't know your situation. Tell it: who you are, who it's for, why you need it, and any limits like budget or time.",
            "Two extra sentences of context often turn a generic answer into a useful one.",
          ],
        },
        {
          type: "chat",
          goal: "Ask for a weekend plan, and include context: who's going, a budget, and what they like.",
          check: "The prompt asks for a plan and includes who is going, a budget or cost limit, and preferences or interests.",
          placeholder: "Plan a Saturday for me and my two kids (6 and 9), under $50, they love animals…",
          hint: "Add who, a budget, and what you like.",
        },
        {
          type: "quiz",
          question: "Which adds the most useful context?",
          options: ["\"Please be extremely careful and make it really good\"", "\"It's for my team of 5 new hires on their first day\"", "\"I need this today, so please be quick\""], answer: 1,
          explain: "Concrete facts about the audience change the answer. Urgency and politeness don't help much.",
        },
        { type: "celebrate", badge: "Context King", xp: 30, line: "You give the AI what it needs to help." },
      ],
    },
  ],

  "research-and-fact-checking": [
    {
      slug: "why-ai-makes-things-up",
      title: "Why AI makes things up",
      unit: 0,
      minutes: 7,
      steps: [
        {
          type: "card",
          title: "Hallucinations",
          mood: "oops",
          body: [
            "When AI invents facts, quotes, sources or numbers, it's called a hallucination.",
            "It happens because the model predicts plausible text. A fake citation can look exactly like a real one.",
          ],
        },
        {
          type: "sort",
          title: "Double-check it, or fine to trust lightly?",
          bins: ["Double-check", "Fine to trust lightly"],
          items: [
            { text: "A statistic for your report", bin: 0 },
            { text: "A quote from a famous person", bin: 0 },
            { text: "Ideas for a birthday party theme", bin: 1 },
            { text: "A medicine dose", bin: 0 },
            { text: "Synonyms for 'happy'", bin: 1 },
            { text: "The name of a court case", bin: 0 },
          ],
          explain: "Check anything that's a fact, number, name or source, especially when it matters.",
        },
        {
          type: "quiz",
          question: "What's the best habit for important facts?",
          options: ["Ask the same AI if it's really sure", "Trust it if it shows a link or citation", "Confirm with a second, trusted source"], answer: 2,
          explain: "Asking the same AI again can repeat the mistake. Citations can be invented too: open them.",
        },
        { type: "celebrate", badge: "Hallucination Hunter", xp: 30, line: "You know when to trust and when to check." },
      ],
    },
  ],

  "how-chatbots-think": [
    {
      slug: "tokens",
      title: "Tokens",
      unit: 0,
      minutes: 6,
      steps: [
        {
          type: "card",
          title: "AI reads in chunks",
          mood: "think",
          body: [
            "Chatbots don't read letters or whole words. They read tokens: small chunks, often a word or part of a word.",
            "Limits and prices for AI are counted in tokens. A page of English is roughly 500 to 700 tokens.",
          ],
        },
        {
          type: "tokens",
          title: "Token Slicer",
          sample: "Sparky helps kids learn unbelievably cool AI tricks!",
          body: "Type anything and watch it split. Long or rare words break into more pieces.",
        },
        {
          type: "quiz",
          question: "Which probably uses more tokens?",
          options: ["Ten rare, long words that get split into pieces", "Ten short, everyday words like \"the\" and \"cat\"", "They cost the same because both are ten words"], answer: 0,
          explain: "Rare, long words get split into several tokens, so they cost more than common short ones.",
        },
        { type: "celebrate", badge: "Token Tracker", xp: 20, line: "You see text the way a chatbot does." },
      ],
    },
  ],
};





