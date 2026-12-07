import type { LessonExtra, Step } from "@/lib/types";

type Ex = Extract<Step, { type: "example" }>;
const ex = (title: string, context: string, setup: string, steps: string[], takeaway: string): Ex => ({ type: "example", title, context, setup, steps, takeaway });

export const EXTRAS_GAMES_4: Record<string, LessonExtra> = {
  "game-studio-jr/describe-it-build-it": {
    hook: "You can make a real game without typing any code yourself. What do you need to be good at instead?",
    goals: [
      "Explain what a coding agent does when you send it a message",
      "Write a clear, one-change request for the agent",
      "Check a change by playing, and undo it if it is worse",
    ],
    examples: [
      ex(
        "A clear ask",
        "At home",
        "Fatima opens the Dodge game and wants the player to look different.",
        [
          "She types: 'Make the player orange and a bit wider. Change only that, and tell me in plain words what you changed.'",
          "The agent answers: 'The player is now orange and a little wider. Nothing else changed.'",
          "Fatima presses Run and plays for 20 seconds. The player is orange and easy to see.",
          "She notices the wider player is a bit harder to squeeze through gaps, so she asks for a small step back.",
        ],
        "A short, exact message gives a small change that is easy to check by playing.",
      ),
      ex(
        "Catching an extra change",
        "In a school club",
        "Leo's club is making games. He asks the agent: 'Make the blocks fall slower.'",
        [
          "He plays. The blocks are slower, which is what he wanted.",
          "But the player also feels slower, and he did not ask for that.",
          "Leo uses undo to go back to the last checkpoint and asks again: 'Only slow the blocks. The player must feel exactly the same as before.'",
          "He plays again. The player feels normal and the blocks are slower. He keeps it.",
        ],
        "Say what must NOT change. Play to catch extra changes. Undo is a safety net, so it is okay to try again.",
      ),
      ex(
        "When it goes wrong",
        "On a rainy day",
        "Mei says: 'Make my game cooler.' The agent changes colors, speeds, and adds a new shape all at once.",
        [
          "Now the game feels different and Mei cannot tell why. The blocks seem too fast.",
          "The game does not even start any more. The Console shows a problem.",
          "She undoes the turn and tries a small ask: 'Add a white border around the player. Only that.'",
          "This time the game runs and the border looks right.",
        ],
        "Big, vague asks make big changes that are hard to judge. Small asks keep you in control.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which message is best to send a coding agent?",
        options: [
          "Make the whole game look and feel a lot better",
          "Make the blocks green and change nothing else",
          "Change the colors and other things to be nicer",
        ],
        answer: 1,
        explain: "It names one change, says what to keep, and asks for an explanation. That makes it easy to check.",
      },
      {
        type: "sort",
        title: "Clear ask or vague ask?",
        bins: ["Clear", "Vague"],
        items: [
          { text: "Make the player a bit wider", bin: 0 },
          { text: "Make it more fun", bin: 1 },
          { text: "When the game ends, say Try again", bin: 0 },
          { text: "Improve everything", bin: 1 },
          { text: "Make the blocks purple", bin: 0 },
        ],
        explain: "Clear asks point at one thing you can see or feel. Vague asks leave the agent guessing.",
      },
    ],
    recap: [
      "A coding agent can look at, change and run your game.",
      "You are the director. Be clear and ask for one change.",
      "Say what must stay the same, and ask the agent to explain in plain words.",
      "Play it to check. Undo takes you back to the last checkpoint.",
    ],
    vocab: [
      { term: "Coding agent", def: "An AI helper that can change your game and run it." },
      { term: "Checkpoint", def: "A saved moment you can go back to with undo." },
      { term: "Console", def: "The panel where your game shows problems." },
    ],
    tryIt: "Open Dodge, press Run, and ask the agent to change one thing you can see. Play it, then say whether you would keep it.",
  },

  "game-studio-jr/make-it-move": {
    hook: "Two games can move a player the same distance and feel totally different. What makes one feel snappy and the other floaty?",
    goals: [
      "Tell a snappy game from a floaty one",
      "Describe a feeling you want in words an agent can use",
      "Judge whether a small effect helps or gets in the way",
    ],
    examples: [
      ex(
        "Too slippery",
        "A game club",
        "Noah plays his Dodge game and keeps sliding into blocks. He cannot stop where he wants.",
        [
          "He tells the agent: 'The player slides on and on after I let go. Make it stop right away when I let go.'",
          "He plays. Now it stops quickly, and he squeezes through gaps easily.",
          "He asks a friend. The friend says it feels 'tight' and likes it.",
          "Noah keeps it. He did not need to know how the player moves. He only had to name the feeling.",
        ],
        "Name the feeling you do not like and the feeling you want. Then play to check.",
      ),
      ex(
        "Juice that helps, juice that hurts",
        "Dodge: dust puffs",
        "Ingrid asks for a puff of dust when the player changes direction, then a screen shake on every move.",
        [
          "The dust puff is small and quick. Moving feels nicer, and she can still see the blocks.",
          "The shake is on every move. Now the whole screen wobbles and she cannot see the gaps.",
          "She tells the agent: 'Keep the dust. Remove the shake from moving. Only shake when I lose.'",
          "Now the game feels alive, and the shake means something.",
        ],
        "Good juice is small, quick, and never hides what is dangerous. Save big effects for big moments.",
      ),
      ex(
        "Too fast to control",
        "When it goes wrong",
        "Diego asks the agent to make the player zippy. He presses Run and cannot stop on a small gap.",
        [
          "He plays for a minute and writes: 'It overshoots every time. Hard to park.'",
          "He tells the agent: 'Keep the quick start, but lower the top speed a little. Tell me what you changed.'",
          "The agent explains in plain words that it lowered the top speed by a bit and left the quick stop alone.",
          "He plays again. It is quick and easy to park. He keeps it.",
        ],
        "Faster is not always better. Give a small, exact adjustment: keep this, change that.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Your player drifts on after you let go of the key. Which message gets you the feel you want?",
        options: [
          "Make the player stop right away when I let go",
          "Make the player a different color so it stands out",
          "Make the blocks fall slowly and softly at the start",
        ],
        answer: 0,
        explain: "Say the feeling you want. The other messages change things that do not fix the drifting.",
      },
      {
        type: "sort",
        title: "Does this effect help or get in the way?",
        bins: ["Helps", "Gets in the way"],
        items: [
          { text: "A tiny pop sound when you catch a coin", bin: 0 },
          { text: "The whole screen shaking every second", bin: 1 },
          { text: "A short flash when you lose", bin: 0 },
          { text: "Big sparkles that cover the blocks", bin: 1 },
          { text: "A small +10 that fades after a second", bin: 0 },
        ],
        explain: "Good effects answer an action quickly and keep the danger clear. Effects that hide the game get in the way.",
      },
    ],
    recap: [
      "Snappy means the game answers right away. Floaty means the player drifts.",
      "Describe the feeling you want, not how to build it.",
      "Small, quick effects make a game feel alive.",
      "Faster is not always better. Play and judge.",
    ],
    vocab: [
      { term: "Game feel", def: "How a game feels in your hands when you press a key and the player answers." },
      { term: "Snappy", def: "Starts and stops right away, so you feel in control." },
      { term: "Juice", def: "Small effects like sounds, puffs and flashes that make actions feel good." },
    ],
    tryIt: "Ask the agent to make Dodge feel snappier. Play for 30 seconds, then tell it one thing to keep and one thing to change.",
  },

  "game-studio-jr/add-a-score": {
    hook: "You grab a coin and the score jumps, then snaps back. What would you tell the agent so it can fix it?",
    goals: [
      "Tell a fair death from a cheap one",
      "Make a reward feel good without hiding danger",
      "Write a bug report an agent can use",
    ],
    examples: [
      ex(
        "Fair or cheap?",
        "At home",
        "Zoe's Dodge game ends and her friend says, 'That was not fair!'",
        [
          "Zoe asks what happened. The friend says a block popped out of nowhere right on top of the player.",
          "Zoe tells the agent: 'Blocks should always start above the top of the screen so players can see them coming.'",
          "She plays three rounds. Every death now comes from a block she saw and did not dodge.",
          "Her friend dies again and laughs: 'Okay, that one was my fault.'",
        ],
        "A fair death is one the player can learn from. Make sure danger is visible before it reaches you.",
      ),
      ex(
        "Coins that are easy to read",
        "Dodge: gold coins",
        "Arjun adds coins, but his friend keeps running away from them.",
        [
          "His friend says the coins look like little blocks.",
          "Arjun asks: 'Make coins round, shiny gold and a little smaller than blocks. Blocks stay as they are.'",
          "He plays again. Coins are easy to tell apart at a glance.",
          "His friend now chases coins, and sometimes risks grabbing one close to a block. That is the fun part.",
        ],
        "Players should tell what is good and what is dangerous at a glance. Different shape and color helps.",
      ),
      ex(
        "The vanishing bonus",
        "When it goes wrong",
        "Hana asks the agent for coins. She catches one and the score goes up by 10, then drops back a moment later.",
        [
          "She writes: 'When I catch a coin the score jumps by 10, then falls back. I expected it to stay.'",
          "The agent says it found why: the score was being worked out fresh all the time, which erased the bonus.",
          "It keeps coin points in their own place and adds them in. A new game starts from zero.",
          "Hana plays again and catches three coins. The score rises by 10 each time and stays.",
        ],
        "A good bug report says what you did, what you saw, and what you expected. Then test it again the same way.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Which makes a new player want to try again after losing?",
        options: [
          "They see what hit them and know what to fix",
          "The game ends in two seconds and shows no score",
          "A block appears right on top of them with no warning",
        ],
        answer: 0,
        explain: "When a loss makes sense, players think 'next time I will do better.' Unfair losses make them quit.",
      },
      {
        type: "sort",
        title: "Fair death or cheap death?",
        bins: ["Fair", "Cheap"],
        items: [
          { text: "You saw the block fall and moved too late", bin: 0 },
          { text: "A block appears right on top of you", bin: 1 },
          { text: "You tried to grab a coin next to a block and hit it", bin: 0 },
          { text: "The game ends when a block only almost touches you", bin: 1 },
          { text: "Two blocks fall faster than anything on screen with no warning", bin: 1 },
        ],
        explain: "Fair deaths come from things the player could see and choose. Cheap deaths give no chance to react.",
      },
    ],
    recap: [
      "A fair death teaches. A cheap death makes players quit.",
      "Players should tell coins from blocks at a glance.",
      "Rewards feel better with a small pop and a clear +10.",
      "A good bug report says what you did, what you saw, and what you expected.",
    ],
    vocab: [
      { term: "Fair death", def: "A loss the player can understand and learn from." },
      { term: "Cheap death", def: "A loss the player could not see coming or avoid." },
      { term: "Bug report", def: "A message that says what you did, what happened, and what you expected." },
    ],
    tryIt: "In Dodge, ask the agent for gold coins worth 10 points. Play it and write a bug report for the one thing that feels off.",
  },

  "game-studio-jr/make-it-yours-with-sliders": {
    hook: "What if you could tune your game the way you tune a guitar, by turning a knob until it sounds right?",
    goals: [
      "Use sliders to tune how hard a game feels",
      "Pick which slider to change to get an effect",
      "Ask the agent to add a new slider",
    ],
    examples: [
      ex(
        "Finding fair",
        "At a game club",
        "Kenji's Dodge game feels too hard. His friends crash in two seconds.",
        [
          "He lowers the Starting fall speed and plays.",
          "That is better, but there are still too many blocks. He makes the Time between blocks longer.",
          "More waiting means fewer blocks. Now it feels fair.",
          "He asks a friend to play. They last about 20 seconds and say 'One more try!'",
        ],
        "Tuning means change one setting, play, and repeat. The goal is a game that is hard but fair.",
      ),
      ex(
        "A new slider",
        "Adding a knob",
        "Sofia wants to control how many points a coin gives.",
        [
          "She asks: 'Add a slider called Coin points, from 1 to 50, and use it for how many points each coin gives. Tell me in plain words what you did.'",
          "The agent says a new slider is in the Tweak panel and coins now follow it.",
          "She slides it to 25 and catches a coin. The score jumps by 25.",
          "She tries 50 and sees the score racing ahead. She sets it back to 10 because it feels more fun.",
        ],
        "Name the slider, say what it controls, and test it by playing at a few values.",
      ),
      ex(
        "The slider that did nothing",
        "When it goes wrong",
        "Ravi asks the agent for a slider called Jump power, but moving it changes nothing in Dodge.",
        [
          "He drags it all the way up and down and plays. Nothing feels different.",
          "He asks the agent: 'Does this slider change anything in the game?'",
          "The agent says honestly that Dodge has no jumping, so the slider has nothing to control.",
          "Ravi changes his ask: 'Add a Player width slider that changes how wide the player is.' This one works.",
        ],
        "A slider only matters if it changes how the game plays. Always play to check, and ask the agent if it really does something.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "You want the falling blocks to be slower at the start. Which slider should you move?",
        options: ["Player color", "Starting fall speed", "Time between blocks"],
        answer: 1,
        explain: "Starting fall speed is how fast blocks fall at first. Time between blocks changes how many appear.",
      },
      {
        type: "sort",
        title: "Makes the game easier or harder?",
        bins: ["Easier", "Harder"],
        items: [
          { text: "Slower falling blocks", bin: 0 },
          { text: "Less time between blocks", bin: 1 },
          { text: "More time between blocks", bin: 0 },
          { text: "Faster falling blocks", bin: 1 },
          { text: "A wider player", bin: 1 },
        ],
        explain: "Faster and more blocks make it harder. Slower, fewer blocks make it easier. A wider player is easier to hit, so it makes the game harder.",
      },
    ],
    recap: [
      "Sliders change your game as you play, so you can tune by feel.",
      "A color picker changes colors in one click.",
      "Tuning is changing one setting and playing again.",
      "A new slider only works if it changes how the game plays.",
    ],
    vocab: [
      { term: "Tweak panel", def: "The place with sliders and color pickers for your game." },
      { term: "Tuning", def: "Adjusting settings little by little until the game feels right." },
      { term: "Ramp", def: "Starting easy and getting harder little by little." },
    ],
    tryIt: "Ask the agent for a Player width slider. Then tune Dodge until a friend lasts about 20 seconds and wants to try again.",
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
        "Noor asks her older brother to try her Dodge game without saying anything.",
        [
          "He presses Run and waits. He does not know which keys to use.",
          "Noor writes down: 'Did not know the keys.' She does not tell him yet.",
          "He tries the mouse, then the arrows, and finds them after ten seconds.",
          "Noor asks the agent to add the words 'Arrow keys to move' at the bottom of the screen.",
        ],
        "Watch quietly and write down where the player gets stuck. Those spots are what to fix.",
      ),
      ex(
        "Undo to be safe",
        "Fixing a bug",
        "Idris asks the agent for a bigger game over message. After the change, the game will not start.",
        [
          "He opens the Console and reads what it says. He pastes the message to the agent.",
          "Instead, he first uses undo to go back to the last checkpoint, so he has a working game again.",
          "He turns on 'Ask before each change' and asks again, this time reading what the agent plans to do.",
          "The agent explains each change in plain words. The message appears and the game still works.",
        ],
        "Undo and 'Ask before each change' keep you in charge. You can always go back.",
      ),
      ex(
        "Sharing safely",
        "Showing the family",
        "Tessa clicks Download and gets one file with her whole Dodge game.",
        [
          "She asks her dad to look at it first. They open it in the browser and play together.",
          "They check that there is no home address or other private info in the game text.",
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
          "Slow the blocks a bit, then let them play again",
          "Tell them that is the way the game is meant to be",
          "Make the game much harder so it feels special",
        ],
        answer: 0,
        explain: "A playtest tells you what to tune. Change one thing, then watch someone play again.",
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
      "Fix one thing at a time and play again.",
      "Undo takes you back if a change goes wrong.",
      "Download makes one file. Ask a grown-up before sharing it widely.",
    ],
    vocab: [
      { term: "Playtest", def: "Watching a real person play your game to find what is confusing or unfair." },
      { term: "Download", def: "Saves your game as one file you can open in a browser." },
      { term: "Checkpoint", def: "A saved moment from each agent turn that you can undo back to." },
    ],
    tryIt: "Watch a grown-up or friend play your Dodge game without helping. Write down one thing to fix, ask the agent to fix it, then download the game.",
  },
};
