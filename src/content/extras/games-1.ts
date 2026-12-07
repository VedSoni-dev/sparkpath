import type { LessonExtra, Step } from "@/lib/types";

type Ex = Extract<Step, { type: "example" }>;
const ex = (title: string, context: string, setup: string, steps: string[], takeaway: string): Ex => ({ type: "example", title, context, setup, steps, takeaway });

export const EXTRAS_GAMES_1: Record<string, LessonExtra> = {
  "your-first-real-game/how-games-actually-work": {
    hook: "A game that looks alive is really a short loop repeated 60 times a second. When something feels wrong, which part of the loop is it?",
    goals: [
      "Name the three jobs in every game loop: noticing you, deciding what happens, and showing it",
      "Explain why a game can feel faster on a faster screen",
      "Describe a problem to the agent by saying what you did and what you saw",
    ],
    examples: [
      ex(
        "The square that will not move",
        "In the studio",
        "June opens the blank template and asks the agent to change how the square moves. Afterwards, pressing the arrow keys does nothing.",
        [
          "She asks herself: did the game fail to notice me, decide wrongly, or show wrongly? The square is still on screen, so showing works.",
          "She tells the agent: \"I press the right arrow and nothing happens, but the square is drawn fine. It feels like the game is not noticing my keys.\"",
          "The agent explains in plain words that its last change had stopped the game from listening to the arrow keys, and shows what it changed.",
          "She runs it again, presses right, and the square slides across. She keeps the checkpoint.",
        ],
        "Saying what you did and what you saw, and which of the three parts it feels like, points the agent at the right place.",
      ),
      ex(
        "Two monitors, two speeds",
        "At a friend's house",
        "Kenji shows his dodge game on his cousin's gaming monitor. His own laptop screen is slower.",
        [
          "On the fast monitor the game feels more than twice as fast, and the blocks rain down in a panic.",
          "Kenji realises the game takes one step per screen refresh, so a faster screen means more steps every second.",
          "He asks the agent: \"Make movement follow real time so the game feels the same on any screen. Explain in plain words what you changed.\"",
          "He tests on both screens and his cousin says it feels the same as the laptop.",
        ],
        "A game tied to the screen's refresh feels different on other screens. Ask the agent to follow real time, then test on another screen.",
      ),
      ex(
        "The timer that said undefined",
        "When it goes wrong",
        "Abena asks the agent for a timer in the corner. The first run shows a word instead of a number.",
        [
          "The corner says \"Time: undefined\". The game itself still plays.",
          "Abena tells the agent exactly that, copying the words from the screen.",
          "The agent explains that it had drawn the timer but never started it at zero, fixes that, and shows a short list of what changed.",
          "She plays for ten seconds and watches it count up. Nothing else about the game changed.",
        ],
        "A message on the screen is a clue. Pass the exact words to the agent and ask it to explain the fix.",
      ),
    ],
    practice: [
      {
        type: "sort",
        title: "Which part of the loop is the problem in?",
        bins: ["Did not notice me", "Decided wrongly", "Showed it wrongly"],
        items: [
          { text: "Pressing Space does nothing at all", bin: 0 },
          { text: "The player moves left when you press right", bin: 1 },
          { text: "The player moves correctly but leaves a smeared trail on the screen", bin: 2 },
          { text: "The score goes up by 2 each moment instead of 1", bin: 1 },
          { text: "The text is the same colour as the background", bin: 2 },
        ],
        explain: "Noticing is what the game hears from you, deciding is what it does about it, and showing is what you see.",
      },
      {
        type: "quiz",
        question: "Which report will help the agent most?",
        options: [
          "I press the right arrow and the square does not move, as if it ignores my keys",
          "Something is off with the game. Please look through everything and fix whatever is wrong",
          "The game is broken after your last change, so go back and do the whole thing again",
        ],
        answer: 0,
        explain: "It says what you did, what you saw and which part it feels like. The other two make the agent guess.",
      },
    ],
    recap: [
      "Every game notices you, decides what happens and shows the result, again and again.",
      "The game remembers things like positions and score. Showing only paints them.",
      "A game that takes one step per screen refresh feels faster on a faster screen.",
      "Describe problems by saying what you did, what you saw and which part of the loop it feels like.",
    ],
    vocab: [
      { term: "Game loop", def: "The repeating cycle of noticing what you do, deciding what happens and showing it." },
      { term: "Frame", def: "One pass through the loop, and one picture on the screen." },
      { term: "Refresh rate", def: "How many times a second the screen updates its picture. Most screens do 60." },
    ],
    tryIt: "In the blank template, drag the Player speed slider and play. Then ask the agent to explain how the game works in plain words, without changing anything.",
  },

  "your-first-real-game/plan-it-with-an-agent": {
    hook: "The fastest way to get a broken game is to ask for the whole game at once. What does a better first message look like?",
    goals: [
      "Write a one-sentence pitch for a small game",
      "Ask an agent for a plan before it changes anything",
      "Split a big step into steps you can judge in ten seconds",
    ],
    examples: [
      ex(
        "The pitch in one sentence",
        "A school club",
        "Jin joins the game club and wants to make a game about a robot collecting batteries.",
        [
          "The club leader asks for one sentence: who you control, what you collect or avoid, and how you lose.",
          "Jin writes: \"You are a robot catching falling batteries, and you lose when three hit the floor.\"",
          "That sentence already says what to build first: a catcher, falling things, and a miss count.",
          "Everything else, like shops and levels, goes on a later list.",
        ],
        "A one-sentence pitch tells you what the smallest playable game is.",
      ),
      ex(
        "Plan first, no changes",
        "Using the agent",
        "Carlos types a request to the agent before touching anything.",
        [
          "His message: \"I want a game where you dodge snowballs. Write a numbered plan of at most five small steps, and tell me how to check each by playing. Do not change anything.\"",
          "The agent replies with five steps. Step 4 says \"add levels, bosses and a shop\".",
          "Carlos replies: \"Step 4 is too big. Split it into steps of one feature each.\"",
          "Only after the plan looks right does he say \"Do step 1 only\".",
        ],
        "A plan is cheap to change. Work you did not ask for is expensive to review.",
      ),
      ex(
        "The giant first message",
        "When it goes wrong",
        "Fatima asks an agent for \"a full game with levels, bosses, power-ups and a shop\" in a single message.",
        [
          "The agent changes almost everything at once and adds several new pieces.",
          "Fatima runs it and the game shows an error on start. She cannot tell which new feature caused it.",
          "She uses the checkpoint to undo, then restarts with one small step: change the block colour. That works, so she builds from there.",
          "A week later she is proud of a small game that works, instead of a big one that does not.",
        ],
        "Big changes hide problems. Small steps make the last thing you did the obvious suspect.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which message is the best first step to give the agent?",
        options: [
          "Make the game feel more professional, with better visuals and a polished look",
          "Make the falling blocks white and change nothing else. Tell me in plain words what you changed",
          "Add everything a good game needs, then show me the finished result when you are done",
        ],
        answer: 1,
        explain: "It asks for one change, says what to leave alone and can be judged by playing. The others cannot be checked.",
      },
      {
        type: "sort",
        title: "A step you can check, or one you cannot?",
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
      "Ask the agent for a numbered plan and say it must not change anything yet.",
      "Do one step, play, look at what changed, then keep it or undo it.",
      "Split any step that hides more than one feature.",
    ],
    vocab: [
      { term: "Smallest playable version", def: "The smallest version of the game that someone can actually play." },
      { term: "Checkpoint", def: "A saved point after an agent turn that you can undo back to." },
      { term: "Scope", def: "How much a project tries to do. Smaller scope finishes faster." },
    ],
    tryIt: "Write a one-sentence pitch for your own dodge game, ask the agent for a 5-step plan with no changes, and shrink any step that is too big.",
  },

  "your-first-real-game/player-and-controls": {
    hook: "Moving diagonally is about 41 percent faster than moving straight, unless someone fixes it. Why, and how would you notice?",
    goals: [
      "Describe how controls should feel: quick, fair and forgiving",
      "Spot the zoom you get on diagonals and ask for it to be evened out",
      "Direct a controls change with a feeling, a boundary and a test of odd keys",
    ],
    examples: [
      ex(
        "Tuning the feel",
        "In the studio",
        "Hana plays the dodge template and finds the ship twitchy.",
        [
          "She drags the Player speed slider down and the ship feels heavy. She drags it up and it feels nervous.",
          "She settles near the middle, then tells the agent: \"The ship feels a little heavy to start. Make it respond faster, but keep the top speed the same.\"",
          "She plays before and after, three rounds each, and the new version feels crisper.",
          "She keeps the checkpoint and moves on.",
        ],
        "Use the sliders to find the right range, then describe the feeling you still want to change.",
      ),
      ex(
        "The diagonal problem",
        "A top-down game",
        "Omar adds up and down movement to a game. Players say the ship zooms when two keys are held.",
        [
          "Holding only right moves the ship at a steady speed.",
          "Holding right and down together makes the ship feel clearly faster.",
          "Omar tells the agent: \"The ship zooms when I hold two keys. Make speed the same in every direction.\"",
          "The agent explains in plain words that diagonal steps were too long, shortens them, and Omar tests every direction.",
        ],
        "A diagonal is a longer path. Players notice the zoom before they know why, so report the feeling.",
      ),
      ex(
        "Controls that stop working",
        "When it goes wrong",
        "Nadia's game works, then suddenly the A key stops moving the player. She had pressed Caps Lock by accident.",
        [
          "No error message appears. The game just seems to ignore the key.",
          "She tests: with Caps Lock on, A does nothing. With it off, A works.",
          "She tells the agent: \"When Caps Lock is on, A and D stop working. Make the controls work the same either way.\"",
          "The agent fixes it and she tests Shift, Caps Lock, and holding two keys.",
        ],
        "Some problems show no error. Test odd inputs like Shift and Caps Lock yourself, then report exactly what you pressed.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which request will get you the smallest, easiest-to-judge change?",
        options: [
          "Make the controls feel better and more modern, like a professional game",
          "Add W and S for up and down near the bottom. Change nothing else",
          "Rewrite the controls from scratch so everything is consistent and clean",
        ],
        answer: 1,
        explain: "It names the keys, the area and what to leave alone. The others invite the agent to change a lot.",
      },
      {
        type: "quiz",
        question: "A tester says the ship \"feels like it is on ice\". What should you ask for?",
        options: [
          "Make the ship stop sooner when I let go, without changing its top speed",
          "Make the ship move faster so it feels more lively and responsive overall",
          "Make the ship heavier so it feels less slippery when it moves around",
        ],
        answer: 0,
        explain: "\"On ice\" is about stopping, not speed. Naming what to change and what to keep gets the right fix.",
      },
    ],
    recap: [
      "Controls should answer quickly, stay on screen and work with the keys players expect.",
      "Diagonal movement can feel faster than straight movement. Report the feeling and ask for it to be evened out.",
      "Describe the feeling you want, name the boundary and say what must not change.",
      "Test odd inputs like Shift and Caps Lock, and report exactly what you pressed.",
    ],
    vocab: [
      { term: "Game feel", def: "How a game responds in your hands: snappy, floaty, heavy, twitchy." },
      { term: "Edge of the screen", def: "The limit a player should not be able to leave. Good games keep players inside it." },
      { term: "Diagonal speed", def: "How fast you move when holding two directions at once. It should match straight movement." },
    ],
    tryIt: "Ask the agent to add a quick dash when you hold Shift, with a slider for how strong it is. Judge it by playing, not by reading.",
  },

  "your-first-real-game/collisions-score-and-game-over": {
    hook: "A friend loses and says \"that block never touched me!\" Is your game broken, or just unfair?",
    goals: [
      "Explain what a hitbox is and why it can be smaller than the picture",
      "Describe a fair loss versus a cheap loss",
      "Check that a new round starts completely fresh",
    ],
    examples: [
      ex(
        "A fair near miss",
        "Playtesting",
        "Keisha's friends keep complaining: \"That block never touched me!\"",
        [
          "The player is drawn as a wide ship, and the game counts every corner of that shape as a hit.",
          "Corners of the ship feel like empty space, so near misses count as hits.",
          "Keisha asks the agent to make the hit area a little smaller than the drawn ship, while still drawing the full ship.",
          "Friends say it feels fair now, and Keisha adds a slider so she can tune it.",
        ],
        "The hit area does not have to match the drawing. Feel matters more than precision.",
      ),
      ex(
        "Three lives and a blink",
        "A game jam",
        "Rahul watches players quit after one hit.",
        [
          "One touch ends the game, and players get one try per minute.",
          "He asks for 3 lives, with a blink and about a second of safety after each hit.",
          "Players now lose a life, see the blink, understand what happened and keep going.",
          "A friend says: \"I died but it felt fair. One more go.\"",
        ],
        "Lives and a short safe moment turn a harsh ending into a lesson the player can learn from.",
      ),
      ex(
        "Old coins in round two",
        "When it goes wrong",
        "Diego adds coins. They work in the first round. After game over and restart, old coins hang in the air.",
        [
          "The agent had set up coins for round one but never cleared them when a new round began.",
          "On restart, blocks and score reset, but coins kept their old positions.",
          "Diego says: \"After restart there are old coins still on screen. Make every new round start completely fresh and tell me everything you reset.\"",
          "He plays three rounds in a row to confirm every round starts clean.",
        ],
        "Anything that changes during a round has to be put back at the start of the next one. Test restarts, not just the first round.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "A shield pickup is added but never cleared between rounds. What will players see?",
        options: [
          "The shield never appears, so players get no benefit from it",
          "A shield from the last round is still active after restart",
          "The game shows a warning message when the round starts",
        ],
        answer: 1,
        explain: "Leftovers from last round are the usual restart problem. Every changing thing must be put back at the start of a round.",
      },
      {
        type: "sort",
        title: "A fair loss or a cheap loss?",
        bins: ["Fair", "Cheap"],
        items: [
          { text: "You saw the block coming and moved the wrong way", bin: 0 },
          { text: "The block touched only the empty corner of your ship's picture", bin: 1 },
          { text: "A block appeared right on top of you at the start", bin: 1 },
          { text: "You got greedy for a coin and lost a life", bin: 0 },
          { text: "A hit took all your lives in one frame, with no warning blink", bin: 1 },
        ],
        explain: "A fair loss is one the player can explain. A cheap loss is one they cannot see coming or cannot avoid.",
      },
    ],
    recap: [
      "A hitbox is the invisible shape the game uses to decide whether something was hit.",
      "A slightly smaller hitbox makes near misses feel fair.",
      "Lives and a short blink turn a harsh ending into something the player can learn from.",
      "A new round must put back everything that changed. Always play at least three rounds in a row.",
    ],
    vocab: [
      { term: "Hitbox", def: "The invisible shape used to decide whether something was hit." },
      { term: "Fair loss", def: "A loss the player can explain and learn from." },
      { term: "Restart", def: "Starting a fresh round, with everything put back as it was at the beginning." },
    ],
    tryIt: "Ask the agent to add a shield pickup that protects you from one hit, and shown as a blue ring. Play three rounds to check it resets.",
  },

  "your-first-real-game/juice-feel-sound-and-polish": {
    hook: "Same rules, same game, but one feels flat and one feels great. What changed?",
    goals: [
      "Explain what juice is and name three kinds",
      "Ask for effects by moment, strength, length and comfort limits",
      "Add effects one at a time and judge each by playing",
    ],
    examples: [
      ex(
        "A spark burst",
        "In the studio",
        "Mei wants her dodge game to react when the player is hit.",
        [
          "She asks the agent for a small spray of sparks on a hit, fading in about half a second.",
          "The first run shows sparks that never go away. She tells the agent: \"The sparks stay on screen. They should fade out and disappear.\"",
          "The agent explains in plain words that it forgot to remove them once they faded, and fixes it.",
          "She plays five hits in a row and the screen stays clean.",
        ],
        "Effects need to end. Watch a few rounds to make sure they fade and do not pile up.",
      ),
      ex(
        "Shake that settles",
        "A game jam",
        "Rahul adds screen shake to his game. At first it never stops.",
        [
          "He asks for a shake on a hit. The shake keeps going at full strength.",
          "He tells the agent: \"The shake does not settle. It should fade out in under half a second.\"",
          "After the fix, it jolts and calms down, and the hit feels solid.",
          "A friend who gets motion sick asks for a switch, so he asks for one and a slider for strength.",
        ],
        "Settling is what turns a jolt into a hit. Always give players a way to reduce motion.",
      ),
      ex(
        "Sound that did not play",
        "When it goes wrong",
        "Lucia adds a beep, but she hears nothing when the game first starts.",
        [
          "The first sounds only play after she presses a key.",
          "She asks the agent why. It explains in plain words that browsers block sound until the player has pressed a key or clicked.",
          "She accepts the quiet start, and asks for a low volume so it is not too loud when it begins.",
          "She also asks for a sound switch for friends who play in class.",
        ],
        "Sound can only begin after the player does something. Keep volume low and add a switch.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "A tester says the screen shake after a hit makes them dizzy. What do you do?",
        options: [
          "Remove all feedback on hits, since a dull hit is better than a dizzy player",
          "Make the shake stronger but shorter, so it is over before it bothers anyone",
          "Shorten it, and add a slider and a switch so players can turn it down",
        ],
        answer: 2,
        explain: "Feedback still helps players, so keep it short and give them control. Removing it makes hits feel mysterious, and a stronger shake is no kinder.",
      },
      {
        type: "sort",
        title: "Juice that helps, or juice that gets in the way?",
        bins: ["Helps", "Gets in the way"],
        items: [
          { text: "A short sound and a pop of sparks when you collect a coin", bin: 0 },
          { text: "The whole screen flashes white on every coin", bin: 1 },
          { text: "A small shake when you are hit, settling in half a second", bin: 0 },
          { text: "A shake that never stops once you are hit", bin: 1 },
          { text: "A sound switch and quiet default volume", bin: 0 },
        ],
        explain: "Juice should be short, readable and under the player's control.",
      },
    ],
    recap: [
      "Juice is small feedback that makes actions feel real without changing the rules.",
      "Ask for effects by moment, strength, length and comfort limits.",
      "Add one effect at a time and play after each one.",
      "Keep effects short, avoid flashing and offer a way to turn them off.",
    ],
    vocab: [
      { term: "Juice", def: "Extra feedback such as shake, sparks and sound that makes a game feel good." },
      { term: "Particles", def: "Tiny short-lived bits, like sparks, shown for an effect." },
      { term: "Screen shake", def: "A quick jolt of the picture that makes a hit feel solid." },
    ],
    tryIt: "Ask the agent to pop a +25 that floats up and fades over half a second when you pick up a coin, with a switch to turn effects off.",
  },

  "your-first-real-game/playtest-and-ship": {
    hook: "You can never un-know how your own game works. So who should find out what is confusing about it?",
    goals: [
      "Run a playtest by watching without helping",
      "Turn playtest notes into small, specific requests",
      "Download a game and check the downloaded file before sharing",
    ],
    examples: [
      ex(
        "Watching silently",
        "At the library",
        "Noah asks his sister Ava to play his dodge game while he says nothing.",
        [
          "Ava loses in about 6 seconds, three times in a row.",
          "Noah writes: \"First block lands right on top of her.\" He does not speak, even though he wants to.",
          "Afterwards he asks the agent to keep blocks away from the player for the first two seconds.",
          "He tests again with a different friend and the first minute feels fair.",
        ],
        "Do not explain. Whatever the player struggles with is your next fix.",
      ),
      ex(
        "Tuning with sliders",
        "In the studio",
        "Zoe finds the game too fast. She opens the Tweak panel while playing.",
        [
          "She drags Starting fall speed down and Block frequency up a little.",
          "The first ten seconds feel gentler, and the game still gets harder later.",
          "She asks the agent: \"Make these the new starting values and keep the sliders.\"",
          "She plays again from a fresh start to confirm the numbers stuck.",
        ],
        "Sliders let you find a number by feel. Then ask the agent to make it the starting value.",
      ),
      ex(
        "Saving that broke the game",
        "When it goes wrong",
        "Kofi asks the agent to remember the best score. The game then shows a blank screen.",
        [
          "The Console says the browser refused to let the game read saved data here.",
          "Some places block saving. The first version assumed saving would always work.",
          "He asks: \"Remember the best score, but if saving is not possible, the game must still work normally.\"",
          "The game runs even where saving is blocked, and the best score survives where it is allowed.",
        ],
        "A nice-to-have feature must never be able to break the main game. Always ask for a safe fallback.",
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
          { text: "Nobody found how to restart", bin: 2 },
          { text: "Blocks come faster than anyone can dodge", bin: 0 },
        ],
        explain: "Notes about deaths and boredom point at difficulty. Notes about confusion point at on-screen instructions.",
      },
      {
        type: "quiz",
        question: "Your first playtester loses in 6 seconds, three times in a row. What is the best change?",
        options: [
          "Make every block fall slower for the whole game, so nobody can lose that fast",
          "Keep blocks away from the player for the first couple of seconds",
          "Add a message saying the game is hard, so players expect to lose early",
        ],
        answer: 1,
        explain: "The problem is the start, not the whole game. A calm opening and a normal ramp keeps the challenge without the cheap early loss.",
      },
    ],
    recap: [
      "Playtest by watching someone else play without helping or explaining.",
      "Write down where they were confused, where they lost and where they smiled.",
      "Tune with the Tweak sliders, then ask the agent to make your numbers the starting values.",
      "Ask for safe fallbacks on extras, and play the downloaded file before sharing it.",
    ],
    vocab: [
      { term: "Playtest", def: "Watching someone play your game to find out what works and what confuses them." },
      { term: "Difficulty curve", def: "How hard the game gets as time goes on." },
      { term: "Fallback", def: "What the game does when an extra feature is not available, so it keeps working." },
    ],
    tryIt: "Playtest your dodge game with two different people, write three notes each and fix only the most common problem.",
  },
};
