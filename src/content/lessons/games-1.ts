import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, trace, build, cel, lesson } from "./_helpers";

export const GAMES_1: Record<string, Lesson[]> = {
  "your-first-real-game": [
    lesson("how-games-actually-work", "How games actually work", 0, 15, [
      card(
        "A game is a loop with memory",
        [
          "Every game you have ever played, from a phone puzzle to a huge adventure, repeats the same tiny cycle. First it notices what you are doing: which keys are down, where the mouse is. Then it decides what happens: the player moves, the enemies move, something got hit, the score changes. Then it shows you the result as a picture. Then it does all three again, about 60 times every second.",
          "Between those cycles the game remembers things: where everything is, your score, and whether you are still playing or the round is over. Showing the picture never changes the game. It only paints what the game knows at this moment, and the next picture is slightly different. Motion is just many slightly different pictures shown fast.",
          "This matters when you work with a coding agent, because when something feels wrong you can ask one question: did the game fail to notice me, decide the wrong thing, or show the wrong picture? A square that ignores your keys is a noticing problem. A square that moves the wrong way is a deciding problem. A square that moves but you cannot see is a showing problem. Sorting a problem into one of those three bins is half of describing it well.",
        ],
        "think",
      ),
      card(
        "Why a game can feel different on another screen",
        [
          "Games run on the heartbeat of the screen. Most screens refresh 60 times a second, and a simple game takes one step per refresh. If the game says \"move this much each step\", a gaming monitor that refreshes 144 times a second will make everything move more than twice as fast. Nothing is broken. The game is just tied to the screen.",
          "You do not need to fix this yourself, but a good director knows to ask. \"Make movement follow real time, so the game feels the same on a fast screen and a slow one\" is a perfectly good request. Then test it: borrow another screen, or ask a friend how it felt.",
          "The most useful skill here is describing what you see. \"It's broken\" gives the agent nothing to work with. \"I press the right arrow and nothing happens, but the square is drawn fine\" tells it where to look. If you are curious about the code, you can peek at it in the Studio any time, but you never have to.",
        ],
        "happy",
        [
          { label: "Weak report", text: "\"The game is broken.\"" },
          { label: "Strong report", text: "\"I press the right arrow and nothing happens, but the square is drawn fine. It feels like the game is not noticing my keys.\"" },
          { label: "Asking about screens", text: "\"My friend says the game feels twice as fast on her gaming monitor. Make the movement follow real time so it feels the same on any screen, and explain in plain words what you changed.\"" },
        ],
      ),
      sort(
        "Did not notice, decided wrongly, or showed wrongly?",
        ["Did not notice me", "Decided wrongly", "Showed it wrongly"],
        [
          ["You press the right arrow and nothing happens, even though the square is drawn fine", 0],
          ["You press right and the square moves left", 1],
          ["The square moves correctly but leaves a smeared trail across the screen", 2],
          ["The score goes up by 2 every moment when it should go up by 1", 1],
          ["The score text is on screen, but it is the same colour as the background", 2],
          ["The jump button does nothing until you tap it twice", 0],
        ],
        "Not noticing is about what the game hears from you, deciding is about its rules, and showing is about the picture you see.",
      ),
      build(
        "Open the game and poke it",
        "blank",
        "Open the blank template, run it, and drag the Tweak sliders until you can feel what each one does. Then ask the agent to explain how the game works in plain words, and make one small change you choose.",
        [
          "Explain in plain words how this game works: how it notices what I press, how it decides what moves, and how it shows the picture. Do not change anything.",
          "Add a small timer in the top corner that counts how many seconds I have survived. Keep everything else exactly as it is, and tell me in plain words what you changed.",
          "Change the player from a square to a circle. It should look different but move in exactly the same way.",
        ],
        [
          "You dragged the sliders (like Player speed) and felt the game change without asking the agent",
          "The agent explained the game in words you could repeat to a friend",
          "The timer counts up once per second and the game plays the same as before",
          "The circle moves exactly like the square did",
          "The agent told you in plain words what it changed",
        ],
      ),
      quiz(
        "A friend says your square moves twice as fast on her new gaming monitor. What is the most likely cause?",
        [
          "The game moves things a set amount per screen refresh, and her monitor refreshes more often",
          "Her monitor reads keyboard presses more often, so each key gives the square extra pushes",
          "Her screen is bigger, so the same movement covers more distance and looks quicker",
        ],
        0,
        "A simple game takes one step per screen refresh, so a faster screen means more steps each second. The fix is to tie movement to real time, which you can ask the agent for.",
      ),
      trace(
        "An agent adds a timer and hits a problem",
        [
          ["user", "Add a small timer in the top corner that shows how many seconds I have survived."],
          ["think", "Before changing anything I should look at how this game is built, so I put the timer in the right place.", "Looking before editing is how a good agent avoids guessing."],
          ["call", "Reads through the game to see how it works"],
          ["result", "The game already keeps a score, but there is no clock anywhere."],
          ["call", "Adds a timer to the top corner of the screen"],
          ["call", "Runs the game and watches the corner"],
          ["error", "The corner shows \"Time: undefined\" instead of a number.", "The agent showed a number it never started counting."],
          ["think", "I show the timer, but I never started it at zero or told it to count up each second. That is one small thing to fix."],
          ["call", "Starts the timer at zero and makes it count up every second"],
          ["call", "Runs the game again and watches the corner for ten seconds"],
          ["result", "The timer reads 0, 1, 2, 3 and so on. The rest of the game plays exactly as before."],
          ["final", "Done. The timer now starts at zero and counts up once a second. The first try showed \"undefined\" because I had forgotten to start it, so I fixed that and checked again."],
        ],
        {
          at: 7,
          question: "The timer shows \"undefined\". What should the agent do next?",
          options: [
            "Start the timer at zero and make it count up, then play again to confirm",
            "Add a second timer beside it, in case the first one is the broken one",
            "Rebuild the score system from the start so timers work everywhere",
          ],
          answer: 0,
          explain: "The message points at one missing step. A small fix followed by playing again to check is the loop that makes agents reliable.",
        },
        "Watch how the agent notices its own mistake by looking at the result.",
      ),
      quiz(
        "The game starts with no error messages, but your square is nowhere on screen. What do you tell the agent?",
        [
          "Make the square bigger and brighter, then see whether it shows up on screen",
          "I cannot see the square. Check if it is drawn off screen or in the background colour",
          "Nothing is showing, so the game is not running. Rebuild it from the start with a new template",
        ],
        1,
        "No error plus no picture points at the showing step. Naming that step, and the likely causes, beats guessing. Silent bugs are real: a game can run perfectly and paint the wrong thing.",
      ),
      cel("Loop Reader", 35, "You can see the noticing, deciding and showing inside any game, and use that to describe problems clearly."),
    ]),

    lesson("plan-it-with-an-agent", "Plan it with an agent", 1, 15, [
      card(
        "Plan small, then build small",
        [
          "The most common way a first game goes wrong is a first message like \"make me an awesome space game with levels, bosses, power-ups and a shop\". The agent will happily build all of it at once. Then something is broken, you cannot tell which of the 40 new things caused it, and the game is worse than when you started.",
          "Game makers solve this with a plan and a smallest playable version. Start with one sentence: who you control, what they avoid or collect, and how you lose. \"You are a spaceship dodging falling rocks and you lose when one hits you\" is a complete pitch. Then list the fewest features that make it playable. Everything else goes on a later list.",
          "Your agent is a good planner if you ask it to be. Ask for a numbered plan first, with no changes yet. Then say \"do step 1 only\". After each step, play the game, look at what changed and either keep it or undo it. Small steps mean every problem has an obvious suspect: the last thing you did.",
        ],
        "think",
      ),
      card(
        "What makes a good step",
        [
          "A good step is small enough to say in one sentence, and quick to judge by playing for ten seconds. \"Make rocks fall faster over time\" qualifies. \"Improve the difficulty\" does not, because nobody can tell when it is done.",
          "Tell the agent what to change and what to leave alone: \"only change how the rocks look, do not touch how the ship moves\". Ask it to keep adjustable things on the Tweak sliders, so you can tune the finished game by feel instead of by asking again.",
          "Planning is just a request. Ask for a plan, then read it the way a teacher reads an outline: is step 1 playable on its own, is anything missing, is any step too big? Editing a plan costs nothing. Undoing a pile of changes costs a lot.",
        ],
        "happy",
        [
          { label: "Asking for a plan", text: "\"My idea: a ship dodges falling meteors and loses when one hits. Write a numbered plan of at most five small steps, and tell me how I can check each one by playing. Do not change anything yet.\"" },
          { label: "One step at a time", text: "\"Do step 1 only. Keep the ship's speed on a Tweak slider. Stop afterwards so I can play it, and tell me in plain words what you changed.\"" },
          { label: "Checkable or not?", text: "\"Make the meteors speed up the longer I survive\" can be checked in ten seconds. \"Make it more professional\" cannot." },
        ],
      ),
      compare(
        "Asking the agent to start a game",
        [
          "Big wish",
          "Make a super fun game with levels, bosses, power-ups, a shop, and a leaderboard.",
          "I built it! I rewrote the whole game and added four new parts. There may be a few bugs: it shows an error when it starts. Let me know what you want next.",
        ],
        [
          "Plan first",
          "My idea: a ship dodges falling meteors and loses on a hit. Give me a numbered plan of 5 small steps. Do not change anything yet.",
          "Plan: 1. Turn the blocks into meteors and recolour them. 2. Draw the player as a ship. 3. Make meteors speed up over time. 4. Show a best score. 5. Add a title screen. Step 1 is playable on its own. Want me to start with step 1?",
        ],
        "A plan you can read and edit is cheap. A pile of new work you did not ask for is expensive to review and hard to trust.",
      ),
      makeover(
        "Rewrite this vague first message so the agent makes one small, checkable change.",
        "make it better and more fun",
        "I made the game more fun! I changed the colours, added three enemy types, changed the controls and redid the scoring. Enjoy!",
        "The improved prompt picks one specific change, says what to leave alone, and says what the learner will see when it works.",
        "Pick one change, such as rocks falling faster over time. Say what must stay the same and what you will see when it works.",
      ),
      build(
        "Make a plan for your own twist",
        "dodge",
        "Open the dodge template and pick a theme (meteors, snowballs, falling pizzas). Ask the agent for a plan only, shrink any step that is too big, then do just step 1 and judge it by playing.",
        [
          "My idea is a game where you dodge falling snowballs. Write a numbered plan of at most five small steps and tell me how I can check each step by playing. Do not change anything yet.",
          "Do step 1 only: make the falling blocks white and the player a warm orange, and keep both as colour sliders in Tweak. Stop, then tell me in plain words what you changed.",
          "Step 2 is too big. Split it into two smaller steps and show me the new plan. Still no changes.",
        ],
        [
          "The agent gave you a numbered plan before it changed anything",
          "Each step in your plan can be judged by playing for ten seconds",
          "You played the game after step 1 and looked at what changed",
          "You kept the checkpoint if it was good, or undid it if it was not",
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
        "A good step is one sentence long, touches little and can be judged by playing for ten seconds.",
      ),
      quiz(
        "The agent returns a 5-step plan, but step 3 says \"add enemies, levels, sound and a menu\". What do you do?",
        [
          "Approve it, since the agent wrote the plan and probably knows what fits together",
          "Ask the agent to split step 3 into smaller steps before it changes anything",
          "Keep step 3 as it is and ask the agent to be extra careful when it gets there",
        ],
        1,
        "Plans are cheap to change before anything is built. A step that hides four features will hide four problems too, and being careful does not make a big step checkable.",
      ),
      cel("Planner", 40, "You can turn an idea into small, checkable steps and keep the agent on a short leash."),
    ]),

    lesson("player-and-controls", "Player and controls", 2, 16, [
      card(
        "Controls are a feeling",
        [
          "Press a key and the ship should answer right away. That tiny gap between your finger and the screen is where a game feels crisp or sloppy. Games keep track of which keys are held down every moment, so holding a key gives smooth motion instead of a stutter. As the designer, you choose how quick the ship is and how it feels: slow and heavy, or twitchy and sharp. Drag the Player speed slider while you play and feel the difference.",
          "Good controls have guardrails you can check by playing. The ship should never slide off the screen. Both the arrow keys and the A and D keys should work, because players have habits. And watch diagonals: if up and down movement is added carelessly, moving diagonally is about 41 percent faster than moving straight, and players feel the ship zoom when they hold two keys.",
          "You find all of these by playing and noticing, then describing the problem precisely. \"The ship zooms when I hold two keys\" is a perfect note to give an agent.",
        ],
        "think",
      ),
      card(
        "Directing control changes",
        [
          "Describe the feeling you want, not just the feature. \"It feels heavy and slow to start; make it respond faster, but do not make it jumpy\" gives the agent a target. \"Make the controls better\" gives it a guess.",
          "Draw a boundary around the change. Say what must stay the same, such as how blocks fall and how hits work. Then the agent changes only the controls, and you can tell what is different when you play before and after.",
          "Then try to break your own controls. Press Shift, turn on Caps Lock, hold two keys at once, mash everything at the edge of the screen. If something odd happens, tell the agent exactly what you pressed and what you saw.",
        ],
        "happy",
        [
          { label: "Feel and boundary", text: "\"The ship feels sluggish. Make it respond faster and stop sooner when I let go. Do not change how blocks fall or how hits work.\"" },
          { label: "Reporting an odd key", text: "\"When Caps Lock is on, the A key stops moving me. Make the controls work the same with Shift and Caps Lock, and tell me in plain words what you changed.\"" },
          { label: "Asking for options", text: "\"Show me two versions of the up and down movement: one with a small zone near the bottom, one with the whole screen. I will play both and pick.\"" },
        ],
      ),
      build(
        "Give the player more room to move",
        "dodge",
        "In the dodge template the player only moves left and right. Ask the agent to let the player also move up and down inside the bottom part of the screen, without going faster on diagonals.",
        [
          "Let the player move up and down as well as left and right, with the arrow keys and with W, A, S and D. Keep the player inside the bottom part of the screen, and keep Player speed as a Tweak slider.",
          "When I hold two directions at once, the ship zooms. Make diagonal movement feel the same speed as straight movement, and explain the change in two sentences.",
          "Make the controls work the same when Caps Lock is on or Shift is held. Tell me what you plan to change before you do it.",
        ],
        [
          "The player moves in all four directions but stays near the bottom",
          "Moving diagonally does not feel faster than moving straight",
          "Holding Shift or turning on Caps Lock does not break the controls",
          "Blocks still fall and hit exactly as before",
          "Player speed still shows up as a slider in the Tweak panel",
        ],
      ),
      quiz(
        "You hold two keys and the ship zooms faster than when you hold one. What is going on?",
        [
          "Holding two keys makes the keyboard send extra presses, so the ship gets extra pushes",
          "Diagonal movement adds both speeds, so each step goes about 41 percent farther",
          "The ship speeds up the longer you hold keys, like a built-in acceleration",
        ],
        1,
        "A diagonal is a longer path than a straight line. The fix is to keep the overall speed the same in every direction, and you can ask for that in plain words.",
      ),
      quiz(
        "The ship moves, but it feels sluggish and heavy. Which request gets you closest to what you want?",
        [
          "Make everything in the game about twice as fast, so it all feels more responsive",
          "It feels sluggish. Make the ship respond faster and stop sooner when I let go",
          "Make the controls better and more modern, like the ones in a big commercial game",
        ],
        1,
        "It names the feeling, the direction to move it and the limit. Making everything faster also speeds up the blocks, so it changes the game, not just the feel.",
      ),
      trace(
        "An agent adds vertical movement and the ship vanishes",
        [
          ["user", "Let the ship move up and down too, but keep it in the bottom part of the screen."],
          ["call", "Reads the game to see how the ship moves now"],
          ["result", "The ship moves only left and right and sits at one fixed height."],
          ["call", "Adds up and down movement and limits the ship to the bottom part of the screen"],
          ["call", "Runs the game and presses the up arrow"],
          ["result", "The game starts with no error messages, but the ship disappears when I press up."],
          ["think", "No error, so the rules ran. The ship is probably being placed somewhere I cannot see. I should check where the game thinks it is."],
          ["call", "Adds a temporary readout of the ship's position on screen"],
          ["call", "Runs the game and presses up again"],
          ["result", "The readout shows the ship's height as \"not a number\" after the first press."],
          ["think", "The ship has no starting height after a new round begins, so the new movement added to nothing. It needs a starting height."],
          ["call", "Gives the ship a starting height at the start of every round and removes the readout"],
          ["final", "Fixed. The ship had lost its starting height, so it was being drawn nowhere. I restored it, removed the temporary readout and checked that up and down both work."],
        ],
        {
          at: 6,
          question: "The game runs with no error messages, but the ship is invisible. What is the most useful next move?",
          options: [
            "Show where the game thinks the ship is, so you can see the real numbers",
            "Start again from scratch with a different approach to movement",
            "Make the ship bigger and brighter in case it was just hard to see",
          ],
          answer: 0,
          explain: "A silent problem is found by looking at what the game actually knows. Real numbers turn a mystery into a clue, and \"not a number\" is a big one.",
        },
        "Not every problem shows an error message. Watch how the agent finds a silent one.",
      ),
      compare(
        "Asking for controls",
        [
          "Fuzzy",
          "Make the controls better.",
          "I improved the controls! The player now moves faster and I changed a few keys. Let me know how it feels.",
        ],
        [
          "Specific",
          "Add W and S for up and down, keep the ship in the bottom part of the screen, and make diagonals the same speed as straight movement. Do not change how blocks fall or how hits work.",
          "Done. I added up and down movement near the bottom, evened out diagonal speed, and did not touch blocks or hits. The ship feels the same speed in every direction.",
        ],
        "Name the feeling, the keys, the limits and what must not change. Specific requests get small changes you can judge by playing.",
      ),
      cel("Control Freak", 40, "You can shape controls that feel fair, hunt for odd cases and describe what you notice."),
    ]),

    lesson("collisions-score-and-game-over", "Collisions, score and game over", 3, 17, [
      card(
        "Fair hits, clear scores, fast restarts",
        [
          "Most 2D games decide whether two things touch by giving each an invisible box, called a hitbox. If the boxes overlap, it is a hit. The hitbox does not have to match the picture. Many games use a box a little smaller than the player so near misses feel fair instead of cheated.",
          "A game also keeps track of what mode it is in: playing, game over, maybe a title screen. Everything the game does depends on that. When the round ends, the game should give the ending a clear moment, show the score, and let you try again with a single press. Waiting to restart is boring, and \"one more try\" is what keeps people playing.",
          "The score tells players how they are doing, and game over is the feedback that makes a loss feel like a result instead of a mystery. A fair loss is one where the player can say what they did wrong. A cheap loss is one where they think \"that never touched me\" or \"I could not have seen that coming\".",
        ],
        "think",
      ),
      card(
        "Fair deaths and clean restarts",
        [
          "Your best tool for fairness is a playtest question: \"Did that feel fair?\" If someone says a block never touched them, the hit area is too generous. Ask the agent to make it slightly smaller than the drawn player, and add a Tweak slider so you can find the sweet spot by feel.",
          "Lives are another fairness tool. One mistake ending the whole game is harsh. Three lives with a short blinking pause after each hit lets a player recover and learn. The blink matters: it tells the player they were hit and that they are safe for a moment.",
          "Restarts hide a classic problem. Anything that changed during a round, like coins, lives or bonus points, has to go back to the start when a new round begins. If it does not, round two starts with leftovers from round one. Always play at least three rounds in a row, not just the first.",
        ],
        "happy",
        [
          { label: "A fairness note", text: "\"Three friends said blocks never touched them. Make the hit area a little smaller than the drawn ship on every side, with a Tweak slider so I can tune it.\"" },
          { label: "A clean restart note", text: "\"After game over and restart, old coins are still floating on screen. Make every new round start completely fresh, and tell me what else you reset.\"" },
          { label: "Feel before and after", text: "Before: one touch ends the game and people quit after two tries. After: three lives, a blink after each hit, and people say \"one more go\"." },
        ],
      ),
      quiz(
        "Three friends say \"that block never touched me!\" after losing. What should you change?",
        [
          "Make the blocks fall slower, so there are fewer close calls overall",
          "Make the hit area a little smaller than the ship, so close calls pass by",
          "Show a warning when a block gets close, so players know it is dangerous",
        ],
        1,
        "The complaint is about an unfair hit, not about speed or warning. A forgiving hit area is how most games fix that feeling, and a slider lets you tune it by playing.",
      ),
      build(
        "Add coins that raise the score",
        "dodge",
        "Add yellow coins that fall from the sky. Touching a coin adds 25 to the score and makes the coin vanish. Touching a block still ends the game.",
        [
          "Add gold coins that fall slowly from the sky, more rarely than the blocks. Touching a coin should give me 25 bonus points and the coin should vanish. Touching a block must still end the game.",
          "Make the score a mix of survival time and coin bonus, shown the same way as before. After game over and restart, no old coins or bonus points should be left. Do not change how blocks behave.",
          "Add a Tweak slider for how much a coin is worth, so I can feel whether 10 or 100 points is more fun. Explain in plain words what you changed.",
        ],
        [
          "Coins fall at a calmer pace than the blocks",
          "Touching a coin adds to the score and the coin disappears",
          "Touching a block still ends the game, and a quick press restarts it",
          "After restarting, no old coins or bonus points are left over",
          "You played several rounds and nothing odd happened",
        ],
      ),
      sort(
        "What kind of job is this?",
        ["Decides what happens", "Shows it on screen", "Starts a fresh round"],
        [
          ["Move every coin down the screen", 0],
          ["Paint each coin as a gold shape", 1],
          ["Put the bonus points back to zero", 2],
          ["Check whether the player touched a coin", 0],
          ["Print \"Game over\" and the score in big text", 1],
          ["Clear away every leftover coin before a new round", 2],
        ],
        "Deciding is about the rules, showing is only about the picture, and starting fresh puts everything back where a round begins.",
      ),
      trace(
        "An agent adds coins and the game breaks",
        [
          ["user", "Add coins that fall like the blocks. Touching one adds 25 to the score."],
          ["call", "Reads the game to see how blocks are made, moved and drawn"],
          ["result", "Blocks are created, moved, drawn and cleared when a new round starts."],
          ["call", "Adds coins that are created, move, get picked up and are drawn, copying how blocks work"],
          ["call", "Runs the game"],
          ["error", "The game stops at the first moment and says the list of coins does not exist yet.", "The new part was used before it was set up."],
          ["think", "I used coins in several places but never set them up at the start of the game. I also need to empty them at the start of every new round, or round two will keep round one's coins."],
          ["call", "Sets up coins at the start and empties them whenever a new round begins"],
          ["call", "Runs the game, picks up a coin, loses, and restarts"],
          ["result", "Coins fall. Score jumps by 25 when one is touched. After restart, there are no old coins."],
          ["final", "Coins work. The first run failed because I never set them up, so I added that and also cleared them at the start of each round."],
        ],
        {
          at: 6,
          question: "After this error, what must the agent make sure of?",
          options: [
            "That coins exist from the start and are also cleared at the start of every new round",
            "Only that coins exist, since the error was about starting up and round two is a separate matter",
            "That coins look different from blocks, so players do not mix them up",
          ],
          answer: 0,
          explain: "Coins must exist before they are used, and each new round must clear them. Forgetting the second part is how old coins would still be floating in round two.",
        },
        "Notice that the fix has two parts, not one.",
      ),
      build(
        "Make hits feel fair with a forgiving hitbox",
        "dodge",
        "Right now every touch ends the game. Make near misses feel fair with a slightly smaller hit area, then add lives so one mistake is not the end.",
        [
          "Players complain that blocks never touched them. Make the hit area a little smaller than the ship on every side, but keep drawing the full ship. Add a Tweak slider so I can tune how forgiving it is.",
          "Give the player 3 lives. A hit removes the block and one life, and the ship blinks and cannot be hit again for about a second. At zero lives the game is over.",
          "Show the lives in the top right corner. A restart should give back all 3. Tell me in plain words what you changed before you run it.",
        ],
        [
          "Near misses on the edge of a block no longer kill you",
          "You can lose three times before game over",
          "The ship blinks after a hit and cannot be hit again for about a second",
          "Lives go back to 3 after a restart",
          "A friend lost at least once and said it felt fair",
        ],
      ),
      cel("Fair Play Designer", 45, "You can design hits that feel fair, scores that matter and restarts that stay clean."),
    ]),

    lesson("juice-feel-sound-and-polish", "Juice: feel, sound and polish", 4, 16, [
      card(
        "Juice is feedback",
        [
          "Two games can have the same rules and feel completely different. The difference is called juice: the small bursts of feedback that tell the player their actions matter. A tiny screen shake when you get hit. Sparks when you collect a coin. A short beep. A score number that pops bigger for a moment. None of it changes the rules. All of it changes how the game feels.",
          "Juice works because it makes cause and effect obvious. Without it, a block hits the player and the game just stops. With it, the screen jolts, bits fly, a low sound plays and then \"Game over\" appears. The player feels the hit, so the loss feels fair and not mysterious.",
          "Good juice is small, short and optional. Players can be sensitive to flashing lights, shaking and loud sounds, so keep shake brief, avoid rapid flashing, keep volume modest and give players a way to turn effects off.",
        ],
        "cheer",
      ),
      card(
        "Directing effects with taste",
        [
          "When you ask for effects, the agent needs four answers. Which moment gets the effect? How strong should it be? How long should it last? What are the comfort limits? \"Make it juicy\" answers none of them, so the agent fills in the blanks, usually with too much.",
          "Add effects one at a time and play after each. Sparks first, then a small shake, then sound. If the game suddenly feels worse, you know exactly which effect did it, and Undo takes you back. A Tweak slider for each effect lets you turn it up and down by feel until it is just right.",
          "Sound has one quirk. Browsers do not let a page make noise until the player has pressed a key or clicked something. So a game is quiet at the very start and that is normal. Keep volume low and give players a switch.",
        ],
        "happy",
        [
          { label: "Weak request", text: "\"Make it feel juicy and awesome.\"" },
          { label: "Strong request", text: "\"When the player is hit, and only then: a small spray of sparks, a short shake that settles in under half a second, and one quiet low thud. No flashing. Add a switch to turn effects off.\"" },
          { label: "Judging by feel", text: "\"The shake is too strong now. Add a Tweak slider for it, and explain in plain words what you changed.\"" },
        ],
      ),
      build(
        "Add juice, one effect at a time",
        "dodge",
        "Add a hit effect to your dodge game: sparks, a brief screen shake and a low sound when the player is hit. Do them one at a time and play after each.",
        [
          "When the player is hit, burst out a small spray of sparks that fades in about half a second. Only on a hit, nowhere else. Tell me in plain words what you changed.",
          "Add a short screen shake on a hit that settles in under half a second. No flashing. Add a Tweak slider for shake strength so I can tone it down.",
          "Add a quiet low thud when I lose and a short high blip when I collect a coin. Keep the volume low, and add a sound on and off switch I can reach.",
        ],
        [
          "Sparks fly from the player on a hit and fade away",
          "The screen shakes briefly and then settles, and it does not feel nauseating",
          "You hear sound only after you have pressed a key or clicked",
          "Turning the sound switch off makes the game silent",
          "The game still restarts cleanly after a hit",
        ],
      ),
      compare(
        "Asking for polish",
        [
          "Vague",
          "Make it feel juicy and awesome.",
          "I added lots of effects! The screen flashes, shakes constantly and there are loud sounds on every action. Hope you like it!",
        ],
        [
          "Specific",
          "On game over only: a small spray of sparks, a short shake that settles quickly, and one quiet low thud. Add a sound switch. Do not add flashing.",
          "Added on game over only: a spark spray, a shake that fades in about half a second, and one quiet thud. There is a sound switch, no flashing, and I did not change how the game plays.",
        ],
        "Say which moment gets the effect, how strong it is and how long it lasts. Mention comfort limits like no flashing and low volume.",
      ),
      quiz(
        "Your game makes a sound after your first key press, but is silent at the very start. What is the most sensible conclusion?",
        [
          "Browsers wait for a key press or click before a page can make sound, so this is normal",
          "The sound is only wired up to the game over moment, so it needs to be added at the start",
          "The sound file is slow to load, so give it a few seconds before the game begins",
        ],
        0,
        "Browsers block pages from making noise until the player interacts. A quiet first moment is expected, so design for it rather than chasing a bug.",
      ),
      makeover(
        "Rewrite this request so the agent adds effects that are comfortable and easy to control.",
        "add cool effects everywhere",
        "I added flashes, constant screen shake and a loud sound on every frame. It is intense!",
        "The improved prompt names which events get an effect, describes how strong and how long, asks for low volume and no flashing, and asks for a switch or slider to reduce or turn off effects.",
        "Pick one or two events like game over or coin pickup. Say how strong and how long, and ask for a switch.",
      ),
      quiz(
        "Which juice plan would you ship in a game that many different people will play?",
        [
          "Bright flashes on every coin and a booming sound on every hit, so nothing goes unnoticed",
          "A short spark burst and small shake on a hit, quiet sound, and a way to turn effects off",
          "No effects at all, since anything extra might bother someone and the game works without it",
        ],
        1,
        "Juice should support the player: short, readable and comfortable, with a switch for people sensitive to motion, flashing or noise. Removing it entirely makes losses feel mysterious.",
      ),
      cel("Juice Maker", 45, "You can make a game feel good with small effects, and keep them comfortable."),
    ]),

    lesson("playtest-and-ship", "Playtest and ship", 5, 17, [
      card(
        "Watch someone else play",
        [
          "You know your game too well. You know where the blocks come from, which key does what and how long the first round takes. A new player does not. Playtesting means handing the game to someone else, saying nothing and watching. Do not explain, do not point, do not apologise. Whatever confuses them is the lesson.",
          "Take notes on three things: where they got confused, where they died, and where they smiled. If everyone dies at five seconds, the start is too hard. If nobody dies for two minutes, it is too easy. If they never find the way to restart, add a message. Fix the biggest problem first, then test again.",
          "Tuning is where the Tweak sliders shine. Dragging Starting fall speed and Block frequency while you play lets you find a difficulty that feels fair. When you are happy, ask the agent to make your chosen numbers the new starting values.",
        ],
        "think",
      ),
      card(
        "Saving, sharing and a ship checklist",
        [
          "A best score that survives a reload makes people come back. One catch: in some places, such as private windows or preview frames, a page is not allowed to save anything. So the right request is \"remember the best score, and if saving is not possible, the game must still work normally\". A nice extra must never be able to break the main game.",
          "When you press Download, Game Studio exports your game as a single file you can send to a friend or put on a website. Open the downloaded file in a fresh browser tab before sharing it. A game that worked in the Studio can still behave differently on its own, and you would rather find out than your friend.",
          "Before you ship, run a short checklist. Does it start by itself? Do instructions appear on screen? Does restart work five times in a row? Does it feel fair in the first 30 seconds? Can you undo to your last good checkpoint if the final change goes wrong?",
        ],
        "happy",
        [
          { label: "Best score request", text: "\"Remember my best score so it is still there after I reload. If saving is not possible, the game must still work normally, just without remembering.\"" },
          { label: "A playtest note", text: "\"Maya died at 6 seconds three times. The first block appeared right above her. Fix: nothing falls near the player for the first two seconds.\"" },
          { label: "Feel of the fix", text: "Before: players lose in six seconds and say it is unfair. After: a calm first two seconds, then a ramp, and players say \"okay, one more\"." },
        ],
      ),
      sort(
        "What does the playtest note tell you?",
        ["Too hard", "Too easy", "Unclear"],
        [
          ["Everyone loses within 5 seconds", 0],
          ["Players say \"what do I press?\" and wait", 2],
          ["Nobody has lost after two minutes", 1],
          ["Players restart three times but never find how to restart", 2],
          ["Blocks arrive faster than anyone can move", 0],
          ["Players start to look at their phone", 1],
        ],
        "Notes become fixes: too hard means soften the start, too easy means ramp up faster, unclear means add on-screen instructions.",
      ),
      build(
        "Save the best score and tune the start",
        "dodge",
        "Save your best score so it survives a reload, and use the Tweak sliders to tune the first ten seconds. Then ask the agent to make your tuned numbers the new starting values.",
        [
          "Remember my best score so it is still there after I reload. If saving is not possible, the game must still work normally, just without remembering.",
          "Show a short line of instructions on the start and game over screens, in the same style as the score, saying how to move and how to restart.",
          "I tuned the sliders to Player speed 7, Starting fall speed 2 and Block frequency 50. Make those the new starting values and keep the sliders available.",
        ],
        [
          "Your best score is still there after you press Run again",
          "The game still works normally when saving is not available",
          "Instructions are visible without anyone telling the player",
          "The new starting values match what you chose with the sliders",
          "You pressed Download and played the file in a new tab",
        ],
      ),
      trace(
        "An agent saves the best score and the game crashes",
        [
          ["user", "Remember my best score so it is still there after I reload."],
          ["call", "Reads the game to see how the best score is kept"],
          ["result", "The best score starts at zero every time and is updated only when a round ends."],
          ["call", "Saves the best score in the browser and loads it when the game opens"],
          ["call", "Runs the game"],
          ["error", "The game shows a blank screen. The Console says the browser refused to let the game read saved data here.", "In some places, such as private windows or preview frames, saving is blocked."],
          ["think", "Saving is a nice extra. It must never stop the game from running. I should try to load and save, and quietly carry on with zero if the browser says no."],
          ["call", "Makes loading and saving safe, with zero as the fallback"],
          ["call", "Runs the game again"],
          ["result", "The game runs. The best score shows 0 at first and updates during play. No errors."],
          ["final", "Best score works. Loading and saving can fail without stopping the game, so it keeps running even where saving is blocked."],
        ],
        {
          at: 6,
          question: "Saving is blocked here. Which design would you want?",
          options: [
            "Stop the game until saving works, so a best score is never lost",
            "Keep the game running and quietly skip saving when it is not allowed",
            "Remove the best score completely, since it caused the problem",
          ],
          answer: 1,
          explain: "A nice extra should never be able to break the core game. Try it, fall back quietly, and keep playing.",
        },
        "Notice that the fix is about making a feature fail safely.",
      ),
      quiz(
        "You downloaded your game and it shows a blank screen when opened on its own. What is the best first step?",
        [
          "Play it in the Studio again, then tell the agent exactly what differs between the two",
          "Throw it away and start over with a new game from the first template",
          "Ask the agent to rewrite everything with a new prompt in case something is off",
        ],
        0,
        "Comparing against the version that works gives the agent real evidence. Most export problems are one small difference, and starting over throws away all the good work.",
      ),
      build(
        "Ship it",
        "dodge",
        "Do a final check and export. Ask the agent to review your game against a ship checklist, fix only what is broken, then download it and test the file.",
        [
          "Review the game against this checklist and list problems only, without changing anything: starts cleanly, instructions on screen, restart works, best score saved safely, nothing odd after five rounds.",
          "Fix only the problems you listed, one at a time. After each fix, run the game and tell me in plain words what you saw.",
          "Give my game a proper name in the browser tab. Do not change how the game plays.",
        ],
        [
          "The agent listed problems before changing anything",
          "You played five rounds in a row and nothing odd happened",
          "You used Undo for any change that made things worse",
          "You downloaded the game and played it from the downloaded file",
          "You shared it with someone and watched them play without helping",
        ],
      ),
      cel("Game Shipper", 50, "You planned, built, polished, playtested and shipped a real game with an agent."),
    ]),
  ],
};
