import type { Capstone } from "@/lib/types";

export const CAP_KIDS_A: Record<string, Capstone> = {
  "hello-ai": {
    name: "my AI helper poster",
    kind: "project",
    hook: "You will make a poster of three rules for talking to your AI helper, ready for the fridge.",
    goals: [
      "Say what AI is: a helper tool",
      "Ask AI for help with your voice",
      "Remember that AI is not alive, and still be kind",
    ],
    brief: [
      "You and a grown-up will make a small poster. It has three rules for using an AI helper.",
      "A grown-up types. You do the thinking and the choosing. Pick the words you like best.",
      "A good poster is short, friendly, and easy to read out loud.",
    ],
    stages: [
      {
        title: "AI is a helper",
        goal: "Finish this sentence: AI is a helper that can ___.",
        why: "AI is a tool, like a pencil or a calculator. It helps us. We are the boss.",
        prompts: [
          "Tell me in very short words what AI is, for a 6 year old. Give me 3 things a helper tool can do.",
          "Give me 3 more fun things an AI helper can do, like telling a joke or naming a dog.",
        ],
        checklist: ["I can say it out loud", "It says AI is a helper", "I picked the part I like best"],
        placeholder: "AI is a helper that can tell me a joke.",
      },
      {
        title: "I can talk to it",
        goal: "Pick one fun thing to ask your helper with your voice.",
        why: "You can talk to AI, and it talks back. A clear question gets a better answer.",
        prompts: [
          "Give me 3 fun, safe things a kid can ask an AI helper out loud, like a joke about cats.",
          "Help me say my question in a short, clear way: [my question].",
        ],
        checklist: ["My question is short", "It is safe and fun", "We said it out loud together"],
        placeholder: "Tell me a joke about a cat.",
      },
      {
        title: "Not alive, but be kind",
        goal: "Write the last rule: AI is not alive, and I still say please and thank you.",
        why: "AI is a computer, not a friend with feelings. We say kind words anyway because that is who we are.",
        prompts: [
          "Explain in very short words why AI is not alive, and why I can still say please and thank you.",
          "Write one friendly rule for my poster about being kind when I talk to AI.",
        ],
        checklist: ["It says AI is not alive", "It says please and thank you", "I would like this on my fridge"],
        placeholder: "AI is not alive. I say please and thank you.",
      },
    ],
    rubric: [
      "My poster says AI is a helper",
      "It is short enough to read in one breath",
      "A grown-up and I both like it",
    ],
    recap: [
      "AI is a helper tool, and I am the boss",
      "I can ask AI things with my voice",
      "AI is not alive, and kind words are still nice",
    ],
    tryIt: "Put the poster on the fridge. Next time you ask AI something with a grown-up, read your rules first.",
    badge: "Helper Poster Maker",
  },

  "robot-says": {
    name: "my robot dance steps",
    kind: "project",
    hook: "You will write step-by-step instructions for a robot dance, and fix the steps that confuse the robot.",
    goals: [
      "Give a robot clear steps, one at a time",
      "Spot a step that is too unclear and fix it",
      "Make a robot dance with steps in the right order",
    ],
    brief: [
      "Robots only do what the steps say. If a step is fuzzy, the robot gets mixed up. That is funny, and it is how you learn.",
      "You and a grown-up will write a short dance for a robot. Then you will fix the oops.",
      "A great dance has small steps, in order, that a robot could follow.",
    ],
    stages: [
      {
        title: "Steps for a robot",
        goal: "Write 3 small steps for a robot to do one simple thing, like waving.",
        why: "Robots need tiny steps. One step is one action.",
        prompts: [
          "I want a robot to wave hello. Write 3 very small steps, one action each, in short words.",
          "Give me 3 simple things a robot could do, like clap or spin, and 3 tiny steps for one of them.",
        ],
        checklist: ["Each step is one action", "The steps are in order", "A robot could follow them"],
        placeholder: "1. Lift your right arm. 2. Move it left and right. 3. Put it down.",
      },
      {
        title: "Oops! Fix the unclear step",
        goal: "Find one step that is too unclear and make it better.",
        why: "\"Move around\" is too fuzzy. \"Take two steps forward\" is clear. Clear steps win.",
        prompts: [
          "Pretend you are a silly robot. Follow this step the wrong way and tell me why you got confused: [my step].",
          "Make this step clearer for a robot: [my step].",
        ],
        checklist: ["I found the oops", "My new step says exactly what to do", "My new step has a number or a direction"],
        placeholder: "Before: Move around. After: Take two steps forward.",
      },
      {
        title: "Make the robot dance",
        goal: "Write a robot dance with 5 steps, in order, from start to finish.",
        why: "Step by step wins. Put the steps in order and the robot can dance.",
        prompts: [
          "Write a 5 step robot dance with short steps like spin, clap and wiggle. Add a fun ending.",
          "Number my dance steps and make each one very clear: [my steps].",
        ],
        checklist: ["There are 5 steps", "Each step is clear and short", "It has a fun ending", "A grown-up could do the dance"],
        placeholder: "1. Spin once. 2. Clap two times. 3. Wiggle. 4. Jump. 5. Bow.",
      },
    ],
    rubric: [
      "Every step is one clear action",
      "The steps are in order",
      "We could really dance it in the living room",
    ],
    recap: [
      "Robots need small, clear steps",
      "Fuzzy steps make oops, and I can fix them",
      "Step by step wins",
    ],
    tryIt: "Do your robot dance with a grown-up, one step at a time. Can they follow your steps?",
    badge: "Robot Dance Boss",
  },

  "draw-with-words": {
    name: "my picture words card",
    kind: "project",
    hook: "You will write the exact words that tell AI to draw your own picture, then keep them on a little card.",
    goals: [
      "Say a thing and see a picture",
      "Add a colour and a place to change the picture",
      "Choose a silly or serious picture on purpose",
    ],
    brief: [
      "AI draws what your words say. Small words make a small picture. Rich words make a rich picture.",
      "You and a grown-up will build one picture sentence, bit by bit. Then you will put it on a card.",
      "A good card has a thing, a colour, a place, and a mood.",
    ],
    stages: [
      {
        title: "Say a thing",
        goal: "Pick one thing for AI to draw, like a dog, a dragon or a rocket.",
        why: "Every picture starts with one thing. Pick something you really like.",
        prompts: [
          "Draw a [my favourite animal or thing], simple and friendly.",
          "Give me 5 fun things a kid could ask AI to draw.",
        ],
        checklist: ["I picked a thing I love", "It is one thing, not ten", "I can say it out loud"],
        placeholder: "a little purple dragon",
      },
      {
        title: "Add a colour and a place",
        goal: "Add a colour and a place to your thing, like a green frog on the moon.",
        why: "Colour and place make the picture yours. Nobody else will get the same one.",
        prompts: [
          "Draw a [my thing] that is [my colour], in [my place]. Make it bright and friendly.",
          "Give me 3 fun colours and 3 fun places to try with my [thing].",
        ],
        checklist: ["It has a colour", "It has a place", "The picture looks the way I said"],
        placeholder: "a purple dragon on a snowy mountain",
      },
      {
        title: "Silly or serious",
        goal: "Make your picture sentence silly or serious, and write it on your card.",
        why: "One word, like silly or sleepy, can change the whole picture. You choose the mood.",
        prompts: [
          "Draw the same picture but make it very silly: [my sentence].",
          "Draw the same picture but make it calm and sleepy: [my sentence].",
        ],
        checklist: ["I picked silly or serious", "My card has the full picture sentence", "A grown-up could read it and draw it"],
        placeholder: "a very silly purple dragon on a snowy mountain, wearing socks",
      },
    ],
    rubric: [
      "My card has a thing, a colour and a place",
      "I picked the mood on purpose",
      "I am proud to show it",
    ],
    recap: [
      "My words become a picture",
      "Colour and place make it mine",
      "I choose silly or serious",
    ],
    tryIt: "Read your card to a grown-up. Ask them to draw it with crayons. Does it look like your AI picture?",
    badge: "Picture Word Wizard",
  },

  "real-or-pretend": {
    name: "my real or pretend sign",
    kind: "project",
    hook: "You will make a sign that helps your family remember: pictures can be pretend, AI can be wrong, and a grown-up can check.",
    goals: [
      "Know that a picture can be made up",
      "Know that AI can be wrong",
      "Ask a grown-up to check what you are not sure about",
    ],
    brief: [
      "Some pictures are real and some are pretend. Some AI answers are right and some are wrong. That is okay, if we check.",
      "You and a grown-up will make a three-part sign for the fridge.",
      "A good sign is short, clear, and has one example you picked.",
    ],
    stages: [
      {
        title: "Pictures can be pretend",
        goal: "Describe one picture that could not be real, like a flying pig.",
        why: "AI can make pictures of things that never happened. A picture is not always true.",
        prompts: [
          "Give me 3 pretend pictures that AI could make but that are not real, like a dog driving a bus.",
          "Tell me in short words how I can know a picture might be pretend.",
        ],
        checklist: ["My picture could not be real", "It makes me smile", "I can tell why it is pretend"],
        placeholder: "A pig with wings flying over a farm.",
      },
      {
        title: "AI can be wrong",
        goal: "Write one thing AI could get wrong, and what you would do about it.",
        why: "AI sounds sure even when it is wrong. We check before we believe.",
        prompts: [
          "Tell me a silly wrong fact about animals and then tell me the true fact, so I can practise checking.",
          "Explain in very short words why AI can be wrong sometimes.",
        ],
        checklist: ["I know AI can be wrong", "I wrote what I will do: check", "It is in short, simple words"],
        placeholder: "AI said cats have 6 legs. That is wrong. Cats have 4.",
      },
      {
        title: "Ask a grown-up to check",
        goal: "Write who you will ask when you are not sure, and finish your sign.",
        why: "A grown-up can check with you. You do not have to guess alone.",
        prompts: [
          "Help me write a short line for a sign: when I am not sure if something is true, I ask a grown-up.",
          "Put my 3 sign parts together in 3 short lines: [my parts].",
        ],
        checklist: ["It says who I will ask", "The whole sign has 3 short lines", "I would put it on the fridge"],
        placeholder: "Not sure? Ask a grown-up to check.",
      },
    ],
    rubric: [
      "My sign says pictures can be pretend",
      "It says AI can be wrong",
      "It says to ask a grown-up",
    ],
    recap: [
      "Some pictures are made up",
      "AI can be wrong, so we check",
      "A grown-up can help me find out",
    ],
    tryIt: "Next time AI shows you something surprising, say \"Let's check!\" and ask a grown-up to help.",
    badge: "Real or Pretend Checker",
  },

  "kind-and-safe": {
    name: "my safe screen rules",
    kind: "project",
    hook: "You will make a three-rule safety card about secrets, telling a grown-up, and screens-off time.",
    goals: [
      "Know which things are secrets to keep",
      "Know who to tell when something feels wrong",
      "Plan some screens-off time",
    ],
    brief: [
      "Being safe with screens is like being safe on a bike. There are a few simple rules.",
      "You and a grown-up will write three rules. They are for you, and nobody else will see your real name or home.",
      "A good card is short and has a rule you can really follow.",
    ],
    stages: [
      {
        title: "Keep secrets secret",
        goal: "Write 3 things you never tell a screen, like where you live.",
        why: "Some things are private. We do not type them into AI, ever.",
        prompts: [
          "Tell me in short words 3 kinds of private things a kid should never type into a chatbot. Do not ask me for any of them.",
          "Help me turn this into a rule that is easy to remember: [my rule].",
        ],
        checklist: ["It names 3 private things", "It is short enough to remember", "I could say it to a friend"],
        placeholder: "I never tell a screen my address, my school, or my password.",
      },
      {
        title: "Tell a grown-up",
        goal: "Write what you will do when something on a screen feels yucky or scary.",
        why: "You are never in trouble for telling. A grown-up can help.",
        prompts: [
          "Write a short, kind rule for a kid: when something on a screen feels yucky, tell a grown-up.",
          "Give me 3 words that show when to tell a grown-up, like scary, yucky or confusing.",
        ],
        checklist: ["It says to tell a grown-up", "I know which grown-up I would tell", "It says I am not in trouble"],
        placeholder: "If a screen feels yucky, I stop and tell a grown-up. I am not in trouble.",
      },
      {
        title: "Screens-off time",
        goal: "Pick a screens-off time and one fun thing to do instead.",
        why: "Screens are fun, and so are blocks, bikes and books. Both are good.",
        prompts: [
          "Give me 5 fun things a kid can do when the screen is off.",
          "Put my 3 rules together on one card, in short lines: [my rules].",
        ],
        checklist: ["I picked a screens-off time", "I picked something fun to do", "The card has 3 rules"],
        placeholder: "Screens off at dinner. Then I build with blocks.",
      },
    ],
    rubric: [
      "My card has no real names or places on it",
      "Every rule is short and easy",
      "I could follow all three rules this week",
    ],
    recap: [
      "Private things stay private",
      "I tell a grown-up if something feels wrong",
      "Screens-off time is a good thing",
    ],
    tryIt: "Stick the card where you use screens. Read it with a grown-up before your next screen time.",
    badge: "Safe Screen Star",
  },

  "talking-to-chatbots": {
    name: "my chatbot tips card",
    kind: "project",
    hook: "You will make a tips card that shows how to talk to a chatbot, with questions you tried yourself.",
    goals: [
      "Ask clear questions with details",
      "Use roles and follow-ups to get better answers",
      "Check the bot and remember it is not a person",
    ],
    brief: [
      "A chatbot is a computer program you can chat with. It gives better answers when you ask well.",
      "You will test each tip with a real question, then write what happened. Your card will be real, because you tried it.",
      "A good card is short, has examples, and has a warning about when the bot is wrong.",
    ],
    bar: [
      { label: "Weak question", text: "\"Tell me about space.\"" },
      { label: "Strong question", text: "\"Tell me 3 fun facts about Mars for a 9 year old. Keep it under 50 words.\"" },
    ],
    stages: [
      {
        title: "Ask clear questions",
        goal: "Write a clear question about something you like, then add who, what and how long.",
        why: "A fuzzy question gets a fuzzy answer. Details make the answer fit you.",
        prompts: [
          "Tell me 3 fun facts about [something I like] for a 9 year old. Keep it under 50 words.",
          "Here is my question: [my question]. Make it clearer by adding who it is for, what I want, and how long.",
        ],
        checklist: ["My question says what I want", "It says who it is for", "It says how long the answer should be", "The answer fit what I asked"],
        placeholder: "Tell me 3 fun facts about octopuses for a 9 year old, under 50 words.",
      },
      {
        title: "Roles and follow-ups",
        goal: "Ask the bot to pretend to be someone, then ask one follow-up question.",
        why: "A role changes how the bot talks. A follow-up makes the answer better, like a real chat.",
        prompts: [
          "Pretend you are a friendly space explorer. Tell me what it is like on the Moon, in 4 short sentences.",
          "That was good. Now explain the part about [part] in simpler words.",
        ],
        checklist: ["I picked a fun role", "I asked a follow-up", "The second answer was better or clearer"],
        placeholder: "Role: pirate captain. Follow-up: What does a compass do?",
      },
      {
        title: "When the bot is wrong",
        goal: "Find one thing the bot said that you should double-check, and write how you would check it.",
        why: "Bots can say wrong things in a confident voice. Always check the important stuff.",
        prompts: [
          "Tell me 3 facts about [topic]. Say which one you are least sure about.",
          "How can a kid check if a chatbot answer is true? Give me 3 easy ways.",
        ],
        checklist: ["I picked one fact to check", "I wrote a way to check it (book, website, grown-up)", "I know the bot can be wrong"],
        placeholder: "Check: octopus has 3 hearts. I will look in a library book.",
      },
      {
        title: "A bot is not a person",
        goal: "Write one line on why a bot is not a person, and put all your tips together.",
        why: "A bot talks like a person, but it has no feelings or real life. Knowing that keeps you safe.",
        prompts: [
          "Explain in 2 short sentences why a chatbot is not a person, for a 9 year old.",
          "Turn my tips into a card with 4 short tips and one example each: [my tips].",
        ],
        checklist: ["My card has 4 tips", "Each tip has an example I really tried", "It says a bot is not a person"],
        placeholder: "A bot is not a person. It can sound friendly, but it does not have feelings.",
      },
    ],
    rubric: [
      "Each tip on my card has an example I tried",
      "A friend could use my card and get better answers",
      "It says when to double-check the bot",
    ],
    recap: [
      "Clear questions with details get better answers",
      "Roles and follow-ups help a lot",
      "A bot can be wrong, and it is not a person",
    ],
    tryIt: "Show your card to a family member. Let them ask a bot one question using your tips.",
    badge: "Chatbot Whisperer",
  },

  "draw-with-words-2": {
    name: "my AI sticker sheet idea",
    kind: "project",
    hook: "You will plan a sticker, write the exact words to draw it, fix it with edits, and credit it properly.",
    goals: [
      "Write a who, where, when picture prompt",
      "Pick a style and mood, then fix the picture with edits",
      "Say who made the art and give AI art credit",
    ],
    brief: [
      "Stickers are small, bold and clear. They are a great way to practise picture prompts.",
      "You will plan one sticker. Then you will tweak it step by step, like an art director.",
      "A good sticker has one clear thing, a style you chose, and a note that says it was made with AI.",
    ],
    bar: [
      { label: "Weak picture words", text: "\"A cat.\"" },
      { label: "Strong picture words", text: "\"A sleepy orange cat on a rooftop at sunset, cartoon style, warm colours, white sticker border.\"" },
    ],
    stages: [
      {
        title: "Who, where, when",
        goal: "Write who is in your sticker, where they are, and when it is.",
        why: "Who, where and when are the three bones of any picture.",
        prompts: [
          "Draw [who] in [where] during [when]. Keep it simple, with one main character.",
          "Give me 3 fun ideas for a sticker of a [animal or thing], with a place and a time of day.",
        ],
        checklist: ["It has a who", "It has a where", "It has a when", "It is one clear idea"],
        placeholder: "a sleepy orange cat, on a rooftop, at sunset",
      },
      {
        title: "Style, colours and mood",
        goal: "Pick a style, colours and a mood to add to your words.",
        why: "Style makes the same cat look cartoon, paper-cut or watercolour. You choose.",
        prompts: [
          "Draw this as a sticker: [my sentence]. Use a cartoon style, bright colours and a happy mood. Add a white border.",
          "Show me this same idea in 3 styles: cartoon, watercolour and paper-cut.",
        ],
        checklist: ["I picked a style on purpose", "I named my colours and mood", "The picture matches what I wanted"],
        placeholder: "cartoon style, warm orange and pink, sleepy mood",
      },
      {
        title: "Fix it with edits",
        goal: "Look at the picture, find one thing to change, and write the edit you ask for.",
        why: "The first picture is rarely perfect. Small edits like \"make the cat smaller\" beat starting over.",
        prompts: [
          "Make one change to this picture: [my change]. Keep everything else the same.",
          "What are 3 small edits that could make this sticker look better? Idea: [my sentence].",
        ],
        checklist: ["I found something to fix", "My edit is one small change", "The new picture is better than the first"],
        placeholder: "Edit: make the sunset more orange and add a small star.",
      },
      {
        title: "Who made it? Credit",
        goal: "Write the credit line for your sticker, and a final sticker plan.",
        why: "AI helped make it, and you directed it. Saying so is honest and fair.",
        prompts: [
          "Write a short credit line for my sticker that says it was made with AI and directed by me.",
          "Put my sticker plan together with the final words, style, edits and credit: [my parts].",
        ],
        checklist: ["It says AI helped", "It says I directed it", "My plan has the final picture words in one place"],
        placeholder: "Made with AI, directed by me. Sleepy rooftop cat sticker.",
      },
    ],
    rubric: [
      "My sticker has one clear idea",
      "I chose the style and mood on purpose",
      "The credit line is honest",
    ],
    recap: [
      "Who, where and when build a picture",
      "Small edits make art better",
      "AI art should have a credit",
    ],
    tryIt: "Print or copy your best picture and stick it on your notebook, with the credit line under it.",
    badge: "Sticker Art Director",
  },

  "story-studio": {
    name: "my choose-your-path story",
    kind: "project",
    hook: "You will write a short story where the reader picks what happens next, with a cast of characters and picture ideas.",
    goals: [
      "Start a story and make characters with AI as your idea partner",
      "Write a choice that sends the story down two paths",
      "Plan pictures and read the story aloud",
    ],
    brief: [
      "In a choose-your-path story the reader makes a choice and the story changes. It is like a game made of words.",
      "You will ask AI for ideas, not the whole story. The story is yours, and the best parts will be the ones you write.",
      "A good story has a clear hero, a choice that matters, and sounds fun when you read it aloud.",
    ],
    bar: [
      { label: "Weak AI request", text: "\"Write me a story.\"" },
      { label: "Strong AI request", text: "\"Give me 5 story starters about a kid who finds a tiny dragon. Just one sentence each.\"" },
    ],
    stages: [
      {
        title: "Story starter and hero",
        goal: "Pick a story starter and make one hero with a name, a look and one special thing.",
        why: "A good start gets readers curious. A hero with one special thing is easy to remember.",
        prompts: [
          "Give me 5 story starters about [my idea]. One sentence each. Do not write the whole story.",
          "Help me make a hero for my story: a made-up name, how they look, and one special thing they can do or have.",
        ],
        checklist: ["My starter makes me want to know more", "My hero has a made-up name", "My hero has one special thing"],
        placeholder: "Hero: Pip the fox, with a red scarf and a tiny lantern.",
      },
      {
        title: "A choice with two paths",
        goal: "Write the moment when the hero must choose, and what happens on each path.",
        why: "A choice is only fun if both paths lead somewhere different and exciting.",
        prompts: [
          "My hero is [hero] and they find [problem or thing]. Give me 3 interesting choices they could make. Short ideas only.",
          "Here is my choice: [my choice]. Give me one idea for what happens on each path.",
        ],
        checklist: ["There are two clear choices", "Each path is different", "I wrote the paths in my own words"],
        placeholder: "Path A: Pip opens the door. Path B: Pip follows the glowing footprints.",
      },
      {
        title: "Pictures for each scene",
        goal: "Write the picture words for the opening scene and one path.",
        why: "Pictures make a story easier to love. Your picture words say who, where and mood.",
        prompts: [
          "Write picture words for this scene: [my scene]. Say who, where, and the mood. Keep it kid-friendly.",
          "Give me 3 ideas for a cover picture for my story called [title].",
        ],
        checklist: ["Each picture has a who and a where", "The mood matches the scene", "I could draw it myself too"],
        placeholder: "Pip the fox holding a lantern in a dark, friendly forest. Cosy mood.",
      },
      {
        title: "Read it aloud",
        goal: "Put the story together, read it aloud, and fix one place where it does not sound right.",
        why: "Reading aloud shows you what is clumsy. If you trip, the reader will too.",
        prompts: [
          "Here is my story: [paste]. Which sentence is hardest to read aloud? Do not rewrite it, just tell me which.",
          "Put my story parts in order with a title, the start, the choice and both paths: [my parts].",
        ],
        checklist: ["I read it aloud", "I fixed one spot that sounded wrong", "The story has a title", "A friend could pick a path"],
        placeholder: "Title: Pip and the Glowing Footprints",
      },
    ],
    rubric: [
      "The story and the choices are mine",
      "Both paths feel different",
      "It sounds fun when I read it aloud",
    ],
    recap: [
      "Ask AI for ideas, not the whole story",
      "A good choice makes two different paths",
      "Reading aloud shows what to fix",
    ],
    tryIt: "Read your story to a family member and let them pick the path. Write down which one they chose.",
    badge: "Story Studio Author",
  },

  "spot-the-fake": {
    name: "my fake spotter card",
    kind: "project",
    hook: "You will make a pocket card with five clues to spot fakes: made-up facts, pictures, voices and tricky ads.",
    goals: [
      "Know that AI can make things up",
      "Use a second source to check",
      "Spot clues in photos, voices and ads",
    ],
    brief: [
      "Fakes can look and sound real. A good fake spotter slows down and checks.",
      "You will test each clue with a real example, so your card comes from what you tried.",
      "A good card is short, easy to remember, and has one example for each clue.",
    ],
    stages: [
      {
        title: "AI can make things up",
        goal: "Ask AI for 3 facts and find one you want to double-check.",
        why: "AI can say something false in a very sure voice. A sure voice does not mean true.",
        prompts: [
          "Tell me 3 facts about [topic I like]. Tell me which one you are least sure about.",
          "Why can AI say things that are not true? Explain for a 9 year old in 3 sentences.",
        ],
        checklist: ["I picked one fact to check", "I know a sure voice is not proof", "I wrote the clue in my own words"],
        placeholder: "Clue 1: AI can sound sure and still be wrong.",
      },
      {
        title: "Check a second source",
        goal: "Check your fact in another place, like a book or a trusted website, and write what you found.",
        why: "Two good sources are better than one. If they do not match, be careful.",
        prompts: [
          "Give me 3 kinds of places a kid can use to check a fact, like a library book or a trusted kids website.",
          "Help me write a clue for my card about checking a second source.",
        ],
        checklist: ["I used a second source", "I wrote if the two sources matched", "My clue says to check twice"],
        placeholder: "Clue 2: Check a second source. A book said the same, so it is true.",
      },
      {
        title: "Photos and fake voices",
        goal: "Write 2 clues for spotting fake photos and fake voices.",
        why: "AI can make pictures and voices that seem real. Odd hands, odd words and \"too perfect\" are clues.",
        prompts: [
          "Give me 4 clues a kid can look for in an AI-made picture, like strange hands or blurry text.",
          "Why might a voice on a call or a video be fake? Give me 3 things to listen for and one safe thing to do.",
        ],
        checklist: ["I wrote one photo clue", "I wrote one voice clue", "I wrote what to do: ask a grown-up"],
        placeholder: "Clue 3: Look at the hands and the writing in the picture. Clue 4: If a voice asks for money, tell a grown-up.",
      },
      {
        title: "Tricky ads",
        goal: "Write a clue for spotting a tricky ad, then finish the whole card.",
        why: "Ads want you to want things. Words like \"only today!\" or \"free!\" are a warning to slow down.",
        prompts: [
          "Write a pretend silly ad for a magic sock that is a bit tricky. Then show me which words are the trick.",
          "Put my 5 clues on a card with a title and one short example for each: [my clues].",
        ],
        checklist: ["I found a tricky word in an ad", "My card has 5 clues", "Each clue has an example", "I could use it at the store or online"],
        placeholder: "Clue 5: Slow down when an ad says \"only today!\".",
      },
    ],
    rubric: [
      "Each of my 5 clues has an example I tried",
      "My card is short enough to keep in a pocket",
      "It says when to ask a grown-up",
    ],
    recap: [
      "AI can make things up",
      "A second source helps me check",
      "Photos, voices and ads can all be tricky",
    ],
    tryIt: "Play a game with a family member. Show them a picture or ad and see who spots the clue first.",
    badge: "Fake Spotter",
  },

  "how-ai-learns": {
    name: "my teach-the-sorter plan",
    kind: "project",
    hook: "You will plan how to teach a sorter to tell cats from dogs, with fair examples, and a test to see if it works.",
    goals: [
      "Explain that AI learns from examples",
      "Choose good examples for a sorter",
      "Spot bad or unfair examples and fix them",
    ],
    brief: [
      "AI learns by looking at many examples. If the examples are bad, the AI learns badly.",
      "You will plan a cats versus dogs sorter, like a teacher making a lesson. Then you will check if your lesson is fair.",
      "A good plan has clear examples, a mix of looks, and a test with new pictures.",
    ],
    stages: [
      {
        title: "Learn from examples",
        goal: "Explain in your own words how AI learns from examples.",
        why: "AI is not told rules. It sees lots of examples and finds patterns.",
        prompts: [
          "Explain in 3 short sentences how an AI learns to tell cats from dogs by looking at examples. Use words a 9 year old knows.",
          "Give me a real-life example of learning from examples, like learning what a ripe banana looks like.",
        ],
        checklist: ["I used my own words", "It talks about examples", "A friend could understand it"],
        placeholder: "AI looks at lots of cat and dog pictures and finds what is the same.",
      },
      {
        title: "Plan the cats vs dogs sorter",
        goal: "List the examples you would give: how many cats, how many dogs, and what kinds.",
        why: "A sorter needs the same amount of each. It also needs many kinds, not just one.",
        prompts: [
          "I want to teach a sorter to tell cats from dogs. Suggest 10 cat examples and 10 dog examples with different looks, sizes and places.",
          "Is it a problem if I only show the sorter big dogs and orange cats? Explain simply.",
        ],
        checklist: ["I have the same number of cats and dogs", "My examples look different from each other", "I included small and big, light and dark"],
        placeholder: "10 cats: black, white, striped, fluffy... 10 dogs: tiny, huge, spotty...",
      },
      {
        title: "Bad examples, bad AI",
        goal: "Write what goes wrong if the examples are bad, with one example you invented.",
        why: "A sorter with only brown dogs may think a white dog is a cat. Bad examples teach wrong things.",
        prompts: [
          "Tell me a funny story about a sorter that only saw black cats and then met a white cat. What went wrong?",
          "Help me write 3 rules for good examples when teaching a sorter.",
        ],
        checklist: ["I invented one bad example", "I wrote what goes wrong", "I wrote how I would fix it"],
        placeholder: "If the sorter only sees black cats, it might say a white cat is a dog.",
      },
      {
        title: "Is it fair?",
        goal: "Write a fairness check: who or what could the sorter get wrong, and how you would test it.",
        why: "An AI is fair when it works well for everyone and everything, not just the easy cases.",
        prompts: [
          "What does it mean for an AI sorter to be fair? Give a kid-friendly example.",
          "Put my plan together with 4 parts: how it learns, my examples, bad examples, and a fairness test: [my parts].",
        ],
        checklist: ["I thought of who it could be unfair to", "I wrote a test with new pictures", "My plan has all 4 parts"],
        placeholder: "Test: show it 5 new pictures it has never seen, including a hairless cat.",
      },
    ],
    rubric: [
      "My examples come in equal amounts",
      "I covered different looks, not just one",
      "I wrote a test with new pictures",
    ],
    recap: [
      "AI learns from examples",
      "Bad examples make bad AI",
      "A fair AI works well for everyone",
    ],
    tryIt: "Make a mini sorter game with paper. Use your examples to teach a family member, then test them on new ones.",
    badge: "AI Teacher",
  },

  "homework-helper-the-right-way": {
    name: "my homework helper plan",
    kind: "project",
    hook: "You will make a plan for using AI to learn, not to cheat: explain, quiz, check, flashcards, and your teacher's rules.",
    goals: [
      "Ask AI to explain things in a way you understand",
      "Use AI to quiz you and check your work without doing it for you",
      "Follow what your teacher allows",
    ],
    brief: [
      "AI can be a study buddy, not a homework machine. The learning has to happen in your brain.",
      "You will pick one subject and plan how AI can help you learn it. You will test each helper with a real topic.",
      "A good plan has prompts you tried, a short flashcard set, and a note about your teacher's rules.",
    ],
    bar: [
      { label: "Cheating prompt", text: "\"Do my math homework.\"" },
      { label: "Learning prompt", text: "\"Explain fractions like I'm 10, then give me 3 practice questions. Don't give me the answers yet.\"" },
    ],
    stages: [
      {
        title: "Explain it like I'm 10",
        goal: "Pick one topic you are learning and ask AI to explain it in simple words.",
        why: "A simple explanation helps ideas stick. If it is still confusing, ask again a different way.",
        prompts: [
          "Explain [my topic] like I'm 10. Use a simple example and keep it under 100 words.",
          "I did not understand this part: [part]. Explain it again with a different example.",
        ],
        checklist: ["It is a topic I am really learning", "The explanation made sense", "I wrote it again in my own words"],
        placeholder: "Topic: fractions. In my words: a fraction is a piece of a whole.",
      },
      {
        title: "Quiz me",
        goal: "Ask AI to quiz you on the topic, and write down which questions you got wrong.",
        why: "A quiz shows what you do not know yet. That is the useful part.",
        prompts: [
          "Quiz me on [topic], one question at a time. Wait for my answer. Do not tell me the answer until I try.",
          "Give me 3 quiz questions on [topic], from easy to harder, without answers.",
        ],
        checklist: ["I answered before looking", "I wrote down what I got wrong", "I know what to practise next"],
        placeholder: "I got 2 of 3 right. I need to practise: comparing 1/2 and 1/3.",
      },
      {
        title: "Check my work, flashcards",
        goal: "Ask AI to check something you wrote, without fixing it for you. Then make 5 flashcards.",
        why: "Checking is different from doing. AI points out the issue. You fix it. Flashcards help you remember.",
        prompts: [
          "Here is my answer: [my work]. Tell me if there is a mistake, but do not fix it. Just give me a hint.",
          "Make 5 flashcards for [topic]. Put a question on the front and a short answer on the back.",
        ],
        checklist: ["I fixed my own mistake", "My flashcards are short", "I could study from them tomorrow"],
        placeholder: "Front: What is 1/2 + 1/4? Back: 3/4",
      },
      {
        title: "What my teacher allows",
        goal: "Write the rules for using AI for school, after asking your teacher or a grown-up.",
        why: "Different teachers have different rules. Following them keeps you honest and out of trouble.",
        prompts: [
          "Help me write 3 questions to ask my teacher about using AI for homework.",
          "Put my plan in order as 4 steps and a rules box: [my parts].",
        ],
        checklist: ["I asked my teacher or a grown-up", "I wrote what is allowed and not allowed", "The plan has all 4 helpers"],
        placeholder: "Allowed: ask AI to explain and quiz me. Not allowed: have AI write my answers.",
      },
    ],
    rubric: [
      "AI helps me learn, it does not do my work",
      "I tried every helper on a real topic",
      "My teacher's rules are on the plan",
    ],
    recap: [
      "AI can explain and quiz me",
      "Checking my work is different from doing it",
      "I follow what my teacher allows",
    ],
    tryIt: "Use your plan for your next homework. Ask your teacher if the plan looks okay.",
    badge: "Smart Study Buddy",
  },

  "stay-safe-with-ai": {
    name: "my safe-with-AI pledge",
    kind: "project",
    hook: "You will write a four-part pledge about staying safe with AI, ready to sign with a grown-up.",
    goals: [
      "Know what private info to keep to yourself",
      "Remember that bots are not friends",
      "Know who to tell and how to balance screen time",
    ],
    brief: [
      "A pledge is a promise to yourself. It tells you what to do when AI gets confusing or weird.",
      "You will write each part in your own words. Use made-up examples, never your real name, school or address.",
      "A good pledge is short, specific and something you can really do.",
    ],
    stages: [
      {
        title: "Private info stays private",
        goal: "List 4 things you will never type into AI.",
        why: "Chatbots can save what you type. Private info belongs to you and your family.",
        prompts: [
          "Give me a kid-friendly list of private information I should never type into a chatbot. Do not ask me for any.",
          "Help me turn this into one clear promise: [my list].",
        ],
        checklist: ["I named 4 private things", "I used no real private info", "It is one clear promise"],
        placeholder: "I will never type my full name, address, school, or passwords into AI.",
      },
      {
        title: "Bots are not friends",
        goal: "Write what you will remember when a bot sounds like a friend.",
        why: "A bot can sound caring, but it is a program. Real friends and family are who we trust with big feelings.",
        prompts: [
          "Explain in a kind way why a chatbot is not a real friend, for a 9 year old.",
          "Help me write a short promise about talking to real people about my big feelings.",
        ],
        checklist: ["It says a bot is a program", "It says who I talk to about big feelings", "It is kind, not scary"],
        placeholder: "A bot is a program. I talk to my family or friends about big feelings.",
      },
      {
        title: "Feeling weird? Tell someone",
        goal: "Write who you will tell and what you will say if something feels weird.",
        why: "If AI says something strange, rude or scary, it is never your fault. Telling someone is the right move.",
        prompts: [
          "Write 3 words a kid can say to a grown-up when something on a screen feels weird, like \"Can you look at this?\"",
          "Give me 3 examples of things that are okay to tell a grown-up about, with no blame.",
        ],
        checklist: ["I picked who to tell", "I wrote what I would say", "It says I am not in trouble"],
        placeholder: "If something feels weird, I stop and say, \"Can you look at this?\" to a grown-up.",
      },
      {
        title: "Healthy screen time",
        goal: "Write your screen time promise and sign off the pledge.",
        why: "Your brain and body need breaks, sleep and play. Screens are good, in small bites.",
        prompts: [
          "Give me 5 easy ways to take a break from screens, for a 9 year old.",
          "Put my four promises together as a pledge with a title and a line to sign: [my promises].",
        ],
        checklist: ["My screen promise is something I can do", "The pledge has 4 parts", "There is a place to sign", "No real private info is on it"],
        placeholder: "I will take a break every 30 minutes and go outside after.",
      },
    ],
    rubric: [
      "Every promise is something I can really do",
      "No private info is on my pledge",
      "I would be proud to sign it",
    ],
    recap: [
      "Private info stays private",
      "A bot is not a friend, and I can tell someone if I feel weird",
      "Screen breaks are good for me",
    ],
    tryIt: "Sign your pledge with a grown-up and put it near the computer or tablet.",
    badge: "AI Safety Hero",
  },
};
