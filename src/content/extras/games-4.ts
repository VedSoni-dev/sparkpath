import type { LessonExtra, Step } from "@/lib/types";

type Ex = Extract<Step, { type: "example" }>;
const ex = (title: string, context: string, setup: string, steps: string[], takeaway: string): Ex => ({ type: "example", title, context, setup, steps, takeaway });

export const EXTRAS_GAMES_4: Record<string, LessonExtra> = {
  "game-studio-jr/describe-it-build-it": {
    hook: "You can make a real game without typing a single line of code yourself. What do you need to be good at instead?",
    goals: [
      "Explain what a coding agent does when you send it a message",
      "Write a clear, one-change request for the agent",
      "Read a diff to see what the agent changed",
    ],
    examples: [
      ex(
        "A clear ask",
        "At home",
        "Amara opens the Dodge game and wants the player to look different.",
        [
          "She types: 'Make the player orange and a bit wider. Change only that.'",
          "The agent reads game.js and finds PLAYER_COLOR and the player size in reset().",
          "The diff shows PLAYER_COLOR changed to an orange code and w changed from 40 to 56.",
          "Amara presses Run. The player is orange and wider. Nothing else changed.",
        ],
        "A short, exact message gives a short, exact change that is easy to check.",
      ),
      ex(
        "Reading the diff",
        "In a school club",
        "Leo's club is making games. He asks the agent: 'Make the blocks fall slower.'",
        [
          "The diff shows START_FALL_SPEED went from 3 to 2. That is what he wanted.",
          "But the diff also shows the player's speed went down from 6 to 4, which he did not ask for.",
          "Leo uses undo to go back to the checkpoint and asks again: 'Only change START_FALL_SPEED. Leave PLAYER_SPEED alone.'",
          "The second diff has one line. He keeps it.",
        ],
        "Reading the diff catches extra changes. Undo is a safety net, so it is okay to try again.",
      ),
      ex(
        "When it goes wrong",
        "When it goes wrong",
        "Mei says: 'Make my game cooler.' The agent changes colors, speeds, and adds a new shape all at once.",
        [
          "Now the game feels different and Mei cannot tell why. The blocks seem too fast.",
          "She opens the Console. It says: 'ReferenceError: SHAPE_COLOR is not defined'. The game does not start.",
          "She undoes the turn and tries a small ask: 'Add a white border around the player. Only that.'",
          "This time the game runs and the border looks right.",
        ],
        "Big, vague asks make big, hard-to-check changes. Small asks keep you in control, and the Console helps when something breaks.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which message is best to send a coding agent?",
        options: [
          "Make it good",
          "In game.js, change BLOCK_COLOR to green and show me the diff",
          "Do something with the colors and other things",
        ],
        answer: 1,
        explain: "It names the file, the thing to change, and the result. That makes it easy to check.",
      },
      {
        type: "sort",
        title: "Clear ask or vague ask?",
        bins: ["Clear", "Vague"],
        items: [
          { text: "Make the player 20 pixels wider", bin: 0 },
          { text: "Make it more fun", bin: 1 },
          { text: "Change the Game over text to say Try again", bin: 0 },
          { text: "Improve everything", bin: 1 },
          { text: "Make the blocks purple", bin: 0 },
        ],
        explain: "Clear asks point at one thing you can see. Vague asks leave the agent guessing.",
      },
    ],
    recap: [
      "A coding agent can read, edit and run your game files.",
      "You are the director. Be clear and ask for one change.",
      "A diff shows what changed. Read it before you keep it.",
      "Undo takes you back to the last checkpoint.",
    ],
    vocab: [
      { term: "Coding agent", def: "An AI helper that can read files, change code and run your game." },
      { term: "Diff", def: "A before-and-after view of the lines that changed." },
      { term: "Checkpoint", def: "A saved moment you can go back to with undo." },
      { term: "Console", def: "The panel that shows messages and errors from your game." },
    ],
    tryIt: "Open Dodge, press Run, and ask the agent to change one thing you can see. Read the diff before you keep it.",
  },

  "game-studio-jr/make-it-move": {
    hook: "Your game redraws itself about 60 times every second. What makes a square seem to slide instead of jump?",
    goals: [
      "Explain the three jobs in every game frame",
      "Tell update code from draw code",
      "Use a Console error to find a typo",
    ],
    examples: [
      ex(
        "Sliding right",
        "A tiny test game",
        "Noah makes a game with one square at x = 100. Each frame the code adds 2 to x.",
        [
          "Frame 1: x is 102. Frame 2: x is 104. Frame 3: x is 106.",
          "Each frame draw() paints the square at the new spot after clearing the old picture.",
          "At 60 frames each second, the square moves 120 pixels every second. To the eye, it slides.",
          "If Noah changes 2 to 8, it moves four times faster.",
        ],
        "Movement is just a number that changes a little every frame.",
      ),
      ex(
        "Walls",
        "Dodge: staying on screen",
        "Priya holds the Right Arrow in Dodge and her player runs off the edge forever.",
        [
          "She asks the agent to check update() for the line that keeps the player in.",
          "The line player.x = Math.max(0, Math.min(canvas.width - player.w, player.x)); was missing after an earlier edit.",
          "Math.min stops x from passing the right wall. Math.max stops it going below 0 on the left.",
          "She asks the agent to put it back and tests both edges.",
        ],
        "Clamping keeps a number between a smallest and a biggest value.",
      ),
      ex(
        "One missing letter",
        "When it goes wrong",
        "Diego asks the agent to add a faster dash when you hold Shift. He presses Run and the player will not move at all.",
        [
          "The Console shows: 'ReferenceError: playr is not defined'.",
          "Diego tells the agent: 'The Console says playr is not defined. Fix it.'",
          "The agent finds 'playr.x -= 10' and corrects it to 'player.x -= 10'.",
          "He runs again. The Console is clean and the dash works.",
        ],
        "Paste the exact error to the agent. 'Not defined' often means a spelling mistake.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "A block's y goes from 40 to 43 to 46 each frame. Which way is it moving on the canvas?",
        options: ["Up", "Down", "Left"],
        answer: 1,
        explain: "y counts down from the top. A bigger y means lower on the screen.",
      },
      {
        type: "sort",
        title: "Which job is it?",
        bins: ["Check input", "Update", "Draw"],
        items: [
          { text: "Is Left Arrow pressed?", bin: 0 },
          { text: "b.y += b.vy", bin: 1 },
          { text: "ctx.fillRect(player.x, player.y, player.w, player.h)", bin: 2 },
          { text: "frame++", bin: 1 },
          { text: "ctx.clearRect(0, 0, canvas.width, canvas.height)", bin: 2 },
        ],
        explain: "Input is reading keys. Update changes numbers. Draw paints the numbers on the canvas.",
      },
    ],
    recap: [
      "A game loop repeats: read input, update, draw.",
      "Movement is a number that changes each frame.",
      "x grows to the right and y grows downward.",
      "Console errors tell you what name is wrong.",
    ],
    vocab: [
      { term: "Game loop", def: "The code that repeats input, update and draw every frame." },
      { term: "Frame", def: "One picture of the game. Dodge draws about 60 each second." },
      { term: "Canvas", def: "The drawing area where the game is painted." },
    ],
    tryIt: "Ask the agent to make the player move up and down in Dodge too. Then use the Tweak panel to change PLAYER_SPEED and feel the difference.",
  },

  "game-studio-jr/add-a-score": {
    hook: "Your score goes up by 10, then snaps back down. Which line of code is sneaking around and erasing it?",
    goals: [
      "Explain what a variable and a game state are",
      "Describe how hits() tells if two boxes touch",
      "Find why a changed number goes back to its old value",
    ],
    examples: [
      ex(
        "Variables as boxes",
        "A pet game",
        "Zoe is making a game where you feed a pet. She needs the game to remember the pet's hunger.",
        [
          "She makes a variable: let hunger = 5;",
          "When you click food, the code does hunger = hunger - 1.",
          "When hunger is 0 the pet is happy. The game checks that number every frame.",
          "The name hunger is the label on the box. The number inside can change.",
        ],
        "A variable remembers a value so the game can use it later.",
      ),
      ex(
        "Do the boxes touch?",
        "Dodge: game over",
        "Arjun wants to understand why the game ends when a block touches the player.",
        [
          "hits(player, b) checks four things. Is the player's left edge left of the block's right edge? Is the player's right edge right of the block's left edge?",
          "Then the same for up and down: the top edge against the block's bottom edge, and the bottom edge against the block's top edge.",
          "If all four are true, the boxes overlap. The game sets state to 'over'.",
          "If even one is false, there is a gap, and the game goes on.",
        ],
        "AABB collision asks four yes-or-no questions. All four must be yes.",
      ),
      ex(
        "The vanishing bonus",
        "When it goes wrong",
        "Hana asks the agent for coins. She catches one and the score flickers to 10 then back to 4.",
        [
          "She asks the agent to add console.log('score', score) after the catch.",
          "The Console shows 'score 10' and then 'score 5' one frame later.",
          "The agent explains that update() sets score = Math.floor(frame / 6) again every frame.",
          "It adds a bonus variable and changes the line to score = Math.floor(frame / 6) + bonus. Now the points stay.",
        ],
        "When a number resets by itself, search for another line that sets it each frame. Console logs help you see it.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "A player box is at x = 100, width 40. A coin is at x = 200, width 20. Do they overlap sideways?",
        options: ["Yes, they always do", "No, there is a gap of 60 pixels", "Only if the coin is gold"],
        answer: 1,
        explain: "The player's right edge is 140 and the coin's left edge is 200. A gap of 60 means no overlap.",
      },
      {
        type: "sort",
        title: "Where would the value be stored?",
        bins: ["Variable that changes", "Fixed setting"],
        items: [
          { text: "score", bin: 0 },
          { text: "PLAYER_COLOR", bin: 1 },
          { text: "best", bin: 0 },
          { text: "START_FALL_SPEED", bin: 1 },
          { text: "bonus", bin: 0 },
        ],
        explain: "Variables change while the game runs. Settings in capital letters are chosen before you play.",
      },
    ],
    recap: [
      "A variable is a named box that remembers one thing.",
      "state tells the game what mode it is in, like 'play' or 'over'.",
      "hits() is AABB collision: four questions, all must be yes.",
      "If a number snaps back, look for another line that sets it every frame.",
    ],
    vocab: [
      { term: "Variable", def: "A named place where the game stores a value that can change." },
      { term: "State", def: "A word that tells the game which mode it is in, such as play or over." },
      { term: "AABB", def: "A box check where all the sides are straight, used to tell if two rectangles touch." },
    ],
    tryIt: "In Dodge, ask the agent for a coin that adds 10 bonus points. Then ask for a console.log that prints the score when you catch it.",
  },

  "game-studio-jr/make-it-yours-with-sliders": {
    hook: "What if you could tune your game the way you tune a guitar, by turning a knob until it sounds right?",
    goals: [
      "Explain how an @tweak comment makes a slider",
      "Pick which number to change to get an effect",
      "Ask the agent to add a new knob",
    ],
    examples: [
      ex(
        "Finding fair",
        "At a game club",
        "Kenji's Dodge game feels too hard. His friends crash in two seconds.",
        [
          "He drags START_FALL_SPEED from 3 down to 2 and plays.",
          "That is better, but blocks still appear too fast. He raises SPAWN_EVERY from 40 to 60.",
          "More frames between blocks means fewer blocks. Now it feels fair.",
          "He asks a friend to play. They last about 20 seconds, which feels right.",
        ],
        "Tuning means change one number, play, and repeat.",
      ),
      ex(
        "Making a new knob",
        "Adding a slider",
        "Sofia wants to control how many points a coin gives.",
        [
          "She asks: 'Add const COIN_POINTS = 10; // @tweak 1..50 and use it for the coin bonus.'",
          "The agent adds the line and changes 'bonus += 10' to 'bonus += COIN_POINTS'.",
          "A new slider appears in the Tweak panel.",
          "She slides it to 25 and catches a coin. The score jumps by 25.",
        ],
        "A knob needs a constant, a range comment, and the code that uses it.",
      ),
      ex(
        "The slider that did nothing",
        "When it goes wrong",
        "Ravi asks the agent for a slider called JUMP_POWER, but moving it changes nothing in Dodge.",
        [
          "He reads the diff. The agent added const JUMP_POWER = 8; // @tweak 1..20 but no line uses it.",
          "He checks game.js with find for JUMP_POWER and it shows up only once.",
          "Dodge has no jumping, so a jump slider has nothing to control.",
          "He changes his ask: 'Add a PLAYER_WIDTH slider and use it for the player's w in reset().' This one works.",
        ],
        "A slider only matters if some line of code uses its number. Check that the name appears in more than one place.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "You want the falling blocks to be slower at the start. Which slider should you move?",
        options: ["PLAYER_COLOR", "START_FALL_SPEED", "SPAWN_EVERY"],
        answer: 1,
        explain: "START_FALL_SPEED is how fast blocks fall at first. SPAWN_EVERY changes how many appear.",
      },
      {
        type: "sort",
        title: "Makes the game easier or harder?",
        bins: ["Easier", "Harder"],
        items: [
          { text: "Lower START_FALL_SPEED", bin: 0 },
          { text: "Lower SPAWN_EVERY", bin: 1 },
          { text: "Raise SPAWN_EVERY", bin: 0 },
          { text: "Raise START_FALL_SPEED", bin: 1 },
          { text: "Make the player wider", bin: 0 },
        ],
        explain: "Faster blocks and more blocks make it harder. Slower, fewer blocks and a bigger player make it easier.",
      },
    ],
    recap: [
      "A // @tweak 1..10 comment turns a constant into a slider.",
      "// @tweak color gives you a color picker.",
      "Tuning is changing one number and playing again.",
      "A new knob only works if code uses the number.",
    ],
    vocab: [
      { term: "Constant", def: "A named number or color near the top of the file that your game uses." },
      { term: "@tweak", def: "A special comment that tells Studio to make a slider or color picker." },
      { term: "Tuning", def: "Adjusting numbers little by little until the game feels right." },
    ],
    tryIt: "Ask the agent for a slider called PLAYER_WIDTH that controls the width of the player. Then tune it until Dodge feels fair.",
  },

  "game-studio-jr/share-it-with-a-grown-up": {
    hook: "The first time someone else plays your game, you learn things you never saw yourself. What will you watch for?",
    goals: [
      "Run a simple playtest with one other person",
      "Make one fix from what the playtest showed",
      "Download a game and share it safely with a grown-up",
    ],
    examples: [
      ex(
        "Quiet watching",
        "At home",
        "Ines asks her older brother to try her Dodge game without saying anything.",
        [
          "He presses Run and waits. He does not know which keys to use.",
          "Ines writes down: 'Did not know the keys.' She does not tell him yet.",
          "He tries the mouse, then the arrows, and finds them after ten seconds.",
          "Ines asks the agent to add the text 'Arrow keys to move' at the bottom of the screen.",
        ],
        "Watch quietly and write down where the player gets stuck. Those spots are what to fix.",
      ),
      ex(
        "Undo to be safe",
        "Fixing a bug",
        "Tomas asks the agent for a bigger game over message, but now the Console shows 'TypeError: ctx.fillTxt is not a function'.",
        [
          "The Console names the problem: fillTxt should be fillText.",
          "He could ask for a fix. Instead he uses undo to go back to the last checkpoint, because he wants to see the diff again with 'Ask before each change' turned on.",
          "This time he reads the diff before keeping it and spots the typo.",
          "He asks: 'Use ctx.fillText, not fillTxt.' The message appears.",
        ],
        "Undo and 'Ask before each change' keep you in charge. Read each diff.",
      ),
      ex(
        "Sharing safely",
        "Showing the family",
        "Aisha clicks Download and gets one HTML file with her whole Dodge game.",
        [
          "She asks her dad to look at it first. They open it in the browser and play together.",
          "They check there is no home address or other private info in the file or the game text.",
          "Her dad says it is fine to send to her cousins. He helps her send it.",
          "They do not put it on a public website, because that needs a grown-up decision.",
        ],
        "Download makes one file. A grown-up helps decide where it goes and checks nothing private is inside.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Your friend crashes in two seconds and says it is too hard. What is the best next step?",
        options: [
          "Tell them to practice",
          "Lower START_FALL_SPEED or raise SPAWN_EVERY, then ask them to try again",
          "Delete the game",
        ],
        answer: 1,
        explain: "A playtest tells you what to tune. Change one number and test again.",
      },
      {
        type: "sort",
        title: "Fine to share, or ask a grown-up first?",
        bins: ["Fine in a game", "Ask a grown-up"],
        items: [
          { text: "Game title: Block Dodge", bin: 0 },
          { text: "Your school's name and address", bin: 1 },
          { text: "Posting the file for people you do not know", bin: 1 },
          { text: "A line that says Arrow keys to move", bin: 0 },
        ],
        explain: "Game text is fine. Private details and posting to strangers need a grown-up.",
      },
    ],
    recap: [
      "Playtest by watching someone play without helping.",
      "Fix one thing at a time, and read each diff.",
      "Undo takes you back if a change goes wrong.",
      "Download makes one HTML file. Ask a grown-up before sharing it widely.",
    ],
    vocab: [
      { term: "Playtest", def: "Watching a real person play your game to find what is confusing or unfair." },
      { term: "Download", def: "Saves your game as one HTML file you can open in a browser." },
      { term: "Checkpoint", def: "A saved moment from each agent turn that you can undo back to." },
    ],
    tryIt: "Watch a grown-up or friend play your Dodge game without helping. Write down one thing to fix, ask the agent to fix it, then download the game.",
  },
};
