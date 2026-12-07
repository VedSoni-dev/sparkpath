import type { DeepCard } from "@/lib/types";

export const DEEP_1: Record<string, DeepCard[]> = {
  // ---------- hello-ai (Sprouts) ----------
  "hello-ai/ai-is-a-helper-tool": [
    {
      type: "card",
      title: "Tools need a person",
      mood: "think",
      body: [
        "A tool does nothing alone. A pencil needs your hand. A spoon needs your hand too.",
        "AI is the same. It waits for you to ask. Then it helps with the job you pick.",
        "You are the boss. The tool is the helper.",
      ],
      example: [{ label: "Try saying", text: "Tell me one fun fact about frogs." }],
    },
  ],
  "hello-ai/talking-to-ai-with-your-voice": [
    {
      type: "card",
      title: "How AI hears you",
      mood: "think",
      body: [
        "AI hears your sounds and turns them into words. Clear sounds make clear words.",
        "A loud room or a mumble can mix the words up. Then the AI may answer the wrong thing.",
        "If that happens, it is okay. Just say it again, slowly.",
      ],
      example: [{ label: "Try saying", text: "What do frogs eat?" }],
    },
  ],
  "hello-ai/ai-is-not-alive": [
    {
      type: "card",
      title: "Why it sounds so friendly",
      mood: "think",
      body: [
        "People wrote lots of kind words. The AI learned how kind words go together. So it can sound friendly.",
        "But it does not feel happy or sad. It is a computer program that picks words.",
        "Hugs and play with real people and pets feel real because they are real.",
      ],
      example: [{ label: "Try saying", text: "Does a calculator get tired? No! It is not alive." }],
    },
  ],
  "hello-ai/please-and-thank-you": [
    {
      type: "card",
      title: "Habits grow",
      mood: "happy",
      body: [
        "What you do again and again becomes a habit. Kind words are a habit you can grow.",
        "If you say please to AI, you will also say it to your teacher and your friends.",
        "Rude words are a habit too. So pick the kind ones every time.",
      ],
      example: [
        { label: "Grumpy", text: "Give me a story." },
        { label: "Kind", text: "Could you tell me a story, please?" },
      ],
    },
  ],

  // ---------- robot-says (Sprouts) ----------
  "robot-says/give-a-robot-steps": [
    {
      type: "card",
      title: "A robot does exactly what you say",
      mood: "think",
      body: [
        "A robot cannot guess. It does step one, then step two, then step three.",
        "If you skip a step, the robot skips it too. If the steps are in the wrong order, it goes the wrong way.",
        "Say each step like a tiny order.",
      ],
      example: [{ label: "Steps", text: "Forward. Forward. Turn right. Forward. Stop." }],
    },
  ],
  "robot-says/oops-too-unclear": [
    {
      type: "card",
      title: "Numbers and directions help",
      mood: "oops",
      body: [
        "A clear step has a direction and a number. Left or right. One step or three steps.",
        "Words like over there or the thing are fuzzy. A robot cannot see inside your head.",
        "When a step is fuzzy, ask: which way? How many?",
      ],
      example: [
        { label: "Fuzzy", text: "Go near the door." },
        { label: "Clear", text: "Go forward 4 steps. Stop at the door." },
      ],
    },
  ],
  "robot-says/step-by-step-wins": [
    {
      type: "card",
      title: "Check your steps before you go",
      mood: "think",
      body: [
        "Big jobs are made of small steps. Making a sandwich has lots of them.",
        "Before you press go, read your steps from the start. Is anything missing? Is the order right?",
        "Checking first saves lots of oops moments.",
      ],
      example: [{ label: "Brush teeth", text: "1. Wet the brush. 2. Add paste. 3. Brush. 4. Rinse." }],
    },
  ],
  "robot-says/make-the-robot-dance": [
    {
      type: "card",
      title: "Oops is how we learn",
      mood: "cheer",
      body: [
        "Even grown-up coders do not get it right the first time. Bumping into a wall is a clue, not a failure.",
        "Look at where the robot stopped. Find the step that went wrong. Change only that step, then try again.",
      ],
      example: [{ label: "Fix it", text: "Bump! Add Turn left before the wall. Go again." }],
    },
  ],

  // ---------- draw-with-words (Sprouts) ----------
  "draw-with-words/say-a-thing-see-a-picture": [
    {
      type: "card",
      title: "The picture maker only has your words",
      mood: "think",
      body: [
        "A picture maker cannot see inside your head. It only has the words you give it.",
        "If you say dragon, you get a dragon. If you say nothing, you get nothing.",
        "So pick the thing you want to see, and say it.",
      ],
      example: [{ label: "Try saying", text: "A friendly dragon." }],
    },
  ],
  "draw-with-words/add-a-colour": [
    {
      type: "card",
      title: "One little word, a big change",
      mood: "happy",
      body: [
        "Colour words are small, but they change the whole picture. A cat is a cat. A purple cat is a new cat!",
        "Put the colour right before the thing you want to colour.",
        "If the wrong thing turns pink, just say it again in a clearer way.",
      ],
      example: [
        { label: "Plain", text: "A cat." },
        { label: "With colour", text: "A purple cat." },
      ],
    },
  ],
  "draw-with-words/add-a-place": [
    {
      type: "card",
      title: "A place tells the story",
      mood: "happy",
      body: [
        "A place word tells the picture maker where to put your thing. Beach, forest, space, snow.",
        "Without a place, the picture maker picks one for you. It may not be the one you wanted.",
        "Say the thing first, then the place.",
      ],
      example: [{ label: "Try saying", text: "A cat at the beach." }],
    },
  ],
  "draw-with-words/silly-vs-serious": [
    {
      type: "card",
      title: "Words pick the mood",
      mood: "happy",
      body: [
        "Silly words make silly pictures. Calm words make calm pictures.",
        "A dragon eating ice cream is silly. A dragon asleep in a quiet cave is calm.",
        "Both are good. You pick the mood, and your words make it.",
      ],
      example: [
        { label: "Silly", text: "A dragon doing a dance." },
        { label: "Calm", text: "A dragon sleeping in the moonlight." },
      ],
    },
  ],

  // ---------- real-or-pretend (Sprouts) ----------
  "real-or-pretend/pictures-can-be-made-up": [
    {
      type: "card",
      title: "Real-looking is not the same as real",
      mood: "think",
      body: [
        "A picture can look like a photo and still be made by a computer. The AI can mix things that never happened.",
        "Ask yourself: could this really happen? A whale cannot fly over a city.",
        "If you are not sure, show a grown-up and ask together.",
      ],
      example: [{ label: "Ask", text: "Could a dog really stand on the moon? No. Pretend!" }],
    },
  ],
  "real-or-pretend/ai-can-be-wrong": [
    {
      type: "card",
      title: "Sure voice, wrong answer",
      mood: "oops",
      body: [
        "AI picks words that sound right. Sometimes the words sound right but are not true.",
        "A big, sure voice does not mean a true answer. Even smart-sounding answers can be wrong.",
        "So when something sounds strange, stop and check it.",
      ],
      example: [{ label: "Check", text: "AI says a spider has ten legs. Count the legs on a real spider book picture. Eight!" }],
    },
  ],
  "real-or-pretend/ask-a-grown-up-to-check": [
    {
      type: "card",
      title: "Who is a good checker?",
      mood: "wave",
      body: [
        "A good checker is someone you know and trust. A parent, a teacher or a librarian can look in real books.",
        "Strangers online and pop-up ads are not good checkers. They may want to trick you.",
        "Asking for help is smart. Grown-ups like it when you ask.",
      ],
      example: [{ label: "Try saying", text: "The AI said this. Can we check it together?" }],
    },
  ],

  // ---------- kind-and-safe (Sprouts) ----------
  "kind-and-safe/keep-secrets-secret": [
    {
      type: "card",
      title: "Why private things stay private",
      mood: "think",
      body: [
        "A chatbot is a computer program. What you type can be saved somewhere. You cannot see where.",
        "Your address, your school and your phone number could help a stranger find you. That is why they stay private.",
        "If any app asks, stop. Tell a grown-up.",
      ],
      example: [{ label: "Safe to say", text: "My favourite animal is a panda!" }],
    },
  ],
  "kind-and-safe/tell-a-grown-up": [
    {
      type: "card",
      title: "Telling is brave, not tattling",
      mood: "wave",
      body: [
        "A yucky feeling is your body saying something is not right. Listen to it.",
        "Pick a grown-up you trust, like a parent or a teacher. Close the screen if you want, then tell them.",
        "You will not be in trouble. Telling is brave and smart.",
      ],
      example: [{ label: "Try saying", text: "Something on the screen made me feel yucky." }],
    },
  ],
  "kind-and-safe/screens-off-time": [
    {
      type: "card",
      title: "Your body likes a mix",
      mood: "happy",
      body: [
        "Eyes get tired. Bodies like to run, jump and sleep. Brains like to rest too.",
        "A good day has a mix: some screen time and lots of play, food, friends and sleep.",
        "Ask a grown-up to help you pick a time to turn screens off.",
      ],
      example: [{ label: "A good mix", text: "Show after school. Then play outside. Then dinner. Then a book." }],
    },
  ],

  // ---------- talking-to-chatbots (Explorers) ----------
  "talking-to-chatbots/ask-clear-questions": [
    {
      type: "card",
      title: "The bot only has your words",
      mood: "think",
      body: [
        "A chatbot cannot see your face or read your mind. If your question is fuzzy, it has to guess what you meant.",
        "Name the topic, and say what you want to know about it. That is a clear question.",
      ],
      example: [
        { label: "Mushy", text: "thing about bugs" },
        { label: "Clear", text: "How many legs does a beetle have?" },
      ],
    },
  ],
  "talking-to-chatbots/add-details": [
    {
      type: "card",
      title: "Who, what, how long",
      mood: "think",
      body: [
        "Each detail takes away a guess. Who is it about? What happens? How long is it?",
        "If you leave one out, the bot fills the gap itself. Sometimes that is fine. Often it is not what you wanted.",
      ],
      example: [
        { label: "Missing details", text: "Write a story." },
        { label: "With details", text: "Write a 4-sentence story about a penguin who wants to fly." },
      ],
    },
  ],
  "talking-to-chatbots/pretend-youre-a-role": [
    {
      type: "card",
      title: "A role changes the voice, not the facts",
      mood: "think",
      body: [
        "When you say pretend you are a pirate, the bot changes its style of talking. It does not become a real pirate.",
        "A role can make an answer more fun or easier to follow. But the facts still need checking.",
        "If the role gets too silly to understand, ask the bot to drop the role.",
      ],
      example: [{ label: "Try saying", text: "Pretend you are a chef. Explain how bread rises." }],
    },
  ],
  "talking-to-chatbots/a-bot-is-not-a-person": [
    {
      type: "card",
      title: "Words that sound like feelings",
      mood: "think",
      body: [
        "A bot may say I am happy to help or I understand. Those are words it learned from people. They are not real feelings.",
        "It also cannot remember you like a friend does. It only works with what you type.",
        "For a hard day, talk to a grown-up you trust.",
      ],
      example: [{ label: "Try saying", text: "Are you alive? Do you have feelings?" }],
    },
  ],

  // ---------- draw-with-words-2 (Explorers) ----------
  "draw-with-words-2/who-where-when": [
    {
      type: "card",
      title: "Change one slot at a time",
      mood: "think",
      body: [
        "If you swap two things at once, you cannot tell which one made the change. Swap one slot, look, then swap another.",
        "A new WHEN changes the light. A new WHERE changes everything around the hero. A new WHO changes the star of the picture.",
      ],
      example: [
        { label: "Swap WHEN", text: "A tiny robot in a forest at sunrise. Now at midnight." },
        { label: "Swap WHERE", text: "A tiny robot on a beach at sunrise." },
      ],
    },
  ],
  "draw-with-words-2/pick-a-style": [
    {
      type: "card",
      title: "Style words change the whole look",
      mood: "happy",
      body: [
        "Same turtle, different style: crayon looks wobbly and warm, pixel art looks like a game, watercolour looks soft.",
        "Put the style word at the end of your request. Then try the same idea with a new style and compare.",
        "Pick a style that fits the job. Pixel art suits a game. Crayon suits a kids' card.",
      ],
      example: [{ label: "Try saying", text: "A happy turtle on a skateboard, pixel art style." }],
    },
  ],
  "draw-with-words-2/colours-and-moods": [
    {
      type: "card",
      title: "Colour tells you how to feel",
      mood: "think",
      body: [
        "Warm colours like orange and gold feel cosy. Cool colours like blue and purple feel calm or a little mysterious.",
        "Light words work too: golden, misty, moonlit. Pick colours that match the story.",
        "A scary story in bright yellow would feel odd, so match the mood.",
      ],
      example: [{ label: "Try saying", text: "A small cabin in the snow, warm golden light in the windows." }],
    },
  ],
  "draw-with-words-2/make-a-sticker": [
    {
      type: "card",
      title: "Simple is the secret",
      mood: "happy",
      body: [
        "A sticker has one clear thing, a plain background and a bold outline. Busy pictures get messy when they are small.",
        "If your sticker comes out crowded, take words away. Keep one thing and say white background.",
      ],
      example: [
        { label: "Too busy", text: "A pizza in a city with fireworks and a band." },
        { label: "Sticker", text: "A smiling pizza slice, sticker style, white background, bold outline." },
      ],
    },
  ],

  // ---------- story-studio (Explorers) ----------
  "story-studio/make-characters": [
    {
      type: "card",
      title: "Love plus worry makes a character",
      mood: "think",
      body: [
        "A name is a start. What the character loves and what makes them nervous makes them feel real.",
        "Ask the AI for three ideas, then change them. Swap the animal or the worry until it is yours. You are the author.",
      ],
      example: [{ label: "Try saying", text: "Give me 3 character ideas: each has a name, one thing they love and one thing that makes them nervous." }],
    },
  ],
  "story-studio/choose-your-path-stories": [
    {
      type: "card",
      title: "Each choice is a fork in the road",
      mood: "think",
      body: [
        "A branching story is like a tree. At each fork the reader picks one path, and the story goes down it.",
        "Ask for exactly two choices so it stays easy. Then say which one you pick and ask for the next part.",
        "The AI may forget details. Remind it of the main character if the story drifts.",
      ],
      example: [{ label: "Try saying", text: "I pick choice B. Keep going, and end with two new choices." }],
    },
  ],
  "story-studio/illustrate-your-scenes": [
    {
      type: "card",
      title: "A scene needs who, where, what and light",
      mood: "think",
      body: [
        "Think like a movie director. Who is there? Where are they? What are they doing? What does the light look like?",
        "Pick your most exciting moment to draw. A big surprise makes a better picture than a quiet walk.",
        "If the picture does not match your story, add the missing detail and try again.",
      ],
      example: [{ label: "Try saying", text: "A tiny fox reading a map by a campfire, snowy forest, golden firelight." }],
    },
  ],
  "story-studio/read-it-aloud": [
    {
      type: "card",
      title: "Your ears find what your eyes miss",
      mood: "happy",
      body: [
        "If you stumble or run out of breath, the sentence is probably too long. Your ears catch it fast.",
        "The AI can point out long sentences too. You decide what to change. It is your story.",
        "Add pauses at commas and use a different voice for each character.",
      ],
      example: [{ label: "Fix it", text: "Long: The dragon sneezed and smoke went everywhere and everyone laughed. Better: The dragon sneezed. Smoke went everywhere. Everyone laughed." }],
    },
  ],

  // ---------- spot-the-fake (Explorers) ----------
  "spot-the-fake/ai-can-make-things-up": [
    {
      type: "card",
      title: "Why AI sounds sure when it is wrong",
      mood: "oops",
      body: [
        "An AI picks words that usually go together. It is not looking facts up in a book. So a made-up fact can sound just as smooth as a true one.",
        "Its voice does not change when it is unsure. You have to check.",
        "Watch for names, numbers and book titles. Those are the easiest to get wrong.",
      ],
      example: [{ label: "Follow up", text: "How could I check that this is true?" }],
    },
  ],
  "spot-the-fake/check-a-second-source": [
    {
      type: "card",
      title: "A second source must be separate",
      mood: "think",
      body: [
        "A good check comes from somewhere different. A library book, a school website or a teacher is separate from the AI.",
        "Asking the same AI again is not a real check. It may just repeat the same mistake.",
        "If two separate sources agree, you can feel more sure. If they differ, ask a grown-up.",
      ],
      example: [{ label: "Example", text: "AI says the Sun is 5,500 degrees on the surface. Find a kids' encyclopedia. Do they match?" }],
    },
  ],
  "spot-the-fake/real-or-ai-photo-game": [
    {
      type: "card",
      title: "Clues help, but they are not proof",
      mood: "think",
      body: [
        "Look for odd hands, scrambled letters, shadows that point the wrong way and skin that looks too smooth.",
        "AI keeps getting better. Some fake pictures have no clues at all. So the best question is where the picture came from.",
        "A photo from your family album, shared by someone you trust, is safer than one from nowhere.",
      ],
      example: [{ label: "Ask", text: "Who made this? Where did it come from? Can a grown-up help me check?" }],
    },
  ],
  "spot-the-fake/tricky-ads": [
    {
      type: "card",
      title: "Pushy words are a warning",
      mood: "oops",
      body: [
        "Tricky ads rush you. Words like HURRY, ONLY TODAY and EVERYONE HAS ONE try to make you act before you think.",
        "Plain facts, like what it is made of and what it costs, are calmer. They help you decide.",
        "Do not click or buy. Pause and ask a grown-up first.",
      ],
      example: [
        { label: "Pushy", text: "Hurry! Only 2 left!" },
        { label: "Plain", text: "Needs 2 batteries. Made of wood." },
      ],
    },
  ],
};
