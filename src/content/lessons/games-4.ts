import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, trace, build, cel, lesson } from "./_helpers";

export const GAMES_4: Record<string, Lesson[]> = {
  "game-studio-jr": [
    lesson("describe-it-build-it", "Describe it, build it", 0, 14, [
      card(
        "You are the game director",
        [
          "In Game Studio you do not have to type every line of code. You work with a coding agent. You say what you want. The agent writes the code.",
          "Think of a movie. The director says, 'Make the hero run faster.' The crew does the work. You are the director. The agent is your crew.",
          "But a director has to be clear. 'Make it better' is hard to follow. 'Make the red blocks fall slower' is easy. The more exact you are, the better your game turns out.",
          "A game is just files. The agent can open them, change them, and run the game to see if it works. You watch it all happen.",
        ],
        "happy",
      ),
      card(
        "What the agent actually does",
        [
          "When you send a message, the agent can look at your files, read the code, change it, and press Run. If something breaks, it reads the Console, which is the place where errors show up, and tries a fix.",
          "Every change shows up as a diff. A diff is a before-and-after picture of the code. Red lines are removed. Green lines are added. You read the diff before you keep a change.",
          "Every time the agent finishes a turn, Studio saves a checkpoint. If you do not like what happened, you can undo it. So it is safe to try things.",
          "Our first game is Dodge. Blocks fall. You slide left and right to stay alive. All of the game lives in a file called game.js.",
        ],
        "think",
        [
          { label: "You say", text: "Make the falling blocks blue instead of red." },
          { label: "game.js (before)", text: `const BLOCK_COLOR = "#f56565"; // @tweak color` },
          { label: "game.js (after)", text: `const BLOCK_COLOR = "#4299e1"; // @tweak color` },
        ],
      ),
      quiz(
        "What is a diff?",
        ["A before-and-after view of what the agent changed in your code", "A bug that stops the game from running", "A button that makes the game harder"],
        0,
        "A diff shows the lines that were removed and added. Reading it helps you know what the agent did.",
      ),
      compare(
        "Two ways to ask",
        ["Vague", "Make my game cooler.", "Okay! I made some changes. I changed colors, speeds, and added some stuff. Hope you like it! (You now have to hunt for what changed.)"],
        ["Exact", "In game.js, make the player bigger: change w from 40 to 60 and h from 20 to 30. Tell me which line you changed.", "Done. In reset(), player is now { x: 380, y: 400, w: 60, h: 30 }. I ran the game and the Console has no errors."],
        "Exact asks get small, checkable changes. Vague asks get surprises.",
      ),
      makeover(
        "Rewrite this message so the agent knows exactly what to do.",
        "Make the game funner.",
        "Sure! I added lots of new things. (It changed twelve things at once and now the game is hard to understand.)",
        "A good rewrite names ONE change to make, such as a specific thing to add or change (a color, a size, a speed, a message on screen) instead of 'funner'.",
        "Pick one thing you can see. For example: 'When you game over, show the words Try again in yellow.'",
      ),
      build(
        "Meet Dodge and make your first change",
        "dodge",
        "Open the Dodge template, press Run, and play it for a minute. Then ask the agent to explain game.js in simple words and make ONE change you can see right away.",
        [
          "Explain game.js to me like I am 11. Do not change anything yet. Just tell me what each big part does.",
          "Change the player color to purple. Only change that one thing, and show me the diff.",
          "Make the player a little wider so it is easier to move around. Tell me which numbers you changed.",
        ],
        [
          "You pressed Run and played the game",
          "You read the diff before keeping the change",
          "The change you asked for really shows up in the game",
          "You asked for only one change at a time",
        ],
      ),
      cel("Game Director", 30, "You told an agent exactly what to build. That is the main skill of this whole course."),
    ]),

    lesson("make-it-move", "Make it move", 1, 15, [
      card(
        "The game loop: a flipbook that runs fast",
        [
          "A game is like a flipbook. Each page is a picture. Flip fast enough and the picture seems to move. Your game flips about 60 pages every second.",
          "Every page has three jobs. First, check the keys. Second, update the world: move the player, drop the blocks. Third, draw everything on the canvas. Then it starts over. That repeat is called the game loop.",
          "In the code, the loop is a function that calls itself again for the next frame. A frame is one page of the flipbook.",
          "Moving something is just changing its numbers. To move right, add to x. To move down, add to y. The computer redraws it in the new spot, and it looks like it slid.",
        ],
        "think",
      ),
      card(
        "Keys and numbers in Dodge",
        [
          "The game keeps a list called keys. When you press a key, it is marked true. When you let go, it is marked false.",
          "Each frame, update() looks at the list. If Left Arrow is true, it makes player.x smaller by PLAYER_SPEED. Smaller x means further left. The top-left corner of the canvas is x = 0, y = 0.",
          "A second line stops the player from leaving the screen. Math.max and Math.min squeeze x between the left wall and the right wall.",
          "Drawing is separate. draw() clears the canvas and paints the player and blocks again at their new numbers.",
        ],
        "happy",
        [
          { label: "game.js: read keys", text: "if (keys.ArrowLeft || keys.a) player.x -= PLAYER_SPEED;" },
          { label: "game.js: stay on screen", text: "player.x = Math.max(0, Math.min(canvas.width - player.w, player.x));" },
          { label: "game.js: the loop", text: "function loop() {\n  update();\n  draw();\n  requestAnimationFrame(loop);\n}" },
        ],
      ),
      sort(
        "Update or draw?",
        ["update() moves things", "draw() paints things"],
        [
          ["player.x -= PLAYER_SPEED", 0],
          ["ctx.fillRect(player.x, player.y, player.w, player.h)", 1],
          ["b.y += b.vy (a block falls)", 0],
          ["ctx.fillText('Score ' + score, 16, 32)", 1],
          ["frame++", 0],
        ],
        "update() changes numbers. draw() looks at the numbers and paints them.",
      ),
      quiz(
        "In the game, what does a BIGGER player.x do?",
        ["It moves the player to the right", "It moves the player to the left", "It makes the player grow"],
        0,
        "x counts from the left edge. Bigger x means further right. The player's size is w and h.",
      ),
      trace(
        "The agent adds Up and Down moves and fixes its own typo",
        [
          ["user", "In Dodge, let the player also move up and down with the arrow keys. Keep it on the screen."],
          ["call", "read_file(game.js)", "First the agent reads the real code. It does not guess."],
          ["think", "update() already moves player.x. I will add two lines for player.y, and clamp y between 0 and canvas.height minus the player's height."],
          ["call", "edit_file(game.js): add 'if (keys.ArrowUp || keys.w) player.y -= PLAYER_SPED;'", "Oops. The name is spelled wrong: PLAYER_SPED."],
          ["call", "run_game()"],
          ["error", "Console: ReferenceError: PLAYER_SPED is not defined (game.js)", "The Console names the exact word that does not exist."],
          ["think", "The constant is PLAYER_SPEED. I made a typo. Fix the spelling."],
          ["call", "edit_file(game.js): PLAYER_SPED -> PLAYER_SPEED"],
          ["call", "run_game()"],
          ["result", "Console is clean. No errors."],
          ["final", "Up and Down now work and the player stays on the screen. I fixed a typo I made, PLAYER_SPED, after the Console showed the error."],
        ],
        {
          at: 7,
          question: "The Console says 'PLAYER_SPED is not defined'. What should the agent do?",
          options: ["Delete the whole game and start over", "Look at the word the error names and fix the spelling", "Make the player faster"],
          answer: 1,
          explain: "Errors tell you what and where. 'Not defined' usually means a name is spelled wrong or was never created.",
        },
        "Watch an agent catch its own mistake using the Console.",
      ),
      build(
        "Move the player in more ways",
        "dodge",
        "Make the player move up and down as well as left and right, but never leave the screen. Then ask the agent to explain the new lines.",
        [
          "In update(), add Up and Down movement using player.y and PLAYER_SPEED. Also keep player.y between 0 and canvas.height minus player.h.",
          "Now explain the two new lines you added, in simple words.",
          "Run the game and tell me if the Console shows any errors.",
        ],
        [
          "Arrow Up and Arrow Down move the player",
          "The player cannot leave the top or bottom of the canvas",
          "The Console has no red errors after you press Run",
          "You read the diff and can say which lines are new",
        ],
      ),
      cel("Loop Master", 35, "You know the three jobs in every frame: input, update, draw. Everything that moves in a game uses them."),
    ]),

    lesson("add-a-score", "Add a score", 2, 16, [
      card(
        "Variables: boxes that remember",
        [
          "A game has to remember things. How many points do you have? Are you alive? A variable is a labeled box that stores one thing. The label is the name, like score. The thing inside can change.",
          "In Dodge, score goes up every frame, so you score points by surviving. best remembers your highest score until you close the page.",
          "Also, the game has a state, which is just a word that says what mode we are in. The word 'play' means you are playing. The word 'over' means you crashed. The code checks the state to decide what to do.",
          "Game over happens when the player touches a block. The computer needs a way to ask: do these two rectangles touch?",
        ],
        "think",
      ),
      card(
        "Do two boxes touch?",
        [
          "Dodge uses a function called hits(). It checks four things. If the player is not completely left of the block, not completely right of it, not completely above it, and not completely below it, then they must overlap. This idea is called AABB. It is a fancy name for boxes with straight sides.",
          "When hits() is true for any block, the game sets state to 'over', saves your best score, and prints a message in the Console.",
          "Careful: in Dodge, score is set again every frame from the frame count. If you add bonus points straight to score, the next frame wipes them out! Good fix: keep a second variable, like bonus, and add it in.",
        ],
        "think",
        [
          { label: "game.js: touching?", text: "function hits(a, b) {\n  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;\n}" },
          { label: "game.js: score from time", text: "score = Math.floor(frame / 6);" },
          { label: "A bonus that sticks", text: "score = Math.floor(frame / 6) + bonus;" },
        ],
      ),
      quiz(
        "Dodge sets score = Math.floor(frame / 6) every frame. You make coins that do score += 10. What goes wrong?",
        ["The coin points vanish on the next frame because score is recalculated", "The game becomes too easy to read", "The player gets bigger"],
        0,
        "Each frame, score is overwritten from frame. Store coin points in a separate bonus variable and add it in.",
      ),
      trace(
        "Coins that give points, and a bug the agent finds by playing",
        [
          ["user", "Add gold coins that fall. When the player touches one, the coin disappears and I get 10 bonus points."],
          ["call", "read_file(game.js)"],
          ["think", "Coins can work like blocks, but when the player touches one it is removed and points are added. score is recomputed every frame, so I need a bonus variable."],
          ["call", "edit_file(game.js): add coins list, spawn every 120 frames, and 'score += 10' when hits(player, coin)", "This first version adds the points straight to score."],
          ["call", "run_game()"],
          ["result", "Console (from a console.log the agent added): score 10 ... then score 9 on the next frame. The score jumps up and falls straight back.", "console.log lets the agent see numbers it cannot see on screen."],
          ["think", "update() sets score = Math.floor(frame / 6) every frame. My 10 points are erased. I need a bonus variable that is added after."],
          ["call", "edit_file(game.js): add 'bonus' (reset to 0), 'bonus += 10' on a catch, and 'score = Math.floor(frame / 6) + bonus'"],
          ["call", "run_game()"],
          ["result", "Score now jumps by 10 and stays. Console is clean."],
          ["final", "Gold coins fall and give +10 that stays. The bug was that score was recalculated each frame, so I added a bonus variable."],
        ],
        {
          at: 6,
          question: "The score jumps by 10 and then falls back. What is the best guess?",
          options: ["The coin is too fast", "Something sets score again each frame and erases the bonus", "The Run button is broken"],
          answer: 1,
          explain: "A number that changes and then snaps back usually means another line overwrites it every frame.",
        },
      ),
      makeover(
        "Rewrite this so the agent adds the score in the right place.",
        "Add a score thing.",
        "Okay, I added a score. (Dodge already has a score, so now there are two scores on the screen.)",
        "A good rewrite says where the score should show (like the top right), what it should look like or count, and mentions reading game.js first because a score already exists.",
        "Start with: 'Read game.js first.' Then say what you want to change about the score you already have.",
      ),
      build(
        "Gold coins and bonus points",
        "dodge",
        "Add gold coins that fall from the top. If the player touches one, it disappears and you get 10 bonus points that stay in your score.",
        [
          "Read game.js. Then add gold coins that fall like blocks, but gold and a bit smaller. Use the hits() function to catch them. Add 10 to a new variable called bonus, and use bonus in the score.",
          "Make sure bonus goes back to 0 in reset(), so a new game starts fresh.",
          "Show the score as 'Score 120' in the top left, which is where it is now. Run the game and check the Console.",
        ],
        [
          "Gold coins fall and disappear when you touch them",
          "Your score goes up by 10 for each coin and does not go back down",
          "A new game after Game Over starts with the bonus at 0",
          "Touching a coin does NOT end the game",
          "The Console has no errors",
        ],
      ),
      cel("Score Keeper", 40, "You added coins with real collision code and found out why a score can snap back. That is real debugging."),
    ]),

    lesson("make-it-yours-with-sliders", "Make it yours with sliders", 3, 14, [
      card(
        "Knobs on your code",
        [
          "Look at the top of game.js. You will see lines like const PLAYER_SPEED = 6; // @tweak 2..14. The part after the // is a comment. The computer ignores it. But Game Studio reads it.",
          "Because of that @tweak comment, Studio makes a slider in the Tweak panel. Drag it, and the number in your code changes. It works a bit like Scratch, but it is real code underneath.",
          "A line that ends with // @tweak color makes a color picker. Pick a new color for the blocks and BLOCK_COLOR changes.",
          "Game designers do this all the time. They change a number, play, change again, and play again until it feels right. This is called tuning.",
        ],
        "happy",
      ),
      card(
        "Which number does what?",
        [
          "PLAYER_SPEED: how many pixels you move per frame. A bigger number means a faster player, but also harder to stop in the right place.",
          "START_FALL_SPEED: how fast the blocks fall at the start. SPAWN_EVERY: how many frames to wait between new blocks, so a SMALLER number means MORE blocks. That one surprises people!",
          "Making a game too easy is boring. Making it too hard is annoying. Good games sit in the middle. The way to find the middle is to play it and try a number again.",
          "You can ask the agent to create a new knob too. Just tell it the name and the range, and ask it to put the @tweak comment on the line.",
        ],
        "think",
        [
          { label: "game.js: top of the file", text: `const PLAYER_SPEED = 6; // @tweak 2..14\nconst START_FALL_SPEED = 3; // @tweak 1..10\nconst SPAWN_EVERY = 40; // @tweak 10..90\nconst PLAYER_COLOR = "#4fd1c5"; // @tweak color` },
          { label: "Ask the agent", text: "Add const COIN_POINTS = 10; // @tweak 1..50 and use it where coins add bonus." },
        ],
      ),
      quiz(
        "You want MORE blocks to fall at once. Which change helps?",
        ["Make SPAWN_EVERY smaller", "Make SPAWN_EVERY bigger", "Make PLAYER_COLOR brighter"],
        0,
        "SPAWN_EVERY is the number of frames between blocks. Fewer frames to wait means more blocks.",
      ),
      sort(
        "Tweak a number or ask the agent?",
        ["Drag a slider or color picker", "Ask the agent"],
        [
          ["Make the player a bit faster", 0],
          ["Change the block color to orange", 0],
          ["Add a new shield power-up", 1],
          ["Create a new slider for coin points", 1],
          ["Make blocks spawn less often", 0],
        ],
        "Sliders change numbers that already have knobs. New features and new knobs need the agent.",
      ),
      compare(
        "Asking for a new slider",
        ["Fuzzy", "Make it so I can change stuff.", "Sure! I changed several numbers for you. (No new sliders appeared, and you cannot tell what is different.)"],
        ["Clear", "Add const COIN_POINTS = 10; // @tweak 1..50 near the top of game.js. Use it for the coin bonus instead of a plain 10.", "Added COIN_POINTS at line 9 with @tweak 1..50 and replaced 'bonus += 10' with 'bonus += COIN_POINTS'. A COIN_POINTS slider now shows in the Tweak panel."],
        "Name the constant, give the range, and say where it gets used.",
      ),
      build(
        "Tune your game until it feels right",
        "dodge",
        "Use the sliders to make Dodge feel fair and fun. Then ask the agent for one new slider of your own, and set it where you like it.",
        [
          "Add const COIN_POINTS = 10; // @tweak 1..50 and use it for the coin bonus.",
          "Add const PLAYER_WIDTH = 40; // @tweak 20..120 and use it for the player's w in reset().",
          "Explain in two sentences what the new slider changes in the game.",
        ],
        [
          "You dragged at least three sliders and played after each one",
          "You changed a color with a color picker",
          "A new slider you asked for shows up in the Tweak panel",
          "Moving the new slider really changes the game",
        ],
      ),
      cel("Tuner", 35, "You turned numbers into knobs and tuned a game by playing it. That is how designers make a game feel good."),
    ]),

    lesson("share-it-with-a-grown-up", "Share it with a grown-up", 4, 14, [
      card(
        "Playtest before you share",
        [
          "Before you show a game to anyone, play it like a stranger would. Does it make sense? Can you tell how to move? Is it fair? This is called playtesting.",
          "The best playtest is watching somebody else play without telling them what to do. If they get stuck, that is not their fault. It tells you something to fix in your game.",
          "Fix one thing at a time. Ask the agent for one small change, run it, and read the diff. If the change makes things worse, use undo to go back to the last checkpoint.",
          "Try the 'Ask before each change' mode if you want to approve every edit. It is a great way to learn what the agent is doing.",
        ],
        "think",
      ),
      card(
        "Download and show it off",
        [
          "The Download button packs your whole game into one HTML file. You can open that file in a browser, or keep it on your computer.",
          "Ask a grown-up before you send it anywhere. Sharing a file with family is great. Putting it on a website or sending it to people you do not know needs a grown-up to help you.",
          "Keep personal things out of your game. Do not put your full name, address, school, or passwords in the game or the file.",
          "One more thing: the in-game AI feature only works inside Game Studio. A downloaded game does not have it. Dodge does not use it, so your game will work fine.",
        ],
        "think",
        [
          { label: "A good playtest question", text: "Without me telling you anything, try to play. What did you think you were supposed to do?" },
          { label: "A good agent message", text: "Add the words 'Arrow keys to move' at the bottom of the screen so new players know what to do." },
        ],
      ),
      quiz(
        "Your friend plays your game and does not know which keys to press. What is the best fix?",
        ["Tell your friend they are playing wrong", "Add a short line on screen that says which keys to use", "Make the game faster"],
        1,
        "If a player is confused, the game should help. A small instruction fixes it for everyone who plays.",
      ),
      sort(
        "Safe to put in a game you share, or ask a grown-up first?",
        ["Fine to include", "Ask a grown-up first"],
        [
          ["A title like 'Block Dodge'", 0],
          ["Your home address as a credit", 1],
          ["A message 'Arrow keys to move'", 0],
          ["Putting the game on a public website", 1],
          ["Your favorite color for the player", 0],
          ["Your password in a code comment", 1],
        ],
        "Game text is fine. Personal details and posting online need a grown-up (and passwords never belong in code).",
      ),
      build(
        "Finish and share your Dodge game",
        "dodge",
        "Polish your game for another person. Add a clear instruction line and a nice game over message, then playtest with a grown-up or friend, make one fix, and download the file.",
        [
          "Add the text 'Arrow keys or A and D to move' at the bottom of the screen in a light color. Keep everything else the same.",
          "When the game is over, show a friendly message that includes the final score, like 'Nice try! You scored 42'.",
          "Make ONE fix based on what my playtester said: [write what they said here]. Show me the diff.",
        ],
        [
          "A new player can tell how to move without being told",
          "The game over screen shows the final score",
          "You watched someone else play and wrote down one thing to fix",
          "You made that fix and the game still runs with no Console errors",
          "You clicked Download and showed the file to a grown-up",
        ],
      ),
      cel("Game Maker", 50, "You planned it, built it, tuned it, tested it, and shared it. That is the whole game-making loop."),
    ]),
  ],
};
