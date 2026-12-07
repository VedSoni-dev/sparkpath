import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, trace, build, cel, lesson } from "./_helpers";

export const GAMES_4: Record<string, Lesson[]> = {
  "game-studio-jr": [
    lesson("describe-it-build-it", "Describe it, build it", 0, 14, [
      card(
        "You are the game director",
        [
          "In Game Studio you do not have to type code. You work with a coding agent. You say what you want. The agent builds it.",
          "Think of a movie. The director says, 'Make the hero run faster.' The crew does the work. You are the director. The agent is your crew.",
          "But a director has to be clear. 'Make it better' is hard to follow. 'Make the red blocks fall slower' is easy. The clearer you are, the better your game turns out.",
          "The best directors also say how it should FEEL. 'Make the jump feel bouncy' tells the agent much more than 'change the jump.'",
        ],
        "happy",
      ),
      card(
        "What the agent actually does",
        [
          "When you send a message, the agent looks at your game, changes it, and presses Run to try it. If something breaks, it checks the Console, which is the place where problems show up, and fixes them.",
          "After each turn the agent tells you what it changed. Ask it to explain in plain words. If you are curious, you can peek at the code too, but you never have to.",
          "Every time the agent finishes a turn, Studio saves a checkpoint. If the game feels worse, you can undo it. So it is safe to try things.",
          "Our first game is Dodge. Blocks fall. You slide left and right to stay alive. The most important job is yours: play it and decide how it feels.",
        ],
        "think",
        [
          { label: "You say", text: "Make the falling blocks blue instead of red. Tell me what you changed in plain words." },
          { label: "The agent says", text: "Done. The blocks are now blue. I did not touch anything else. I pressed Run and the game works." },
          { label: "Your job", text: "Play it. Do the blocks look blue? Can you still see them on the dark background? Is it okay?" },
        ],
      ),
      quiz(
        "The agent changed the colors, the speed and the sounds all at once. Now the game feels odd. What should you do?",
        ["Undo, then ask for one change at a time", "Keep it all and hope it feels better soon", "Ask for ten more changes to fix what broke"],
        0,
        "Checkpoints let you go back. Changing one thing at a time means you always know what made the game better or worse.",
      ),
      compare(
        "Two ways to ask",
        ["Vague", "Make my game cooler.", "Okay! I changed colors, speeds, and added some stuff. Hope you like it! (Now you have to hunt for what changed.)"],
        ["Clear", "Make the player a bit bigger so it is easier to see. Change only that, and tell me in plain words what you changed.", "Done. The player is a little bigger. Nothing else changed. I ran the game and it works."],
        "Clear asks get small changes you can check by playing. Vague asks get surprises.",
      ),
      makeover(
        "Rewrite this message so the agent knows exactly what you want.",
        "Make the game funner.",
        "Sure! I added lots of new things. (It changed twelve things at once and now the game is hard to understand.)",
        "A good rewrite names ONE change you can see or feel, such as a color, a size, a speed, or a message on screen, says what must stay the same, and asks the agent to explain in plain words.",
        "Pick one thing you can see. For example: 'When the game ends, show Try again in yellow. Keep everything else.'",
      ),
      build(
        "Meet Dodge and make your first change",
        "dodge",
        "Open the Dodge template, press Run, and play it for a minute. Then ask the agent to explain the game in simple words and make ONE change you can see right away.",
        [
          "Explain this game to me like I am 11. How do you play it and what makes you lose? Do not change anything yet.",
          "Make the player purple. Change only that one thing, and tell me in plain words what you changed.",
          "Make the player a little bigger so it is easier to see. Keep everything else the same.",
        ],
        [
          "You pressed Run and played the game",
          "The change you asked for really shows up when you play",
          "You asked for only one change at a time",
          "The agent told you in plain words what it changed",
        ],
      ),
      cel("Game Director", 30, "You told an agent exactly what to build. That is the main skill of this whole course."),
    ]),

    lesson("make-it-move", "Make it move", 1, 15, [
      card(
        "Snappy or floaty?",
        [
          "Press a key and the player moves. That sounds simple. But two games can move the same distance and feel totally different. Game designers call this game feel.",
          "Snappy means the player starts the moment you press and stops the moment you let go. It feels sharp and in your control. Floaty means the player slides on, as if on ice. It feels loose and hard to aim.",
          "Neither one is always right. Ice levels are meant to be slippery! But in Dodge you need to squeeze through small gaps, so snappy is usually better.",
          "To change the feel, you do not need the word for how it works. You say the feeling: 'The player feels slow and sliding. Make it start and stop quickly.' Then you play and judge.",
        ],
        "think",
      ),
      card(
        "Every action needs feedback",
        [
          "When you do something in a game, the game should answer. A tiny puff of dust, a little sound, a flash, a shake. These small answers are called juice.",
          "Juice makes a game feel alive. A coin that just vanishes feels dull. A coin that pops with a ding and a sparkle feels great.",
          "But too much juice is a problem. If the screen shakes every second, you cannot see the blocks. Good juice is quick, small, and never hides what is dangerous.",
          "You can ask the agent for juice in plain words. Then you play and ask: does it help, or does it get in the way?",
        ],
        "happy",
        [
          { label: "Weak request", text: "Add effects." },
          { label: "Strong request", text: "When I change direction, show a tiny puff of dust behind the player. Keep it small and quick so I can still see the blocks." },
          { label: "Your judgement", text: "Play for 30 seconds. Does the puff make the move feel better? Or does it distract you?" },
        ],
      ),
      sort(
        "Snappy or floaty?",
        ["Feels snappy", "Feels floaty"],
        [
          ["You let go of the key and the player stops right away", 0],
          ["The player keeps sliding a long way after you let go", 1],
          ["The player reaches full speed the moment you press", 0],
          ["It takes a whole second to get moving", 1],
          ["You can park the player on a tiny spot every time", 0],
        ],
        "Snappy means the game answers right away and you stay in control. Floaty means the player drifts on its own.",
      ),
      quiz(
        "Your player slides past small gaps. Which message would you send the agent?",
        ["Make it stop faster when I let go of the key", "Make the whole game quicker and a lot harder to play", "Make the blocks smaller so the gaps look bigger"],
        0,
        "Name the feeling you do not like (sliding) and the feeling you want (stopping quickly). The other options change different things in the game.",
      ),
      trace(
        "Making the player feel snappy",
        [
          ["user", "The player in Dodge feels slow and heavy. Make it snappier, but keep it easy to stop exactly where I want. Tell me in plain words what you changed."],
          ["call", "Looks through your game to see how the player moves", "The agent checks your real game first. It does not guess."],
          ["think", "Heavy usually means slow to start and slow to stop. I will make the player quicker and make it stop as soon as you let go."],
          ["call", "Makes the player quicker, then presses Run to try it"],
          ["result", "The game runs. The player zips across the screen very fast, and it is hard to stop on a small gap.", "Quicker is not always better. This is where you judge."],
          ["human", "Better start, but now I overshoot small gaps. Keep the quick start, just make the top speed a little lower."],
          ["think", "The player is too fast at the top end. I will lower the speed a bit and keep the quick stop."],
          ["call", "Lowers the top speed a little and runs the game again"],
          ["result", "The player starts quickly, stops right away, and fits through small gaps."],
          ["final", "The player now starts and stops quickly. I raised the speed first, then lowered it a bit after you said it overshot. Blocks and scoring are unchanged."],
        ],
        {
          at: 5,
          question: "The player now zips past small gaps. What is the best thing to tell the agent?",
          options: [
            "Keep the quick start, but lower the top speed a bit",
            "Undo everything and never touch the speed again",
            "Make it three times faster so it feels exciting",
          ],
          answer: 0,
          explain: "Say what to keep (the quick start) and what to fix (the top speed). A good director gives a small, exact adjustment.",
        },
        "Watch an agent tune game feel, and see how you steer it by playing.",
      ),
      build(
        "Make Dodge feel snappy",
        "dodge",
        "Make Dodge feel snappy: the player starts and stops quickly, but you can still park on a small gap. Then add one small feedback effect, and judge whether it helps.",
        [
          "The player feels slow and floaty. Make it start and stop quicker, like a fast arcade game. Keep the blocks exactly the same. Explain in plain words what you changed.",
          "That is a bit too twitchy. Keep the quick feel, but make it easier to stop on a tiny spot.",
          "When I change direction, show a tiny puff of dust behind the player. Keep it small so I can still see the blocks.",
        ],
        [
          "Letting go of a key stops the player quickly",
          "You can still park on a small gap without overshooting",
          "You used undo once to feel the old version, then decided which you like more",
          "The dust puff helps the game feel better and does not hide the blocks",
          "The agent told you in plain words what it changed",
        ],
      ),
      cel("Feel Finder", 35, "You can name how a game feels and steer an agent toward it. That is real game design."),
    ]),

    lesson("add-a-score", "Add a score", 2, 16, [
      card(
        "Rewards and fair deaths",
        [
          "A good game tells you how you are doing. A score shows it. In Dodge you score by surviving, and your best score is kept until you close the page. That makes you think: one more try!",
          "Rewards make it better. Coins give you something to go for. A little risk makes it fun: the coin is near a block, so do you dare grab it?",
          "Losing should feel fair. A fair death is when you think, 'I messed up.' A cheap death is when you think, 'That was not my fault.' Cheap deaths make players quit.",
          "Examples of cheap deaths: a block appears right on top of you, or the game ends when you only almost touched a block. Fair deaths come from things the player could see coming.",
        ],
        "think",
      ),
      card(
        "Judging by playing",
        [
          "When you ask for coins, do not just check that coins show up. Play and ask yourself: does grabbing one feel good? Does the score go up and stay up? Can I tell a coin from a block at a glance?",
          "A coin must look friendly and a block must look dangerous. If a coin looks like a block, players will run away from it. That is a clarity problem.",
          "Sometimes you spot a bug just by playing. For example, you catch a coin and the score jumps up and then drops back. You do not need to know why. You just describe exactly what you saw to the agent.",
          "The agent can then find the cause. Good bug reports say what you did, what happened, and what you expected.",
        ],
        "think",
        [
          { label: "Weak bug report", text: "The score is broken." },
          { label: "Strong bug report", text: "When I catch a coin, the score jumps up by 10 and then falls back a moment later. I expected it to stay up." },
          { label: "Why it helps", text: "The agent knows what to look for, and you can check the fix by playing the same way again." },
        ],
      ),
      quiz(
        "Which death feels most unfair to a new player?",
        ["A block drops right on top of you at the start", "You moved too slowly and a block you saw hit you", "You grabbed a coin and ran into a block next to it"],
        0,
        "A fair death comes from something the player could see and react to. A block appearing right on top of you gives no chance to react.",
      ),
      trace(
        "Coins that give points, and a bug found by playing",
        [
          ["user", "Add gold coins that fall now and then. When I touch one, it disappears and I get 10 bonus points. Touching a coin should not end the game."],
          ["call", "Looks through your game to see how the score and blocks work"],
          ["think", "Coins can fall like blocks, but touching one should remove it and add points instead of ending the game."],
          ["call", "Adds gold coins and gives 10 points for each one, then presses Run"],
          ["result", "The game runs. Coins fall and disappear when touched. The score goes up by 10... and then drops back a moment later.", "The agent can see this because it plays the game too. A number that jumps and snaps back is a clue."],
          ["human", "When I catch a coin the score goes up by 10 and then falls back. It should stay up."],
          ["think", "The score is being worked out again from scratch all the time, which wipes the bonus. I should keep the coin points in their own place and add them in."],
          ["call", "Keeps coin points separately and adds them to the score, then runs the game again"],
          ["result", "The score jumps by 10 and stays. A new game starts from zero."],
          ["final", "Gold coins fall and give 10 points that stay. The bug was that the score was recalculated and erased the bonus. Now coin points are kept separate and a new game starts fresh."],
        ],
        {
          at: 5,
          question: "You catch a coin and the score snaps back. What is the most helpful thing to tell the agent?",
          options: [
            "Say what you did, saw, and expected",
            "Say the score is broken and ask it to try harder",
            "Ask it to remove coins and use a timer instead",
          ],
          answer: 0,
          explain: "A good bug report says what you did, what happened, and what you expected. The agent can find the cause and you can test the same steps again.",
        },
      ),
      makeover(
        "Rewrite this so grabbing a coin feels rewarding.",
        "Make coins better.",
        "Sure! I made the coins bigger, added spin, and made them fall twice as fast. (Now they are hard to catch and you cannot tell what helped.)",
        "A good rewrite asks for a small, specific feeling when you grab a coin (a pop, a sparkle, a +10 showing for a moment), keeps the coin speed and everything else the same, and asks the agent to explain in plain words.",
        "Think about what you would see and hear in a game you love when you pick something up. Ask for one or two small things.",
      ),
      build(
        "Gold coins and bonus points",
        "dodge",
        "Add gold coins that fall from the top. If the player touches one, it disappears and you get 10 bonus points that stay in your score. Make grabbing one feel good.",
        [
          "Add gold coins that fall now and then. They should look friendly and different from the blocks, a bit smaller and shiny gold. When I touch one, it disappears and I get 10 bonus points. Touching a coin must not end the game.",
          "The bonus points should stay in my score, and a new game should start at zero.",
          "When I grab a coin, show +10 for a second and make a quick little pop. Keep it small. Then explain in plain words what you changed.",
        ],
        [
          "Gold coins fall and disappear when you touch them",
          "Your score goes up by 10 for each coin and does not drop back",
          "A new game after Game Over starts fresh at zero",
          "You can tell a coin from a block at a glance",
          "Grabbing a coin feels good, and a friend died at least once but said it felt fair",
        ],
      ),
      cel("Score Keeper", 40, "You made rewards that feel good and spotted a bug by playing. Good designers do exactly that."),
    ]),

    lesson("make-it-yours-with-sliders", "Make it yours with sliders", 3, 14, [
      card(
        "Knobs on your game",
        [
          "Look at the Tweak panel. You will see sliders with plain names like Player speed and Starting fall speed. Drag one and your game changes right away. Press Run and feel it.",
          "Some tweaks are colors. You get a color picker. Pick a new color for the blocks and they change.",
          "Game designers do this all the time. They change one setting, play, change it again, and play again until it feels right. This is called tuning.",
          "Tuning is how you find the middle. Too easy is boring. Too hard is annoying. The right level makes players say, 'One more try!'",
        ],
        "happy",
      ),
      card(
        "Which slider does what?",
        [
          "Player speed: how fast you move. A higher speed is quicker, but it can be harder to stop in the right place.",
          "Starting fall speed: how fast blocks fall at first. Time between blocks: how long the game waits before the next block. A SMALLER wait means MORE blocks. That one surprises people!",
          "The first 30 seconds matter most. Start gentle so a new player can learn what is dangerous. Then get harder little by little. After a hard moment, give a short rest so players can breathe.",
          "If a slider you want is missing, ask the agent to add it. Say what it should control and what the range should feel like.",
        ],
        "think",
        [
          { label: "Weak request", text: "Make it so I can change stuff." },
          { label: "Strong request", text: "Add a slider called Coin points so I can choose how many points a coin gives, from 1 to 50." },
          { label: "Your judgement", text: "Drag it up and down. Does the score change the way you expected? If not, tell the agent what you saw." },
        ],
      ),
      quiz(
        "You want MORE blocks falling at once. Which change helps?",
        ["Make the time between blocks smaller", "Make the time between blocks bigger", "Make the player speed bigger"],
        0,
        "Time between blocks is how long the game waits before dropping the next block. A shorter wait means more blocks.",
      ),
      sort(
        "Drag a slider or ask the agent?",
        ["Drag a slider or color picker", "Ask the agent"],
        [
          ["Make the player a bit faster", 0],
          ["Change the block color to orange", 0],
          ["Add a shield power-up that protects you once", 1],
          ["Add a brand new slider for coin points", 1],
          ["Make blocks come less often", 0],
        ],
        "Sliders change things that already have a knob. New features and new knobs need the agent.",
      ),
      compare(
        "Asking for a new slider",
        ["Fuzzy", "Make it so I can change stuff.", "Sure! I changed several things for you. (No new sliders appeared, and you cannot tell what is different.)"],
        ["Clear", "Add a slider called Coin points, from 1 to 50, and use it for how many points each coin gives. Tell me in plain words what you did.", "Done. A Coin points slider is in the Tweak panel. Coins now give the number you pick. I tested it at 10 and 25 and the score changed as expected."],
        "Name the slider, say what it controls, and say what the range should be.",
      ),
      build(
        "Tune your game until it feels right",
        "dodge",
        "Use the sliders to make Dodge feel fair and fun. Then ask the agent for one new slider of your own, and set it where you like it.",
        [
          "Add a slider called Coin points, from 1 to 50, that sets how many points each coin gives.",
          "Add a slider called Player width, so I can make the player thinner or wider. Keep the normal width as the starting value.",
          "Tell me in two simple sentences what each new slider changes in the game.",
        ],
        [
          "You dragged at least three sliders and played after each one",
          "You made the game too easy once and too hard once, then found a fair middle",
          "A new slider you asked for shows up in the Tweak panel",
          "Moving the new slider really changes how the game plays",
        ],
      ),
      cel("Tuner", 35, "You turned settings into knobs and tuned a game by playing it. That is how designers make a game feel good."),
    ]),

    lesson("share-it-with-a-grown-up", "Share it with a grown-up", 4, 14, [
      card(
        "Playtest before you share",
        [
          "Before you show a game to anyone, watch someone else play it. This is called playtesting. You will learn things you never noticed yourself.",
          "The best playtest is quiet. Do not explain. Do not help. If they get stuck, that is not their fault. It tells you what to fix in your game.",
          "Watch for these moments: Did they know what to do? Did they die and say 'that was unfair'? Did they smile? Did they ask to play again?",
          "Fix one thing at a time. Ask the agent for one small change, play, and compare. If it feels worse, use undo to go back to the last checkpoint.",
        ],
        "think",
      ),
      card(
        "Download and show it off",
        [
          "The Download button packs your whole game into one file. You can open that file in a web browser or keep it on your computer.",
          "Ask a grown-up before you send it anywhere. Sharing a file with family is great. Putting it on a website or sending it to people you do not know needs a grown-up to help you.",
          "Keep personal things out of your game. Do not put your full name, address, school, or passwords in the game or the file.",
          "One more thing: the in-game AI feature only works inside Game Studio. A downloaded game does not have it. Dodge does not use it, so your game will work fine.",
        ],
        "think",
        [
          { label: "A good playtest question", text: "Without me telling you anything, try to play. What did you think you were supposed to do?" },
          { label: "A good agent message", text: "Add the words 'Arrow keys to move' at the bottom of the screen so new players know what to do. Keep everything else." },
        ],
      ),
      quiz(
        "Your friend plays your game and does not know which keys to press. What is the best fix?",
        ["Add a short line that says which keys to use", "Tell your friend they are playing it the wrong way", "Make the game faster so there is less time to think"],
        0,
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
          ["Your password written in the game", 1],
        ],
        "Game text is fine. Personal details and posting online need a grown-up (and passwords never belong in a game).",
      ),
      build(
        "Finish and share your Dodge game",
        "dodge",
        "Polish your game for another person. Add a clear instruction line and a nice game over message, then playtest with a grown-up or friend, make one fix, and download the file.",
        [
          "Show the words 'Arrow keys or A and D to move' at the bottom of the screen in a light color. Keep everything else the same.",
          "When the game ends, show a friendly message with the final score, like 'Nice try! You scored 42'.",
          "Make ONE fix based on what my playtester said: [write what they said here]. Explain in plain words what you changed.",
        ],
        [
          "A new player can tell how to move without being told",
          "The game over screen shows the final score",
          "You watched someone play without helping and wrote down one thing to fix",
          "You made that fix and the game still works when you press Run",
          "You clicked Download and showed the file to a grown-up",
        ],
      ),
      cel("Game Maker", 50, "You planned it, built it, tuned it, tested it, and shared it. That is the whole game-making loop."),
    ]),
  ],
};
