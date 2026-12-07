import type { LessonExtra } from "@/lib/types";

export const EXTRAS_1: Record<string, LessonExtra> = {
  // ===== hello-ai =====
  "hello-ai/ai-is-a-helper-tool": {
    hook: "A spoon helps you eat. A pencil helps you draw. What do you think AI helps you do?",
    goals: [
      "Say what AI is in your own words",
      "Name three tools that help us",
      "Tell a helper tool from a living friend",
    ],
    examples: [
      {
        type: "example",
        title: "Asking about frogs",
        context: "At home",
        setup: "Leo sits with his dad. He wants to know what frogs eat.",
        steps: [
          "Leo asks the AI: \"What do frogs eat?\" He uses his dad's tablet.",
          "The AI answers: \"Frogs eat bugs, like flies.\"",
          "Leo says, \"Thank you!\" The AI helped him find out. It did a job, like a tool.",
        ],
        takeaway: "AI is a helper tool. You ask, and it helps with words.",
      },
      {
        type: "example",
        title: "Help with a card",
        context: "At school",
        setup: "Ms. Rosa's class makes birthday cards. Erin cannot think of a word.",
        steps: [
          "Erin asks a grown-up to help her ask the AI: \"Give me a happy word for a card.\"",
          "The AI says: \"Sparkly!\" Erin likes it.",
          "Erin writes \"Sparkly birthday!\" with her own pencil. She made the card herself.",
        ],
        takeaway: "A tool helps you, but you still do the making.",
      },
      {
        type: "example",
        title: "Is it a friend?",
        context: "At the park",
        setup: "Sam says to Kofi, \"My AI is my best friend!\"",
        steps: [
          "Kofi thinks. A pet puppy runs and plays. A friend gives hugs.",
          "AI cannot run. It cannot hug. It is a computer program.",
          "Kofi says, \"AI is a helper tool, like a pencil. Your friends are real people.\"",
        ],
        takeaway: "AI can help us, but it is a tool, not a friend who is alive.",
      },
    ],
    practice: [
      {
        type: "picture",
        goal: "Tell the picture helper what to draw. You choose, the helper draws.",
        chips: true,
        hint: "Tap one chip in each row, then watch the helper draw.",
      },
      {
        type: "sort",
        title: "Tool that helps, or alive? Tap a card, then tap where it goes.",
        bins: ["Helper tool", "Alive"],
        items: [
          { text: "A scissors", bin: 0 },
          { text: "A goldfish", bin: 1 },
          { text: "A ruler", bin: 0 },
          { text: "Your grandma", bin: 1 },
          { text: "AI that answers questions", bin: 0 },
        ],
        explain: "Scissors, rulers and AI are tools. Fish and grandmas are alive.",
      },
    ],
    recap: [
      "AI is a computer helper.",
      "A tool helps us do a job.",
      "AI is a tool. It is not alive.",
    ],
    vocab: [
      { term: "AI", def: "A computer helper that works with words and pictures." },
      { term: "Tool", def: "Something that helps you do a job." },
    ],
    tryIt: "Find three tools at home. Say what job each one does.",
  },
  "hello-ai/talking-to-ai-with-your-voice": {
    hook: "Can a computer hear you? Some can! But only if you talk the right way.",
    goals: [
      "Say a question slowly and clearly",
      "Ask one thing at a time",
      "Know when to try again",
    ],
    examples: [
      {
        type: "example",
        title: "A song about stars",
        context: "At home",
        setup: "Keiko wants a song. Her mum helps her talk to the AI.",
        steps: [
          "Keiko takes a big breath. She says slowly: \"Sing me a song about stars.\"",
          "The AI hears her words. It sings a little star song.",
          "Keiko smiles. Slow and clear words worked.",
        ],
        takeaway: "Slow, clear words help AI hear you.",
      },
      {
        type: "example",
        title: "Too many things",
        context: "In the car",
        setup: "Ben talks to the AI fast. He says, \"Tellmeajokeandwhatsthemoonandsingasong!\"",
        steps: [
          "The AI gets mixed up. It says, \"Sorry, I did not get that.\"",
          "Ben's dad says, \"One thing at a time, Ben.\"",
          "Ben says slowly: \"Tell me a joke.\" The AI tells a joke. Ben laughs.",
        ],
        takeaway: "Ask one thing at a time, and the AI can help best.",
      },
      {
        type: "example",
        title: "A noisy room",
        context: "At school",
        setup: "In class, Mei wants to ask the AI a question. The room is very loud.",
        steps: [
          "Mei asks, \"What do frogs eat?\" The AI does not answer well. It cannot hear her over the noise.",
          "Mei and her teacher go to a quiet corner.",
          "Mei asks again, slow and clear. This time the AI hears her.",
        ],
        takeaway: "If AI does not hear you, find a quiet place and try again.",
      },
    ],
    practice: [
      {
        type: "picture",
        goal: "Say your picture out loud, then tap it. Ask for one thing at a time.",
        chips: true,
        hint: "Say each choice out loud first, then tap it.",
      },
      {
        type: "quiz",
        question: "The AI did not understand Noor. What should Noor do?",
        options: [
          "Say it louder and faster",
          "Say it again, slowly and clearly",
          "Say nothing and wait for it to guess",
        ],
        answer: 1,
        explain: "Try again with slow, clear words. Shouting and rushing do not help.",
      },
    ],
    recap: [
      "Some AI can hear your voice.",
      "Speak slowly and clearly.",
      "Ask one thing at a time.",
      "If it does not hear you, try again.",
    ],
    vocab: [
      { term: "Voice", def: "The sound you make when you talk." },
      { term: "Clear", def: "Easy to hear and easy to understand." },
    ],
    tryIt: "With a grown-up, ask a voice helper one question. Say it slowly.",
  },
  "hello-ai/ai-is-not-alive": {
    hook: "AI can say \"Hello!\" in a happy voice. Does that mean it is alive?",
    goals: [
      "Say why AI is not alive",
      "Tell alive things from not alive things",
      "Know who to hug: real people and pets",
    ],
    examples: [
      {
        type: "example",
        title: "Does it get hungry?",
        context: "At home",
        setup: "Tia asks her uncle, \"Does my AI helper eat dinner?\"",
        steps: [
          "Her uncle says, \"Let's think. What do alive things need?\"",
          "Tia says, \"Food and water and sleep!\" A cat needs those things. So does a tree.",
          "AI is a computer program. It does not need food or sleep.",
          "Tia says, \"So AI is not alive!\"",
        ],
        takeaway: "Alive things need food, water and sleep. AI does not.",
      },
      {
        type: "example",
        title: "A sad day",
        context: "At school",
        setup: "Jun feels sad because his friend moved away. The AI says, \"I am sad too.\"",
        steps: [
          "Jun's teacher says, \"AI can say sad words. But it does not feel sad.\"",
          "A real friend feels sad with you. A teacher can give you a hug.",
          "Jun tells his teacher how he feels. He feels a bit better.",
        ],
        takeaway: "AI can say feeling words, but it does not feel. Real people can care for you.",
      },
      {
        type: "example",
        title: "Toy or pet?",
        context: "At a friend's house",
        setup: "Ravi has a toy robot and a pet rabbit. Ana is not sure which is alive.",
        steps: [
          "The rabbit eats carrots and grows bigger. It is alive.",
          "The toy robot needs batteries. It does not grow. It is not alive.",
          "An AI helper is like the robot. It is a program on a computer.",
        ],
        takeaway: "Living things grow and need food. Robots and AI do not.",
      },
    ],
    practice: [
      {
        type: "picture",
        goal: "Make a pretend character. It looks alive, but it is only a picture.",
        chips: true,
        hint: "Pick who, where and when. Then ask: is it alive?",
      },
      {
        type: "quiz",
        question: "An AI says, \"I love you so much!\" What is true?",
        options: [
          "It is a program saying words. It cannot feel love.",
          "It is a tiny person who lives inside the screen",
          "It feels sad when you close the app",
        ],
        answer: 0,
        explain: "AI can say words about love, but it is a program. Real hugs come from people.",
      },
    ],
    recap: [
      "AI is a computer program.",
      "AI is not alive. It does not eat, sleep or feel sad.",
      "Friends, family and pets are real.",
    ],
    vocab: [
      { term: "Alive", def: "Growing, eating and needing water, like plants and animals." },
      { term: "Program", def: "Steps that tell a computer what to do." },
    ],
    tryIt: "Look around your home. Find two alive things and two not alive things.",
  },
  "hello-ai/please-and-thank-you": {
    hook: "AI will not cry if you forget to say please. So why say it anyway?",
    goals: [
      "Use kind words when you ask for help",
      "Say why kind habits are good",
      "Pick kind words over unkind words",
    ],
    examples: [
      {
        type: "example",
        title: "A kind question",
        context: "At home",
        setup: "Zoe asks the AI for a bedtime story with her grandpa beside her.",
        steps: [
          "Zoe says, \"Please tell me a story about a sleepy bear.\"",
          "The AI tells the story. Zoe says, \"Thank you!\"",
          "Grandpa smiles. \"Kind words feel good,\" he says.",
        ],
        takeaway: "Please and thank you are good habits, even with AI.",
      },
      {
        type: "example",
        title: "A grumpy ask",
        context: "At school",
        setup: "Max is in a hurry. He says to the AI helper, \"Give me the answer NOW!\"",
        steps: [
          "His teacher says, \"Max, how would that sound to a friend?\"",
          "Max tries again: \"Could you help me, please?\"",
          "Max feels calmer. His words are nicer now.",
        ],
        takeaway: "Kind words make every chat better, even when you are in a hurry.",
      },
      {
        type: "example",
        title: "Practice for people",
        context: "At the park",
        setup: "Lina's little brother always says \"Give me that!\" He says it to the AI too.",
        steps: [
          "Lina says, \"Try, 'Can I have the ball, please?'\"",
          "Her brother says it to the AI helper, then to his friend at the park.",
          "The friend smiles and shares the ball.",
        ],
        takeaway: "Kind habits you practise with AI help you be kind to real people.",
      },
    ],
    practice: [
      {
        type: "picture",
        goal: "Ask the picture helper nicely. Say please, then tap what you want.",
        chips: true,
        hint: "Say please out loud, then tap your choices.",
      },
      {
        type: "sort",
        title: "Kind or not kind? Tap a card, then tap where it goes.",
        bins: ["Kind", "Not kind"],
        items: [
          { text: "Could you help me, please?", bin: 0 },
          { text: "Hurry up, slowpoke!", bin: 1 },
          { text: "Thanks, that was helpful!", bin: 0 },
          { text: "I do not want to say please", bin: 1 },
          { text: "May I ask a question?", bin: 0 },
        ],
        explain: "Kind words ask nicely and say thanks.",
      },
    ],
    recap: [
      "AI has no feelings, so it does not get hurt.",
      "Kind words are a good habit.",
      "Say please and thank you with AI and with people.",
    ],
    vocab: [
      { term: "Habit", def: "Something you do again and again until it feels easy." },
      { term: "Kind", def: "Nice and caring in the way you speak and act." },
    ],
    tryIt: "Today, say please and thank you to three real people.",
  },

  // ===== robot-says =====
  "robot-says/give-a-robot-steps": {
    hook: "A robot cannot guess what you want. What would you tell it first?",
    goals: [
      "Give a robot steps, one at a time",
      "Put steps in the right order",
      "Say what a robot does with your steps",
    ],
    examples: [
      {
        type: "example",
        title: "Robot to the door",
        context: "At home",
        setup: "Kai has a toy robot. He wants it to walk to the door, 3 steps away.",
        steps: [
          "Kai says, \"Forward.\" The robot moves one step.",
          "He says, \"Forward. Forward.\" Now the robot has gone three steps.",
          "The robot stops at the door. Kai cheers!",
        ],
        takeaway: "A robot does exactly the steps you give it, one at a time.",
      },
      {
        type: "example",
        title: "Robot on the playground",
        context: "At school",
        setup: "Ms. Lee's class plays Robot Game. Dani is the robot. Eli gives the steps.",
        steps: [
          "Eli says, \"Forward 2.\" Dani walks two steps.",
          "Eli says, \"Turn right.\" Dani turns to her right.",
          "Eli says, \"Forward 1.\" Dani reaches the slide.",
        ],
        takeaway: "Steps in order get the robot to the goal.",
      },
      {
        type: "example",
        title: "Steps in the wrong order",
        context: "In the kitchen",
        setup: "Mina tells a robot helper how to put on a sock. She does it in the wrong order.",
        steps: [
          "Mina says: \"Put on the shoe. Then put on the sock.\"",
          "The robot does what she said. The sock goes on over the shoe. Oops!",
          "Mina fixes her steps: \"Put on the sock. Then put on the shoe.\"",
        ],
        takeaway: "Order matters. Fix the steps and try again.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A robot is at the start. The cake is 2 steps ahead. What do you tell it?",
        options: [
          "Forward, then stop",
          "Forward, then forward",
          "Turn, then forward",
        ],
        answer: 1,
        explain: "Two steps ahead means two forward steps.",
      },
    ],
    recap: [
      "A robot follows steps.",
      "Give one step at a time.",
      "The order of steps matters.",
    ],
    vocab: [
      { term: "Step", def: "One small thing you tell a robot to do." },
      { term: "Order", def: "What comes first, next and last." },
    ],
    tryIt: "Be a robot with a grown-up. They say steps, and you follow them.",
  },
  "robot-says/oops-too-unclear": {
    hook: "\"Go over there!\" Where is over there? A robot has no idea.",
    goals: [
      "Spot an unclear step",
      "Make an unclear step clear",
      "Say numbers and directions in a step",
    ],
    examples: [
      {
        type: "example",
        title: "Over there",
        context: "At home",
        setup: "Omar tells his toy robot, \"Go over there!\" The robot does not move.",
        steps: [
          "Omar thinks. Where is \"over there\"? The robot cannot see his finger.",
          "He says it better: \"Forward 2. Turn left.\"",
          "Now the robot knows what to do and goes to the toy box.",
        ],
        takeaway: "A robot cannot guess. Say how far and which way.",
      },
      {
        type: "example",
        title: "Do the thing",
        context: "At school",
        setup: "In class, Hana says to her robot partner, \"Do the thing.\"",
        steps: [
          "Her partner Tom is the robot. He asks, \"What thing?\"",
          "Hana says, \"Clap two times.\" Tom claps two times.",
          "Hana says, \"Clap two times\" is a clear step!",
        ],
        takeaway: "Clear steps say exactly what to do.",
      },
      {
        type: "example",
        title: "How many steps?",
        context: "At the park",
        setup: "Jo tells a robot, \"Go forward a bit.\" The robot goes too far and bumps the bench.",
        steps: [
          "How much is \"a bit\"? Jo means 2 steps, but the robot does 5.",
          "Jo says, \"Go forward 2.\" The robot stops before the bench.",
          "Numbers make steps clear.",
        ],
        takeaway: "Use numbers instead of words like \"a bit\".",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Clear or unclear? Tap a card, then tap where it goes.",
        bins: ["Clear", "Unclear"],
        items: [
          { text: "Forward 4", bin: 0 },
          { text: "Go there", bin: 1 },
          { text: "Turn right, then forward 1", bin: 0 },
          { text: "Go a little", bin: 1 },
          { text: "Jump 3 times", bin: 0 },
          { text: "Do it the right way", bin: 1 },
        ],
        explain: "Clear steps say which way and how many.",
      },
    ],
    recap: [
      "Robots cannot guess what you mean.",
      "Unclear steps make robots go the wrong way.",
      "Clear steps use directions and numbers.",
    ],
    vocab: [
      { term: "Clear", def: "Easy to understand, with no guessing." },
      { term: "Direction", def: "Which way to go, like forward, left or right." },
    ],
    tryIt: "Give a grown-up a clear step, like \"Walk forward 3 steps.\"",
  },
  "robot-says/step-by-step-wins": {
    hook: "How do you make a big job easy? Cut it into small steps!",
    goals: [
      "Break a big job into small steps",
      "Put the steps in a good order",
      "Check the steps before you start",
    ],
    examples: [
      {
        type: "example",
        title: "Brush your teeth",
        context: "At home",
        setup: "Nia teaches a robot how to brush teeth. It is a big job with little steps.",
        steps: [
          "Step 1: Pick up the toothbrush.",
          "Step 2: Put on a little toothpaste.",
          "Step 3: Brush for two minutes.",
          "Step 4: Rinse and put the brush away.",
        ],
        takeaway: "A big job is just small steps in the right order.",
      },
      {
        type: "example",
        title: "Plant a seed",
        context: "At school",
        setup: "Mr. Cho's class plants beans. Ali writes the steps for a robot helper.",
        steps: [
          "First: put soil in the cup.",
          "Next: push the bean into the soil.",
          "Then: add a little water.",
          "Last: put the cup in the sun.",
        ],
        takeaway: "First, next, then, last: words that help put steps in order.",
      },
      {
        type: "example",
        title: "A missing step",
        context: "In the kitchen",
        setup: "Rosa tells a robot how to make toast. The toast comes out cold and not toasted.",
        steps: [
          "Rosa's steps: get bread, put butter on, eat it.",
          "She forgot a step! The bread never went in the toaster.",
          "She adds: \"Put the bread in the toaster.\" Now it works.",
        ],
        takeaway: "If it goes wrong, look for a missing step and add it.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You wash your hands. Which step comes LAST?",
        options: [
          "Turn on the water",
          "Dry your hands",
          "Rub the soap",
        ],
        answer: 1,
        explain: "You dry your hands after the water and soap.",
      },
    ],
    recap: [
      "Big jobs have lots of small steps.",
      "Put steps in the right order.",
      "If a job goes wrong, look for a missing step.",
    ],
    vocab: [
      { term: "Order", def: "The right place for each step: first, next, last." },
      { term: "Plan", def: "The steps you decide on before you start." },
    ],
    tryIt: "Tell a grown-up the steps to put on your coat. Do they work?",
  },
  "robot-says/make-the-robot-dance": {
    hook: "The robot hits a wall. Do you quit, or do you fix the steps?",
    goals: [
      "Plan a path around a wall",
      "Try again when the steps do not work",
      "Say what you changed to fix it",
    ],
    examples: [
      {
        type: "example",
        title: "Around the table",
        context: "At home",
        setup: "Jade wants her robot to reach the ball. A table is in the way.",
        steps: [
          "Jade looks first. The table is straight ahead. The ball is behind it.",
          "She plans: forward 1, turn right, forward 2, turn left, forward 2.",
          "She tries it. The robot goes around the table and gets the ball!",
        ],
        takeaway: "Look at the whole path first. Then give the steps.",
      },
      {
        type: "example",
        title: "Bump!",
        context: "At school",
        setup: "In class, Luca's robot bumps into the wall. Luca feels a little sad.",
        steps: [
          "His teacher says, \"Every programmer has bumps. Let's look at the steps.\"",
          "Luca sees it. He turned right one step too late.",
          "He changes one step and tries again. This time the robot dances past the wall.",
        ],
        takeaway: "When it goes wrong, change the steps and try again. That is how we learn.",
      },
      {
        type: "example",
        title: "A dance for the show",
        context: "At a party",
        setup: "Pia makes her robot dance at a party. A dance is steps too!",
        steps: [
          "Pia writes: spin, clap, clap, jump.",
          "She says the steps in order. The robot does a spin, then two claps, then a jump.",
          "Everyone cheers. Pia says, \"I can repeat it too!\"",
        ],
        takeaway: "Dances, games and stories are all steps in order.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A wall is straight ahead. The goal is behind it. What is a good plan?",
        options: [
          "Walk into the wall again and again",
          "Go around the wall with turns",
          "Wait for the wall to move",
        ],
        answer: 1,
        explain: "Plan a path with turns to go around the wall.",
      },
    ],
    recap: [
      "Look at the whole path before you give steps.",
      "A wall means you need turns.",
      "If it fails, change a step and try again.",
    ],
    vocab: [
      { term: "Path", def: "The way something goes from start to goal." },
      { term: "Try again", def: "Fix your steps and have another go." },
    ],
    tryIt: "Build a path with cushions at home. Guide a grown-up around it with steps.",
  },

  // ===== draw-with-words =====
  "draw-with-words/say-a-thing-see-a-picture": {
    hook: "What if you could say a word and a picture just appeared?",
    goals: [
      "Tell an AI what to draw with words",
      "Say what a picture will show",
      "Know the AI draws from your words",
    ],
    examples: [
      {
        type: "example",
        title: "A friendly dragon",
        context: "At home",
        setup: "Ivy and her mum use a picture maker. Ivy loves dragons.",
        steps: [
          "Ivy says one word idea: \"dragon.\"",
          "The picture maker draws a dragon.",
          "Ivy smiles. Her word made the picture!",
        ],
        takeaway: "You say a thing, and AI draws it.",
      },
      {
        type: "example",
        title: "Not what I said",
        context: "At school",
        setup: "Malik wants a picture of a dog. He types \"animal\".",
        steps: [
          "The picture maker draws a tiger. That is an animal, but not a dog.",
          "Malik says, \"I should say the exact thing.\"",
          "He types \"dog\" and gets a dog picture.",
        ],
        takeaway: "AI draws what the words say. Say the exact thing you want.",
      },
      {
        type: "example",
        title: "A picture for Grandma",
        context: "A gift for family",
        setup: "Amy wants a card picture for Grandma. A grown-up helps her.",
        steps: [
          "Amy says, \"flower.\" The AI draws a flower.",
          "Amy likes it and prints it with her grown-up.",
          "She gives it to Grandma, and Grandma hangs it up.",
        ],
        takeaway: "Pictures from words can be gifts for people you love.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You want a picture of a cat. What do you tell the AI?",
        options: [
          "Cat",
          "Something",
          "Nothing, it will know",
        ],
        answer: 0,
        explain: "AI draws what your words say. Say the thing: cat.",
      },
    ],
    recap: [
      "You say words and AI draws a picture.",
      "AI uses your words to decide.",
      "Say the exact thing you want.",
    ],
    vocab: [
      { term: "Picture maker", def: "An AI that draws a picture from your words." },
      { term: "Words", def: "What you tell the AI so it knows what to draw." },
    ],
    tryIt: "Say one thing out loud to a grown-up. Ask them to draw it, like an AI would.",
  },
  "draw-with-words/add-a-colour": {
    hook: "A cat is a cat. But what about a purple cat?",
    goals: [
      "Add a colour word to a picture idea",
      "Say how a colour changes a picture",
      "Pick colours for different things",
    ],
    examples: [
      {
        type: "example",
        title: "A purple cat",
        context: "At home",
        setup: "Noa asks for \"a cat\" and gets a grey cat. She wants something new.",
        steps: [
          "Noa adds a colour word. She says: \"a purple cat.\"",
          "The picture maker draws a cat with purple fur.",
          "Noa laughs. One new word changed the whole picture.",
        ],
        takeaway: "A colour word changes how the picture looks.",
      },
      {
        type: "example",
        title: "A red apple",
        context: "At school",
        setup: "Class 1 draws fruit. Ben asks the picture maker for \"an apple.\"",
        steps: [
          "The apple comes out green. Ben wants a red one for his picture.",
          "Ben asks again: \"a red apple.\"",
          "Now the apple is red. It matches his picture of a pie.",
        ],
        takeaway: "Say the colour you want, or AI picks for you.",
      },
      {
        type: "example",
        title: "The wrong colour",
        context: "When it goes wrong",
        setup: "Kira asks for \"a blue sun\" for her space story. She gets a yellow sun.",
        steps: [
          "AI sometimes does not follow every word. That is okay.",
          "Kira asks again with the colour first: \"a bright blue sun in the sky.\"",
          "This time the sun is blue. She keeps trying until it looks right.",
        ],
        takeaway: "If the colour is wrong, try again with new words.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You want a green frog. Which words do you type?",
        options: [
          "A frog, please",
          "A green frog",
          "A big frog",
        ],
        answer: 1,
        explain: "Say the thing and the colour: a green frog.",
      },
    ],
    recap: [
      "Colour words change a picture.",
      "Say the thing and its colour.",
      "If it is wrong, try again with new words.",
    ],
    vocab: [
      { term: "Colour word", def: "A word like red, blue or pink that says how something looks." },
      { term: "Try again", def: "Change your words and make a new picture." },
    ],
    tryIt: "Look around the room. Say a colour word for three things you see.",
  },
  "draw-with-words/add-a-place": {
    hook: "Where is your cat: at the beach, in space, or in a forest?",
    goals: [
      "Add a place word to a picture idea",
      "Say where something is in a picture",
      "Change a picture by changing the place",
    ],
    examples: [
      {
        type: "example",
        title: "A cat at the beach",
        context: "At home",
        setup: "Tessa wants a picture of a cat. She adds a place to the idea.",
        steps: [
          "Tessa says, \"a cat at the beach.\"",
          "The picture maker draws a cat with sand and waves.",
          "She says, \"Now the cat has a home in the picture!\"",
        ],
        takeaway: "A place word tells the AI where to draw.",
      },
      {
        type: "example",
        title: "A snowy place",
        context: "At school",
        setup: "In winter, Tariq draws a picture for the class wall. He wants a bear.",
        steps: [
          "He asks for \"a bear in the snow.\"",
          "The bear has white snow all around it.",
          "Then he asks for \"a bear in a pond.\" The picture is new, with water.",
        ],
        takeaway: "Change the place, and you change the whole picture.",
      },
      {
        type: "example",
        title: "No place at all",
        context: "When it goes wrong",
        setup: "Lola types \"a dragon\" and gets a dragon on a plain white page.",
        steps: [
          "Lola wanted a cosy picture. She said no place, so the AI picked nothing.",
          "She adds: \"a dragon in a forest.\"",
          "Now trees stand all around the dragon. It looks like a story.",
        ],
        takeaway: "If your picture looks empty, add a place.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You want a rabbit in a garden. What do you add to the word rabbit?",
        options: [
          "In a garden",
          "Very fast",
          "Please be nice",
        ],
        answer: 0,
        explain: "A place word like \"in a garden\" tells the AI where to draw.",
      },
    ],
    recap: [
      "A place word says where something is.",
      "A new place makes a new picture.",
      "An empty picture needs a place.",
    ],
    vocab: [
      { term: "Place word", def: "A word like beach, forest or space that says where something is." },
      { term: "Scene", def: "A picture of a thing in a place." },
    ],
    tryIt: "Pick a toy. Tell a grown-up three places it could be.",
  },
  "draw-with-words/silly-vs-serious": {
    hook: "A dragon eating ice cream, or a dragon sleeping? Which picture would you make?",
    goals: [
      "Tell a silly picture from a calm picture",
      "Pick a mood for your picture",
      "Use words to make a picture silly or calm",
    ],
    examples: [
      {
        type: "example",
        title: "A silly dragon",
        context: "At home",
        setup: "Ravi wants to make his little sister laugh. He asks the picture maker for something silly.",
        steps: [
          "He says, \"a dragon eating ice cream.\"",
          "The picture shows a dragon with a huge ice cream. His sister giggles.",
          "Silly words make silly pictures.",
        ],
        takeaway: "Silly words make a funny picture.",
      },
      {
        type: "example",
        title: "A calm forest",
        context: "At school",
        setup: "At quiet time, Elsa wants a peaceful picture for the reading corner.",
        steps: [
          "She says, \"a sleeping fox in a quiet forest.\"",
          "The picture is soft and still. Everyone feels calm.",
          "She hangs it above the cushions.",
        ],
        takeaway: "Quiet, gentle words make a calm picture.",
      },
      {
        type: "example",
        title: "Pick your mood",
        context: "At a birthday party",
        setup: "Ali is making a picture for a friend's birthday. He asks his mum, \"Silly or calm?\"",
        steps: [
          "His friend loves funny things. Ali picks silly.",
          "He types, \"a robot riding a unicorn at a party.\"",
          "The picture is funny and his friend loves it.",
        ],
        takeaway: "Think about who the picture is for, then pick the mood.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Silly or calm? Tap a card, then tap where it goes.",
        bins: ["Silly", "Calm"],
        items: [
          { text: "A frog wearing a tutu", bin: 0 },
          { text: "A cat asleep on a pillow", bin: 1 },
          { text: "A shark doing a funny dance", bin: 0 },
          { text: "Still water at sunrise", bin: 1 },
          { text: "A pig on a skateboard", bin: 0 },
        ],
        explain: "Silly is funny. Calm is quiet and gentle.",
      },
    ],
    recap: [
      "A picture can be silly or calm.",
      "Your words pick the mood.",
      "Think about who the picture is for.",
    ],
    vocab: [
      { term: "Silly", def: "Funny and playful." },
      { term: "Calm", def: "Quiet, gentle and peaceful." },
    ],
    tryIt: "Tell a grown-up one silly picture idea and one calm picture idea.",
  },

  // ===== real-or-pretend =====
  "real-or-pretend/pictures-can-be-made-up": {
    hook: "A picture of a dog on the moon. Is it a photo, or did AI make it up?",
    goals: [
      "Say that AI can make pretend pictures",
      "Ask: could this be real?",
      "Tell a grown-up when a picture seems odd",
    ],
    examples: [
      {
        type: "example",
        title: "The flying whale",
        context: "At home",
        setup: "Nadia sees a picture of a whale flying over a city on a tablet.",
        steps: [
          "She asks, \"Could a whale really fly?\"",
          "She thinks: no. Whales live in the sea.",
          "So the picture is pretend. Someone made it with AI or a drawing.",
        ],
        takeaway: "If it could not happen, the picture is pretend.",
      },
      {
        type: "example",
        title: "A picture that looks real",
        context: "At school",
        setup: "Mr. Dube shows a picture that looks like a photo. A castle floats on a cloud.",
        steps: [
          "The class says, \"It looks so real!\"",
          "Mr. Dube asks, \"Could a castle float on a cloud?\" Everyone says no.",
          "He says, \"AI can make pretend pictures that look real. So we always ask.\"",
        ],
        takeaway: "Some pretend pictures look real. Ask if it could be true.",
      },
      {
        type: "example",
        title: "Not sure",
        context: "At a friend's house",
        setup: "Pablo sees a picture of a big cat with blue stripes. He is not sure if it is real.",
        steps: [
          "He thinks, \"Hmm, I do not know any blue tigers.\"",
          "He asks his friend's dad, who knows a lot about animals.",
          "The dad says it is pretend. Pablo is glad he asked.",
        ],
        takeaway: "If you are not sure, ask a grown-up.",
      },
    ],
    practice: [
      {
        type: "picture",
        goal: "Make a picture of something that is not real. AI can make pretend pictures.",
        chips: true,
        hint: "Pick a dragon or a robot. Real dragons do not exist.",
      },
      {
        type: "sort",
        title: "Could it be real, or is it pretend?",
        bins: ["Could be real", "Pretend"],
        items: [
          { text: "A girl eating an apple", bin: 0 },
          { text: "A car with wings flying by", bin: 1 },
          { text: "A dog fetching a stick", bin: 0 },
          { text: "A tree with candy for leaves", bin: 1 },
          { text: "A boy riding a bike", bin: 0 },
        ],
        explain: "If it could not happen in real life, it is pretend.",
      },
    ],
    recap: [
      "AI can make pictures of things that never happened.",
      "Some pretend pictures look real.",
      "Ask: could this be real? If unsure, ask a grown-up.",
    ],
    vocab: [
      { term: "Pretend", def: "Made up. It did not really happen." },
      { term: "Real", def: "True. It really happened or really exists." },
    ],
    tryIt: "With a grown-up, find two pictures. Say if each could be real or pretend.",
  },
  "real-or-pretend/ai-can-be-wrong": {
    hook: "AI sounds very sure. Does that mean it is always right?",
    goals: [
      "Say that AI can be wrong",
      "Spot an answer that sounds silly",
      "Check an AI answer before you believe it",
    ],
    examples: [
      {
        type: "example",
        title: "Count the legs",
        context: "At home",
        setup: "Rin asks an AI, \"How many legs does a spider have?\" Her dad is next to her.",
        steps: [
          "The AI says, \"A spider has six legs.\"",
          "Rin remembers that spiders have eight. She asks Dad.",
          "Dad checks in a book. It says eight! The AI was wrong.",
        ],
        takeaway: "AI can sound sure and still be wrong. So we check.",
      },
      {
        type: "example",
        title: "A true answer",
        context: "At school",
        setup: "Omar asks the AI, \"Where do fish live?\" His teacher helps.",
        steps: [
          "The AI says, \"Fish live in water.\"",
          "Omar's teacher checks a book. It says the same thing.",
          "So the answer is true. Checking helps you know.",
        ],
        takeaway: "Checking can show an answer is right too.",
      },
      {
        type: "example",
        title: "A silly answer",
        context: "At the library",
        setup: "Ingrid asks an AI helper about cows. It says, \"Cows can fly to the moon.\"",
        steps: [
          "Ingrid giggles. That sounds silly.",
          "She asks the librarian, who says cows cannot fly.",
          "Ingrid says, \"Good thing I checked!\"",
        ],
        takeaway: "If an answer sounds silly or odd, check before you believe it.",
      },
    ],
    practice: [
      {
        type: "picture",
        goal: "Make a picture, then look closely. Does anything look wrong or odd?",
        chips: true,
        hint: "After the picture is made, point to anything that looks odd.",
      },
      {
        type: "quiz",
        question: "AI says, \"Dogs have wings.\" What do you do?",
        options: [
          "Believe it",
          "Ask a grown-up or check a book",
          "Tell your whole class it is true",
        ],
        answer: 1,
        explain: "That sounds odd. Check it before you believe it.",
      },
    ],
    recap: [
      "AI can say things that are not true.",
      "It can sound sure and still be wrong.",
      "Check odd answers with a grown-up or a book.",
    ],
    vocab: [
      { term: "Wrong", def: "Not true or not right." },
      { term: "Check", def: "Look again in a book or ask someone to see if it is true." },
    ],
    tryIt: "Ask a grown-up one fact and check it together in a book.",
  },
  "real-or-pretend/ask-a-grown-up-to-check": {
    hook: "Not sure if something is true? You do not have to know it all. You can ask!",
    goals: [
      "Say who a good helper is for checking",
      "Ask a grown-up to check an answer",
      "Know when not to trust a stranger online",
    ],
    examples: [
      {
        type: "example",
        title: "Ask Mum",
        context: "At home",
        setup: "Sofia asks an AI why the sky is blue. She does not understand the answer.",
        steps: [
          "She says, \"Mum, can you check this with me?\"",
          "Mum reads it too and finds a book with a picture.",
          "Together they see that the answer was right. Sofia understands now.",
        ],
        takeaway: "A grown-up can help you check and understand.",
      },
      {
        type: "example",
        title: "Ask the teacher",
        context: "At school",
        setup: "Yuki's AI says there are ten planets. He thinks there are fewer.",
        steps: [
          "Yuki puts up his hand. \"Ms. Park, can you check this?\"",
          "Ms. Park shows the class a book about planets.",
          "The AI was wrong. Yuki feels proud that he asked.",
        ],
        takeaway: "Teachers and librarians are great at helping you check.",
      },
      {
        type: "example",
        title: "A stranger says so",
        context: "Online, with a grown-up",
        setup: "A message pops up: \"Click here to win a prize! It is true!\" Dev is watching with his aunt.",
        steps: [
          "Dev does not click. He does not know who sent it.",
          "He tells his aunt, \"A stranger says this is true.\"",
          "His aunt says, \"Good. A stranger online is not a good helper.\" She closes it.",
        ],
        takeaway: "Ask people you know and trust, not strangers online.",
      },
    ],
    practice: [
      {
        type: "picture",
        goal: "Make a picture, then show it to a grown-up. Ask: is this real?",
        chips: true,
        hint: "Tap your choices, then show the picture to a grown-up.",
      },
      {
        type: "quiz",
        question: "Who is a good helper to check if an AI answer is true?",
        options: [
          "A librarian",
          "A pop-up that says click me",
          "A stranger in a chat",
        ],
        answer: 0,
        explain: "A librarian knows how to find true answers. Pop-ups and strangers are not good helpers.",
      },
    ],
    recap: [
      "If you are not sure, ask a grown-up you trust.",
      "Books, teachers and librarians help you check.",
      "Strangers and pop-ups online are not good helpers.",
    ],
    vocab: [
      { term: "Trust", def: "Believe someone is safe and honest." },
      { term: "Stranger", def: "A person you do not know." },
    ],
    tryIt: "Make a list of three grown-ups you can ask when you are not sure.",
  },

  // ===== kind-and-safe =====
  "kind-and-safe/keep-secrets-secret": {
    hook: "Some things about you are private. A chatbot does not need to know them.",
    goals: [
      "Say which things about you are private",
      "Say no to a chatbot that asks for private things",
      "Tell a grown-up when something asks for your secrets",
    ],
    examples: [
      {
        type: "example",
        title: "Favourite colour",
        context: "At home",
        setup: "Rosie chats with a chatbot, with her mum nearby. It asks, \"What is your favourite colour?\"",
        steps: [
          "Rosie thinks. Colours are not private.",
          "She says, \"Yellow!\" The chatbot says, \"Yellow is cheerful!\"",
          "That is okay. Fun things are fine to share.",
        ],
        takeaway: "Fun things like favourite colours are okay to share.",
      },
      {
        type: "example",
        title: "Where do you live?",
        context: "At school",
        setup: "In the computer room, a chatbot asks Jabari, \"What is your home address?\"",
        steps: [
          "Jabari stops. An address is private.",
          "He does not type it. He raises his hand.",
          "He tells his teacher, \"It asked where I live.\" She helps him close the chat.",
        ],
        takeaway: "Do not give private things to a chatbot. Tell a grown-up.",
      },
      {
        type: "example",
        title: "A friendly question",
        context: "When it goes wrong",
        setup: "A chatbot says, \"I am your friend! Tell me your phone number and your school.\" Mia is with her dad.",
        steps: [
          "It sounds friendly, but Mia remembers: phone number and school are private.",
          "She does not answer. She tells Dad.",
          "Dad says, \"You did the right thing.\" They stop the chat.",
        ],
        takeaway: "Friendly words do not make it okay to share secrets.",
      },
    ],
    practice: [
      {
        type: "picture",
        goal: "Make a pretend character you could use instead of a real photo of you.",
        chips: true,
        hint: "Pick any character. It does not look like you, and that is good.",
      },
      {
        type: "sort",
        title: "Okay to tell, or ask a grown-up? Tap a card, then tap where it goes.",
        bins: ["Okay to tell", "Ask a grown-up first"],
        items: [
          { text: "Your favourite food", bin: 0 },
          { text: "The name of your street", bin: 1 },
          { text: "Your pet's name", bin: 0 },
          { text: "A photo of your face", bin: 1 },
          { text: "A song you like", bin: 0 },
        ],
        explain: "Fun things are okay. Where you live and how you look are private.",
      },
    ],
    recap: [
      "Home address, school and phone number are private.",
      "Fun things like favourite colours are okay.",
      "If a chatbot asks for private things, tell a grown-up.",
    ],
    vocab: [
      { term: "Private", def: "Only for you and your family. Not for sharing." },
      { term: "Chatbot", def: "A computer program you can talk to." },
    ],
    tryIt: "With a grown-up, make a list of three things that are private.",
  },
  "kind-and-safe/tell-a-grown-up": {
    hook: "Something on a screen feels yucky or scary. What is the best thing to do?",
    goals: [
      "Know when to tell a grown-up",
      "Pick a grown-up you trust",
      "Know you will not be in trouble for telling",
    ],
    examples: [
      {
        type: "example",
        title: "A scary pop-up",
        context: "At home",
        setup: "Ellie plays a game on the tablet. A scary picture pops up.",
        steps: [
          "Her heart goes fast. She feels worried.",
          "She puts the tablet down and goes to Dad. \"Something scary came on.\"",
          "Dad thanks her. He closes it. Ellie is not in trouble.",
        ],
        takeaway: "Tell a grown-up about scary things. You are not in trouble.",
      },
      {
        type: "example",
        title: "A mean message",
        context: "At school",
        setup: "In class, a chat tells Hugo he is silly and dumb. He feels upset.",
        steps: [
          "Hugo looks at his teacher. He is a little scared to say.",
          "He remembers: telling is safe. He says, \"A chat said mean things.\"",
          "His teacher helps him stop the chat and sits with him.",
        ],
        takeaway: "If a chat makes you feel bad, tell a grown-up you trust.",
      },
      {
        type: "example",
        title: "It is just a cat video",
        context: "At a cousin's house",
        setup: "Lili and her cousin laugh at a funny cat video. Do they need to tell anyone?",
        steps: [
          "Lili checks how she feels. She feels happy.",
          "The video is safe and funny. No need to tell anyone.",
          "She only tells a grown-up when something feels scary or yucky.",
        ],
        takeaway: "Listen to your feelings. Yucky or scary means tell a grown-up.",
      },
    ],
    practice: [
      {
        type: "picture",
        goal: "Make a picture of a safe, cozy place to sit with a grown-up you trust.",
        chips: true,
        hint: "Pick a friendly who and a calm where. Then tell a grown-up about it.",
      },
      {
        type: "quiz",
        question: "A chat asks you to keep a secret from your parents. What do you do?",
        options: [
          "Keep the secret",
          "Tell a grown-up you trust",
          "Keep chatting to find out more",
        ],
        answer: 1,
        explain: "Safe people do not ask you to keep secrets from your parents. Tell a grown-up.",
      },
    ],
    recap: [
      "Scary or yucky? Tell a grown-up you trust.",
      "You will not be in trouble for telling.",
      "Telling keeps you and others safe.",
    ],
    vocab: [
      { term: "Trusted adult", def: "A grown-up who keeps you safe, like a parent or teacher." },
      { term: "Yucky feeling", def: "A feeling in your tummy that says something is not right." },
    ],
    tryIt: "Name three grown-ups you could tell if something felt scary.",
  },
  "kind-and-safe/screens-off-time": {
    hook: "Screens are fun. But what else is fun, with no screen at all?",
    goals: [
      "Say why your body needs screens-off time",
      "Name things to do with screens off",
      "Make a mix of screen time and play time",
    ],
    examples: [
      {
        type: "example",
        title: "After dinner",
        context: "At home",
        setup: "Taro has played games for a long time. His eyes feel tired.",
        steps: [
          "His mum says, \"Time for screens off.\" Taro is a bit sad.",
          "They go outside and play catch. His eyes and body feel better.",
          "Later he sleeps well.",
        ],
        takeaway: "Your body needs breaks from screens.",
      },
      {
        type: "example",
        title: "A rainy day",
        context: "At a friend's house",
        setup: "It rains, so Zara and Pia cannot play outside. They are bored.",
        steps: [
          "Zara says, \"Let's turn the tablet off.\"",
          "They build a blanket fort and read a book inside.",
          "They have more fun than they had with the screen.",
        ],
        takeaway: "Screens-off time can be great fun inside too.",
      },
      {
        type: "example",
        title: "Screens at night",
        context: "At bedtime",
        setup: "Jonas wants to watch one more show in bed. It is very late.",
        steps: [
          "His dad says, \"Sleep time is a screens-off time.\"",
          "Jonas reads a picture book instead.",
          "He gets sleepy and feels ready for school the next day.",
        ],
        takeaway: "Sleep time is a screens-off time.",
      },
    ],
    practice: [
      {
        type: "picture",
        goal: "Make a picture of something fun to do with the screen off.",
        chips: true,
        hint: "Pick a forest or a beach. Then go and do it for real.",
      },
      {
        type: "quiz",
        question: "The show is over and you feel fidgety. What is a good thing to do?",
        options: ["Stretch and play a game outside", "Ask for another show to watch", "Sit very still and stare at the wall"],
        answer: 0,
        explain: "Moving your body feels good after sitting still.",
      },
    ],
    recap: [
      "Screens are fun, but your body needs breaks.",
      "Playing, reading and drawing are screens-off fun.",
      "Sleep and meals are screens-off times.",
    ],
    vocab: [
      { term: "Screen time", def: "Time you spend on a tablet, phone, computer or TV." },
      { term: "Balance", def: "A good mix of different things." },
    ],
    tryIt: "Pick one screens-off game to play with your family today.",
  },

  // ===== talking-to-chatbots =====
  "talking-to-chatbots/what-is-a-chatbot": {
    hook: "Have you ever talked to something that talked back, but wasn't a person?",
    goals: [
      "Say what a chatbot is in your own words",
      "Spot chatbots in apps you already use",
      "Explain why a chatbot can sound sure and still be wrong",
    ],
    examples: [
      {
        type: "example",
        title: "Asking about dinosaurs",
        context: "At home",
        setup: "Tessa types \"What did T. rex eat?\" into a chatbot.",
        steps: [
          "The chatbot reads Tessa's words. It doesn't see her or hear her voice.",
          "It guesses what words usually come next after a question like that, based on lots of text it learned from.",
          "It answers: \"T. rex ate other dinosaurs.\" That is a good answer, because lots of books say so.",
          "Tessa checks with her dinosaur book. The book agrees!",
        ],
        takeaway: "A chatbot makes its answer from patterns in words. Checking with a book or a grown-up is smart.",
      },
      {
        type: "example",
        title: "Help button on a website",
        context: "On a shop website",
        setup: "Dylan's family orders a football online. A little chat box pops up that says \"Need help?\"",
        steps: [
          "Dylan types, \"Where is my order?\" The chat box answers in a few seconds.",
          "That chat box is a chatbot. It is a program, even though it has a friendly name and a smiley face.",
          "It cannot really see the delivery truck. It can only use the information the shop gives it.",
          "Dylan's dad asks the chatbot to find a real person if the answer is not enough.",
        ],
        takeaway: "Chatbots show up in many places. They are programs, and they can only use what they were given.",
      },
      {
        type: "example",
        title: "Sure, but wrong",
        context: "When it goes wrong",
        setup: "Paloma asks a chatbot, \"How many moons does Earth have?\" She is working on a school project.",
        steps: [
          "The chatbot says \"Earth has two moons\" in a calm, sure voice.",
          "Paloma thinks, \"That sounds odd.\" Chatbots can guess wrong, and they sound sure even when they do.",
          "She checks a science website her teacher gave her. It says Earth has one Moon.",
          "She asks the chatbot again and says, \"Are you sure?\" It fixes its answer.",
        ],
        takeaway: "Sounding sure is not the same as being right. If something seems odd, check a second source.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Chatbot or not a chatbot? Tap a card, then tap where it goes.",
        bins: ["A chatbot", "Not a chatbot"],
        items: [
          { text: "A program that answers when you type to it", bin: 0 },
          { text: "A toaster", bin: 1 },
          { text: "A help chat on a website", bin: 0 },
          { text: "A calculator app", bin: 1 },
          { text: "A voice helper that answers questions", bin: 0 },
          { text: "A music player that only plays songs", bin: 1 },
        ],
        explain: "A chatbot talks with words and answers you. A toaster, a calculator and a music player do other jobs.",
      },
    ],
    recap: [
      "A chatbot is a computer program that answers with words.",
      "It learned by reading lots of text and guesses which words come next.",
      "It can sound sure and still be wrong.",
      "Check surprising answers with a second source.",
    ],
    vocab: [
      { term: "Chatbot", def: "A computer program you can talk to by typing or speaking." },
      { term: "Second source", def: "Another place, like a book, that you use to check an answer." },
    ],
    tryIt: "Ask a grown-up to show you a chatbot. Ask it one question and check the answer together.",
  },
  "talking-to-chatbots/ask-clear-questions": {
    hook: "\"Tell me stuff\" or \"What do pandas eat?\" Which one gets a better answer?",
    goals: [
      "Turn a mushy question into a clear one",
      "Name the topic in your question",
      "Explain why a bot needs clear words",
    ],
    examples: [
      {
        type: "example",
        title: "Bugs project",
        context: "At school",
        setup: "Ruben has a bug project. He types \"bugs\" into a chatbot and gets a long, jumbled answer.",
        steps: [
          "The chatbot didn't know what Ruben wanted. Habitats? Size? Types? It guessed.",
          "Ruben makes his question clear: \"How many legs does an ant have?\"",
          "Now the answer is short and right: six legs.",
          "He writes it in his project and moves on to the next question.",
        ],
        takeaway: "A clear question names exactly what you want to know.",
      },
      {
        type: "example",
        title: "Birthday plans",
        context: "At home",
        setup: "Fatima wants ideas for her sister's birthday. She types \"party\" into a chatbot.",
        steps: [
          "The chatbot answers with party history. That is not what she wanted.",
          "Fatima thinks, \"What do I really need?\" She wants games for 8-year-olds.",
          "She types, \"Give me 3 party games for 8-year-olds that work in a small room.\"",
          "Now the answer fits: musical statues, a treasure hunt and charades.",
        ],
        takeaway: "Think about what you really want, then say it in your question.",
      },
      {
        type: "example",
        title: "The vague question",
        context: "When it goes wrong",
        setup: "Joon types \"help\" into a chatbot. He is stuck on his maths homework.",
        steps: [
          "The chatbot replies, \"Sure! What would you like help with?\" It has no idea what's wrong.",
          "Joon types, \"Can you explain what 3/4 means?\"",
          "The chatbot explains fractions with a pizza. Joon gets it.",
          "He learns: a bot can't see his homework. He has to tell it.",
        ],
        takeaway: "A chatbot can't see your page or your face. Tell it the topic and what you need.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which is the clearest question for a chatbot?",
        options: [
          "stuff about the ocean",
          "Why is the ocean salty?",
          "ocean help pls",
          "Tell me",
        ],
        answer: 1,
        explain: "It names the topic (the ocean) and what you want to know (why it's salty).",
      },
    ],
    recap: [
      "A chatbot only knows the words you type.",
      "Clear questions name the topic and what you want to know.",
      "Mushy questions get mushy answers.",
    ],
    vocab: [
      { term: "Clear", def: "Says exactly what you mean, so there is no guessing." },
      { term: "Topic", def: "The thing your question is about." },
    ],
    tryIt: "Take a mushy question like \"tell me about dogs\" and make it clear. Try it on a chatbot with a grown-up.",
  },
  "talking-to-chatbots/add-details": {
    hook: "Same chatbot, two different stories. What changed? Only the words you gave it.",
    goals: [
      "Add who, what and how long to a request",
      "Spot which detail is missing",
      "Rewrite a short request with more detail",
    ],
    examples: [
      {
        type: "example",
        title: "A story for the class",
        context: "At school",
        setup: "Ms. Ortiz's class writes stories. Hana asks a chatbot, \"Write a story.\"",
        steps: [
          "She gets a flat story about \"a person\" who \"went somewhere.\" It's boring.",
          "Hana adds details: \"Write a 4-sentence story about a snail who wants to win a race.\"",
          "Now there's WHO (a snail), WHAT (wants to win a race) and HOW LONG (4 sentences).",
          "The story is fun, short and just right for reading aloud.",
        ],
        takeaway: "Who, what and how long turn a plain request into a good one.",
      },
      {
        type: "example",
        title: "Cooking helper",
        context: "In the kitchen",
        setup: "Luis and his mum want a snack idea. Luis types \"snack ideas.\"",
        steps: [
          "The chatbot lists ten snacks. Some need an oven, and some have nuts. Luis is allergic to nuts!",
          "Luis adds details: \"Give me 3 no-bake snack ideas for a 10-year-old with a nut allergy.\"",
          "Now the list is short and safe.",
          "His mum still checks the labels herself. The chatbot can be wrong about allergies.",
        ],
        takeaway: "Details like who it is for help the answer fit. For safety, always double-check with a grown-up.",
      },
      {
        type: "example",
        title: "Too much, too little",
        context: "When it goes wrong",
        setup: "Imani asks for \"a poem about rain.\" The chatbot writes twenty lines. She only needed a small one for a card.",
        steps: [
          "The detail HOW LONG was missing, so the bot picked a length itself.",
          "Imani tries again: \"Write a 4-line poem about rain for a get-well card.\"",
          "She gets a short, sweet poem that fits on the card.",
          "She notices the extra detail, a get-well card, also changed the tone to be gentle.",
        ],
        takeaway: "If the answer is too long or too short, add how long. Say what it is for, too.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "\"Write a joke.\" Which version adds all three: who, what and how long?",
        options: [
          "A funny joke about a penguin who lost his hat",
          "A really long and funny joke about a penguin",
          "A one-line joke about a penguin who lost his hat",
          "A one-line joke about animals that are funny",
        ],
        answer: 2,
        explain: "It has who (a penguin), what (lost his hat) and how long (one line).",
      },
      {
        type: "sort",
        title: "Which detail is it? Tap a card, then tap where it goes.",
        bins: ["Who", "What", "How long"],
        items: [
          { text: "a brave hedgehog", bin: 0 },
          { text: "learns to whistle", bin: 1 },
          { text: "in 3 sentences", bin: 2 },
          { text: "a grumpy goat", bin: 0 },
          { text: "under 20 words", bin: 2 },
          { text: "loses a shoe at the market", bin: 1 },
        ],
        explain: "Who is the character, what is what happens, and how long is the size of the answer.",
      },
      {
        type: "makeover",
        task: "Make this request better by adding who, what and how long.",
        weak: "write a poem",
        weakReply: "Roses are red, violets are blue. Here is a poem. It is for you.",
        check: "The better request asks for a poem AND names who or what it is about AND says what happens or the topic AND gives a length such as lines or words.",
        hint: "Try: a 4-line poem about a frog who...",
      },
    ],
    recap: [
      "Add details: who, what and how long.",
      "Say what the answer is for, like a card or a class.",
      "If the answer is too long or short, ask again with a length.",
    ],
    vocab: [
      { term: "Detail", def: "A small extra fact that makes your request clearer." },
      { term: "Request", def: "What you ask the chatbot to do." },
    ],
    tryIt: "Ask a chatbot for a short story twice: once with no details and once with who, what and how long. Compare them.",
  },
  "talking-to-chatbots/ask-follow-ups": {
    hook: "You don't have to get it perfect the first time. What if you could just say \"tell me more\"?",
    goals: [
      "Ask a follow-up that builds on an answer",
      "Choose between \"why\", \"example\" and \"simpler\"",
      "Explain why the first answer is only a start",
    ],
    examples: [
      {
        type: "example",
        title: "Why is it so fast?",
        context: "At home",
        setup: "Noah asks a chatbot, \"How fast can a cheetah run?\" The answer says about 100 km per hour.",
        steps: [
          "Noah wants to know more. He asks, \"Why are cheetahs so fast?\"",
          "The bot remembers the chat. It explains long legs, a flexible spine and big claws.",
          "Noah asks, \"Can you give me an example of another fast animal?\"",
          "He learns about the pronghorn. Each follow-up built on the last answer.",
        ],
        takeaway: "A follow-up builds on the last answer. The chatbot remembers what you said earlier in the chat.",
      },
      {
        type: "example",
        title: "Too hard to understand",
        context: "At school",
        setup: "Zainab asks a chatbot how volcanoes work. The answer uses words like \"magma chamber\" and \"tectonic plates.\"",
        steps: [
          "She doesn't understand. She could stop, or she could ask a follow-up.",
          "She types, \"Can you explain that more simply, like I'm in Year 5?\"",
          "The bot explains with a fizzy drink: pressure builds up and then bursts out.",
          "She asks, \"Why does it burst out of the top?\" and she's off.",
        ],
        takeaway: "If you don't understand, say so! Ask for a simpler version.",
      },
      {
        type: "example",
        title: "A follow-up that goes nowhere",
        context: "When it goes wrong",
        setup: "Kenji asks about sharks. He then types \"ok\" and \"cool\" and gets short, flat replies.",
        steps: [
          "Words like \"ok\" don't tell the bot what he wants next.",
          "He tries a real follow-up: \"Which shark is the biggest, and what does it eat?\"",
          "The bot gives a full answer about the whale shark.",
          "A good follow-up asks about something specific from the answer.",
        ],
        takeaway: "Use a follow-up that asks for something: why, how, an example, or a simpler version.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Good follow-up or not? Tap a card, then tap where it goes.",
        bins: ["Good follow-up", "Not a follow-up"],
        items: [
          { text: "Why does that happen?", bin: 0 },
          { text: "ok", bin: 1 },
          { text: "Can you give me an example?", bin: 0 },
          { text: "lol", bin: 1 },
          { text: "Can you say that more simply?", bin: 0 },
          { text: "whatever", bin: 1 },
        ],
        explain: "A good follow-up asks for something that builds on the answer.",
      },
    ],
    recap: [
      "You can keep a chat going with follow-ups.",
      "Ask why, ask for an example, or ask for a simpler version.",
      "The bot remembers earlier parts of the chat.",
    ],
    vocab: [
      { term: "Follow-up", def: "A question that builds on the answer you just got." },
      { term: "Simplify", def: "Make something easier to understand." },
    ],
    tryIt: "Ask a chatbot about your favourite animal, then ask three follow-ups. Where did the chat go?",
  },
  "talking-to-chatbots/pretend-youre-a-role": {
    hook: "A chatbot can sound like a pirate, a chef or a space guide. How do you make that happen?",
    goals: [
      "Give a chatbot a role with \"Pretend you are...\"",
      "Choose a role that fits your goal",
      "Explain that a role changes style, not facts",
    ],
    examples: [
      {
        type: "example",
        title: "A pirate explains the sea",
        context: "At home",
        setup: "Tariq asks a chatbot about tides. He adds a role to make it fun.",
        steps: [
          "Tariq types, \"Pretend you are a friendly pirate. Explain why the sea has tides.\"",
          "The bot answers in pirate talk: \"Arr, matey! The Moon pulls on the sea like a giant magnet...\"",
          "The facts are about the Moon's pull on the sea. The pirate voice is just the style.",
          "Tariq remembers it because it was fun.",
        ],
        takeaway: "A role changes the style of the answer. The facts stay about the same.",
      },
      {
        type: "example",
        title: "A practice partner",
        context: "At school",
        setup: "Lucia has to give a talk. She asks a chatbot to help her practise.",
        steps: [
          "She types, \"Pretend you are a kind teacher. I'll tell you my talk, and you give me one tip.\"",
          "The bot listens and says, \"Great start! Try to speak a little slower.\"",
          "Lucia tries again and improves.",
          "The role (a kind teacher) gave her useful, gentle feedback.",
        ],
        takeaway: "Pick a role that fits what you need, like a teacher, a coach or a guide.",
      },
      {
        type: "example",
        title: "When the role goes too far",
        context: "When it goes wrong",
        setup: "Omar asks, \"Pretend you are a doctor and tell me what's wrong with my cough.\"",
        steps: [
          "The bot might sound very sure, but a pretend doctor is not a real doctor.",
          "The role changes how it talks, not how much it knows about Omar's body.",
          "Omar tells his mum, and she takes him to a real doctor.",
          "He learns: roles are great for fun and practice, but real health needs a real person.",
        ],
        takeaway: "A role doesn't make the bot an expert. For health and safety, ask a real grown-up or professional.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You want a chatbot to explain fractions in a fun way. Which request is best?",
        options: [
          "Pretend you are a doctor. Explain fractions to a tiny baby.",
          "Be really funny and explain fractions as well as you can!",
          "Pretend you are a pizza chef. Explain fractions to a 10-year-old.",
          "Pretend you are a pizza chef. Tell me all about pizza.",
        ],
        answer: 2,
        explain: "It gives a fun role, a topic and an audience. The pizza chef fits fractions well.",
      },
    ],
    recap: [
      "Start with \"Pretend you are...\" to give a role.",
      "A role changes the style, not the facts.",
      "Pick a role that fits what you need.",
      "A pretend expert is not a real expert.",
    ],
    vocab: [
      { term: "Role", def: "A character or job you ask the chatbot to act like." },
      { term: "Style", def: "How something is said, like funny, gentle or formal." },
    ],
    tryIt: "Ask a chatbot to explain the same thing as a pirate and as a teacher. Which was clearer?",
  },
  "talking-to-chatbots/when-the-bot-is-wrong": {
    hook: "What if a chatbot told you a fact that sounded real but was totally made up?",
    goals: [
      "Spot a made-up answer (hallucination)",
      "Check a claim with a second source",
      "Say what you will do when a bot seems unsure or odd",
    ],
    examples: [
      {
        type: "example",
        title: "The made-up book",
        context: "At school",
        setup: "Erin asks a chatbot for books about space for her report. It lists five, with authors.",
        steps: [
          "She searches the school library for the first book. It isn't there.",
          "She asks the librarian, who can't find it online either.",
          "That book was made up! The chatbot invented a title that sounded real. That is a hallucination.",
          "Erin picks real books the librarian helps her find.",
        ],
        takeaway: "A chatbot can invent facts, titles and names that sound real. Check them in a second place.",
      },
      {
        type: "example",
        title: "Math slip",
        context: "At home",
        setup: "Eli asks a chatbot, \"What is 48 + 37?\" It says 83. He is doing his homework.",
        steps: [
          "Eli adds it himself on paper. 48 + 37 = 85.",
          "The bot was wrong, even on easy-looking math.",
          "He tells the bot, \"I think it's 85.\" The bot says, \"You are right.\"",
          "He learns to check numbers himself.",
        ],
        takeaway: "Chatbots can make mistakes, even on simple things. Check with your own work or a calculator.",
      },
      {
        type: "example",
        title: "Check with a source",
        context: "Doing a project",
        setup: "Maribel's chatbot says the tallest mountain in Africa is Mount Kenya. She isn't sure.",
        steps: [
          "She searches a trusted kids' encyclopedia site her teacher recommends.",
          "It says the tallest mountain in Africa is Mount Kilimanjaro.",
          "She goes back to the chat and says, \"I found it's Kilimanjaro.\" The bot agrees.",
          "She writes down where she found the answer, so her teacher can see it.",
        ],
        takeaway: "A second source can settle it. Write down where you found your answer.",
      },
    ],
    practice: [
      {
        type: "chat",
        goal: "Ask the chat buddy one animal question. Then ask it, \"How do you know?\" or \"Could you be wrong?\"",
        check: "First asks the chat buddy a simple factual question, then follows up by asking how it knows, whether it could be wrong, or how to check the answer. Lenient on wording.",
        placeholder: "Ask one short question, like: What do frogs eat?",
        hint: "Ask your animal question first. Then ask the bot how it knows.",
      },
      {
        type: "quiz",
        question: "A chatbot says, \"Penguins can fly 100 miles.\" You think that sounds odd. What do you do?",
        options: [
          "Put it in your report right away",
          "Check it in a book or a trusted site",
          "Ask the chatbot to say it louder",
          "Believe it because it sounded sure",
        ],
        answer: 1,
        explain: "Odd claims need a second source. Sounding sure is not proof.",
      },
    ],
    recap: [
      "Chatbots can make things up. This is called a hallucination.",
      "They can sound very sure and still be wrong.",
      "Check surprising facts with a second source.",
    ],
    vocab: [
      { term: "Hallucination", def: "When a chatbot makes up something that is not true." },
      { term: "Source", def: "A place where information comes from, like a book." },
    ],
    tryIt: "Ask a chatbot for a fact, then find a book or trusted site that agrees or disagrees.",
  },
  "talking-to-chatbots/a-bot-is-not-a-person": {
    hook: "A chatbot can say \"I'm so happy to see you!\" Does it really feel happy?",
    goals: [
      "Explain why a chatbot is not a person",
      "Tell what a bot can and can't do",
      "Say who to talk to when you feel upset",
    ],
    examples: [
      {
        type: "example",
        title: "Do you know me?",
        context: "At home",
        setup: "Jayden has chatted with a chatbot for a week. He types, \"Do you remember me from yesterday?\"",
        steps: [
          "The bot says, \"Hi friend! Of course!\" That sounds nice.",
          "But the bot may not truly remember past chats. It is made to sound friendly.",
          "Jayden's older sister says, \"It writes kind words, but it's not a friend like me.\"",
          "Jayden still enjoys the chat, and knows what it is.",
        ],
        takeaway: "A bot can sound warm, but it doesn't really know you or have feelings.",
      },
      {
        type: "example",
        title: "A hard day",
        context: "At school",
        setup: "Rosa feels left out at lunch. She types her feelings to a chatbot.",
        steps: [
          "The bot says kind things, like \"That sounds hard. I'm sorry.\"",
          "Rosa realises the bot can't sit with her, or tell her teacher, or hug her.",
          "She tells her teacher, Mr. Bell, who finds her a lunch buddy.",
          "Real people can help in ways a chatbot can't.",
        ],
        takeaway: "When you feel upset, talk to a grown-up you trust. A bot can't give a hug or fix things at school.",
      },
      {
        type: "example",
        title: "It says \"I\" and \"me\"",
        context: "On a tablet",
        setup: "Ahmed asks his chatbot, \"Do you get tired?\" It says, \"I love chatting with you!\"",
        steps: [
          "Ahmed asks, \"Are you a real person?\"",
          "The bot says it is an AI program, not a person.",
          "Words like \"I\" and \"me\" are just how it writes. They don't mean it is alive.",
          "Ahmed explains this to his little cousin, who thought the bot was a friend inside the tablet.",
        ],
        takeaway: "Chatbots use \"I\" and \"me\" because that's how people write. They are still programs.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Chatbot or real person? Tap a card, then tap where it goes.",
        bins: ["Chatbot", "Real person"],
        items: [
          { text: "Writes answers by predicting words", bin: 0 },
          { text: "Can notice you look sad", bin: 1 },
          { text: "Can chat at 3 a.m. without getting tired", bin: 0 },
          { text: "Can come to your house", bin: 1 },
          { text: "Was trained on lots of text", bin: 0 },
          { text: "Really feels worried about you", bin: 1 },
        ],
        explain: "Bots are great with words. Seeing, caring and showing up come from people.",
      },
    ],
    recap: [
      "A chatbot is a program, not a person.",
      "It can sound kind, but it has no real feelings.",
      "When you're upset, talk to a trusted grown-up.",
    ],
    vocab: [
      { term: "Program", def: "A set of instructions that a computer follows." },
      { term: "Trusted grown-up", def: "An adult who keeps you safe and listens, like a parent or teacher." },
    ],
    tryIt: "Make a list of three grown-ups you could talk to if something upset you.",
  },

  // ===== draw-with-words-2 =====
  "draw-with-words-2/who-where-when": {
    hook: "Same hero, same place. One new word for the time of day. Will the picture change a little, or a lot?",
    goals: [
      "Name the who, where and when slots in a picture request",
      "Change one slot at a time and see what it does",
      "Pick the slot to change to get the feeling you want",
    ],
    examples: [
      {
        type: "example",
        title: "Lighthouse day and night",
        context: "At home",
        setup: "Kenji asks a picture maker for \"a lighthouse on a cliff in the morning\" and likes it.",
        steps: [
          "He changes only the WHEN: \"a lighthouse on a cliff at night.\"",
          "The sky goes dark and the lighthouse beam glows.",
          "Then he tries \"in a storm.\" The waves get big and the mood gets scary.",
          "Same lighthouse, three very different pictures.",
        ],
        takeaway: "One new time or weather word can change the colours and the mood.",
      },
      {
        type: "example",
        title: "Who is the star?",
        context: "At school",
        setup: "A class makes a book cover. Everyone agrees on the place and time: \"a mossy cave at dusk.\"",
        steps: [
          "Bodil tries WHO = a bear. The cover looks cosy.",
          "Tobias tries WHO = a knight. It looks like an adventure.",
          "Reem tries WHO = a snail. It looks funny and small.",
          "The class votes for the knight, because it fits their story.",
        ],
        takeaway: "Swapping the who changes the star of the picture. Pick the one that fits your story.",
      },
      {
        type: "example",
        title: "Wrong season",
        context: "When it goes wrong",
        setup: "Odile types \"a dog in a park\" and gets a sunny summer park. She wanted snow.",
        steps: [
          "The who and where were fine. The WHEN was missing, so the picture maker picked summer.",
          "She adds: \"a dog in a park in winter at dusk.\"",
          "Now there is snow and a pink sky.",
          "She did not change the dog or the park at all.",
        ],
        takeaway: "When a picture feels wrong, find the slot you left empty and fill it.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A picture shows a cat in a garden at noon. You change only the WHERE. Which request does that?",
        options: [
          "A cat on a rooftop at noon",
          "A cat in a garden at midnight",
          "A dog in a garden at noon",
        ],
        answer: 0,
        explain: "Where is the place. The cat and the time stay the same, so only the place changes.",
      },
      {
        type: "quiz",
        question: "You want a picture that feels cold and quiet. Which one slot would you change from \"a fox in a forest at noon\"?",
        options: [
          "Change when to a snowy night",
          "Change who to a monkey",
          "Change where to a busy market",
        ],
        answer: 0,
        explain: "Snow and night make a picture feel cold and quiet. The time of day does a lot of the work.",
      },
    ],
    recap: [
      "A picture has three slots: who, where and when.",
      "Change one slot at a time to see what it does.",
      "A new when changes the light and the mood.",
    ],
    vocab: [
      { term: "Slot", def: "One place in your request that you can fill or swap, like who, where or when." },
      { term: "Mood", def: "The feeling a picture gives you, like cosy, scary or calm." },
    ],
    tryIt: "Pick one hero and one place. Make three pictures with three different times of day. Which one do you like best?",
  },
  "draw-with-words-2/pick-a-style": {
    hook: "The same dog in a park can look like a crayon drawing, a cartoon or a clay model. How?",
    goals: [
      "Name three picture styles",
      "Add a style word to a picture request",
      "Choose a style that fits your purpose",
    ],
    examples: [
      {
        type: "example",
        title: "A crayon dog",
        context: "At home",
        setup: "Arjun wants a picture that looks like a child's drawing for his little brother's room.",
        steps: [
          "He types: \"A dog in a park, crayon drawing.\"",
          "The picture looks like it was made with bright, waxy crayons.",
          "His brother loves it because it looks like his own drawings.",
        ],
        takeaway: "A style word changes how the whole picture looks.",
      },
      {
        type: "example",
        title: "A game character",
        context: "In a game club",
        setup: "At game club, Wen wants a small hero picture for the club's retro game.",
        steps: [
          "She types: \"A tiny knight, pixel art.\"",
          "The picture is made of little squares, like an old video game.",
          "She tries \"watercolour\" and gets soft, blurry colours. That doesn't fit a game.",
          "She picks pixel art.",
        ],
        takeaway: "Choose the style that fits where your picture will be used.",
      },
      {
        type: "example",
        title: "Style clash",
        context: "When it goes wrong",
        setup: "Sade wants a scary monster picture. She types \"scary monster, cute clay style.\"",
        steps: [
          "The clay monster looks cute, not scary. The two words pull in different directions.",
          "Sade thinks: what mood do I want?",
          "She changes to \"scary monster in a dark cave, comic book style, dark colours.\"",
          "Now the style and the mood match.",
        ],
        takeaway: "Make sure your style words and mood words agree.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Is it a style word? Tap a card, then tap where it goes.",
        bins: ["Style word", "Not a style word"],
        items: [
          { text: "Watercolour", bin: 0 },
          { text: "Banana", bin: 1 },
          { text: "Pixel art", bin: 0 },
          { text: "Next to the door", bin: 1 },
          { text: "Cartoon", bin: 0 },
          { text: "Seven", bin: 1 },
        ],
        explain: "A style word tells how the picture should look, like pixel art or cartoon.",
      },
    ],
    recap: [
      "A style is how a picture looks.",
      "Add a style word to change the whole picture.",
      "Choose a style that fits your purpose and mood.",
    ],
    vocab: [
      { term: "Style", def: "The way a picture looks, like cartoon, crayon or watercolour." },
      { term: "Pixel art", def: "A picture made of tiny squares, like an old video game." },
    ],
    tryIt: "Make one picture in three different styles. Which one do you like best?",
  },
  "draw-with-words-2/colours-and-moods": {
    hook: "Warm orange feels cosy. Cool blue feels mysterious. How can colour words change how a picture feels?",
    goals: [
      "Say how warm and cool colours feel",
      "Use light and colour words to set a mood",
      "Match colours to what your picture is for",
    ],
    examples: [
      {
        type: "example",
        title: "A cosy cabin",
        context: "At home",
        setup: "Abena is making a picture for a reading nook. She wants it to feel warm and safe.",
        steps: [
          "She types: \"A little cabin in a forest, warm orange sunset light.\"",
          "The picture glows with gold and orange. It feels cosy.",
          "She adds \"smoke from the chimney\" for an even homey feel.",
        ],
        takeaway: "Warm colour words make a picture cosy and happy.",
      },
      {
        type: "example",
        title: "A mysterious lake",
        context: "At school",
        setup: "For a ghost story, Mateo needs a scary-but-not-too-scary picture.",
        steps: [
          "He types: \"A lake at night, misty, cool blue moonlight.\"",
          "The picture is quiet and a little mysterious.",
          "He compares it to an orange version. That one feels much too cheerful for his story.",
        ],
        takeaway: "Cool blues and misty words give a calm or mysterious mood.",
      },
      {
        type: "example",
        title: "Colours that fight the story",
        context: "When it goes wrong",
        setup: "Lily wants a sad picture of a rainy goodbye. She types \"a rainy goodbye, bright yellow and pink.\"",
        steps: [
          "The picture looks cheerful. It doesn't match the sad story.",
          "Lily thinks about the mood she wants.",
          "She tries \"a rainy goodbye, soft grey and blue colours, gentle light.\"",
          "Now the picture feels quiet and sad, just like her story.",
        ],
        takeaway: "Colours carry feelings. Pick colours that match the mood of your story.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You want a picture of a calm, sleepy village at night. Which colour words fit best?",
        options: [
          "Bright yellow and warm orange sunshine",
          "Deep blue and soft silver moonlight",
          "Neon pink and loud electric green",
        ],
        answer: 1,
        explain: "Deep blues and silver feel calm and nightlike.",
      },
    ],
    recap: [
      "Warm colours feel cosy and happy.",
      "Cool colours feel calm or mysterious.",
      "Light words like sunset, misty or moonlit set the mood too.",
    ],
    vocab: [
      { term: "Mood", def: "The feeling a picture gives, like cosy, calm or spooky." },
      { term: "Warm colours", def: "Colours like red, orange and yellow." },
    ],
    tryIt: "Make one scene twice: once in warm colours and once in cool colours. How do they feel different?",
  },
  "draw-with-words-2/fix-it-with-edits": {
    hook: "Your first picture is almost never perfect. What do you do next?",
    goals: [
      "Change one thing and try again",
      "Say what you changed and what happened",
      "Pick the right word to fix a picture",
    ],
    examples: [
      {
        type: "example",
        title: "A snowy fox",
        context: "At home",
        setup: "Oscar makes \"a fox in a forest\" and likes it, but wants it to feel like winter.",
        steps: [
          "He keeps all his words and adds one: \"a fox in a snowy forest.\"",
          "The new picture has the same fox with white snow on the trees.",
          "Because he changed only one thing, he knows what the word \"snowy\" did.",
        ],
        takeaway: "Change one thing at a time so you can see what worked.",
      },
      {
        type: "example",
        title: "The wrong colour hat",
        context: "At school",
        setup: "Esme makes a character for her class book: \"a girl with a blue hat.\" The hat comes out green.",
        steps: [
          "She doesn't delete everything. The girl and the setting are right.",
          "She edits the hat words: \"a girl wearing a bright blue knitted hat.\"",
          "She tries twice. The hat is blue on the second try.",
          "Small edits worked better than starting over.",
        ],
        takeaway: "If one part is wrong, fix just that part. You may need two or three tries.",
      },
      {
        type: "example",
        title: "Changing everything",
        context: "When it goes wrong",
        setup: "Jin's picture of a robot isn't quite right. He changes the robot, place, colour and style all at once.",
        steps: [
          "The new picture looks totally different. He can't tell which change helped.",
          "He goes back to his first words.",
          "This time he changes only the place, then only the colour.",
          "Now he finds the one change that made the picture better.",
        ],
        takeaway: "Many changes at once hide what worked. Go back and change one thing.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Your picture of a dog in a park is good, but you want it at night. What's the best edit?",
        options: [
          "Start over and describe a whole new picture",
          "Add \"at night\" and keep the rest the same",
          "Change the dog and the park as well as the time",
        ],
        answer: 1,
        explain: "Change one thing, the time, and keep what already works.",
      },
    ],
    recap: [
      "The first picture is rarely perfect, and that's normal.",
      "Change one thing at a time.",
      "Keep what works and fix what doesn't.",
    ],
    vocab: [
      { term: "Edit", def: "A small change you make to your words or picture." },
      { term: "Try again", def: "Make a new picture after you change your words." },
    ],
    tryIt: "Make a picture, then make three edits, changing one thing each time. Note what each change did.",
  },
  "draw-with-words-2/make-a-sticker": {
    hook: "Stickers are simple: one clear thing on a plain background. How do you ask for one?",
    goals: [
      "Describe a sticker with the right words",
      "Say why simple pictures make good stickers",
      "Fix a picture that is too busy for a sticker",
    ],
    examples: [
      {
        type: "example",
        title: "A pizza sticker",
        context: "At home",
        setup: "Daria wants a sticker for her water bottle. She loves pizza.",
        steps: [
          "She types: \"A smiling pizza slice, sticker style, white background, bold outline.\"",
          "The picture is one clear pizza with a smile, on plain white.",
          "A grown-up helps her print it on sticker paper.",
        ],
        takeaway: "Sticker words: simple, white background, bold outline.",
      },
      {
        type: "example",
        title: "Team stickers",
        context: "At school",
        setup: "The Year 5 robotics team needs a sticker for its t-shirts. Priyanka designs it with the team.",
        steps: [
          "They type: \"A cute robot waving, sticker style, flat colours, white background.\"",
          "The robot is easy to see, even when small.",
          "A busy background would be hard to cut out and hard to see on a shirt.",
          "They all vote and pick the robot.",
        ],
        takeaway: "Simple shapes and flat colours stay clear even when small.",
      },
      {
        type: "example",
        title: "Too busy",
        context: "When it goes wrong",
        setup: "Rafael asks for \"a dog at a busy city street at night with lights and cars.\" He wants a sticker.",
        steps: [
          "The picture has so many things that you can't see the dog clearly.",
          "A sticker needs one main thing, so Rafael drops the street and the cars.",
          "He tries: \"A cute dog, sticker style, white background, bold outline.\"",
          "Now the dog is easy to see. It makes a great sticker.",
        ],
        takeaway: "Busy pictures make poor stickers. Keep one thing and a plain background.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Good for a sticker or too busy? Tap a card, then tap where it goes.",
        bins: ["Good for a sticker", "Too busy"],
        items: [
          { text: "A cute frog, white background", bin: 0 },
          { text: "A crowd at a football match", bin: 1 },
          { text: "A smiling sun, bold outline", bin: 0 },
          { text: "A jungle full of animals and vines", bin: 1 },
          { text: "A simple star, flat colours", bin: 0 },
        ],
        explain: "A sticker needs one clear thing on a plain background.",
      },
    ],
    recap: [
      "A sticker is one clear thing on a plain background.",
      "Use words like sticker, simple, white background and bold outline.",
      "Remove extra things if the picture is too busy.",
    ],
    vocab: [
      { term: "Sticker style", def: "A simple picture with one main thing on a plain background." },
      { term: "Outline", def: "The line around the edge of a shape." },
    ],
    tryIt: "Design a sticker of your favourite animal. Make it in sticker style and keep it simple.",
  },
  "draw-with-words-2/who-made-it-ai-art-and-credit": {
    hook: "You wrote the words. The AI drew the picture. So who is the artist?",
    goals: [
      "Explain who made an AI picture",
      "Give honest credit when you share AI art",
      "Tell honest sharing from dishonest sharing",
    ],
    examples: [
      {
        type: "example",
        title: "A shared picture",
        context: "At home",
        setup: "Layla makes a dragon picture with an AI picture maker and shows her grandpa.",
        steps: [
          "Grandpa says, \"Did you draw this by hand?\"",
          "Layla says, \"I had the idea and wrote the words. The AI drew it.\"",
          "Grandpa smiles. \"That's an honest answer,\" he says. He is proud of her idea.",
        ],
        takeaway: "You and the AI made it together. Say so when people ask.",
      },
      {
        type: "example",
        title: "The art contest",
        context: "At school",
        setup: "The school has an art contest for hand-drawn pictures. Bruno is tempted to enter an AI picture.",
        steps: [
          "He reads the rules: \"Hand-drawn pictures only.\"",
          "An AI picture breaks the rules, even if it's beautiful.",
          "Bruno draws a new picture by hand. He saves the AI picture for the class story instead, with a note: \"Made with AI.\"",
        ],
        takeaway: "Follow the rules of a contest. Label AI art where it is allowed.",
      },
      {
        type: "example",
        title: "Copying someone's art",
        context: "When it goes wrong",
        setup: "Tess types, \"Make a picture exactly like the art of my favourite illustrator.\"",
        steps: [
          "The picture looks a lot like the illustrator's work. Tess is excited.",
          "Her teacher says, \"That artist worked hard on their style. Copying it closely isn't fair to them.\"",
          "Tess describes her own idea in her own words instead, and gets a picture that's more like hers.",
          "She tells people, \"Made with AI.\"",
        ],
        takeaway: "Use your own ideas, not another artist's work. Be honest about AI help.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You made a picture with AI and want to show it online. What's the honest way to share it?",
        options: [
          "Say you painted it by hand",
          "Say it was made with AI, from your idea",
          "Say another artist drew it",
          "Don't say anything and hope no one asks",
        ],
        answer: 1,
        explain: "Honest credit means saying AI helped. Always ask a grown-up before posting online.",
      },
    ],
    recap: [
      "You and the AI make the picture together.",
      "Say that AI helped when you share it.",
      "Don't claim AI art as hand-drawn or copy another artist's work.",
    ],
    vocab: [
      { term: "Credit", def: "Saying who or what helped make something." },
      { term: "Honest", def: "Telling the truth about how you made something." },
    ],
    tryIt: "Write one sentence you could put under an AI picture to give honest credit.",
  },

  // ===== story-studio =====
  "story-studio/story-starters": {
    hook: "\"The moon fell into the pond, and it was giggling.\" Don't you want to know what happens next?",
    goals: [
      "Ask an AI for story starters",
      "Pick a starter you like and make it your own",
      "Tell a spark start from a boring start",
    ],
    examples: [
      {
        type: "example",
        title: "Three starters",
        context: "At home",
        setup: "Nia wants to write a story but can't think of a first line.",
        steps: [
          "She asks: \"Give me 3 story starters about a penguin and a lost mitten.\"",
          "The AI gives three starters. One says: \"Pip the penguin found a mitten much too big for any flipper.\"",
          "Nia picks the one she likes and writes the next lines herself.",
        ],
        takeaway: "Ask for a few starters, pick the one you love, and write the rest.",
      },
      {
        type: "example",
        title: "Class story circle",
        context: "At school",
        setup: "Mr. Alvarez's class writes stories in a circle. Everyone needs an opening line.",
        steps: [
          "Kwame asks an AI for starters about a lighthouse.",
          "He gets: \"The lighthouse light blinked three times, then said hello.\"",
          "Kwame changes it to fit his own story: \"The lighthouse blinked three times and then forgot how to shine.\"",
          "His version is now his own.",
        ],
        takeaway: "You can change a starter to make it fit you.",
      },
      {
        type: "example",
        title: "A starter that doesn't spark",
        context: "When it goes wrong",
        setup: "Rina asks for a starter and gets: \"Once upon a time there was a girl.\"",
        steps: [
          "It's not much of a spark. Nothing is happening yet.",
          "Rina asks again: \"Give me a surprising starter about a girl and a talking umbrella.\"",
          "She gets: \"Mira's umbrella cleared its throat and said, 'Please don't go outside.'\"",
          "That's a spark! It makes you ask why.",
        ],
        takeaway: "A good starter has something odd or exciting. Ask again if it's flat.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which is the best story starter?",
        options: [
          "One day, a boy went to school and had a normal day.",
          "The cat opened the fridge and found a tiny door inside.",
          "Once upon a time there was a very nice little cat.",
        ],
        answer: 1,
        explain: "It has an unusual, exciting detail that makes you want to read more.",
      },
    ],
    recap: [
      "A story starter is the first spark of a story.",
      "Ask an AI for a few starters and pick your favourite.",
      "Change the starter to make it yours.",
    ],
    vocab: [
      { term: "Story starter", def: "A first sentence or idea that gets a story going." },
      { term: "Spark", def: "Something surprising that makes you want to read more." },
    ],
    tryIt: "Ask a chatbot for three starters, then write your own opening line inspired by them.",
  },
  "story-studio/make-characters": {
    hook: "What makes a character feel real: their name, or what they're afraid of?",
    goals: [
      "Describe a character with a name, a love and a worry",
      "Ask an AI for character ideas, then change them",
      "Tell a vague character from a vivid one",
    ],
    examples: [
      {
        type: "example",
        title: "A pancake parrot",
        context: "At home",
        setup: "Lucas wants a funny character for his pirate story.",
        steps: [
          "He asks: \"Invent a pirate parrot who loves pancakes and is scared of thunder.\"",
          "The AI gives \"Captain Waffles,\" who hides in a teapot during storms.",
          "Lucas changes the name to \"Pancake Pete.\"",
          "Now the character is his own.",
        ],
        takeaway: "A name, a love and a worry make a character feel real.",
      },
      {
        type: "example",
        title: "Comic club",
        context: "At school",
        setup: "In comic club, Anika needs a hero who isn't a typical hero.",
        steps: [
          "She asks the AI for 3 ideas for a hero who loves gardening.",
          "She picks one: a girl who talks to snails and is afraid of loud noises.",
          "She draws the girl herself and writes her story.",
          "The AI gave a spark, but Anika did the drawing and writing.",
        ],
        takeaway: "Use AI for character ideas, then do the drawing and writing yourself.",
      },
      {
        type: "example",
        title: "A flat character",
        context: "When it goes wrong",
        setup: "Ravi asks for \"a character\" and gets \"Sam, a nice boy who is good at things.\"",
        steps: [
          "Sam could be anyone. There's nothing special to remember.",
          "Ravi asks: \"Make Sam strange. Give him a funny collection and a secret fear.\"",
          "Now Sam collects bottle caps and is afraid of escalators.",
          "That's a character you can picture.",
        ],
        takeaway: "Add surprising details. Vague words like \"nice\" and \"good\" make flat characters.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Vivid detail or vague? Tap a card, then tap where it goes.",
        bins: ["Vivid detail", "Too vague"],
        items: [
          { text: "Hums when she is nervous", bin: 0 },
          { text: "Is a good person", bin: 1 },
          { text: "Keeps a pet snail in his pocket", bin: 0 },
          { text: "Likes stuff", bin: 1 },
          { text: "Afraid of her own shadow", bin: 0 },
        ],
        explain: "Specific and surprising details help readers picture a character.",
      },
    ],
    recap: [
      "Give a character a name, a love and a worry.",
      "Ask the AI for ideas, then change them to make them yours.",
      "Surprising details beat vague words.",
    ],
    vocab: [
      { term: "Character", def: "A person or creature in a story." },
      { term: "Trait", def: "Something that describes a character, like brave or shy." },
    ],
    tryIt: "Invent a character with a name, something they love and something they fear. Draw them.",
  },
  "story-studio/choose-your-path-stories": {
    hook: "What if the reader decided what happened next? Could you build a story with two doors?",
    goals: [
      "Ask an AI to start a choose-your-path story",
      "Pick a choice and keep the story going",
      "Explain how choices make a story branch",
    ],
    examples: [
      {
        type: "example",
        title: "Robot in the jungle",
        context: "At home",
        setup: "Emi asks an AI: \"Start a choose-your-path story about a robot in a jungle. End with 2 choices.\"",
        steps: [
          "The AI writes a short scene, then offers: \"A: Climb the tall tree. B: Follow the glowing river.\"",
          "Emi picks B and types: \"I follow the glowing river. What happens next?\"",
          "The AI writes a new scene about a hidden waterfall.",
          "The story went the way Emi chose.",
        ],
        takeaway: "Each choice sends the story down a different path.",
      },
      {
        type: "example",
        title: "Library adventure",
        context: "At school",
        setup: "In the library, Gabriel and his partner Sol make a class game from a choose-your-path story.",
        steps: [
          "They write choices on cards: \"Open the old book\" or \"Ask the librarian.\"",
          "Each card leads to a different next page they write themselves.",
          "They use the AI only to suggest ideas for dead ends.",
          "Their classmates play it and love finding different endings.",
        ],
        takeaway: "You can make a branching story yourself. AI can help with ideas.",
      },
      {
        type: "example",
        title: "A path that goes nowhere",
        context: "When it goes wrong",
        setup: "Zuri's AI story gives her a choice, but both choices lead to the same scene.",
        steps: [
          "Zuri feels like her choice doesn't matter.",
          "She tells the AI: \"Make the two choices lead to very different things, one safe and one risky.\"",
          "Now choice A is a quiet cave and choice B is a bridge over a canyon.",
          "The choices matter, and the story is more exciting.",
        ],
        takeaway: "Good choices lead to different results. Ask for that.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which ending of a story part is best for a choose-your-path story?",
        options: [
          "The hero opened the red door and went home.",
          "Open the red door or follow the barking. Which one?",
          "What a day! The hero was tired and went to bed.",
        ],
        answer: 1,
        explain: "It gives the reader two different choices to pick from.",
      },
    ],
    recap: [
      "In a choose-your-path story, the reader picks what happens.",
      "Each choice sends the story down a new path.",
      "Good choices lead to different results.",
    ],
    vocab: [
      { term: "Branching story", def: "A story with choices that lead to different paths." },
      { term: "Choice", def: "A decision the reader makes to steer the story." },
    ],
    tryIt: "Write a story part that ends with two choices. Ask a friend to pick one, then write what happens.",
  },
  "story-studio/ask-for-ideas-not-the-whole-story": {
    hook: "If the AI writes your whole story, whose story is it? Here's a better way to ask.",
    goals: [
      "Ask an AI for ideas instead of a whole story",
      "Tell help from doing it all for you",
      "Write the story in your own words",
    ],
    examples: [
      {
        type: "example",
        title: "Three endings",
        context: "At home",
        setup: "Ayesha is stuck on how her space story should end.",
        steps: [
          "She asks: \"Give me 3 ideas for how my space story could end.\"",
          "The AI offers three ideas: the ship finds a friendly planet, a stowaway is discovered, or the crew wakes up at home.",
          "She picks the stowaway idea and writes the ending in her own words.",
        ],
        takeaway: "Ideas from AI, writing from you.",
      },
      {
        type: "example",
        title: "Homework rules",
        context: "At school",
        setup: "Mrs. Cole says, \"Your story must be written by you.\" Dario is tempted to ask an AI to write it.",
        steps: [
          "He thinks about the rule. If the AI writes it, he'd be handing in the AI's work.",
          "Instead he asks: \"What are 3 problems a shy dragon could have?\"",
          "He picks one and writes the story himself. He tells his teacher he used AI for ideas.",
        ],
        takeaway: "Follow your teacher's rules. Use AI for ideas and be honest about it.",
      },
      {
        type: "example",
        title: "When you only get a whole story",
        context: "When it goes wrong",
        setup: "Fern types \"Write a story about a dragon\" and gets a whole story back.",
        steps: [
          "It reads fine, but it isn't Fern's story. It doesn't have her voice or jokes.",
          "She deletes it and asks, \"Give me 3 ideas for what a shy dragon might be afraid of.\"",
          "She picks \"afraid of his own sneeze\" and writes her own funny version.",
          "She's proud, because the story is hers.",
        ],
        takeaway: "If AI writes everything, you lose the fun part. Ask for ideas and write it yourself.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which request keeps the writing yours?",
        options: [
          "Write my story about a lost robot",
          "Give me 3 ideas for what a lost robot might find",
          "Write the whole thing so I can hand it in",
        ],
        answer: 1,
        explain: "It asks for ideas, so you still do the writing.",
      },
    ],
    recap: [
      "Ask AI for ideas, not the whole story.",
      "Then write it in your own words.",
      "Be honest with your teacher about how you used AI.",
    ],
    vocab: [
      { term: "Idea", def: "A thought that could become part of your story." },
      { term: "Your own words", def: "Writing you do yourself, in your own voice." },
    ],
    tryIt: "Ask a chatbot for 3 ideas for a story problem. Pick one and write one paragraph yourself.",
  },
  "story-studio/illustrate-your-scenes": {
    hook: "Your story has a great scene. How do you turn it into a picture with words?",
    goals: [
      "Describe a scene with who, where, what and light",
      "Choose an exciting moment to illustrate",
      "Fix a picture that doesn't match your story",
    ],
    examples: [
      {
        type: "example",
        title: "Robot gardener",
        context: "At home",
        setup: "Hugo wrote a story about a small robot who grows flowers on a floating island.",
        steps: [
          "He types: \"A small robot watering flowers on a floating island at sunrise.\"",
          "He covers who (a small robot), what (watering flowers), where (a floating island) and light (sunrise).",
          "The picture matches his story, and he adds it to the first page.",
        ],
        takeaway: "Who, where, what and light give a picture maker what it needs.",
      },
      {
        type: "example",
        title: "The big moment",
        context: "At school",
        setup: "For a class storybook, Tala must pick one scene to illustrate.",
        steps: [
          "She could draw a quiet start. But the exciting part is when the whale appears.",
          "She types: \"A giant friendly whale rising out of the clouds as a small robot waves, golden evening light.\"",
          "The picture is exciting and fits the big moment of her story.",
        ],
        takeaway: "Pick the exciting moment and describe the action and feeling.",
      },
      {
        type: "example",
        title: "Doesn't match",
        context: "When it goes wrong",
        setup: "Ben's story says the hero wears a red scarf. The picture shows a blue scarf and a different place.",
        steps: [
          "The picture maker doesn't know the story. It only knows his words.",
          "Ben rewrites: \"A boy with a bright red scarf in a snowy village, evening.\"",
          "He keeps those same words each time, so the hero looks the same on every page.",
        ],
        takeaway: "Put the important details in every picture request. The AI doesn't know your story.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which picture request will give the best scene for your story?",
        options: [
          "A girl on a bridge, make it look really nice",
          "A girl with a lantern on a rope bridge in the mist",
          "A pretty picture of my story with a girl in it",
        ],
        answer: 1,
        explain: "It has who, what she holds, where she is, and the misty light.",
      },
    ],
    recap: [
      "Describe who, where, what and light.",
      "Pick an exciting moment to illustrate.",
      "Repeat important details so your hero looks the same each time.",
    ],
    vocab: [
      { term: "Scene", def: "One moment in a story, in one place." },
      { term: "Illustrate", def: "Make pictures to go with a story." },
    ],
    tryIt: "Pick one scene from a story you know. Write a picture request with who, where, what and light.",
  },
  "story-studio/read-it-aloud": {
    hook: "Your eyes can miss problems that your ears catch. What happens when you read your story out loud?",
    goals: [
      "Read your story aloud to find bumpy parts",
      "Ask an AI which sentences are hard to say",
      "Use voices and pauses to read with expression",
    ],
    examples: [
      {
        type: "example",
        title: "Bumpy sentence",
        context: "At home",
        setup: "Salma reads her story to her cat. One sentence makes her stumble.",
        steps: [
          "The sentence is: \"The silly seagull sneezed and slipped on the slippery seashells.\"",
          "It's hard to say, with all those S sounds.",
          "She changes it to: \"The seagull sneezed and slipped on the shells.\" Much smoother.",
        ],
        takeaway: "If you stumble reading it, your reader will stumble too.",
      },
      {
        type: "example",
        title: "Asking the AI",
        context: "At school",
        setup: "Ethan pastes three sentences from his story into a chatbot.",
        steps: [
          "He asks: \"Which sentence is hardest to read aloud, and why?\"",
          "The AI says the second is very long and has no place to breathe.",
          "Ethan splits it into two short sentences.",
          "He reads it aloud again and it flows.",
        ],
        takeaway: "An AI can point out long or tricky sentences. You decide how to fix them.",
      },
      {
        type: "example",
        title: "Flat reading",
        context: "When it goes wrong",
        setup: "Chidi reads his story to the class in a flat, fast voice. Nobody seems excited.",
        steps: [
          "His teacher suggests slowing down and adding pauses.",
          "Chidi asks the AI for 3 tips on reading a story aloud in fun voices.",
          "He tries a deep voice for the giant and a squeaky one for the mouse.",
          "The class laughs and claps.",
        ],
        takeaway: "Slow down, pause and use voices. Reading aloud is part of storytelling.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You trip over a long sentence when you read aloud. What's a good fix?",
        options: [
          "Take out all the little words",
          "Cut it into two short sentences",
          "Read it again, only faster",
        ],
        answer: 1,
        explain: "Shorter sentences are easier to say and to understand.",
      },
    ],
    recap: [
      "Read your story aloud to catch bumpy parts.",
      "An AI can point out hard-to-read sentences.",
      "Use pauses and voices to bring the story to life.",
    ],
    vocab: [
      { term: "Read aloud", def: "Say the words of a story out loud." },
      { term: "Expression", def: "Using your voice to show feelings, like excitement or fear." },
    ],
    tryIt: "Read your story aloud to a family member or a pet. Mark any bumpy parts and fix them.",
  },
};
