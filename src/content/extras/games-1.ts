import type { LessonExtra, Step } from "@/lib/types";

type Ex = Extract<Step, { type: "example" }>;
const ex = (title: string, context: string, setup: string, steps: string[], takeaway: string): Ex => ({ type: "example", title, context, setup, steps, takeaway });

export const EXTRAS_GAMES_1: Record<string, LessonExtra> = {
  "your-first-real-game/how-games-actually-work": {
    hook: "A game that looks alive is really a short loop repeated 60 times a second. Where in that loop is your bug hiding?",
    goals: [
      "Name the three jobs in every game loop: input, update and draw",
      "Explain why per-frame movement can run faster on a faster screen",
      "Sort a bug into input, update or draw before asking the agent to fix it",
    ],
    examples: [
      ex(
        "The square that will not move",
        "In the studio",
        "Priya opens the blank template and edits update(), but pressing the arrow keys does nothing.",
        [
          "She asks: is this input, update or draw? The square is still drawn, so draw works.",
          "She adds console.log(keys.ArrowRight) inside update() and presses the key. The Console prints undefined every frame.",
          "So input never reached the keys table. She finds that she renamed the listener to \"keypress\", which does not fire for arrow keys.",
          "She changes it back to keydown and the square moves.",
        ],
        "Sorting a bug into input, update or draw tells you which lines to look at first.",
      ),
      ex(
        "Two monitors, two speeds",
        "At a friend's house",
        "Tomas shows his dodge game on his cousin's 144 Hz monitor. His own laptop screen runs at 60 Hz.",
        [
          "The loop calls requestAnimationFrame, which fires about once per screen refresh.",
          "PLAYER_SPEED is 6 pixels per frame. At 60 frames a second that is 360 pixels a second. At 144 frames a second it is 864.",
          "The game feels more than twice as fast on the cousin's screen, and the blocks fall faster too.",
          "A real fix is delta time: measure the milliseconds since the last frame and multiply every speed by it.",
        ],
        "Per-frame speeds are simple, but they tie your game to the screen's refresh rate.",
      ),
      ex(
        "The agent that forgot a variable",
        "When it goes wrong",
        "Aisha asks the agent to log player.x once a second. The run fails with a red line in the Console.",
        [
          "The Console says: ReferenceError: frame is not defined (game.js:16).",
          "That points at the exact line and the exact name. The agent used frame without ever creating it.",
          "Aisha replies: \"Declare let frame = 0 near the top and add frame++ at the start of update().\" She reads the diff, which touches two lines.",
          "She runs again. The log appears once a second and the Console is clean.",
        ],
        "A ReferenceError names the missing variable. Copy that exact message into your next prompt.",
      ),
    ],
    practice: [
      {
        type: "sort",
        title: "Which part of the loop is the bug in?",
        bins: ["Input", "Update", "Draw"],
        items: [
          { text: "Pressing Space does nothing, and logging keys[\" \"] prints undefined", bin: 0 },
          { text: "The player moves left when you press right", bin: 1 },
          { text: "The player moves correctly but leaves a smeared trail on the screen", bin: 2 },
          { text: "The score goes up by 2 each frame instead of 1", bin: 1 },
          { text: "The text is drawn in the same colour as the background", bin: 2 },
        ],
        explain: "Input is what the game hears, update is what it decides, draw is what you see.",
      },
    ],
    recap: [
      "Every game loop reads input, updates the world and draws it, again and again.",
      "The game's variables are its memory. Drawing only paints them.",
      "requestAnimationFrame runs about once per screen refresh, so per-frame speeds change with the screen.",
      "When debugging, decide which of the three parts is broken before changing code.",
    ],
    vocab: [
      { term: "Game loop", def: "The repeating cycle of reading input, updating the game and drawing it." },
      { term: "Frame", def: "One pass through the loop, and one picture on the screen." },
      { term: "Delta time", def: "The time since the last frame, used to make speed match real seconds." },
    ],
    tryIt: "In the blank template, ask the agent to show a frames-per-second counter, then drag SPEED and see what changes.",
  },

  "your-first-real-game/plan-it-with-an-agent": {
    hook: "The fastest way to get a broken game is to ask for the whole game at once. What does a better first message look like?",
    goals: [
      "Write a one-sentence pitch for a small game",
      "Ask an agent for a plan before any code is written",
      "Split a big step into steps you can check in ten seconds",
    ],
    examples: [
      ex(
        "The pitch in one sentence",
        "A school club",
        "Jin joins the game club and wants to make a game about a robot collecting batteries.",
        [
          "The club leader asks for one sentence: who you control, what you collect or avoid, and how you lose.",
          "Jin writes: \"You are a robot catching falling batteries, and you lose when three hit the floor.\"",
          "That sentence already says what to build first: a catcher, falling things, and a miss counter.",
          "Everything else, like shops and levels, goes on a later list.",
        ],
        "A one-sentence pitch tells you what the smallest playable game is.",
      ),
      ex(
        "Plan first, no edits",
        "Using the agent",
        "Carlos types a prompt into the agent panel before touching any code.",
        [
          "His message: \"Read game.js. I want a game where you dodge snowballs. Write a numbered plan of at most 5 small steps. Do not change any files.\"",
          "The agent reads the file and replies with five steps. Step 4 says \"add levels, bosses and a shop\".",
          "Carlos replies: \"Step 4 is too big. Split it into steps of one feature each.\"",
          "Only after the plan looks right does he say \"Do step 1 only\".",
        ],
        "A plan is cheap to change. Code you did not ask for is expensive to review.",
      ),
      ex(
        "The giant first message",
        "When it goes wrong",
        "Fatima asks an agent for \"a full game with levels, bosses, power-ups and a shop\" in a single message.",
        [
          "The agent rewrites game.js with 600 lines and adds three files.",
          "Fatima runs it and the Console shows TypeError: Cannot read properties of undefined (reading 'x').",
          "Because so much changed, she cannot tell which new feature caused the error.",
          "She uses the checkpoint to undo, then restarts with one small step: change the block colour. That one works, so she builds from there.",
        ],
        "Big changes hide bugs. Small steps make the last thing you did the obvious suspect.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which message is the best first step to give the agent?",
        options: [
          "Make the game feel more professional.",
          "Change BLOCK_COLOR to white in game.js and keep it as a color tweak. Nothing else.",
          "Add everything a good game needs.",
        ],
        answer: 1,
        explain: "It names one change, one file and one constraint, and it can be checked by running the game.",
      },
      {
        type: "sort",
        title: "A step you can check, or a step you cannot?",
        bins: ["Checkable in 10 seconds", "Too vague to check"],
        items: [
          { text: "Show Best score in the top left", bin: 0 },
          { text: "Make the game more fun", bin: 1 },
          { text: "Make blocks twice as wide", bin: 0 },
          { text: "Improve the feel of everything", bin: 1 },
          { text: "Play a beep when the game ends", bin: 0 },
        ],
        explain: "If you cannot say what you will see when it works, the step is not ready.",
      },
    ],
    recap: [
      "Write a one-sentence pitch: who you control, what you avoid or collect, and how you lose.",
      "Ask the agent for a numbered plan and say that it must not edit files yet.",
      "Do one step, run the game, read the diff, then keep it or undo it.",
      "Split any step that hides more than one feature.",
    ],
    vocab: [
      { term: "Minimum playable version", def: "The smallest version of the game that someone can actually play." },
      { term: "Checkpoint", def: "A saved point after an agent turn that you can undo back to." },
      { term: "Scope", def: "How much a project tries to do. Smaller scope finishes faster." },
    ],
    tryIt: "Write a one-sentence pitch for your own dodge game, ask the agent for a 5-step plan with no edits, and shrink any step that is too big.",
  },

  "your-first-real-game/player-and-controls": {
    hook: "Moving diagonally is about 41 percent faster than moving straight, unless you fix it. Why?",
    goals: [
      "Explain why games keep a table of held keys",
      "Clamp a player so it stays on screen",
      "Prompt an agent for exact control changes and review the diff",
    ],
    examples: [
      ex(
        "Held keys in the dodge template",
        "In the studio",
        "Hana reads update() in the dodge template to see how the ship moves.",
        [
          "Listeners set keys[e.key] to true on keydown and false on keyup.",
          "Each frame, update() checks if (keys.ArrowLeft || keys.a) and subtracts PLAYER_SPEED from player.x.",
          "Math.max(0, Math.min(canvas.width - player.w, player.x)) keeps the whole ship on screen.",
          "She drags PLAYER_SPEED to 12 and feels the ship get twitchy.",
        ],
        "The loop asks \"is it down now?\" every frame. That gives smooth, tunable movement.",
      ),
      ex(
        "The diagonal problem",
        "A top-down game",
        "Omar adds up and down movement to a game with plain addition: player.x += speed and player.y += speed at the same time.",
        [
          "Moving only right moves 6 pixels a frame.",
          "Moving right and down together moves 6 right and 6 down, which is about 8.5 pixels along the diagonal.",
          "Omar notices the player zooms faster when two keys are held.",
          "He asks the agent to normalise the direction: divide dx and dy by Math.hypot(dx, dy), then multiply by PLAYER_SPEED.",
        ],
        "A diagonal is longer. Normalising the direction keeps speed equal in every direction.",
      ),
      ex(
        "Controls that stop working",
        "When it goes wrong",
        "Lena's game works, then suddenly the A key stops moving the player. She had pressed Caps Lock by accident.",
        [
          "With Caps Lock on, e.key is \"A\", not \"a\". The keys table has an entry for \"A\" and update() only reads keys.a.",
          "The Console shows no error because the code is valid. The game just never sees the key.",
          "She asks the agent: \"Store keys with e.key.toLowerCase() so Caps Lock and Shift do not matter.\"",
          "The diff changes two listener lines. A and a now both work.",
        ],
        "Some bugs show no error. Test unusual input like Shift and Caps Lock yourself.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which prompt will give you the smallest, easiest-to-review diff?",
        options: [
          "Fix the controls.",
          "In update() only, add W and S for up and down and clamp player.y to the bottom 150 pixels. Change nothing else.",
          "Rewrite the controls to be modern.",
        ],
        answer: 1,
        explain: "It names the function, the keys, the limit and the boundary of what to leave alone.",
      },
    ],
    recap: [
      "Keydown and keyup fill a table of held keys, and update() reads that table each frame.",
      "Clamp positions so the player stays visible.",
      "Normalise diagonal movement so speed is equal in all directions.",
      "Test with Shift and Caps Lock, since e.key changes with them.",
    ],
    vocab: [
      { term: "Clamp", def: "Limit a number so it stays between a minimum and a maximum." },
      { term: "Normalise", def: "Scale a direction so its length is 1, so speed does not depend on direction." },
      { term: "e.code", def: "A name for the physical key pressed, such as KeyA, no matter what letter it types." },
    ],
    tryIt: "Ask the agent to add a Shift key dash that doubles PLAYER_SPEED while held, with a DASH_MULTIPLIER tweak slider.",
  },

  "your-first-real-game/collisions-score-and-game-over": {
    hook: "Two boxes touch only if they overlap on both the x axis and the y axis. What happens when they only share an edge?",
    goals: [
      "Read and explain the hits() collision function",
      "Describe how a game uses a state variable such as play and over",
      "Add a new collectible and reset it correctly",
    ],
    examples: [
      ex(
        "Testing hits() by hand",
        "In the studio",
        "Sam wants to be sure he understands the function in the dodge template.",
        [
          "He picks box a: x 0, y 0, w 10, h 10, and box b: x 5, y 5, w 10, h 10. Every check passes, so they overlap.",
          "Then box b at x 10. The check a.x + a.w > b.x becomes 10 > 10, which is false.",
          "So boxes that only share an edge do not count as a hit.",
          "He types a few numbers into the Console as a test and sees the result match his reasoning.",
        ],
        "Walk through the four comparisons with real numbers. It is the fastest way to trust collision code.",
      ),
      ex(
        "A fair near miss",
        "Playtesting",
        "Keisha's friends keep complaining: \"That block never touched me!\"",
        [
          "The player is drawn 40 by 20, and collision uses exactly that box.",
          "Corners of the rectangle feel like empty space, so near misses count as hits.",
          "Keisha asks the agent to test against a box 4 pixels smaller on every side, while still drawing the full player.",
          "Friends say it feels fair now, and Keisha adds the shrink as a tweak slider.",
        ],
        "The hitbox does not have to equal the drawing. Feel matters more than precision.",
      ),
      ex(
        "Old coins in round two",
        "When it goes wrong",
        "Diego adds coins. They work in the first round. After game over and restart, old coins hang in the air.",
        [
          "The agent had declared and used a coins array but reset() never emptied it.",
          "On restart, blocks and score reset, but coins kept their old positions.",
          "Diego asks: \"Empty coins in reset() and also reset the bonus score.\"",
          "He plays three rounds in a row to confirm every round starts clean.",
        ],
        "Anything that changes during a round must be set back in reset(). Test restarts, not just the first round.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "A new boss object is added but never put in reset(). What bug will players see?",
        options: [
          "The boss will not be drawn on screen",
          "The previous round's boss will still be there after restart",
          "The Console will show a syntax error",
        ],
        answer: 1,
        explain: "State left over from last round is the usual restart bug. Reset puts every changing variable back at the start.",
      },
      {
        type: "sort",
        title: "Part of the update, the draw or the reset?",
        bins: ["Update", "Draw", "Reset"],
        items: [
          { text: "state = \"over\" when a block hits", bin: 0 },
          { text: "Write \"Game over\" in large text", bin: 1 },
          { text: "score = 0", bin: 2 },
          { text: "Remove coins that fell off the screen", bin: 0 },
          { text: "ctx.fillRect for each coin", bin: 1 },
        ],
        explain: "Update decides, draw paints and reset starts fresh.",
      },
    ],
    recap: [
      "AABB collision means two boxes overlap on both axes.",
      "A state variable controls what mode the game is in.",
      "reset() must put back everything that changes during play.",
      "A slightly smaller hitbox makes near misses feel fair.",
    ],
    vocab: [
      { term: "AABB", def: "Axis-aligned bounding box: a rectangle with sides parallel to the screen edges." },
      { term: "Hitbox", def: "The invisible shape used to decide whether something was hit." },
      { term: "State", def: "A value that says which mode the game is in, such as play or over." },
    ],
    tryIt: "Ask the agent to add a shield pickup that makes the player immune to one hit, drawn as a blue ring. Test three restarts.",
  },

  "your-first-real-game/juice-feel-sound-and-polish": {
    hook: "Same rules, same game, but one feels flat and one feels great. What changed?",
    goals: [
      "Explain what juice is and name three kinds",
      "Describe how screen shake and particles work in code",
      "Ask for effects that are comfortable, short and can be switched off",
    ],
    examples: [
      ex(
        "A spark burst",
        "In the studio",
        "Mei wants her dodge game to react when the player is hit.",
        [
          "She asks the agent for a boom(x, y, color) function that adds 14 particles with random velocities and a life of 30 frames.",
          "update() moves each particle and subtracts one life. Draw sets globalAlpha to life divided by 30 so sparks fade.",
          "The first run shows sparks that never go away. She spots that the filter removing dead particles was missing.",
          "The agent adds particles = particles.filter((p) => p.life > 0) and it works.",
        ],
        "Particles need a life counter and a cleanup step, or they pile up forever.",
      ),
      ex(
        "Shake that settles",
        "A game jam",
        "Rahul adds screen shake to his game. At first it never stops.",
        [
          "He sets shake = 12 on a hit and translates the canvas by a random amount up to shake.",
          "He forgot to reduce shake each frame, so it stays at 12 forever.",
          "Multiplying by 0.9 each frame makes it fade to almost nothing in about half a second.",
          "A friend with motion sensitivity asks for a switch, so he adds const SHAKE = true.",
        ],
        "Decay is what turns a jolt into a hit. Always give players a way to reduce motion.",
      ),
      ex(
        "Sound that did not play",
        "When it goes wrong",
        "Ines adds a beep with the Web Audio API, but she hears nothing when the game first starts.",
        [
          "The Console says: The AudioContext was not allowed to start. It must be resumed after a user gesture.",
          "Browsers block sound until the player clicks or presses a key.",
          "She asks the agent to create the AudioContext inside beep() the first time it is called, which only happens after a key press.",
          "She also asks for a gain of 0.08 so it is not too loud.",
        ],
        "Audio must begin from a user action. Keep volume low and add a switch.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which juice design is best for a game that many different people will play?",
        options: [
          "Strong flashing on every score, very loud sound",
          "Brief spark burst and short shake on a hit, quiet beep, and a setting to turn effects off",
          "No feedback at all, so nothing is distracting",
        ],
        answer: 1,
        explain: "Feedback helps players. Keeping it short, quiet and optional respects people who are sensitive to motion or sound.",
      },
    ],
    recap: [
      "Juice is small feedback that makes actions feel real without changing rules.",
      "Shake is a number that decays, particles have a life counter and a beep is a short oscillator.",
      "Browsers need a user action before audio can start.",
      "Keep effects short, avoid flashing and offer a way to turn them off.",
    ],
    vocab: [
      { term: "Juice", def: "Extra feedback such as shake, sparks and sound that makes a game feel good." },
      { term: "Particle", def: "A tiny short-lived object, like a spark, drawn for an effect." },
      { term: "Web Audio API", def: "A browser feature for making and playing sounds with code." },
    ],
    tryIt: "Ask the agent to make coins pop a +25 text that floats up and fades over half a second, with an EFFECTS constant to turn it off.",
  },

  "your-first-real-game/playtest-and-ship": {
    hook: "You can never un-know how your own game works. So who should find out what is confusing about it?",
    goals: [
      "Run a playtest by watching without helping",
      "Turn playtest notes into small, specific fixes",
      "Export a game and check the downloaded file before sharing",
    ],
    examples: [
      ex(
        "Watching silently",
        "At the library",
        "Noah asks his sister Ava to play his dodge game while he says nothing.",
        [
          "Ava dies in about 6 seconds, three times in a row.",
          "Noah writes: \"First block spawns right above her.\" He does not speak, even though he wants to.",
          "Afterwards he asks the agent to avoid spawning blocks near the player for the first two seconds.",
          "He tests again with a different friend and the first minute feels fair.",
        ],
        "Do not explain. Whatever the player struggles with is your next fix.",
      ),
      ex(
        "Tuning with sliders",
        "In the studio",
        "Zoe finds the game too fast. She opens the Tweak panel while playing.",
        [
          "She drags START_FALL_SPEED from 3 to 2 and SPAWN_EVERY from 40 to 50.",
          "The first ten seconds feel gentler, and the difficulty ramp in update() still speeds things up later.",
          "She asks the agent: \"Set those as the new default values and keep the @tweak comments.\"",
          "She reads the diff. Only two lines changed.",
        ],
        "Sliders let you find a number by feel. The agent then writes the final value into the code.",
      ),
      ex(
        "Storage that broke the game",
        "When it goes wrong",
        "Kofi asks the agent to save the best score in localStorage. The game then stops working.",
        [
          "The Console shows SecurityError: Failed to read the 'localStorage' property. Access is denied for this document.",
          "Some contexts block storage. The new code read it at the top level with no protection.",
          "He asks for loadBest() and saveBest() functions wrapped in try and catch, falling back to 0.",
          "Now the game runs even where saving is blocked, and the best score survives where it is allowed.",
        ],
        "A nice-to-have feature must never be able to crash the main game. Wrap it and fall back.",
      ),
    ],
    practice: [
      {
        type: "sort",
        title: "What does the playtest note ask you to fix?",
        bins: ["Make it easier", "Make it harder", "Explain it better"],
        items: [
          { text: "Everyone loses in under 5 seconds", bin: 0 },
          { text: "Players asked \"what do I press?\"", bin: 2 },
          { text: "A player went two minutes without dying and got bored", bin: 1 },
          { text: "Nobody found the restart key", bin: 2 },
          { text: "Blocks come faster than anyone can dodge", bin: 0 },
        ],
        explain: "Notes about deaths and boredom point at difficulty. Notes about confusion point at on-screen instructions.",
      },
      {
        type: "quiz",
        question: "You downloaded your game and it shows a blank screen. What should you check first?",
        options: [
          "The Console for the first red error",
          "Whether your computer is plugged in",
          "Whether the file name is long",
        ],
        answer: 0,
        explain: "The Console names the real problem most of the time. Start with the first error, not the last.",
      },
    ],
    recap: [
      "Playtest by watching someone else play without helping or explaining.",
      "Write down where they were confused, where they died and where they smiled.",
      "Tune with the Tweak sliders, then ask the agent to write the final numbers in.",
      "Wrap storage in try and catch, and test the downloaded file before sharing it.",
    ],
    vocab: [
      { term: "Playtest", def: "Watching someone play your game to find out what works and what confuses them." },
      { term: "Difficulty curve", def: "How hard the game gets as time goes on." },
      { term: "localStorage", def: "A small place in the browser where a page can save text between visits." },
    ],
    tryIt: "Playtest your dodge game with two different people, write three notes each and fix only the most common problem.",
  },
};
