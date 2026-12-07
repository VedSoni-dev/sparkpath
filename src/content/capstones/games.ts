import type { Capstone } from "@/lib/types";

/** Game courses end with a whole game built from the blank template, stage by stage, like a code.org project. */
export const CAP_GAMES: Record<string, Capstone> = {
  "your-first-real-game": {
    name: "your own arcade game",
    kind: "game",
    hook: "Start from an empty page and finish with a game someone else can pick up and play without you explaining it.",
    goals: [
      "Turn a one-sentence idea into a game that runs, stage by stage, with a coding agent",
      "Play-test every stage and describe what feels wrong in plain words",
      "Ship a finished game as one file a friend can open",
    ],
    brief: [
      "This is the whole course in one project. You start with nothing but a square on a dark screen. You leave with a game that has a goal, a way to lose, a score, and a feel that is yours.",
      "You are the director. The agent writes the code; you decide what the game is, judge every change by playing it, and say exactly what to change. Nobody will ask you what a variable is. They will ask whether your game is fun in the first ten seconds.",
      "Keep it small. One mechanic done well beats five done badly. A good capstone game can be explained in one sentence and learned in one try.",
    ],
    bar: [
      { label: "Too big", text: "\"An open-world RPG with crafting, a story and online multiplayer.\"" },
      { label: "Just right", text: "\"You're a firefly. Dodge the bats, collect light, and the screen gets brighter the longer you last.\"" },
    ],
    stages: [
      {
        title: "The one-sentence game",
        goal: "Decide what your game is and get the player on screen looking like your idea.",
        why: "Every good game starts as one sentence: who you are, what you do, what you're trying to avoid. If you can't say it in one line, it's too big for one build.",
        prompts: [
          "My game: [your one sentence]. Change the yellow square into the player for that game, with a simple shape and colours that fit.",
          "Make the background match the mood of my game. Keep it simple and readable.",
        ],
        checklist: ["I can say my game in one sentence", "The player looks like it belongs in that game", "It still moves with the arrow keys"],
      },
      {
        title: "Movement that feels right",
        goal: "Make moving the player feel good: not too slow, not slippery, never stuck off the screen.",
        why: "Players judge a game in the first three seconds, and most of that is how the controls feel. Tune it by playing, not by guessing.",
        prompts: [
          "Keep the player inside the screen edges. Add a little acceleration so it starts and stops smoothly, not instantly.",
          "Add a slider for how fast the player moves so I can tune it while I play.",
        ],
        checklist: ["The player can't leave the screen", "I played with the speed slider and picked a value I like", "Moving feels smooth, not jerky"],
      },
      {
        title: "Something in the way",
        goal: "Add the thing the player avoids, and make touching it end the round.",
        why: "A game needs a way to lose. Without danger there are no choices, only a toy.",
        prompts: [
          "Add the danger from my game idea: things that come at the player. If one touches the player, the round ends and shows Game Over.",
          "Make the dangers start slow and easy for the first few seconds.",
        ],
        checklist: ["Touching a danger ends the round", "The first few seconds are easy enough to learn in", "I lost at least once on purpose to test it"],
      },
      {
        title: "A reason to keep going",
        goal: "Add a score and a way to play again, so every round has a number to beat.",
        why: "A score turns surviving into a goal. A best score turns one round into ten.",
        prompts: [
          "Add a score that goes up the longer I survive (or when I collect something, if that fits my idea). Show it big at the top.",
          "On Game Over, show my score and my best score, and let me press Space to play again.",
        ],
        checklist: ["The score is easy to read while playing", "Game Over shows my score and best score", "I can restart without reloading the page"],
      },
      {
        title: "Getting harder",
        goal: "Make the game slowly ramp up so a good round has a beginning, middle and end.",
        why: "Fun lives between too easy and too hard. A gentle ramp lets beginners learn and experts sweat.",
        prompts: [
          "Make the game get a little harder every 10 seconds: faster dangers or more of them. Add a slider for how fast it ramps.",
          "My best round lasts about [X] seconds. Tune it so a first-time player lasts about 20 seconds.",
        ],
        checklist: ["Round one feels easy, round thirty feels tense", "A friend or family member lasted about 20 seconds on their first try", "I tuned the ramp with the slider, not just by asking"],
      },
      {
        title: "Juice and polish",
        goal: "Add the small touches that make it feel alive: a hit effect, a sound or a flash, a title screen.",
        why: "Juice is feedback. Every important moment (scoring, getting hit, starting) should be felt, not just counted.",
        prompts: [
          "When I get hit, shake the screen briefly and flash the player. Keep it short so it isn't annoying.",
          "Add a title screen with my game's name and \"Press Space to start\". Add a short sound when I score.",
        ],
        checklist: ["Getting hit is obvious without reading anything", "There is a title screen with the game's name", "Nothing flashes or shakes so much it hurts to watch"],
      },
      {
        title: "Ship it",
        goal: "Watch someone play it cold, fix the one thing that confused them, then download it.",
        why: "You can't see your own game fresh. The first silent play-test by someone else shows you the one fix that matters most.",
        prompts: [
          "A tester didn't understand [what confused them]. Fix that in the simplest way, without adding text walls.",
          "Check the game for anything that could break: restarting many times, holding keys, resizing the window.",
        ],
        checklist: ["Someone played it without me explaining anything", "I fixed the one thing that confused them", "I downloaded the game and it opens on its own"],
      },
    ],
    rubric: [
      "They understood what to do within ten seconds.",
      "They lost at least once and wanted to try again.",
      "You can explain every change you asked for and why, without talking about code.",
    ],
    recap: [
      "A finished game is one sentence done well: a player, a danger, a score and a ramp.",
      "You directed every change and judged it by playing, which is the real skill.",
      "A silent play-test by someone else finds the fix that matters most.",
    ],
    tryIt: "Send the downloaded file to two people. Ask each for their best score and the moment they first got confused.",
    badge: "Game Shipped",
  },
  "build-a-platformer-with-an-agent": {
    name: "a complete platformer",
    kind: "game",
    hook: "Go from a lone square to a platformer with real jumping, a level, hazards, a camera, a menu and a file you can send to anyone.",
    goals: [
      "Direct a coding agent through gravity, jumping, level layout, hazards and a scrolling camera",
      "Tune jump feel and difficulty yourself with sliders instead of guessing",
      "Ship a platformer with a menu, a finish line and a way to retry",
    ],
    brief: [
      "You will build one platformer from the blank template: a character that runs and jumps, a level worth crossing, things that hurt, a camera that follows, and a menu around it all. By the end it is a game with a start and a finish, not a tech demo.",
      "You never have to write the code. Your job is the part the agent cannot do: deciding how a jump should feel, where the first gap goes, how mean the enemies are, and noticing when a level is unfair.",
      "A good platformer teaches itself. The first screen should show a jump, the second should ask for a better one, and the last should ask for everything you have learned.",
    ],
    bar: [
      { label: "Weak", text: "\"Add gravity and platforms.\" (Floaty, the level is a flat strip, nothing to fear.)" },
      { label: "Strong", text: "\"Make the jump snappy: quick up, a little faster down. Let me tap for a short hop and hold for a high one. Add a slider for jump height.\"" },
    ],
    stages: [
      {
        title: "A hero that falls and lands",
        goal: "Give your square gravity and a floor, so it falls, lands and walks left and right.",
        why: "Everything in a platformer sits on the ground. If landing feels wrong, nothing built on top of it will feel right.",
        prompts: [
          "Add gravity so the player falls and lands on a solid floor. Left and right arrows walk. Change the player into a small character that fits a [theme: robot, fox, ghost...].",
          "Add a slider for how strong gravity is, so I can test heavy and light feelings.",
        ],
        checklist: ["The player lands and stops cleanly, with no sinking into the floor", "Walking feels steady, not slidey", "I tried the gravity slider and picked a value on purpose"],
      },
      {
        title: "A jump worth practicing",
        goal: "Make jumping feel great: a tap hops, a hold leaps, and you can still jump a tiny moment after leaving a ledge.",
        why: "The jump is the whole verb of the game. Small kindnesses, like a short grace window at ledges, are what make players say it feels good without knowing why.",
        prompts: [
          "Add jump on Space. A quick tap should hop low, holding should jump higher. Add a slider for jump height.",
          "Let the player still jump for a split second after walking off an edge, and remember a jump press made just before landing.",
        ],
        checklist: ["A tap and a hold feel clearly different", "I can jump off a ledge edge without it feeling unfair", "I could not get the player stuck in the air"],
      },
      {
        title: "Build a level on purpose",
        goal: "Lay out a level with platforms, gaps and a goal flag, with one new idea per section.",
        why: "A level is a lesson. Good ones introduce one challenge safely, then test it, then mix it with the last one.",
        prompts: [
          "Build a level from a simple map I can edit easily. Include: a safe start, a first small gap, stairs of platforms, a longer gap, and a goal flag at the end.",
          "Place the platforms so the first gap is impossible to fall into by accident, but the second one needs a real jump.",
        ],
        checklist: ["I can reach the goal flag and see a win message", "The first gap teaches the jump before it tests it", "Every gap is crossable but not trivial"],
      },
      {
        title: "Hazards and enemies",
        goal: "Add spikes and a walking enemy, with a clear way to be hurt and to restart.",
        why: "Danger gives the jump a reason. Fairness decides whether dying feels like a lesson or a cheat.",
        prompts: [
          "Add spikes that send me back to the last checkpoint, and one enemy that walks back and forth on a platform. Jumping on its head defeats it.",
          "Add a checkpoint flag halfway through, and 3 lives shown at the top. Add a slider for enemy speed.",
        ],
        checklist: ["I can see every hazard before I reach it", "Dying always sends me somewhere sensible", "I beat the enemy by jumping on it and it felt satisfying"],
      },
      {
        title: "A camera and a bigger world",
        goal: "Make the level longer than one screen, with a camera that follows you smoothly.",
        why: "A bigger world is a bigger promise. The camera must show what is coming without making the player seasick.",
        prompts: [
          "Make the level about three screens wide and have the camera follow the player smoothly. Keep a little space visible ahead of me.",
          "Add a parallax background with two layers moving at different speeds. Keep the colours calm so the platforms stay easy to read.",
        ],
        checklist: ["I can always see where I'm about to land", "The camera never jerks or shows empty space past the level", "The background does not distract from the platforms"],
      },
      {
        title: "Menu, collectibles, polish",
        goal: "Add a title screen, collectible coins, a win screen and small effects like a landing puff.",
        why: "Polish is how a project becomes a game. Menus tell people it is finished, and small effects tell them it is alive.",
        prompts: [
          "Add a title screen with the game's name and \"Press Space to start\", a win screen with my coin count, and 10 coins to collect around the level.",
          "Add a puff when landing, a sparkle on coins and a short flash when hurt. Add a mute button.",
        ],
        checklist: ["The menu, the game and the win screen all connect", "Collecting coins feels rewarding", "The effects are subtle: I can still see my character"],
      },
      {
        title: "Test hard, fix, and ship",
        goal: "Watch a fresh player try it, fix the unfair spot, and download the finished game.",
        why: "The place you stop noticing is the place a new player gets stuck. A silent play-test finds that spot in two minutes.",
        prompts: [
          "A tester kept dying at [the spot]. Make that section fairer without removing the challenge entirely.",
          "Check for problems: pressing keys while paused, restarting after winning, falling off the world, and a very small window.",
        ],
        checklist: ["A new player finished it, or got stuck in a fair place", "I fixed the one spot where they struggled unfairly", "I downloaded it and it opens on its own"],
      },
    ],
    rubric: [
      "A new player can learn to jump in the first screen without instructions.",
      "Every death feels like the player's fault, not the game's.",
      "The game has a start, a finish and a reason to try the level again.",
    ],
    recap: [
      "Jump feel is tuned by playing with sliders, not by writing numbers.",
      "A level is a sequence of lessons: show it, test it, mix it.",
      "Fair hazards, a clear camera and a clean menu turn a prototype into a game.",
    ],
    tryIt: "Send your platformer to someone who plays games and ask which jump or gap felt best, and which felt unfair.",
    badge: "Platformer Built",
  },
  "making-ai-powered-games": {
    name: "a game with a real AI mechanic",
    kind: "game",
    hook: "Build a whole game where AI is part of how you play, and make it fast, safe and fair enough that you can share it.",
    goals: [
      "Make AI a core mechanic (a talking character, a judge of answers, or a maker of levels), not a gimmick",
      "Keep AI fast, safe and fair, with fallbacks when it is slow and rules the AI cannot overrule",
      "Ship a polished game that still works when the AI does not",
    ],
    brief: [
      "You will build one game from the blank template where AI does something the game could not do without it: chat with a character, judge a creative answer, or invent the next level. Pick one and build the whole game around it.",
      "AI is unpredictable, slow sometimes and occasionally wrong. A good AI game plans for all three. The game, not the AI, owns the score, the rules and what is allowed on screen.",
      "Good looks like this: when the AI shines, the player grins. When it stalls, nobody notices because the game has a backup.",
    ],
    bar: [
      { label: "Weak", text: "\"A chatbot bolted onto a game. The AI decides the player's score and the game freezes when it's slow.\"" },
      { label: "Strong", text: "\"A shopkeeper who haggles in character, a 2-second timer that falls back to a stock reply, and a score the game computes itself.\"" },
    ],
    stages: [
      {
        title: "Pick the AI's job",
        goal: "Choose one job for AI (a character who talks, a judge of answers, a level maker) and write the game idea around it.",
        why: "AI works best when it has one clear job. If the game would be just as good without it, the AI is decoration.",
        prompts: [
          "My game idea: [one sentence]. The AI's job is [a character who talks / judges answers / makes the next level]. Set up the screen so that job has a place: a character area, an answer box, or a level area.",
          "Turn the yellow square into the player for my game, and add a simple dark background that fits the theme.",
        ],
        checklist: ["I can say what the AI does that the game could not do without it", "The game idea fits in one sentence", "The screen has a clear place for the AI's part"],
      },
      {
        title: "Give the AI a character",
        goal: "Write the AI's personality and rules in a short brief, and make it talk in the game.",
        why: "A character with a clear voice and clear limits is more fun and easier to keep safe than an open-ended chatbot.",
        prompts: [
          "Add a character called [name] who talks to the player using the game AI. Personality: [short description]. They always reply in two sentences or fewer and stay in character.",
          "Make the character refuse to discuss anything outside the game world and steer back to the game politely.",
        ],
        checklist: ["The character sounds the same every time I talk to it", "Replies are short enough to read at a glance", "I tried to make it break character, and it stayed in the game"],
      },
      {
        title: "Make the AI matter",
        goal: "Build the mechanic around the AI so the player's choices change what the AI does and what happens next.",
        why: "A mechanic means the AI's output changes the game. If you can ignore the AI and still win, it is a decoration.",
        prompts: [
          "Use the AI's answer to change the game: the character's mood changes what they offer, the judge's verdict unlocks the next area, or the new level gets built from the AI's idea. Show the effect clearly on screen.",
          "Add a small meter (trust, mood, or difficulty) that the AI's responses move up or down, and show it on screen.",
        ],
        checklist: ["What I say or do changes what the AI says", "The AI's response changes something I can see in the game", "Winning needs the AI, not just luck"],
      },
      {
        title: "Fast: never leave them waiting",
        goal: "Show a clear waiting state and a fallback so a slow or failed AI never freezes the game.",
        why: "AI can take seconds or fail outright. Players forgive a short wait with a clue, and they never forgive a frozen screen.",
        prompts: [
          "While the AI is thinking, show a fun waiting animation. If it takes longer than [3] seconds or fails, use a pre-written fallback reply so the game keeps going.",
          "Write 8 good fallback replies for the character so the fallback does not feel repetitive.",
        ],
        checklist: ["I can see something happening while the AI thinks", "I tested the fallback by forcing a failure and the game kept going", "The fallback replies don't feel like a different character"],
      },
      {
        title: "Rules the AI can't break",
        goal: "Make the game decide the score and the rules, and keep the AI's words kid-safe and on-topic.",
        why: "Never let the AI alone decide something that matters, like the final score. AI can suggest, but the game checks.",
        prompts: [
          "Make the game compute the score from clear rules. The AI may only give a suggestion that the game checks before it counts. Cap the points one answer can earn.",
          "Check the AI's text before showing it: block anything unsafe or off-topic and show a safe fallback line instead.",
        ],
        checklist: ["The score cannot be changed just by asking the AI nicely", "I tried to trick it into giving me free points and it did not work", "Nothing unsafe or off-topic reaches the screen"],
      },
      {
        title: "Polish, title screen, and win",
        goal: "Add a title, a clear goal, an ending and enough effects that the game feels finished.",
        why: "A player must know the goal in ten seconds. Polish also hides the AI's seams, so waiting and fallbacks feel designed.",
        prompts: [
          "Add a title screen with the game's name and a one-line goal, an ending screen with the result, and a button to play again.",
          "Add short sounds and a small animation for good and bad outcomes. Add a mute button.",
        ],
        checklist: ["A stranger understands the goal from the title screen", "The ending feels earned", "I can replay without reloading the page"],
      },
      {
        title: "Ship your AI game",
        goal: "Have a fresh player try to break it, fix the weak spot, then download the game.",
        why: "Real players do things you never imagined, especially with AI. One cold play-test shows the fix that matters.",
        prompts: [
          "A tester typed [what they tried] and the game behaved badly. Fix that without changing the rest of the game.",
          "Check every case: slow AI, failed AI, empty answers, very long answers, rapid repeated presses and restarting many times.",
        ],
        checklist: ["A new player enjoyed the AI part", "I fixed the one thing they broke or found confusing", "I downloaded it and it opens on its own"],
      },
    ],
    rubric: [
      "The AI changes what happens in the game, and the player can tell.",
      "If the AI is slow or down, the game keeps going and nobody feels stuck.",
      "The score and rules belong to the game, so no one can talk the AI into winning.",
    ],
    recap: [
      "An AI mechanic has one clear job and changes the game in a way the player can see.",
      "Fast means a waiting state and fallbacks, so slow AI never freezes the game.",
      "Fair means the game owns the score and checks what the AI says.",
    ],
    tryIt: "Give your game to a friend and watch them try to trick the AI. Note every trick that worked and fix the first one.",
    badge: "AI Game Shipped",
  },
  "make-a-game-with-ai": {
    name: "your own catch-and-collect game",
    kind: "game",
    hook: "Build a whole catch game from a blank screen, with a score, a goal, and a link or file your friends can play.",
    goals: [
      "Describe a game in plain words and watch the AI build it",
      "Change one thing at a time and play-test after each change",
      "Finish and share a game with a score and a title screen",
    ],
    brief: [
      "You will make a catch game. Things fall from the sky. You move a basket, a net or a hungry monster to catch the good ones and dodge the bad ones. You pick the theme.",
      "You are the boss. The AI does the typing. You decide what falls, how fast, and what feels fun. Then you play it and say what to change.",
      "A good catch game is easy to start and hard to put down. Your friend should get it in five seconds.",
    ],
    bar: [
      { label: "Too vague", text: "\"Make a fun game.\"" },
      { label: "Just right", text: "\"Stars fall from the sky. I move a bucket left and right to catch them. Bombs fall too. Touch a bomb and the game ends.\"" },
    ],
    stages: [
      {
        title: "Describe your catch game",
        goal: "Tell the AI what falls, what you move, and what you want to catch.",
        why: "The AI builds what you say. A clear sentence gets a clear game.",
        prompts: [
          "Make a catch game. I move a [basket, net, or monster] left and right. [Stars, fruit, or coins] fall from the top. Catch them to get points.",
          "Make the background look like [space, a forest, or a candy shop].",
        ],
        checklist: ["I can move my catcher with the arrow keys", "Things fall from the top", "The look matches my theme"],
      },
      {
        title: "Catch things, get points",
        goal: "Make catching a good thing give you a point, and show the score.",
        why: "A score tells you that you are doing well. It makes you want to play again.",
        prompts: [
          "When I catch a good thing, it disappears and I get 1 point. Show my score in big letters at the top.",
          "If I miss a good thing, I lose a life. I start with 3 lives. Show hearts at the top.",
        ],
        checklist: ["My score goes up when I catch something", "I can see my lives", "I lose a life when I miss one"],
      },
      {
        title: "Add a bad thing",
        goal: "Add something to dodge, so you have to think about what you catch.",
        why: "If you catch everything, there is no choice. A bad thing makes you look before you move.",
        prompts: [
          "Add a bad thing that falls too, like a [bomb or rotten apple]. If I catch it, I lose a life. Make it look different from the good things.",
          "Make the bad thing fall less often than the good things.",
        ],
        checklist: ["I can tell the good and bad things apart at a glance", "Catching a bad thing hurts", "There are still more good things than bad things"],
      },
      {
        title: "Get faster and more fun",
        goal: "Make it get a little harder as you score, with a slider so you can tune it.",
        why: "A game that stays the same gets boring. Slowly getting harder keeps it exciting.",
        prompts: [
          "Every 10 points, make things fall a bit faster. Add a slider for how fast things fall.",
          "Play it, then tell me if it is too easy or too hard. Adjust until a new player can get 10 points.",
        ],
        checklist: ["It is easy at the start", "It gets harder as I score", "I used the slider to find a speed I like"],
      },
      {
        title: "Fix the bugs",
        goal: "Play it on purpose to find a problem, then tell the AI what happened.",
        why: "Every game has bugs. Say what you saw, and the AI can fix it.",
        prompts: [
          "I found a problem: [what you saw]. It happens when [what you did]. Please fix it.",
          "Check the game for problems: my catcher leaving the screen, the score going below zero, and playing again after Game Over.",
        ],
        checklist: ["My catcher cannot leave the screen", "I can press a key to play again after Game Over", "I fixed at least one real bug"],
      },
      {
        title: "Finish and share it",
        goal: "Add a title screen and a Game Over screen, then download your game and show a friend.",
        why: "A title screen tells players it is a real game. Showing a friend is the best test.",
        prompts: [
          "Add a title screen with my game's name and \"Press Space to start\". On Game Over, show my score and my best score.",
          "Pick a funny name for my game and put it on the title screen.",
        ],
        checklist: ["The title screen shows my game's name", "Game Over shows my score and best score", "A friend played it and I downloaded it"],
      },
    ],
    rubric: [
      "A friend knows what to do without me telling them.",
      "It is easy at the start and a bit harder later.",
      "I can say what I asked for at each step and why.",
    ],
    recap: [
      "A clear sentence gives you a clear game.",
      "Change one thing at a time, then play it.",
      "A friend playing your game shows you the best fix.",
    ],
    tryIt: "Show your game to a friend or a grown-up. Ask for their best score, then try to beat it.",
    badge: "Catch Game Maker",
  },
  "game-studio-jr": {
    name: "a game from your own idea",
    kind: "game",
    hook: "Pick a kind of game, make it yours with sliders, and share a finished game with a grown-up.",
    goals: [
      "Choose a game idea and ask the AI to build it step by step",
      "Use sliders to tune how your game feels",
      "Finish a game with a score and share it",
    ],
    brief: [
      "You will make a game from your own idea. First you pick a kind: a maze runner, a dodge game, or a jumper. Then you make it yours with your own look, rules and sliders.",
      "You tell the AI what to build. You play it. You say what to fix. Then you do it again. That is how real game makers work.",
      "A good game is short, clear and fun to try twice. Aim for a game someone can learn in one try.",
    ],
    bar: [
      { label: "Too much", text: "\"A giant world with 50 levels and a boss.\"" },
      { label: "Just right", text: "\"A little robot runs through a maze, grabs 5 batteries and gets to the door.\"" },
    ],
    stages: [
      {
        title: "Pick your kind of game",
        goal: "Choose one kind of game and describe your own version.",
        why: "A small idea gets finished. Pick one kind, then add your own twist.",
        prompts: [
          "Make a maze game. I am a [tiny robot, mouse, or ghost]. I must find the exit. Walls stop me.",
          "Make a dodge game. I am a [fish, bird, or spaceship]. Things come at me and I must not touch them.",
          "Make a jumper game. I am a [bunny, kid, or cube]. I jump over things as they slide toward me.",
        ],
        checklist: ["My game has a player I can move", "I know the goal of my game", "It looks like my idea, not just a yellow square"],
      },
      {
        title: "Make it move",
        goal: "Make the player move in a way that feels good.",
        why: "If moving feels bad, the whole game feels bad. Play it and fix it first.",
        prompts: [
          "Keep my player inside the screen. Make moving smooth, not jumpy.",
          "Add a slider for how fast my player moves. I want to test it.",
        ],
        checklist: ["My player cannot leave the screen", "Moving feels smooth", "I used the speed slider"],
      },
      {
        title: "Add a goal and a score",
        goal: "Give your game something to collect or survive, and show a score.",
        why: "A score gives you a number to beat. That is why people play again.",
        prompts: [
          "Add things to collect: [batteries, stars, or fish]. Each one gives me 1 point. Show my score big at the top.",
          "If I touch something bad, the game ends. Show Game Over and let me press Space to play again.",
        ],
        checklist: ["My score goes up when I get something", "Touching a bad thing ends the game", "I can play again after Game Over"],
      },
      {
        title: "Make it yours with sliders",
        goal: "Add sliders for the things that change how your game feels, then pick your best settings.",
        why: "Sliders let you test ideas fast. You decide what feels best, not the AI.",
        prompts: [
          "Add sliders for how fast the bad things move and how many there are. Let me change them while I play.",
          "Play with the sliders and find the best settings. Then make those the starting settings.",
        ],
        checklist: ["I can change the sliders while I play", "I found settings that are fun but not too hard", "My best settings are the starting ones"],
      },
      {
        title: "Add your own style",
        goal: "Change the colours, add a title screen and a sound, so it feels like your game.",
        why: "Little touches make a game feel like yours. They also tell players it is finished.",
        prompts: [
          "Add a title screen with my game's name. Use colours that fit my game.",
          "Add a small sound when I get a point and a different one when I lose.",
        ],
        checklist: ["The title screen shows my game's name", "The colours fit my idea", "Nothing is too loud or flashy"],
      },
      {
        title: "Share it with a grown-up",
        goal: "Let a grown-up play it, listen to what they say, fix one thing and download your game.",
        why: "Someone new sees problems you cannot. One fix from a real player makes your game better.",
        prompts: [
          "A grown-up got confused by [what they said]. Fix it in a simple way.",
          "Check my game for problems: playing many times in a row, holding keys down, and a small window.",
        ],
        checklist: ["A grown-up played it without help", "I fixed one thing they found confusing", "I downloaded my game and it opens on its own"],
      },
    ],
    rubric: [
      "A grown-up knew what to do in ten seconds.",
      "My game is fun to try twice.",
      "I can say which slider settings I chose and why.",
    ],
    recap: [
      "A small idea is the one you finish.",
      "Sliders let you test your own ideas fast.",
      "A new player shows you what to fix.",
    ],
    tryIt: "Ask a grown-up for their best score, then change one slider to make your game harder for them.",
    badge: "Game Studio Maker",
  },
};
