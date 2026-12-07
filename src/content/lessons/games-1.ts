import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, trace, build, cel, lesson } from "./_helpers";

export const GAMES_1: Record<string, Lesson[]> = {
  "your-first-real-game": [
    lesson("how-games-actually-work", "How games actually work", 0, 15, [
      card(
        "A game is a loop with memory",
        [
          "Every game you have ever played, from a phone puzzle to a huge adventure, runs the same tiny cycle over and over. First it reads input: which keys are down, where the mouse is. Then it updates the world: move the player, move the enemies, check for hits, change the score. Then it draws everything to the screen. Then it does all three again, about 60 times every second.",
          "The world is stored in plain variables: a player object with an x and a y, a list of enemies, a score, a state like \"play\" or \"over\". Those variables are the game's memory. Drawing does not change the game. It only paints a picture of the variables at this moment, and the next frame paints a slightly different picture. Motion is just many slightly different pictures shown fast.",
          "This matters for working with a coding agent. When something is wrong, you can ask one question: is the problem in the input, the update or the draw? A square that does not move is an update problem. A square that moves but you cannot see it is a draw problem. A key that does nothing is an input problem. Good game debugging starts by sorting the bug into one of those three bins.",
        ],
        "think",
      ),
      card(
        "Under the hood: requestAnimationFrame",
        [
          "In a browser, the loop is driven by requestAnimationFrame. You hand it a function, and the browser calls that function right before it paints the next frame, usually once per screen refresh. Your function does its work and then asks for the next call. That is the whole engine of the blank template.",
          "One thing to know early: the template moves things a fixed amount per frame. On a 60 Hz screen that means 60 steps a second. On a 144 Hz screen the same code runs more often, so things move faster. Real games fix this with delta time, which is the number of milliseconds since the last frame, and multiply speeds by it. We will keep the simple per-frame style in these lessons, but you should know the trade-off exists.",
          "Open the blank template and find the three pieces. The keys object remembers what is held. update() changes the player. draw() paints. loop() calls them in order and schedules itself again.",
        ],
        "happy",
        [
          { label: "game.js: input", text: "const keys = {};\naddEventListener(\"keydown\", (e) => (keys[e.key] = true));\naddEventListener(\"keyup\", (e) => (keys[e.key] = false));" },
          { label: "game.js: update", text: "if (keys.ArrowLeft || keys.a) player.x -= SPEED;" },
          { label: "game.js: draw", text: "ctx.clearRect(0, 0, canvas.width, canvas.height);\nctx.fillStyle = COLOR;\nctx.fillRect(player.x, player.y, player.size, player.size);" },
          { label: "game.js: the loop", text: "function loop() {\n  update();\n  draw();\n  requestAnimationFrame(loop);\n}\nloop();" },
        ],
      ),
      sort(
        "Input, update or draw?",
        ["Input", "Update", "Draw"],
        [
          ["keys.ArrowLeft = true when the left arrow goes down", 0],
          ["player.x -= SPEED", 1],
          ["ctx.fillRect(player.x, player.y, 40, 40)", 2],
          ["Clamp the player so it cannot leave the canvas", 1],
          ["ctx.clearRect(0, 0, canvas.width, canvas.height)", 2],
          ["Remember that the mouse button was pressed", 0],
        ],
        "Input records what the player is doing, update changes the game's variables, draw paints a picture of them.",
      ),
      build(
        "Open the loop and poke it",
        "blank",
        "Open the blank template, run it, and play with the Tweak panel. Then ask the agent to explain the loop in your own file, without changing anything, and make one small change you choose.",
        [
          "Read game.js and explain, in plain words, what update(), draw() and loop() each do. Do not change any files.",
          "In update(), log player.x to the console once every 60 frames so I can watch it change. Keep the rest of the game exactly as it is.",
          "Change the player from a square to a circle. Only edit draw(). Keep the same x, y and size so movement does not change.",
        ],
        [
          "You dragged SPEED and COLOR in the Tweak panel and saw the game change without editing code",
          "The Console shows your player.x log about once per second",
          "You looked at the diff and could point at the exact lines the agent changed",
          "The circle moves exactly like the square did",
        ],
      ),
      quiz(
        "A player says the square moves twice as fast on their new gaming monitor. What is the most likely cause?",
        [
          "The loop runs once per screen refresh, and the code moves a fixed amount per frame",
          "The canvas is bigger on their screen, so the numbers are bigger",
          "The keys object stores each key twice on fast monitors",
        ],
        0,
        "requestAnimationFrame follows the screen's refresh rate. With a per-frame speed, more frames per second means more movement per second. Delta time fixes it.",
      ),
      trace(
        "An agent changes the loop and hits an error",
        [
          ["user", "In update(), log player.x to the console once every 60 frames."],
          ["think", "I need a frame counter. Let me read game.js first so I put it in the right place.", "Reading before editing is how a good agent avoids guessing."],
          ["call", "read_file(\"game.js\")"],
          ["result", "Returned 41 lines. Found update() at line 14 and no frame counter anywhere."],
          ["call", "edit_file(\"game.js\") adds: if (frame % 60 === 0) console.log(\"x:\", player.x);"],
          ["call", "run_game()"],
          ["error", "ReferenceError: frame is not defined (game.js:16)", "The agent used a variable it never created."],
          ["think", "I used frame but never declared it. I need let frame = 0 near the top and frame++ at the start of update()."],
          ["call", "edit_file(\"game.js\") adds: let frame = 0; and frame++; inside update()"],
          ["call", "run_game()"],
          ["result", "Console prints x: 380, x: 380, x: 412 once a second. No errors."],
          ["final", "Done. update() now counts frames and logs player.x once every 60 frames. I declared the frame counter after hitting a ReferenceError."],
        ],
        {
          at: 7,
          question: "The Console shows \"ReferenceError: frame is not defined\". What should the agent do next?",
          options: [
            "Delete the log line and tell the user it cannot be done",
            "Declare the missing variable and increase it in update(), then run again",
            "Rewrite the whole game from scratch",
          ],
          answer: 1,
          explain: "The error names the exact missing variable. A small fix, then run again to confirm, is the loop that makes agents reliable.",
        },
        "Watch how the agent uses the Console to find its own mistake.",
      ),
      quiz(
        "Your square does not appear at all, but the Console shows no errors. Which part of the loop do you check first?",
        [
          "Input, because the keys object might be empty",
          "Draw, because the square may be painted off screen or in the background colour",
          "Nothing. No errors means no bug",
        ],
        1,
        "No error plus no picture usually points at draw or at the numbers feeding it. Silent bugs are real: code can run perfectly and paint the wrong thing.",
      ),
      cel("Loop Reader", 35, "You can see the input, update and draw inside any game, and use that to find bugs."),
    ]),

    lesson("plan-it-with-an-agent", "Plan it with an agent", 1, 15, [
      card(
        "Plan small, then build small",
        [
          "The most common way a first game goes wrong is a first message like \"make me an awesome space game with levels, bosses, power-ups and a shop\". The agent will happily write 600 lines in one go. Then something is broken, you cannot tell which of the 40 new things caused it, and the game is worse than when you started.",
          "Game makers solve this with a plan and a minimum playable version. Start with one sentence: who you control, what they avoid or collect, and how you lose. \"You are a spaceship dodging falling rocks and you lose when one hits you\" is a complete pitch. Then list the smallest set of features that makes it playable. Everything else goes on a later list.",
          "Your agent is a good planner if you ask it to be. Ask it to read the project and write a numbered plan first, with no edits. Then say \"do step 1 only\". After each step, run the game, read the diff and either keep the change or undo the checkpoint. Small steps mean every bug has an obvious suspect: the last thing you did.",
        ],
        "think",
      ),
      card(
        "Under the hood: what makes a good step",
        [
          "A good step is small enough to describe in one sentence, can be checked by playing for ten seconds, and touches few places in the code. \"Make rocks fall faster over time\" qualifies. \"Improve the difficulty\" does not, because nobody can tell when it is done.",
          "Your prompt should name where to work and what to leave alone. The agent can list, read, create, edit and delete files, so tell it which ones matter. Mention the constants you want to keep adjustable with the Tweak panel, such as a line ending in // @tweak 1..10, so the finished game stays easy to tune.",
          "Plan mode is just a prompt. Ask for a plan, then read it like a teacher reads an outline: is step 1 playable on its own, is anything missing, is any step too big? You can edit the plan before a single line of code is written. That is far cheaper than undoing code.",
        ],
        "happy",
        [
          { label: "Planning prompt", text: "Read game.js. I want to turn this into Meteor Dodge: a ship dodges falling meteors and loses on a hit. Write a numbered plan of at most 5 small steps. Do not change any files yet." },
          { label: "One step at a time", text: "Do step 1 of the plan only. Keep PLAYER_SPEED as an @tweak constant. Stop after that so I can play it." },
          { label: "Existing code to reuse", text: "const SPAWN_EVERY = 40; // @tweak 10..90\nconst START_FALL_SPEED = 3; // @tweak 1..10" },
        ],
      ),
      compare(
        "Prompting the agent to start a game",
        [
          "Big wish",
          "Make a super fun game with levels, bosses, power-ups, a shop, and a leaderboard.",
          "I built it! I rewrote game.js (612 lines) and added 4 files. There may be a few bugs. Console: TypeError: Cannot read properties of undefined (reading 'x') at game.js:233. Let me know what you want next.",
        ],
        [
          "Plan first",
          "Read game.js. My idea: a ship dodges falling meteors and loses on a hit. Give me a numbered plan of 5 small steps. Do not edit anything yet.",
          "Plan: 1. Rename blocks to meteors and recolour them. 2. Draw the player as a triangle. 3. Make meteors speed up over time (already partly done). 4. Show a Best score. 5. Add a title screen. Step 1 is playable on its own. Want me to start with step 1?",
        ],
        "A plan you can read and edit is cheap. A pile of new code you did not ask for is expensive to review and impossible to trust.",
      ),
      makeover(
        "Rewrite this vague first message so the agent builds one small, checkable thing.",
        "make it better and more fun",
        "I made the game more fun! I changed the colours, added three enemy types, changed the controls and rewrote the scoring. Enjoy!",
        "The improved prompt names one specific change, says where to make it, says what to leave alone, and says how the learner will check it.",
        "Pick one change, such as faster rocks over time. Name game.js, say what must not change, and say what you will see when it works.",
      ),
      build(
        "Make a plan for your own twist",
        "dodge",
        "Open the dodge template and pick a theme (meteors, snowballs, falling pizzas). Ask the agent for a plan only, edit the plan if a step is too big, then do just step 1 and check it.",
        [
          "Read game.js. I want a game where you dodge falling snowballs. Write a numbered plan of at most 5 small steps and say how I can check each step by playing. Do not change files yet.",
          "Do step 1 only: change BLOCK_COLOR to white and PLAYER_COLOR to a warm orange. Keep both as @tweak color constants. Stop and tell me what you changed.",
          "Step 2 is too big. Split it into two smaller steps and show me the new plan. Still no edits.",
        ],
        [
          "The agent produced a numbered plan before it changed any code",
          "Each step in your plan can be checked by playing for ten seconds",
          "You ran the game after step 1 and read the diff",
          "You kept the checkpoint if it was good or undid it if it was not",
        ],
      ),
      sort(
        "Good first step, or too big?",
        ["Good first step", "Too big for one step"],
        [
          ["Make the blocks speed up faster as time passes", 0],
          ["Add 10 levels with different music and bosses", 1],
          ["Show the best score in the top left", 0],
          ["Make the game feel more professional", 1],
          ["Let the player also move with the A and D keys", 0],
          ["Add multiplayer and a shop", 1],
        ],
        "A good step is one sentence, touches few lines and can be checked by playing for ten seconds.",
      ),
      quiz(
        "The agent returns a 5-step plan, but step 3 says \"add enemies, levels, sound and a menu\". What do you do?",
        [
          "Approve it, since the agent knows best",
          "Ask the agent to split step 3 into smaller steps before any code is written",
          "Skip the plan and ask for everything at once",
        ],
        1,
        "Plans are cheap to change before code exists. A step that hides four features will hide four bugs too.",
      ),
      cel("Planner", 40, "You can turn an idea into small, checkable steps and keep the agent on a short leash."),
    ]),

    lesson("player-and-controls", "Player and controls", 2, 16, [
      card(
        "Held keys, not key events",
        [
          "A keyboard sends events: keydown when you press, keyup when you release. A game loop does not want events. It wants a question it can ask every frame: is the left arrow down right now? So games keep a small table of held keys. Keydown sets an entry to true, keyup sets it to false, and update() just reads the table.",
          "Movement comes from changing the player's position by a speed each frame. Speed is a number you can tune, which is why the dodge template makes it a Tweak slider. If you want to feel the difference between a slow, heavy character and a twitchy one, drag PLAYER_SPEED and play.",
          "Controls need a few guardrails. Clamp the position so the player cannot leave the screen. Support more than one key for a direction, like arrows and A or D. And think about diagonals: if you add up and down movement, moving diagonally with plain addition is about 41 percent faster than moving straight, because the diagonal is longer.",
        ],
        "think",
      ),
      card(
        "Under the hood: reading the dodge controls",
        [
          "Here is the real movement code from the dodge template. The keys object is filled by listeners. Inside update(), two if lines move the player, and Math.max with Math.min clamps it between the left wall and the right wall minus the player's width, so the whole rectangle stays visible.",
          "A subtle detail: keys[e.key] uses the character the key produces. Pressing Shift with A produces \"A\", a different entry from \"a\", and Caps Lock does the same. That is a classic \"controls stopped working\" bug. A common fix is to use e.code, which names the physical key, like \"KeyA\" or \"ArrowLeft\", or to lower-case e.key before storing it.",
          "For arrow keys and the space bar, browsers also scroll the page. The platformer template calls e.preventDefault() for those keys so the page does not jump around while you play.",
        ],
        "happy",
        [
          { label: "game.js: dodge movement", text: "if (keys.ArrowLeft || keys.a) player.x -= PLAYER_SPEED;\nif (keys.ArrowRight || keys.d) player.x += PLAYER_SPEED;\nplayer.x = Math.max(0, Math.min(canvas.width - player.w, player.x));" },
          { label: "Diagonal fix", text: "let dx = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0);\nlet dy = (keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0);\nconst len = Math.hypot(dx, dy) || 1;\nplayer.x += (dx / len) * PLAYER_SPEED;\nplayer.y += (dy / len) * PLAYER_SPEED;" },
          { label: "Case-proof keys", text: "addEventListener(\"keydown\", (e) => (keys[e.key.toLowerCase()] = true));" },
        ],
      ),
      build(
        "Give the player more room to move",
        "dodge",
        "In the dodge template the player only moves left and right. Ask the agent to let the player also move up and down inside the bottom part of the screen, without going faster on diagonals.",
        [
          "In game.js, let the player move up and down as well as left and right using the arrow keys and WASD. Keep the player inside the bottom 150 pixels of the canvas. Keep PLAYER_SPEED as an @tweak constant. Only edit update() and the keys handling.",
          "Make diagonal movement the same speed as straight movement by normalising the direction. Explain the change in two sentences.",
          "Make the controls work even when Caps Lock is on or Shift is held. Show me the diff first.",
        ],
        [
          "The player moves in all four directions but stays near the bottom",
          "Moving diagonally does not feel faster than moving straight",
          "Holding Shift or Caps Lock does not break the controls",
          "You read the diff and saw that only update() and the key handlers changed",
          "PLAYER_SPEED still shows up as a slider in the Tweak panel",
        ],
      ),
      quiz(
        "A player at (0, 0) moves 6 pixels right and 6 pixels down in one frame with plain addition. About how far did they travel?",
        [
          "6 pixels, since speed is 6",
          "About 8.5 pixels, which is faster than moving in one direction",
          "12 pixels, since both numbers are added",
        ],
        1,
        "The diagonal of a 6 by 6 square is about 8.5 (6 times 1.414). Normalising the direction keeps speed equal in every direction.",
      ),
      quiz(
        "Why does the template keep a keys object instead of moving the player inside the keydown handler?",
        [
          "Held keys repeat unevenly, and the loop needs to ask \"is it down now?\" every frame for smooth movement",
          "keydown handlers cannot change variables",
          "It saves memory on small screens",
        ],
        0,
        "Key repeat has a pause and an uneven rhythm. A held-key table gives smooth, predictable motion tied to your game loop.",
      ),
      trace(
        "An agent adds vertical movement and the player vanishes",
        [
          ["user", "Let the player move up and down too, but keep them in the bottom 150 pixels."],
          ["call", "read_file(\"game.js\")"],
          ["result", "update() moves only player.x and clamps x. player.y is fixed at 400."],
          ["call", "edit_file(\"game.js\") adds: if (keys.ArrowUp) player.y -= PLAYER_SPEED; if (keys.ArrowDown) player.y += PLAYER_SPEED; player.y = Math.max(canvas.height - 150, Math.min(canvas.height - player.h, player.y));"],
          ["call", "run_game()"],
          ["result", "The game runs. Console: no errors. Player is not visible after pressing ArrowUp."],
          ["think", "No error, but the player disappears. The clamp may be wrong. Let me log the numbers."],
          ["call", "edit_file(\"game.js\") adds: console.log(\"y\", player.y);"],
          ["call", "run_game()"],
          ["result", "Console: y 450, y 450, y NaN. The y value became NaN."],
          ["think", "NaN means a number turned into not-a-number. In reset() I never gave player.y a value after my earlier edit, so it is undefined plus a number."],
          ["call", "edit_file(\"game.js\") fixes reset(): player = { x: 380, y: 400, w: 40, h: 20 };"],
          ["final", "Fixed. reset() had lost player.y, so y became NaN and the player was drawn nowhere. I restored it and removed the debug log."],
        ],
        {
          at: 6,
          question: "The game runs with no errors but the player is invisible. What is the most useful next move?",
          options: [
            "Log the player's numbers to the Console and see what they are",
            "Assume the browser is broken and refresh forever",
            "Delete the draw function",
          ],
          answer: 0,
          explain: "A silent bug is found by looking at the real values. console.log turns a mystery into a number you can read, and NaN is a big clue.",
        },
        "Not every bug shows a red error. Watch how the agent finds a silent one.",
      ),
      compare(
        "Asking for controls",
        [
          "Fuzzy",
          "Make the controls better.",
          "I improved the controls! The player now moves faster and I rebound a few keys. Let me know how it feels.",
        ],
        [
          "Exact",
          "In update() in game.js, add W and S for up and down, clamp the player to the bottom 150 pixels, and normalise diagonals. Do not change spawn or collision code.",
          "Done. I changed update() only: added up/down movement, a clamp on player.y between 300 and 430, and diagonal normalisation. I did not touch spawn or collision code. Console is clean.",
        ],
        "Name the function, the keys, the limits and what must not change. Exact prompts get small, reviewable diffs.",
      ),
      cel("Control Freak", 40, "You can build controls that feel fair, handle edge cases and survive Shift and Caps Lock."),
    ]),

    lesson("collisions-score-and-game-over", "Collisions, score and game over", 3, 17, [
      card(
        "Hitting things: rectangles and states",
        [
          "Most 2D games use boxes to decide whether things touch. This is called AABB collision, short for axis-aligned bounding box. Two boxes overlap only if they overlap on the x axis and on the y axis at the same time. If there is a gap on either axis, they do not touch. It is cheap, fast and good enough for a huge number of games.",
          "A game also needs a state: a variable that says what mode the game is in. The dodge template uses \"play\" and \"over\". Update does nothing in the \"over\" state except wait for a restart. This is a tiny state machine. Add \"title\" and \"paused\" later and the same idea scales.",
          "Score, best score and game over are the feedback loop that makes people want another try. The score tells players how they are doing, game over gives the ending a clear moment, and restart should be fast. Dodge restarts with Space, Enter or a click, because waiting is boring.",
        ],
        "think",
      ),
      card(
        "Under the hood: the real hits() function",
        [
          "This is the collision function from the dodge template, word for word. Read it as four questions: is a's left edge before b's right edge, is a's right edge after b's left edge, and the same for top and bottom. All four must be true.",
          "Because it uses less-than and greater-than, two boxes that only touch edges do not count as a hit. That matters when you debug. If you test with a at x=0, width 10 and b at x=10, width 10, the function returns false.",
          "Collision boxes do not have to match what you draw. Many games use a slightly smaller box for the player so near misses feel fair rather than cheated. When you ask the agent to add something that can be hit, tell it which array to put the new things in and to reuse hits().",
        ],
        "happy",
        [
          { label: "game.js: collision", text: "function hits(a, b) {\n  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;\n}" },
          { label: "game.js: the state change", text: "if (blocks.some((b) => hits(player, b))) {\n  state = \"over\";\n  best = Math.max(best, score);\n  console.log(\"Game over. Score:\", score);\n}" },
          { label: "game.js: restart", text: "function reset() {\n  player = { x: 380, y: 400, w: 40, h: 20 };\n  blocks = [];\n  frame = 0;\n  score = 0;\n  state = \"play\";\n}" },
        ],
      ),
      quiz(
        "Box a is at x=0, y=0 with w=10 and h=10. Box b is at x=10, y=0 with w=10 and h=10. What does hits(a, b) return?",
        [
          "true, because they touch",
          "false, because a.x + a.w > b.x is 10 > 10, which is false",
          "It throws an error",
        ],
        1,
        "The test uses a strict greater-than, so boxes that only share an edge do not count as overlapping. That is why edge cases are worth testing by hand.",
      ),
      build(
        "Add coins that raise the score",
        "dodge",
        "Add yellow coins that fall from the sky. Touching a coin adds 25 to the score and removes the coin. Touching a block still ends the game.",
        [
          "In game.js, add a coins array that works like blocks: coins spawn every 120 frames, fall slowly, and are removed when they leave the screen. Draw them in gold. When the player touches one, add 25 to a bonus variable and remove the coin. Reuse hits().",
          "Make score equal floor(frame / 6) plus the bonus, and show it as before. Reset coins and bonus in reset(). Do not change how blocks work.",
          "Add a COIN_VALUE constant with // @tweak 5..100 so I can change how much a coin is worth.",
        ],
        [
          "Coins appear and fall at a different pace from the blocks",
          "Touching a coin adds to the score and the coin disappears",
          "Touching a block still ends the game and Space restarts it",
          "After restarting, no old coins or bonus are left over",
          "The Console shows no errors after several rounds",
        ],
      ),
      sort(
        "Where does this belong?",
        ["Update", "Draw", "Reset"],
        [
          ["Move every coin down by its speed", 0],
          ["Paint each coin as a gold rectangle", 1],
          ["Set bonus back to 0", 2],
          ["Check hits(player, coin)", 0],
          ["Print \"Game over\" and the score text on the canvas", 1],
          ["Empty the coins array before a new round", 2],
        ],
        "Update decides what happens, draw only paints it, reset puts every variable back at the start of a round.",
      ),
      trace(
        "An agent adds coins and the game breaks",
        [
          ["user", "Add coins that fall like the blocks. Touching one adds 25 to the score."],
          ["call", "read_file(\"game.js\")"],
          ["result", "Found blocks, spawn code in update(), draw code in draw(), reset() clears blocks."],
          ["call", "edit_file(\"game.js\") adds coin spawn, movement, collision and drawing code that uses a coins array"],
          ["call", "run_game()"],
          ["error", "ReferenceError: coins is not defined (game.js:41)", "The array was used but never declared."],
          ["think", "I used coins in update() and draw(), but I only declared blocks in the let line. I need coins there and an empty array in reset()."],
          ["call", "edit_file(\"game.js\") changes: let player, blocks, coins, frame, score, best = 0, state; and in reset(): coins = [];"],
          ["call", "run_game()"],
          ["result", "Game runs. Coins fall. Score jumps by 25 when one is touched. After game over and restart, coins are cleared."],
          ["final", "Coins work. The first run failed because the coins array was never declared, so I added it to the variable list and to reset()."],
        ],
        {
          at: 6,
          question: "After this error, where must the agent make the fix?",
          options: [
            "In the CSS file, because the font is wrong",
            "In the variable declaration, and also in reset() so each round starts clean",
            "Only in draw(), because that is where the error happened",
          ],
          answer: 1,
          explain: "The array has to exist before it is used, and reset() has to empty it. Forgetting reset() is how old coins would stay on screen in round two.",
        },
        "Notice that the fix touches two places, not one.",
      ),
      build(
        "Make hits feel fair with a smaller hitbox",
        "dodge",
        "Your game now ends on every touch. Make near misses feel fair by testing the player against a slightly smaller box, then add lives so one mistake is not the end.",
        [
          "Add a PLAYER_HITBOX_SHRINK constant = 4 // @tweak 0..10. In the collision check, use a box that is that many pixels smaller on every side than the drawn player. Keep drawing the full player.",
          "Give the player 3 lives. Touching a block removes the block and one life and gives the player 60 frames of invincibility where the player blinks. At 0 lives, state becomes \"over\".",
          "Show lives in the top right. Reset lives in reset(). Show me the diff before you run it.",
        ],
        [
          "Near misses on the edge of a block no longer kill you",
          "You can lose three times before game over",
          "The player blinks after a hit and cannot be hit again for about a second",
          "Lives go back to 3 after a restart",
        ],
      ),
      cel("Collision Coder", 45, "You can explain AABB collisions, game states and what a fair hit looks like."),
    ]),

    lesson("juice-feel-sound-and-polish", "Juice: feel, sound and polish", 4, 16, [
      card(
        "Juice is feedback",
        [
          "Two games can have the same rules and feel completely different. The difference is called juice: the small bursts of feedback that tell the player their actions matter. A tiny screen shake when you get hit. Sparks when you collect a coin. A short beep. A score number that pops bigger for a moment. None of it changes the rules. All of it changes how the game feels.",
          "Juice works because it makes cause and effect obvious. Without it, a block hits the player and the game just stops. With it, the screen jolts, bits fly, a low sound plays and then the \"Game over\" appears. The player feels the hit, so the loss feels fair and not mysterious.",
          "Good juice is small, short and optional. Players can be sensitive to flashing lights, shaking and loud sounds, so keep shake brief, avoid rapid flashing, keep volume modest and give players a way to turn effects off.",
        ],
        "cheer",
      ),
      card(
        "Under the hood: shake, particles and a beep",
        [
          "Screen shake is a number that decays. On a hit, set shake to something like 12. Each frame, translate the whole canvas by a random amount up to shake, then multiply shake by 0.9 so it fades. Particles are tiny objects with a position, a velocity and a life counter, exactly like the sparks in the shooter template.",
          "Sound can come from the Web Audio API with no files at all. You create an oscillator, which makes a tone, connect it through a gain node to control volume, and stop it after a short time. Browsers only let audio start after the player has interacted with the page, so create the AudioContext on the first key press or click.",
          "Ask the agent to put each effect in its own small function. That keeps update() readable and makes each effect easy to turn off.",
        ],
        "happy",
        [
          { label: "Screen shake", text: "let shake = 0; // set to 12 on a hit\n// in draw(), first line after clearRect:\nctx.save();\nctx.translate((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake);\n// ...draw the world...\nctx.restore();\nshake *= 0.9;" },
          { label: "A beep with Web Audio", text: "let audio;\nfunction beep(freq, ms) {\n  audio = audio || new AudioContext();\n  const osc = audio.createOscillator();\n  const gain = audio.createGain();\n  gain.gain.value = 0.08;\n  osc.frequency.value = freq;\n  osc.connect(gain);\n  gain.connect(audio.destination);\n  osc.start();\n  osc.stop(audio.currentTime + ms / 1000);\n}" },
          { label: "Spark particles", text: "function boom(x, y, color) {\n  for (let i = 0; i < 14; i++)\n    particles.push({ x, y, vx: (Math.random() - 0.5) * 6, vy: (Math.random() - 0.5) * 6, life: 30, color });\n}" },
        ],
      ),
      build(
        "Add juice, one effect at a time",
        "dodge",
        "Add a hit effect to your dodge game: sparks, a brief screen shake and a low beep when the player is hit. Do them one at a time and play after each.",
        [
          "Add a particles array and a boom(x, y, color) function like the one in the shooter template. Call it at the player's position when the game ends. Update and draw particles with a life counter that fades them out. Reset particles in reset().",
          "Add a screen shake: a shake variable set to 12 on a hit, applied with ctx.translate in draw() and multiplied by 0.9 each frame. Wrap the world drawing in ctx.save() and ctx.restore().",
          "Add a beep(freq, ms) function using the Web Audio API with a quiet gain of 0.08. Create the AudioContext on first use. Play a low beep on game over and a high short beep for a coin. Add a const SOUND = true constant so I can turn sound off.",
        ],
        [
          "Sparks fly from the player on a hit and fade away",
          "The screen shakes for about half a second and then settles",
          "You hear a beep only after you have pressed a key or clicked",
          "Setting SOUND to false makes the game silent",
          "The Console shows no errors, and the game still restarts cleanly",
        ],
      ),
      compare(
        "Asking for polish",
        [
          "Vague",
          "Make it feel juicy and awesome.",
          "I added lots of effects! The screen flashes, shakes constantly, and there are loud sounds on every action. Hope you like it!",
        ],
        [
          "Specific",
          "On game over only: spawn 14 spark particles, shake the screen with strength 12 decaying by 0.9 per frame, and play one low 150 ms beep at volume 0.08. Add a SOUND constant. Do not add flashing.",
          "Added on game over only: 14 particles in boom(), a shake that fades in about 30 frames, and one beep at gain 0.08. SOUND = true controls audio. No flashing. I did not change gameplay.",
        ],
        "Say which moment gets the effect, how strong it is and how long it lasts. Mention comfort limits like no flashing and low volume.",
      ),
      quiz(
        "Your beep works when you press a key, but plays nothing on the very first frame of the page. Why?",
        [
          "Browsers usually block audio until the player has interacted with the page",
          "The oscillator needs a file to play",
          "Web Audio only works on game over",
        ],
        0,
        "Autoplay rules stop pages from making sound before a click or key press. Creating the AudioContext on the first interaction is the standard fix.",
      ),
      makeover(
        "Rewrite this request so the agent adds effects that are comfortable and easy to control.",
        "add cool effects everywhere",
        "I added flashes, constant screen shake and a loud sound on every frame. It is intense!",
        "The improved prompt names which events get an effect, gives sizes or durations, asks for low volume and no flashing, and asks for a constant or toggle to turn effects off.",
        "Pick one or two events like game over or coin pickup. Give numbers for shake and volume, and ask for a switch.",
      ),
      quiz(
        "Which juice choice is the best for players?",
        [
          "A brief shake and spark burst on a hit, with a way to turn effects off",
          "Strobing flashes on every coin so it is exciting",
          "Maximum volume so everyone hears it",
        ],
        0,
        "Juice supports the player. It should be short, readable and comfortable, with a switch for players who are sensitive to motion, flashing or noise.",
      ),
      cel("Juice Maker", 45, "You can make a game feel good with small effects, and keep them comfortable."),
    ]),

    lesson("playtest-and-ship", "Playtest and ship", 5, 17, [
      card(
        "Watch someone else play",
        [
          "You know your game too well. You know where the blocks come from, which key does what and how long the first round takes. A new player does not. Playtesting means handing the game to someone else, saying nothing and watching. Do not explain, do not point, do not apologise. Whatever confuses them is the lesson.",
          "Take notes on three things: where they got confused, where they died, and where they smiled. If everyone dies at five seconds, the start is too hard. If nobody dies for two minutes, it is too easy. If they never find the restart key, add a message. Fix the biggest problem first, then test again.",
          "Tuning is where the Tweak panel shines. Dragging START_FALL_SPEED and SPAWN_EVERY while you play lets you find a difficulty that feels fair. Then you ask the agent to change the default values to the ones you chose.",
        ],
        "think",
      ),
      card(
        "Under the hood: saving and exporting",
        [
          "To remember a best score between visits, browsers offer localStorage, a small key-value store. It stores strings, so numbers need Number(). In some contexts, such as sandboxed preview frames or private browsing, access can throw an error, so wrap it in try and catch and fall back to zero.",
          "When you press Download, Game Studio exports your game as a single HTML file with the code inside. You can send it to a friend or host it anywhere that serves web pages. Open the downloaded file in a fresh browser tab before sharing it, and check the Console for errors, because a game that worked in the studio can still break if it relied on something that is not in the file.",
          "Before you ship, run a short checklist. Does it start by itself? Do the instructions appear on screen? Does restart work five times in a row? Is the Console empty? Can you undo to your last good checkpoint if the final change goes wrong?",
        ],
        "happy",
        [
          { label: "Load and save a best score", text: "function loadBest() {\n  try { return Number(localStorage.getItem(\"dodge-best\")) || 0; } catch (e) { return 0; }\n}\nfunction saveBest(n) {\n  try { localStorage.setItem(\"dodge-best\", String(n)); } catch (e) {}\n}" },
          { label: "Difficulty ramp already in dodge", text: "const every = Math.max(8, SPAWN_EVERY - Math.floor(frame / 300));\n// each block falls at: vy: START_FALL_SPEED + frame / 900 + Math.random()" },
          { label: "Playtest note", text: "Maya died at 6 seconds three times. Cause: first block spawns right above her. Fix: no spawn within 100px of the player for the first 2 seconds." },
        ],
      ),
      sort(
        "What does the playtest note tell you?",
        ["Too hard", "Too easy", "Unclear"],
        [
          ["Everyone loses within 5 seconds", 0],
          ["Players say \"what do I press?\" and wait", 2],
          ["Nobody has lost after two minutes", 1],
          ["Players restart three times but never find the Space key", 2],
          ["Blocks arrive faster than anyone can move", 0],
          ["Players start to look at their phone", 1],
        ],
        "Notes become fixes: too hard means slow the start, too easy means ramp faster, unclear means add on-screen instructions.",
      ),
      build(
        "Save the best score and tune the start",
        "dodge",
        "Save your best score so it survives a reload, and use the Tweak sliders to tune the first ten seconds. Then ask the agent to write your tuned numbers in as the new defaults.",
        [
          "Save the best score to localStorage under the key \"dodge-best\". Load it when the game starts. Wrap both calls in try and catch so the game still runs if storage is blocked. Do not change anything else.",
          "Add a short instruction line on the game over screen and at the start: \"Arrows or A/D to move. Space to restart.\" Draw it with ctx.fillText in the same style as the score.",
          "I tuned the sliders to PLAYER_SPEED 7, START_FALL_SPEED 2 and SPAWN_EVERY 50. Set those as the defaults and keep the @tweak comments.",
        ],
        [
          "Your best score is still there after you press Run again",
          "The game still works when storage is not available (the agent used try and catch)",
          "Instructions are visible without anyone telling the player",
          "The new default values match what you chose in the sliders",
          "You pressed Download and opened the file in a new tab",
        ],
      ),
      trace(
        "An agent saves the best score and the game crashes",
        [
          ["user", "Save the best score to localStorage and load it when the game starts."],
          ["call", "read_file(\"game.js\")"],
          ["result", "best starts at 0 and is updated in update() when the game ends."],
          ["call", "edit_file(\"game.js\") adds: let best = Number(localStorage.getItem(\"dodge-best\")) || 0; and localStorage.setItem(\"dodge-best\", best) when best changes."],
          ["call", "run_game()"],
          ["error", "SecurityError: Failed to read the 'localStorage' property from 'Window': Access is denied for this document. (game.js:12)", "In a sandboxed frame, storage can be blocked."],
          ["think", "Storage can be blocked here. The game must not crash because of it. I should wrap reads and writes in try and catch and fall back to 0."],
          ["call", "edit_file(\"game.js\") adds loadBest() and saveBest() with try and catch, and uses them in place of direct calls."],
          ["call", "run_game()"],
          ["result", "Game runs. Best score shows 0 and updates during play. No errors."],
          ["final", "Best score works. Storage reads and writes are wrapped in try and catch, so the game keeps running even where saving is blocked."],
        ],
        {
          at: 6,
          question: "Storage is blocked in this environment. What is the best design?",
          options: [
            "Let the game crash so the player knows something is wrong",
            "Keep the game working and just skip saving, using try and catch",
            "Remove the best score completely",
          ],
          answer: 1,
          explain: "A nice-to-have feature should never be able to break the core game. Wrap it, fall back, and keep playing.",
        },
        "Notice that the fix is about making a feature fail safely.",
      ),
      quiz(
        "You downloaded your game and opened it from your computer. The game does not move. What is the best first step?",
        [
          "Check the Console in the browser for errors and compare with the studio",
          "Throw it away and start over",
          "Rewrite every file with a new prompt",
        ],
        0,
        "The Console is your first evidence. Many export problems are one small error, like a missing file or a variable the studio supplied.",
      ),
      build(
        "Ship it",
        "dodge",
        "Do a final check and export. Ask the agent to review your game against a ship checklist, fix only what is broken, then download it and test the file.",
        [
          "Review game.js against this checklist and list problems only, with no edits: starts without errors, instructions on screen, restart works, best score saved safely, no console errors after 5 rounds.",
          "Fix only the problems you listed, one at a time. After each, run the game and tell me the console output.",
          "Add a title line to index.html so the browser tab says the name of my game. Do not change game.js.",
        ],
        [
          "The agent listed problems before editing anything",
          "You tested five rounds in a row with a clean Console",
          "You used Undo for any change that made things worse",
          "You downloaded the game and played it from the downloaded file",
          "You shared it with someone and watched them play without helping",
        ],
      ),
      cel("Game Shipper", 50, "You planned, built, polished, playtested and shipped a real game with an agent."),
    ]),
  ],
};
