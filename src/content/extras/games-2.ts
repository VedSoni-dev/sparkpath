import type { LessonExtra, Step } from "@/lib/types";

type Ex = Extract<Step, { type: "example" }>;
const ex = (title: string, context: string, setup: string, steps: string[], takeaway: string): Ex => ({ type: "example", title, context, setup, steps, takeaway });

export const EXTRAS_GAMES_2: Record<string, LessonExtra> = {
  "build-a-platformer-with-an-agent/gravity-and-jumping": {
    hook: "A jump looks like physics, but it is one number added to a speed about 60 times a second. Which number, and how do you pick it?",
    goals: [
      "Explain how gravity changes vy every frame to make a jump arc",
      "Estimate jump height from JUMP and GRAVITY before you test",
      "Tune game feel with the Tweak sliders and decide which constant to move",
      "Check an agent's jump edit by reading the diff and the Console",
    ],
    examples: [
      ex(
        "Will this jump clear the wall?",
        "In the studio",
        "Priya has a wall four tiles high (4 x 32 = 128 pixels) and wants the player to clear it in one jump. The template has JUMP 12 and GRAVITY 0.6.",
        [
          "Jump height is about JUMP squared over twice GRAVITY: 12 x 12 = 144, and 2 x 0.6 = 1.2, so 144 / 1.2 = 120 pixels.",
          "120 is less than 128, so the jump falls just short. She would bonk into the wall's top edge.",
          "Option A: raise JUMP to 13. Then 169 / 1.2 is about 141 pixels, which clears the wall and feels the same on the way down.",
          "Option B: lower GRAVITY to 0.55. That gives about 131 pixels, but the whole game now feels slightly floatier.",
        ],
        "Do the arithmetic before you drag sliders. Changing JUMP only changes the kick. Changing GRAVITY changes both the rise and the fall.",
      ),
      ex(
        "A bounce pad",
        "Adding a feature",
        "Kofi wants a bounce pad tile that shoots the player higher than a normal jump. He asks the agent to add it, and checks the code afterwards.",
        [
          "The agent adds a pad rectangle in load() and a check in update(): if the player is falling onto it, set the velocity upward.",
          "The key line is player.vy = -JUMP * 1.6;. It reuses JUMP, so if Kofi later changes JUMP in the Tweak panel, the pad scales with it.",
          "Height with the pad is (12 x 1.6)^2 / 1.2, which is 19.2 squared divided by 1.2, about 307 pixels, nearly 10 tiles. Kofi decides that is too tall for his 14-row level and changes 1.6 to 1.2.",
        ],
        "Tie new values to existing constants so the game stays consistent, and calculate what a change will do before you playtest.",
      ),
      ex(
        "The jump that freezes the game",
        "When it goes wrong",
        "Mei asks an agent to rename JUMP to JUMP_POWER so the name is clearer. The game starts fine and the Console is empty.",
        [
          "She presses the arrow key to move. It works, and the Console is still clean.",
          "She presses jump. The player stops, the whole game freezes and the Console shows: Uncaught ReferenceError: JUMP is not defined.",
          "Why only now? The old name JUMP was used inside the jump line, which only runs when the player is on the ground and presses jump. Until then, nothing read the old name.",
          "Mei asks the agent to search for every JUMP in game.js. It finds two more, fixes them and runs the game again with a clean Console.",
        ],
        "Renames are risky. Ask the agent to search for every use, then test the exact action that uses it.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "The player is moving up with vy = -5 and GRAVITY is 0.6. After the next gravity step, what is vy?",
        options: ["-4.4", "-5.6", "5.6"],
        answer: 0,
        explain: "Gravity adds 0.6 to vy every frame: -5 + 0.6 = -4.4. The player is still moving up, but more slowly, until vy crosses zero.",
      },
      {
        type: "sort",
        title: "Which constant would you change?",
        bins: ["JUMP", "GRAVITY", "RUN_SPEED"],
        items: [
          { text: "Clear a taller wall without changing how fast the player falls", bin: 0 },
          { text: "Make the character feel like it is on the moon", bin: 1 },
          { text: "Cross a wider pit without jumping higher", bin: 2 },
          { text: "Make falling faster and snappier", bin: 1 },
          { text: "Give a bounce pad a stronger kick", bin: 0 },
          { text: "Make the character sprint", bin: 2 },
        ],
        explain: "JUMP is the kick. GRAVITY is the pull that shapes both rise and fall. RUN_SPEED moves you sideways, which stretches how far a jump travels.",
      },
    ],
    recap: [
      "Every frame: vy goes up by GRAVITY, then y goes up by vy. A jump sets vy to -JUMP.",
      "Jump height is roughly JUMP squared over twice GRAVITY, so doubling GRAVITY halves the height.",
      "onGround is only true after landing on a solid, which is why you cannot jump in mid-air.",
      "Movement per frame depends on the display refresh rate. Delta time is how engines fix that.",
      "Ask the agent for one precise jump change and read the diff.",
    ],
    vocab: [
      { term: "Velocity", def: "How many pixels an object moves per frame, with a direction." },
      { term: "Gravity", def: "A number added to the downward velocity every frame." },
      { term: "Terminal velocity", def: "The fastest an object is allowed to fall. The template caps vy at 16." },
      { term: "Delta time", def: "The time since the last frame, used to keep speed the same on every screen." },
    ],
    tryIt: "Pick one jump idea (variable height, coyote time or a bounce pad), calculate the height first, then ask the agent for exactly that and check it against your number.",
  },

  "build-a-platformer-with-an-agent/levels-as-data": {
    hook: "What if a whole level was just a list of text lines you could edit with your keyboard?",
    goals: [
      "Read the LEVEL text and say what each character becomes in load()",
      "Convert between tile positions and pixel positions",
      "Design a level that can be finished",
      "Ask an agent for a multi-level change that updates every use of LEVEL",
    ],
    examples: [
      ex(
        "Placing a coin where you want it",
        "In the studio",
        "Lena wants a coin floating above the second pit. She looks at the level text and the TILE value of 32.",
        [
          "The second pit is under columns 18 and 19 in the bottom rows. She finds the matching columns in a higher row of the text.",
          "She replaces two spaces in row 7 with o characters in columns 18 and 19. Row 7 times 32 is y = 224.",
          "She counts the row length afterwards: it must still be 50 characters. A missing space would shift everything to its right.",
          "She runs the game and jumps for the coins. Both are reachable.",
        ],
        "Edit text, check the row length, then playtest. Columns count along x and rows count down y.",
      ),
      ex(
        "A level that cannot be won",
        "When it goes wrong",
        "Arjun asks an agent to make level 2 harder. The agent returns a new level text, and the game starts. But when Arjun gets near the right side, the game freezes.",
        [
          "The Console says: Uncaught TypeError: Cannot read properties of undefined (reading 'x').",
          "Arjun reads the level text. The agent removed the F, the flag character, in its edit. load() never made a flag object, so the win check tried to read flag.x from undefined.",
          "He asks the agent to put exactly one F back, and to add a line in load() that logs an error if there is no P or no F.",
          "Next time, he checks the level text for exactly one P and one F before playing.",
        ],
        "Data has rules. A missing flag in the data becomes a crash in the code. Check the data, and let the Console point the way.",
      ),
      ex(
        "Pacing a level",
        "A game jam",
        "Sofia is making a three-minute platformer for a school game jam. She wants the level to teach one thing at a time.",
        [
          "Section one: flat ground and coins. The player learns to run and jump.",
          "Section two: a single pit with a coin above it. The player learns that jumping can cross gaps.",
          "Section three: pits and thin = platforms in a row. The player now uses both skills together.",
          "She asks the agent to rewrite only section three and keep every row at 100 characters, and playtests that section ten times.",
        ],
        "Good levels introduce a mechanic, let the player practise it safely, then combine it. Data makes each section easy to rewrite.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "A level has 14 rows and each row is 80 characters. With TILE = 32, how wide is the world in pixels?",
        options: ["2560", "448", "1120"],
        answer: 0,
        explain: "World width is the row length times TILE: 80 x 32 = 2560. The 14 rows only affect height: 14 x 32 = 448.",
      },
      {
        type: "sort",
        title: "Which problem is it?",
        bins: ["Bad level data", "Bad code"],
        items: [
          { text: "The flag character F is missing from LEVEL", bin: 0 },
          { text: "load() makes every coin 40 pixels wide by mistake", bin: 1 },
          { text: "One row is 3 characters shorter than the others", bin: 0 },
          { text: "update() uses LEVEL after it was renamed to LEVELS", bin: 1 },
          { text: "Two P characters appear in the level", bin: 0 },
          { text: "The thin platform check uses h: 120 instead of 12", bin: 1 },
        ],
        explain: "Data problems are in the level text itself. Code problems are in the lines that read it. Telling them apart tells you where to look.",
      },
    ],
    recap: [
      "LEVEL is data: each character is a tile, and load() builds objects from it.",
      "A tile at column tx, row ty sits at x = tx * 32 and y = ty * 32.",
      "Every row must be the same length, with exactly one P and one F.",
      "Data says where things are. Code says what they do.",
    ],
    vocab: [
      { term: "Tile", def: "One square cell of the level, 32 by 32 pixels in the template." },
      { term: "Data-driven", def: "A design where content lives in data that code reads, so you can change it without rewriting code." },
      { term: "Scope", def: "Where in the code a name exists. A name declared inside a function is not visible outside it." },
    ],
    tryIt: "Design a 50-column level with three sections that teach different skills. Playtest it, then ask the agent to turn it into LEVEL 2 and add a way to move on.",
  },

  "build-a-platformer-with-an-agent/enemies-and-hazards": {
    hook: "An enemy that walks back and forth needs no brain at all. Three if statements are enough. Which three?",
    goals: [
      "Describe a patrol enemy as an object plus a rule",
      "Explain stomp versus hurt and why a hurt timer is needed",
      "Prompt an agent for enemies with a specific count, behaviour and limits",
      "Playtest the paths that only run on contact",
    ],
    examples: [
      ex(
        "Teaching an enemy to turn around",
        "In the studio",
        "Tariq's enemy walks right off the end of its platform and falls into a pit. He wants it to turn around at ledges.",
        [
          "He asks the agent to check one pixel below the enemy's leading edge. The probe is a tiny rectangle at x = e.x + e.w when moving right, y = e.y + e.h + 1.",
          "If the probe does not overlap any solid, there is no ground ahead, so the enemy undoes its step and flips vx.",
          "He runs the game. The enemy now paces back and forth along its platform without ever falling.",
          "He also checks a wall: if the enemy overlaps a solid after stepping, it turns around as well.",
        ],
        "A tiny probe rectangle ahead of the enemy answers 'is there ground?' with the same hits() you already have.",
      ),
      ex(
        "One touch, no lives left",
        "When it goes wrong",
        "Camila's agent adds lives but forgets a hurt timer. The game starts and the Console is clean.",
        [
          "She walks into an enemy. The lives counter drops from 3 to 0 and the game ends.",
          "She did not touch it three times. The overlap stayed true across many frames, and hurt() ran on each one.",
          "She asks the agent to add hurtTimer = 90 and to return early from hurt() if hurtTimer is above zero, plus a blink.",
          "Now one touch costs one life, and she has a second and a half to move away.",
        ],
        "The game checks collisions every frame. Anything that should happen once needs a timer, a flag or both.",
      ),
      ex(
        "Designing a fair spike",
        "Level design",
        "Hana adds spikes to level 3. In playtest, her friend dies on the first spike every time.",
        [
          "She reads the level: the spikes are right after a landing spot, so the player has no time to react.",
          "Her fix is not to remove the spikes. She moves them two tiles further on, so the player lands, sees them, then jumps.",
          "She also places a coin above the spikes to show where the safe jump is.",
          "Her friend now dies on the second try and passes on the third, which feels fair.",
        ],
        "A hazard is fair if the player can see it and has time to act. Move the hazard or add a hint before making the player stronger.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "The player is moving up and overlaps the enemy's body. With the stomp rule 'moving down and feet above the enemy's middle', what happens?",
        options: ["The player is hurt, because it is not a stomp", "The enemy dies and the player bounces", "Nothing, because collisions only count when moving down"],
        answer: 0,
        explain: "The stomp test needs vy > 0 (falling). Moving up fails it, so the else branch calls hurt().",
      },
      {
        type: "sort",
        title: "Fair or unfair?",
        bins: ["Fair hazard", "Unfair hazard"],
        items: [
          { text: "A spike you can see from two jumps away", bin: 0 },
          { text: "An enemy that appears on the exact frame you land", bin: 1 },
          { text: "A patrol enemy with a 2-second blink after hitting you", bin: 0 },
          { text: "A pit directly under a blind-jump landing", bin: 1 },
          { text: "An enemy that is faster than the player and cannot be stomped", bin: 1 },
          { text: "A coin trail that leads along the safe path", bin: 0 },
        ],
        explain: "Fair hazards can be seen and avoided with a skill the player already has. Unfair ones punish a player who had no way to know.",
      },
    ],
    recap: [
      "An enemy is an object plus a rule. A patrol is move, check for a wall or ground, then turn.",
      "Stomp if falling and above the enemy's middle. Otherwise hurt().",
      "Use a hurt timer, because hits() is true on every frame of an overlap.",
      "Reset lives, timers and enemies in load().",
      "A clean start does not prove the game works. Playtest the contact paths.",
    ],
    vocab: [
      { term: "Patrol", def: "A simple behaviour where an enemy walks back and forth, turning at walls and ledges." },
      { term: "Invulnerability frames", def: "A short window after a hit when the player cannot be hurt again." },
      { term: "Hazard", def: "Something in the level that hurts on touch, like spikes or a pit." },
    ],
    tryIt: "Add a second enemy type that moves faster but can be stomped from higher up, then write down how you could tell it is fair.",
  },

  "build-a-platformer-with-an-agent/camera-and-bigger-worlds": {
    hook: "The player never leaves the middle of the screen, yet the level scrolls past. Who is really moving?",
    goals: [
      "Convert between world coordinates and screen coordinates",
      "Explain follow, clamp and smoothing in a camera",
      "Place the HUD and a parallax layer correctly",
      "Debug a visual problem that the Console cannot explain",
    ],
    examples: [
      ex(
        "Where does it appear?",
        "In the studio",
        "Noah's enemy is at world x = 1500. The camera is at camX = 1200 and the canvas is 800 wide.",
        [
          "Screen x is world x minus camX: 1500 - 1200 = 300. The enemy is drawn 300 pixels from the left of the canvas.",
          "The camera shows world x from 1200 to 2000, so 1500 is on screen.",
          "If the enemy were at world x = 2100, then 2100 - 1200 = 900. That is beyond the 800-pixel canvas, so it is off screen.",
        ],
        "Screen x = world x - camX. The camera is a window onto the world, and you can check what is visible with one subtraction.",
      ),
      ex(
        "The score that scrolls away",
        "When it goes wrong",
        "Zainab asks an agent to add a coin counter. It works at the start, but as the player runs right the counter slides off the screen.",
        [
          "No error appears in the Console, so she reads the diff instead.",
          "The agent put the fillText for the HUD between ctx.translate and ctx.restore, so it is drawn in world coordinates.",
          "She asks the agent to move the HUD drawing after ctx.restore() and to tell her which line moved.",
          "The counter now stays at the top left. She tests at the far end of the level to be sure.",
        ],
        "Anything drawn inside the translate scrolls with the world. Interface elements go after the restore.",
      ),
      ex(
        "Choosing how the camera feels",
        "Game design",
        "Ibrahim is deciding between a snappy camera and a smooth one for a fast chase level.",
        [
          "He sets CAM_SMOOTH to 1, so the camera snaps to its target. Movement feels precise but jerky when the player stops quickly.",
          "He sets it to 0.05, so the camera is slow. It looks cinematic but the player can run off screen before the camera catches up.",
          "He settles on 0.15. The camera eases, and the player is always visible.",
          "Because it is a @tweak slider, he asks three classmates to try 0.05, 0.15 and 1 and tells him which feels best.",
        ],
        "Smoothing is a trade-off between feel and visibility. A slider and a few playtesters beat guessing.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "The world is 3200 pixels wide and the canvas is 800. What is the largest camX the clamp should allow?",
        options: ["2400", "3200", "800"],
        answer: 0,
        explain: "The camera's left edge should stop when its right edge reaches the world's edge: 3200 - 800 = 2400. Past that, the player would see empty space.",
      },
      {
        type: "sort",
        title: "Inside or outside the world translate?",
        bins: ["Inside (scrolls with the world)", "Outside (stays on screen)"],
        items: [
          { text: "The ground tiles", bin: 0 },
          { text: "A 'Paused' overlay", bin: 1 },
          { text: "The flag", bin: 0 },
          { text: "A lives counter", bin: 1 },
          { text: "The enemies", bin: 0 },
          { text: "A title on the menu", bin: 1 },
        ],
        explain: "Objects that exist in the level scroll with it. Interface elements are fixed to the screen.",
      },
    ],
    recap: [
      "Screen x = world x - camX, and ctx.translate does it for everything you draw next.",
      "Follow the player with an offset, then clamp to the level edges.",
      "Ease the camera with a fraction, and round when drawing to avoid seams.",
      "Draw the HUD after ctx.restore(), and use parallax to add depth.",
    ],
    vocab: [
      { term: "Camera", def: "A number that says which part of the world is visible on the canvas." },
      { term: "Clamp", def: "Limit a number so it stays within a minimum and a maximum." },
      { term: "Parallax", def: "Background layers that move slower than the foreground to suggest depth." },
      { term: "Lerp", def: "Move a fraction of the way toward a target each frame, for smooth motion." },
    ],
    tryIt: "Make the camera look a little ahead in the direction the player is running, then ask three friends which feels better with and without it.",
  },

  "build-a-platformer-with-an-agent/menus-saving-and-polish": {
    hook: "Your game works. Why does it still feel unfinished? Often the answer is a menu, a sound and a score that stays.",
    goals: [
      "Name the states of your game and the key that moves between them",
      "Save and load a best score safely with localStorage",
      "Add feedback (sound, sparks, blink) to important events",
      "Run a playtest and turn what you saw into one precise request",
    ],
    examples: [
      ex(
        "The pause that restarted the game",
        "When it goes wrong",
        "Ravi asks an agent to add a pause with P. It works, but when he presses Enter while paused, the level restarts and he loses his coins.",
        [
          "There is no error, so the Console is empty. He reads update() instead.",
          "The template's code says: if the state is not 'play', and Enter is pressed, call load(). The new 'paused' state falls into that branch.",
          "He asks the agent to handle 'paused' before that line, returning early so Enter does nothing, or resumes.",
          "He tests: pause, press Enter, nothing happens. Then P resumes.",
        ],
        "When you add a state, check every place that tests the state. Old rules can catch new states by accident.",
      ),
      ex(
        "A best time that survives",
        "In the studio",
        "Fatima wants her platformer to remember the fastest finish between runs.",
        [
          "She asks for a timer that counts frames while the state is 'play', divided by 60 to get seconds.",
          "On a win, the agent compares the time to the saved best and writes it with localStorage.setItem. Saving is inside try and catch.",
          "Reading uses Number(localStorage.getItem('platformerBest')) || 0, so a missing or broken value becomes 0.",
          "She runs the game twice. The second run shows the best from the first. She also tells her friends that scores live in each person's own browser, not shared online.",
        ],
        "Saved data should be a simple number, written only when you know it is valid, and read defensively.",
      ),
      ex(
        "A playtest, and one change",
        "Playtesting",
        "Mateo watches his cousin play without saying anything. She dies three times at the same pit and says 'I did not see it coming.'",
        [
          "Mateo writes down what he saw, not what he thinks: three deaths, same pit, no hesitation before the jump.",
          "He asks the agent to measure the pit in tiles and compare it with how far a jump travels (about 5 tiles at the default speed).",
          "The pit is 6 tiles wide, so it is impossible without a perfect run. He asks for one change: reduce it to 4 tiles and add a coin above it.",
          "He asks his cousin to try again. She clears it on her second try.",
        ],
        "Watch, measure, change one thing, test again. That loop works for any game.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which saved value is safest to read at game start?",
        options: [
          "Number(localStorage.getItem('best')) || 0 inside try and catch",
          "JSON.parse(localStorage.getItem('best')) with no try and catch",
          "localStorage.best used directly as a number",
        ],
        answer: 0,
        explain: "Stored data is always text and may be missing, broken or blocked. Convert it, give a fallback and guard it.",
      },
      {
        type: "sort",
        title: "Which feedback fits?",
        bins: ["Something you see", "Something you hear"],
        items: [
          { text: "Sparks when a coin is collected", bin: 0 },
          { text: "A low beep when jumping", bin: 1 },
          { text: "The player blinks after a hit", bin: 0 },
          { text: "A rising tone for each coin in a row", bin: 1 },
          { text: "A short screen shake on landing", bin: 0 },
          { text: "A buzz when touching a spike", bin: 1 },
        ],
        explain: "Strong feedback uses both senses for important events, so the player knows something happened even if they look away.",
      },
    ],
    recap: [
      "A game is in one state at a time. Write down the states and the keys between them.",
      "When you add a state, check every rule that tests the state.",
      "localStorage saves text in the player's own browser. Guard it with try and catch and read with Number() and a fallback.",
      "Juice is feedback: sparks, sounds, blinks. It changes the feel, not the rules.",
      "Playtest by watching, measure, then make one change at a time.",
    ],
    vocab: [
      { term: "State machine", def: "A design where the game is in exactly one state at a time, with clear rules for moving between states." },
      { term: "localStorage", def: "Small text storage in the player's browser that stays between visits." },
      { term: "Juice", def: "Small bits of feedback, like sounds and sparks, that make actions feel good." },
      { term: "Playtest", def: "Watching someone play your game to find where they get stuck." },
    ],
    tryIt: "Finish your platformer: menu, pause, saved best time and one sound. Press Download, open the file, and hand it to a friend to playtest while you stay quiet.",
  },
};
