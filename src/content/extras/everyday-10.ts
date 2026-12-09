import type { LessonExtra } from "@/lib/types";

export const EXTRAS_EVERYDAY_10: Record<string, LessonExtra> = {
  "stay-close-to-the-grandkids/video-calls-that-work": {
    hook: "The picture freezes just as your grandchild holds up a drawing. What would make the next call go smoothly from start to finish?",
    goals: [
      "Describe a call problem so an AI can help you fix it",
      "Set up your light, sound and seat before the call",
      "Make a short checklist to keep by the phone",
    ],
    examples: [
      {
        type: "example",
        title: "The picture that kept freezing",
        context: "At home: a call from the back bedroom",
        setup: "Winifred calls her daughter's family every Sunday on a tablet. The picture freezes after a few minutes, though the sound carries on.",
        steps: [
          "She tells the AI: tablet, the family's video app, picture freezes, sound fine, calling from the back bedroom.",
          "The AI suggests the Wi-Fi may be weak that far from the box, and asks her to try the call from the front room.",
          "She tries it the next Sunday in the front room. The picture holds for the whole call.",
          "She adds \"Call from the front room\" to the top of her checklist.",
        ],
        takeaway: "Saying where you are and what exactly goes wrong points the AI to the likely cause.",
      },
      {
        type: "example",
        title: "Hearing small voices",
        context: "Hearing aids and a noisy family kitchen",
        setup: "Desmond wears hearing aids and struggles to hear his grandchildren, who talk fast and all at once.",
        steps: [
          "He asks the AI how to make voices clearer on his phone during video calls, and mentions his hearing aids.",
          "It suggests trying headphones, turning on captions if his phone or app offers them, and asking his audiologist whether his aids can connect to his phone.",
          "His audiologist helps him connect them. He also asks his son to call from a quieter room.",
        ],
        takeaway: "The AI gives you options to try. Your audiologist knows your hearing aids, and the family can help from their end.",
      },
      {
        type: "example",
        title: "The call that ended in tears",
        context: "Calling a toddler",
        setup: "Folasade planned a long call with her two-year-old grandson. After a few minutes he wandered off and then cried when the phone was taken away.",
        steps: [
          "She asks the AI what makes video calls easier for a two-year-old.",
          "It suggests short calls, something to show like a toy or a pet, and singing a song he knows.",
          "She agrees with her daughter on short calls before his bath, and keeps a teddy by the phone to wave.",
        ],
        takeaway: "A short, happy call at a good time for the child beats a long one at a bad time.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You are about to ask the AI why your calls have an echo. Which detail helps it most?",
        options: [
          "That you have tried restarting the phone a couple of times already",
          "Whether the echo happens on your end, or when they hear themselves",
          "How long you have been having video calls with the family so far",
        ],
        answer: 1,
        explain: "Who hears the echo points to where the sound problem is, which changes the fix.",
      },
      {
        type: "sort",
        title: "Good for the call checklist, or not needed?",
        bins: ["Put it on the checklist", "Leave it off"],
        items: [
          { text: "Phone charged or plugged in", bin: 0 },
          { text: "Light in front of you, not behind", bin: 0 },
          { text: "Your passwords written next to the steps", bin: 1 },
          { text: "Phone propped at eye level", bin: 0 },
          { text: "The full instructions for every app setting", bin: 1 },
        ],
      },
    ],
    recap: [
      "Tell the AI your device, the app and exactly what goes wrong.",
      "Ask for one step at a time, and say what you see on screen if it doesn't match.",
      "Light in front, phone at eye level, charged and near the Wi-Fi.",
      "Agree call times and any recording with the parents.",
    ],
    vocab: [
      { term: "Wi-Fi", def: "The wireless internet in your home. The signal gets weaker the further you are from the box." },
      { term: "Captions", def: "Words on screen showing what is being said. Some phones and apps can add them to calls." },
      { term: "Echo", def: "Hearing your own voice a moment later, often because sound from a speaker goes back into a microphone." },
    ],
    tryIt: "Before your next call, ask the AI for a five-line checklist for your device and tape it by the phone.",
  },

  "stay-close-to-the-grandkids/talk-about-what-they-love": {
    hook: "Your grandson talks nonstop about a game you've never seen. How do you join in without pretending to know it?",
    goals: [
      "Get a quick, plain explainer of a grandchild's interest",
      "Ask open questions that let them be the expert",
      "Keep their name and school out of the chat",
    ],
    examples: [
      {
        type: "example",
        title: "The dinosaur expert, aged six",
        context: "A young child's big interest",
        setup: "Harold's grandson can name more dinosaurs than Harold can name cousins.",
        steps: [
          "Harold tells the AI: grandson, 6, loves dinosaurs, especially the long-necked ones. He asks for a plain explainer and five questions.",
          "The AI gives a few facts and questions like \"If you had a pet dinosaur, which would you pick and where would it sleep?\"",
          "On the call, his grandson talks for ten minutes and corrects one of Harold's facts with delight.",
        ],
        takeaway: "A little reading plus a playful question turns you into the audience they want.",
      },
      {
        type: "example",
        title: "A football season from far away",
        context: "Sport and a teenager",
        setup: "Lucia's granddaughter, 14, plays football and follows a team Lucia knows nothing about.",
        steps: [
          "Lucia asks the AI to explain the basic rules and positions in a few sentences.",
          "She asks what a 14-year-old player might enjoy being asked about, without it feeling like a quiz.",
          "She asks her granddaughter which position she plays and what her best moment was this season.",
          "She checks the team's results on its official website before calls, not from the AI.",
        ],
        takeaway: "AI helps with the basics. For scores and recent news, go to the official source.",
      },
      {
        type: "example",
        title: "The wrong character name",
        context: "When the AI gets it wrong",
        setup: "Hiroshi asked the AI about his granddaughter's favourite cartoon and repeated what it said on the call.",
        steps: [
          "His granddaughter laughs: that character is from a different show.",
          "Hiroshi asks her to tell him who the real one is and why she likes them.",
          "She explains for five minutes. Next call, she asks if he has watched an episode yet.",
        ],
        takeaway: "AI can mix up shows and games. Letting the child correct you is a good conversation in itself.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which question is most likely to get a nine-year-old talking about a building game?",
        options: [
          "Do you still like playing that block game you told me about last time?",
          "How many hours a day are you allowed to play that block game at home?",
          "What's the best thing you've built lately, and can you give me a tour?",
        ],
        answer: 2,
        explain: "An open question that invites them to show you something gives them a reason to talk.",
      },
      {
        type: "sort",
        title: "Fine to tell the AI, or keep it out?",
        bins: ["Fine to tell the AI", "Keep it out"],
        items: [
          { text: "Grandchild's age", bin: 0 },
          { text: "Their favourite game or hobby", bin: 0 },
          { text: "Their full name and school", bin: 1 },
          { text: "What you already know about the topic", bin: 0 },
          { text: "Their home address", bin: 1 },
        ],
      },
    ],
    recap: [
      "Give the AI the age and the interest, never the name or school.",
      "Ask for a plain explainer and questions the child would enjoy.",
      "Open questions and \"show me\" beat yes-or-no questions.",
      "Let the child correct you; AI can get details wrong.",
    ],
    vocab: [
      { term: "Open question", def: "A question that can't be answered with yes or no, like \"What's your favourite part?\"" },
      { term: "Explainer", def: "A short, plain description of a topic for someone new to it." },
    ],
    tryIt: "Pick one grandchild's interest and ask the AI for three questions to try on your next call.",
  },

  "stay-close-to-the-grandkids/games-and-stories-from-far-away": {
    hook: "You can't play catch through a screen. So what can you play, and which of your own stories would they love to hear?",
    goals: [
      "Choose games that work over a video or phone call",
      "Shape a true family story for a child's age",
      "Check the AI kept your facts and didn't add its own",
    ],
    examples: [
      {
        type: "example",
        title: "Drawing together on a call",
        context: "A video call with two children",
        setup: "Earl has video calls with two grandchildren, 5 and 8, and runs out of things to say after a few minutes.",
        steps: [
          "He asks the AI for games for a 20-minute video call with a 5- and 8-year-old, using only paper and pens.",
          "It suggests everyone drawing the same animal in one minute and holding it up, then guessing each other's drawings.",
          "He adds a rule that the youngest picks the animal, so nobody feels left behind.",
        ],
        takeaway: "Give the ages, the time and what's to hand. Then tune the game for your family.",
      },
      {
        type: "example",
        title: "The farm in the flood year",
        context: "A true family story",
        setup: "Bernadette grew up on a farm that flooded one spring. She wants to tell her grandchildren about it.",
        steps: [
          "She writes the main facts: the river rose overnight, they carried the hens upstairs, her father rowed to the gate.",
          "She asks the AI to shape it for a seven-year-old, keeping every fact and ending with a question.",
          "The draft adds a duck that talks. She asks it to remove anything she didn't say.",
          "She tells it on the next call and ends with: \"Where would you have put the hens?\"",
        ],
        takeaway: "Your facts are the story. The AI only helps with the telling.",
      },
      {
        type: "example",
        title: "A story that keeps going",
        context: "A made-up serial over many calls",
        setup: "Ray's granddaughter loves his made-up tales about a tortoise who wants to travel.",
        steps: [
          "Ray asks the AI for ideas for the tortoise's next adventure, at a 6-year-old's level.",
          "He picks one and leaves the ending open, asking his granddaughter what happens next.",
          "He keeps a notebook of each chapter so he can remind her where they left off.",
        ],
        takeaway: "A story that continues each call gives the child a reason to look forward to the next one.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which request will get the most useful game ideas for tonight's call?",
        options: [
          "Some fun, easy games for grandchildren that they will really love to play",
          "Games for a 15-minute video call with a 6-year-old, using paper and pens",
          "A list of the most popular children's games played by families today",
        ],
        answer: 1,
        explain: "The call length, the age and what's to hand tell the AI exactly what kind of game will work.",
      },
      {
        type: "sort",
        title: "Keep it or cut it from your story?",
        bins: ["Keep it", "Cut it"],
        items: [
          { text: "The year the river rose and flooded the yard", bin: 0 },
          { text: "A talking duck the AI added", bin: 1 },
          { text: "Carrying the hens upstairs", bin: 0 },
          { text: "A date the AI guessed and you don't remember", bin: 1 },
          { text: "A question for the child at the end", bin: 0 },
        ],
      },
    ],
    recap: [
      "Games you can say, show or draw at your own end work well on calls.",
      "Give the AI the ages, the call length and what's to hand.",
      "Write down the true facts of your story first.",
      "Remove anything the AI added that didn't happen.",
    ],
    vocab: [
      { term: "Serial story", def: "A story told in parts, one at a time, that carries on from where it stopped." },
      { term: "Draft", def: "A first version you plan to check and change." },
    ],
    tryIt: "Write five true lines about your first job and ask the AI to shape them for your youngest grandchild.",
  },

  "stay-close-to-the-grandkids/voice-notes-photos-and-little-surprises": {
    hook: "A riddle in a voice note, a dinosaur postcard. Little things between calls add up. Which ones suit your family, and what about photos?",
    goals: [
      "Plan small surprises that fit the child's age",
      "Make a picture for a card without using real faces",
      "Check with the parents before sharing photos of the children",
    ],
    examples: [
      {
        type: "example",
        title: "A riddle a week",
        context: "Voice notes for a child who can't read yet",
        setup: "Shirin's grandson, 5, can't read yet but loves her voice notes.",
        steps: [
          "She asks the AI for four riddles a five-year-old could solve, about animals.",
          "It gives \"What has a trunk but never packs?\" and three more. She swaps one he wouldn't know.",
          "Each Monday she sends a short voice note with one riddle and says he can tell her the answer on Saturday's call.",
        ],
        takeaway: "Short, playful and with something to answer gives a young child a reason to listen again.",
      },
      {
        type: "example",
        title: "The photo she didn't post",
        context: "Sharing photos online",
        setup: "Gwen wanted to post a lovely photo of her granddaughters on her public page.",
        steps: [
          "She remembers the lesson and messages her son first.",
          "He says the family keeps the girls' photos off public pages, but the family group chat is fine.",
          "She shares it in the family chat instead, and makes a postcard picture of two cats on a swing for her page.",
        ],
        takeaway: "One quick message to the parents keeps their trust and still lets you share.",
      },
      {
        type: "example",
        title: "A month of post on a small budget",
        context: "Planning ahead with the post",
        setup: "Kofi wants to send something small each week to his granddaughter, 9, who loves horses.",
        steps: [
          "He tells the AI her age, that she loves horses, and that he wants to keep the cost low.",
          "It suggests a horse fact postcard, a bookmark, a puzzle to solve and a letter with a question.",
          "He checks with her mother that sweets are fine before adding any to the parcel.",
          "He writes the plan in his diary, one item per week.",
        ],
        takeaway: "A written plan makes it easy to keep going, and a check with the parents avoids awkward gifts.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You'd like to use an AI app to make a cartoon version of your grandchild's photo for a card. What comes first?",
        options: [
          "Choosing the app that gives the nicest-looking results for faces",
          "Asking the parents whether they're happy for the photo to be used",
          "Cropping the photo so that only the child's face is left in it",
        ],
        answer: 1,
        explain: "A child's photo put into an app may be stored or reused, so the parents decide first.",
      },
    ],
    recap: [
      "Small surprises between calls keep you in their week.",
      "Voice notes work for children who can't read yet.",
      "Ask the parents before sharing, posting or uploading a grandchild's photo.",
      "Made-up pictures need no real faces and keep things private.",
    ],
    vocab: [
      { term: "Voice note", def: "A short recorded message sent in a messaging app, which the other person can play any time." },
      { term: "Family group chat", def: "A private message thread shared by family members only." },
      { term: "Public page", def: "A social media profile or post that people outside your family can see." },
    ],
    tryIt: "Record a 30-second voice note with one riddle for a grandchild and send it today.",
  },

  "stay-close-to-the-grandkids/keep-up-with-their-world": {
    hook: "Your granddaughter says your jumper is \"giving vintage\". Compliment or not? How do you keep up without trying too hard?",
    goals: [
      "Ask an AI to explain a word, game or show in plain terms",
      "Know when to ask the grandchild or the parents instead",
      "Respect the family's rules about apps and games",
    ],
    examples: [
      {
        type: "example",
        title: "What does \"mid\" mean?",
        context: "Teen slang",
        setup: "Stanley's grandson, 15, called a film \"mid\". Stanley wasn't sure if that was good.",
        steps: [
          "Stanley asks the AI what \"mid\" means when a teenager uses it about a film.",
          "It says it usually means average or not very good.",
          "On the next call, Stanley asks which film would not be mid. His grandson gives him a list.",
        ],
        takeaway: "Knowing the word lets you ask a better question. Your grandchild fills in the rest.",
      },
      {
        type: "example",
        title: "The birthday game",
        context: "Buying a gift",
        setup: "Colleen's grandson, 10, asked for a particular game for his birthday.",
        steps: [
          "She asks the AI what kind of game it is and whether it is meant for children.",
          "It explains the game and notes it may have online chat with strangers.",
          "She asks her daughter whether it's allowed at home. Her daughter suggests a different one.",
        ],
        takeaway: "The AI can tell you what to ask about. The parents make the call.",
      },
      {
        type: "example",
        title: "Following on an app",
        context: "Social media and teenagers",
        setup: "Ignatius wanted to follow his granddaughter, 16, on a photo-sharing app.",
        steps: [
          "He asks the AI what the app is and how people use it.",
          "Then he asks his granddaughter if she'd mind him following her, rather than sending a request out of the blue.",
          "She says she'd rather share photos with him in the family chat. He's happy with that.",
        ],
        takeaway: "Asking first keeps the relationship easy. Some things are theirs to keep.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Who should you ask?",
        bins: ["An AI assistant", "Your grandchild", "The parents"],
        items: [
          { text: "What a gaming word usually means", bin: 0 },
          { text: "Which singer they like best right now", bin: 1 },
          { text: "Whether they may have a phone game", bin: 2 },
          { text: "What a show is roughly about", bin: 0 },
          { text: "Whether you may send them a friend request", bin: 2 },
          { text: "Why their team is the best one", bin: 1 },
        ],
      },
      {
        type: "quiz",
        question: "The AI explains a slang word, but your grandson says that's not how his friends use it. Who is right?",
        options: [
          "The AI, because it learned from a very large amount of written text",
          "Your grandson, because slang changes fast and differs between groups",
          "Neither of them, because slang has no fixed meaning to be right about",
        ],
        answer: 1,
        explain: "Slang shifts quickly and can mean different things in different groups, so the person using it knows best.",
      },
    ],
    recap: [
      "AI can explain words, games and shows in plain language.",
      "Slang changes fast; ask your grandchild what it means to them.",
      "Parents decide about games, apps, gifts and following online.",
      "Asking before you join or buy keeps their trust.",
    ],
    vocab: [
      { term: "Slang", def: "Informal words used by a group, often young people, that change quickly." },
      { term: "Age rating", def: "A label on a game, film or app showing the youngest age it's meant for." },
      { term: "Friend request", def: "Asking to connect with someone on a social app so you can see their posts." },
    ],
    tryIt: "Next time a grandchild uses a word you don't know, ask the AI, then ask them what they meant.",
  },
};
