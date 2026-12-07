import type { LessonExtra, Step } from "@/lib/types";

type Ex = Extract<Step, { type: "example" }>;
const ex = (title: string, context: string, setup: string, steps: string[], takeaway: string): Ex => ({ type: "example", title, context, setup, steps, takeaway });

export const EXTRAS_GAMES_2: Record<string, LessonExtra> = {
  "build-a-platformer-with-an-agent/gravity-and-jumping": {
    hook: "Two jumps can reach the same height and feel completely different. What makes one floaty and the other snappy, and how do you ask for the one you want?",
    goals: [
      "Tell a floaty jump from a snappy one and name what makes the difference",
      "Use the Tweak sliders to tune the feel, then describe the result in plain words",
      "Ask an agent for a forgiving jump, with what to change and what to leave alone",
      "Judge an agent's jump change by playing, and use Undo when it is worse",
    ],
    examples: [
      ex(
        "From moon walk to snappy",
        "In the studio",
        "Priya plays her platformer and says the jump feels like walking on the moon. She wants it to feel quick and firm, but the full jump should still clear her tallest wall.",
        [
          "She drags the gravity slider up one notch and plays for ten seconds. The player comes down faster, but now the jump no longer clears the wall.",
          "She nudges the jump strength slider up a notch to buy the height back. She plays again and the wall is clearable.",
          "She says what she feels: 'quick to come down, still high enough, a bit harder to land on the small platform'. Then she asks a friend to try the same jump.",
          "Her friend says it feels much better, so she keeps both settings and writes them down.",
        ],
        "Move one slider at a time, play for ten seconds, then say precisely what changed. More gravity makes a jump firmer, and a stronger kick buys the height back.",
      ),
      ex(
        "A bounce pad that is too bouncy",
        "Adding a feature",
        "Kofi wants a bounce pad that launches the player higher than a normal jump. He asks the agent for one and plans to judge it by playing.",
        [
          "He asks: 'Add a bounce pad that launches me about one and a half times as high as a normal jump. If I change my jump later, the pad should still be stronger than it.'",
          "The agent adds it and explains in plain words that the pad is tied to the normal jump, so the two stay in step.",
          "Kofi plays. The pad sends the player almost off the top of the screen, which is too much for his short level.",
          "He asks for a little less, trying 'a bit over one and a quarter times'. The pad now feels exciting without breaking the level.",
        ],
        "Describe a new thing in relation to what already exists, so it stays consistent. Then judge the size by playing and ask for a smaller or larger step.",
      ),
      ex(
        "The jump that went through the ceiling",
        "When it goes wrong",
        "Mei asks the agent to make her jump much more powerful. The game starts fine and no error appears in the Console.",
        [
          "She plays. Jumping from the ground feels great, much higher than before.",
          "Then she jumps up from below a low platform and the player passes straight through it and lands on top. It felt wrong, but nothing shows in the Console.",
          "She names it precisely: 'when I jump from underneath a platform with the new stronger jump, I go through it'. She asks the agent to explain in plain words what it changed.",
          "She does not like the answer, so she uses Undo to go back to the checkpoint before the change, and asks again for a smaller boost.",
        ],
        "Not every bug shows an error. Play the risky situations, say exactly what happened, and use Undo when a change makes the game worse.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "A friend says the jump 'ignores her' when she presses jump a tiny moment after running off a ledge. What would you ask the agent for?",
        options: [
          "A short grace window, so a jump just after leaving a ledge still works",
          "Narrower pits, so she runs off ledges less often and feels cheated less",
          "A stronger jump, so she can recover in the air after a late press",
        ],
        answer: 0,
        explain: "She is describing a missing kindness: the game is strict about the exact moment. A small grace window fixes it. Narrower pits or a stronger jump change the game around the problem without fixing it.",
      },
      {
        type: "sort",
        title: "Which dial would you ask for?",
        bins: ["Jump strength", "Gravity", "Player speed"],
        items: [
          { text: "Clear a taller wall without changing how fast the player falls", bin: 0 },
          { text: "Make the character feel like it is on the moon", bin: 1 },
          { text: "Cross a wider pit without jumping higher", bin: 2 },
          { text: "Make falling faster and snappier", bin: 1 },
          { text: "Give a bounce pad a stronger kick", bin: 0 },
          { text: "Make the character sprint", bin: 2 },
        ],
        explain: "Jump strength is the kick. Gravity is the pull that shapes both rise and fall. Player speed moves you sideways, which stretches how far a jump carries.",
      },
    ],
    recap: [
      "Floaty means long hang time and soft landings. Snappy means a fast rise and a firm fall.",
      "More gravity makes a jump firmer, and a stronger kick buys the height back.",
      "Good platformers forgive: a tap hops, a hold jumps high, and a jump just after a ledge still counts.",
      "Ask the agent for the feeling, one change at a time, with what must stay the same. Judge by playing, and Undo if worse.",
    ],
    vocab: [
      { term: "Game feel", def: "How a game responds to the player: how quick, firm, floaty or forgiving the controls seem." },
      { term: "Variable jump", def: "A jump where a quick tap gives a small hop and holding gives a full jump." },
      { term: "Ledge grace", def: "A tiny window after running off an edge when a jump still works." },
      { term: "Hang time", def: "How long the player seems to stay at the top of a jump." },
    ],
    tryIt: "Pick one thing about your jump that bothers you. Describe the feeling in one sentence, ask the agent for exactly that, then play for ten seconds and decide whether to keep it or Undo.",
  },

  "build-a-platformer-with-an-agent/levels-as-data": {
    hook: "What if a level was a lesson, and you could redraw it by describing the route? What would the first 30 seconds teach?",
    goals: [
      "Design a level that teaches one idea at a time",
      "Judge the first 30 seconds from a new player's point of view",
      "Describe a level to an agent in sections, with pacing and limits",
      "Check that a new level can be finished and that winning and restarting still work",
    ],
    examples: [
      ex(
        "Pacing a level",
        "A game jam",
        "Sofia is making a three-minute platformer for a school game jam. She wants the level to teach one thing at a time, with no instructions.",
        [
          "Section one: flat ground and a line of coins. The player learns to run and jump.",
          "Section two: a single gap with a coin above it. The player learns that jumping can cross a gap.",
          "Section three: gaps and thin platforms in a row. The player now uses both skills together.",
          "She asks the agent to redo only section three and to keep everything else, then plays that section ten times to check it feels fair.",
        ],
        "Good levels introduce an idea, let the player practise it safely, then combine it with others. Describing a level in sections makes each one easy to redo.",
      ),
      ex(
        "A coin that tells the player what to do",
        "In the studio",
        "Lena watches her brother play her level without any hints. He keeps standing at the edge of the first gap and not jumping.",
        [
          "She writes down what she saw: he stopped at the gap, looked around, and walked away from it. He did not know the gap was jumpable.",
          "She asks the agent for one change: put a coin floating above the middle of the first gap, so the coin shows where to jump.",
          "She plays it herself, then hands it back. Her brother grabs the coin on his first attempt.",
          "She leaves the level otherwise untouched, because one confirmed fix is better than three guesses.",
        ],
        "A coin is a quiet instruction. When players hesitate, add a clue before you make anything easier.",
      ),
      ex(
        "A level that cannot be won",
        "When it goes wrong",
        "Arjun asks an agent to make level 2 harder. The game starts fine, but when Arjun gets near the right side, something is wrong.",
        [
          "He plays to the end and finds no flag. The player just walks off the edge into empty space.",
          "The agent had rewritten the layout and accidentally dropped the flag. The Console did not flag it because nothing crashed.",
          "He asks the agent to put exactly one flag back at the far end, and to check that every level has one start and one flag from now on.",
          "He plays it start to finish again, and this time it ends with a win screen.",
        ],
        "A new level can look fine and still be impossible. Always play it to the end, and ask the agent to check that it can be won.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "A new player stands at the first gap and does not jump. What would you try first?",
        options: [
          "Put a coin above the gap so the player sees where to jump",
          "Make the gap smaller so the player is less afraid to try the jump",
          "Add a sign explaining how to jump, since players should read first",
        ],
        answer: 1,
        explain: "A coin shows what to do without words. A smaller gap changes the challenge and may not fix the hesitation, and a sign interrupts play and relies on players reading.",
      },
      {
        type: "sort",
        title: "Which problem is it?",
        bins: ["Level design problem", "Needs a fix in how the game works"],
        items: [
          { text: "The flag is missing from level 2", bin: 0 },
          { text: "Coins that are collected come back after the player dies", bin: 1 },
          { text: "A gap is wider than the player can jump", bin: 0 },
          { text: "Winning level 1 does nothing when you press Enter", bin: 1 },
          { text: "The first gap has no hint and players hesitate", bin: 0 },
          { text: "The camera stops before the end of the level", bin: 1 },
        ],
        explain: "Level design problems are fixed by changing the layout: add, move or remove things. Problems with how the game behaves need the agent to change the game's rules, so describe them as behaviour.",
      },
    ],
    recap: [
      "A good level teaches one idea at a time: introduce it, practise it, then combine it.",
      "The first 30 seconds should let a new player move, jump and collect something safely.",
      "Describe a level in sections with pacing, counts and limits, then play it from the start.",
      "A new level must have a start and a flag, and be possible to finish. Always check by playing.",
    ],
    vocab: [
      { term: "Level design", def: "Planning the layout, pacing and challenges of a level so players learn and enjoy it." },
      { term: "Pacing", def: "How difficulty and rest are spread across a level." },
      { term: "Onboarding", def: "The first moments of a game, where the player learns what to do." },
    ],
    tryIt: "Sketch a three-section level that teaches three different skills. Ask the agent to build it, play it, then watch a friend try it without saying anything.",
  },

  "build-a-platformer-with-an-agent/enemies-and-hazards": {
    hook: "An enemy that walks back and forth needs no brain at all. What makes it fun, and what makes a death feel cheap?",
    goals: [
      "Describe an enemy as a simple rule the player can learn",
      "Tell a fair death from a cheap one",
      "Ask an agent for enemies with a count, a behaviour and limits",
      "Playtest the moments that only matter on contact",
    ],
    examples: [
      ex(
        "Teaching an enemy to turn around",
        "In the studio",
        "Tariq's enemy walks right off the end of its platform and falls into a pit. He wants it to pace back and forth instead.",
        [
          "He asks: 'Make the walking enemy turn around at the edge of its platform and at walls, so it never falls. Change nothing else.'",
          "He runs the game and watches. The enemy now paces along its platform and turns at both ends.",
          "He also plays a bad moment on purpose: standing at the edge, to see whether the enemy still turns when he is close.",
          "He asks the agent to explain in plain words how it decides to turn, to be sure it will work on every platform.",
        ],
        "Describe the behaviour you see in your head: 'pace, turn at edges, never fall'. Then watch it, and test the awkward case on purpose.",
      ),
      ex(
        "One touch, no lives left",
        "When it goes wrong",
        "Camila's agent adds lives but forgets to protect the player after a hit. The game starts and the Console is clean.",
        [
          "She walks into an enemy. Her lives count drops from 3 to 0 and the game ends in a second.",
          "She did not touch it three times. The overlap lasted for many frames, and each one cost a life.",
          "She asks: 'After a hit, protect me for about a second and a half and make me blink. One touch should cost exactly one life.'",
          "Now a touch costs one life, the blink shows she is safe, and she has time to move away.",
        ],
        "Anything that should happen once needs protection. A hit needs a short safe window and a visible blink, so the player knows what happened.",
      ),
      ex(
        "Designing a fair spike",
        "Level design",
        "Hana adds spikes to level 3. In playtest, her friend dies on the first spike every time.",
        [
          "She watches: the spikes sit right after a landing spot, so the player has no time to see them and react.",
          "Her fix is not to remove the spikes. She asks the agent to move them two blocks further on, so the player lands, sees them, then jumps.",
          "She also asks for a coin above the spikes, to show where the safe jump is.",
          "Her friend dies on the second try and passes on the third, and says 'ok, that was fair'.",
        ],
        "A hazard is fair if the player can see it and has time to act. Move the hazard or add a hint before making the player stronger.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Your playtester says: 'The enemy killed me and I never saw it.' What do you try first?",
        options: [
          "Move the enemy to where players see it early, with space to react",
          "Make the enemy slower so it takes longer to reach the player at all",
          "Add a warning message that says enemies can hurt you in this level",
        ],
        answer: 0,
        explain: "The death was cheap because the player could not see it. Visibility and timing are the fix. Slowing the enemy or adding a message works around the problem.",
      },
      {
        type: "sort",
        title: "Fair or cheap?",
        bins: ["Fair hazard", "Cheap hazard"],
        items: [
          { text: "A spike you can see from two jumps away", bin: 0 },
          { text: "An enemy that appears on the exact moment you land", bin: 1 },
          { text: "A patrol enemy with a blink of protection after hitting you", bin: 0 },
          { text: "A pit directly under a blind jump's landing spot", bin: 1 },
          { text: "An enemy that is faster than you and cannot be defeated", bin: 1 },
          { text: "A coin trail that leads along the safe path", bin: 0 },
        ],
        explain: "Fair hazards can be seen and avoided with a skill the player already has. Cheap ones punish a player who had no way to know.",
      },
    ],
    recap: [
      "An enemy is a simple rule the player can read and learn, like pace and turn.",
      "Landing on an enemy rewards the player. A side hit costs exactly one life, then a short blink of protection.",
      "A fair death was visible, avoidable and quick to retry. A cheap one was a surprise.",
      "A quiet start does not prove the game works. Play the contact moments on purpose.",
    ],
    vocab: [
      { term: "Patrol", def: "A simple behaviour where an enemy walks back and forth, turning at walls and ledges." },
      { term: "Invincibility window", def: "A short time after a hit when the player cannot be hurt again, often shown by blinking." },
      { term: "Telegraphing", def: "Giving the player a clear sign that something dangerous is about to happen." },
      { term: "Hazard", def: "Something in the level that hurts on touch, like spikes or a pit." },
    ],
    tryIt: "Add a second enemy that is faster but easier to defeat, then ask a friend to play and tell you at which moment they felt the game was fair or unfair.",
  },

  "build-a-platformer-with-an-agent/camera-and-bigger-worlds": {
    hook: "The hero stays near the middle of the screen while the whole world slides past. How should the camera behave so the player can always see what is coming?",
    goals: [
      "Explain why the camera is a design choice, not just a technical one",
      "Judge snappy against smooth camera movement",
      "Decide what scrolls with the world and what stays on the screen",
      "Describe a visual bug precisely when the Console shows nothing",
    ],
    examples: [
      ex(
        "Choosing how the camera feels",
        "Game design",
        "Ibrahim is deciding between a snappy camera and a smooth one for a fast chase level.",
        [
          "With a snapping camera, movement feels precise but jerky when the player stops quickly.",
          "With a very slow glide, the camera looks cinematic, but the player can run off screen before it catches up.",
          "He settles on a medium glide with a bit more room ahead of the player, so the player always sees what is coming.",
          "Because the smoothness is a slider, he asks three classmates to try three settings and tell him which feels best.",
        ],
        "Smoothness is a trade-off between feel and visibility. A slider and a few playtesters beat guessing.",
      ),
      ex(
        "The score that scrolls away",
        "When it goes wrong",
        "Zainab asks an agent to add a coin counter. It works at the start, but as the player runs right the counter slides off the screen.",
        [
          "There is no error in the Console, so she describes what she sees: 'the coin counter moves with the level instead of staying in the corner'.",
          "She asks the agent to explain in plain words why this happens. It says the counter was placed as part of the world, so it scrolls like the ground.",
          "She asks it to make the counter fixed on the screen, and to say which part it moved.",
          "She plays to the far end of the level to be sure the counter stays in the corner the whole way.",
        ],
        "Things that belong to the world scroll with it. Anything the player needs to read all the time must stay fixed on the screen.",
      ),
      ex(
        "Seeing the danger in time",
        "Playtesting",
        "Noah's level has a long fall into a pit, and his friend keeps landing in the pit without warning.",
        [
          "He watches the screen and notices that the camera shows almost nothing below the player until the last second.",
          "He asks the agent to look a little further ahead and below the player when the player is running or falling.",
          "He plays and sees the pit coming sooner. His friend slows down before the edge, then makes the jump.",
          "He tells the agent in plain words what felt better: 'I could see the danger early, so deaths felt fair'.",
        ],
        "What the camera shows decides what is fair. If the player cannot see a danger, the death feels cheap.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "The player keeps running off the edge of the screen before the camera catches up. What would you ask for?",
        options: [
          "A camera that follows more tightly and shows more of what is ahead",
          "A slower player, so the camera has more time to catch up on its own",
          "A zoomed-out view, so the whole level is visible to the player",
        ],
        answer: 2,
        explain: "The problem is that the camera hides the player and the danger ahead. Following more tightly fixes it directly. Slowing the player changes the game, and zooming out makes everything tiny.",
      },
      {
        type: "sort",
        title: "Moves with the world, or fixed to the screen?",
        bins: ["Moves with the world", "Fixed to the screen"],
        items: [
          { text: "The ground blocks", bin: 0 },
          { text: "A Paused message", bin: 1 },
          { text: "The flag", bin: 0 },
          { text: "A lives counter", bin: 1 },
          { text: "The enemies", bin: 0 },
          { text: "The title on the start screen", bin: 1 },
        ],
        explain: "Objects that exist in the level scroll with it. Interface elements are fixed to the screen so the player can always find them.",
      },
    ],
    recap: [
      "The camera decides what the player can see, so it decides what is fair.",
      "Show more of what is ahead than behind, and stop at the ends of the level.",
      "Snappy feels precise and smooth feels gentle. Tune it with a slider and a playtest.",
      "Name visual bugs precisely when the Console is empty. Score and lives stay fixed on the screen.",
    ],
    vocab: [
      { term: "Camera", def: "The part of the world that is currently shown on the screen." },
      { term: "Parallax", def: "Background layers that move slower than the foreground to suggest depth." },
      { term: "HUD", def: "The score, lives and other information fixed on the screen while you play." },
      { term: "Rest beat", def: "A calm stretch after a hard section that lets the player breathe." },
    ],
    tryIt: "Try three camera smoothness settings with three friends and ask which feels best. Then ask the agent for a little more room ahead of the player and see whether it helps.",
  },

  "build-a-platformer-with-an-agent/menus-saving-and-polish": {
    hook: "Your game works. Why does it still feel unfinished? Often the answer is a title screen, a sound and a score that stays.",
    goals: [
      "Name the screens of your game and the key that moves between them",
      "Ask for a remembered best time with safety conditions in plain words",
      "Add feedback you can see and hear to important events",
      "Run a playtest and turn what you saw into one precise request",
    ],
    examples: [
      ex(
        "The pause that restarted the game",
        "When it goes wrong",
        "Ravi asks an agent to add a pause with the P key. It works, but when he presses Enter while paused, the level restarts and he loses his coins.",
        [
          "There is no error, so the Console is empty. He plays it again to be sure, and writes down exactly what he did: pause, press Enter, level restarts.",
          "He tells the agent: 'When the game is paused, Enter should do nothing. Only P should resume.' He also asks what it changed.",
          "The agent explains that an older rule about Enter was catching the new pause screen by accident, and puts the pause check first.",
          "He tests it: pause, press Enter, nothing happens. Then P resumes.",
        ],
        "When you add a new screen, test every key on it. Old rules can catch new screens by accident.",
      ),
      ex(
        "A best time that survives",
        "In the studio",
        "Fatima wants her platformer to remember the fastest finish between runs.",
        [
          "She asks: 'Add a timer that runs only while I play. When I win, remember the best time and show it on the win screen. Only save after a real win, and make sure the game still starts if saving ever fails.'",
          "She plays twice. The second run shows the best time from the first.",
          "She also tests the unlucky path: she falls into a pit, presses Run again, and the game still starts normally.",
          "She tells her friends that best times are saved on each person's own device, so they are not shared online.",
        ],
        "Ask for a remembered score with safety conditions: save only real results, and make the game cope if saving fails.",
      ),
      ex(
        "A playtest, and one change",
        "Playtesting",
        "Mateo watches his cousin play without saying anything. She dies three times at the same pit and says 'I did not see it coming.'",
        [
          "Mateo writes down what he saw, not what he thinks: three deaths, same pit, no hesitation before the jump.",
          "He asks the agent to compare how wide the pit is with how far a jump reaches, and to explain what it finds in plain words.",
          "The pit is wider than a normal jump allows without a perfect run. He asks for one change: make it a bit narrower and put a coin above it as a hint.",
          "His cousin tries again and clears it on her second try.",
        ],
        "Watch, ask the agent to check, change one thing, test again. That loop works for any game.",
      ),
    ],
    practice: [
      {
        type: "quiz",
        question: "Your best-time feature works, then one bad save makes the game fail to start. Which request fixes the root problem?",
        options: [
          "Only save real times after a win, and let the game ignore a broken saved value",
          "Tell players to clear their saved data, which will bring the game back for now",
          "Remove the best time feature, since it is not worth the risk for a small game",
        ],
        answer: 1,
        explain: "The broken value is already stored, so the game must cope when it finds one, and the saving must stop creating them. Clearing data or removing the feature avoids the real fix.",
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
      "A game is on one screen at a time. Write down the screens and the key that moves between them.",
      "When you add a screen, test every key on it, since old rules can catch it by accident.",
      "Ask for a remembered best time with safety conditions, and expect bad saved data to happen.",
      "Juice is feedback: sparks, sounds, blinks. It changes the feel, not the rules.",
      "Playtest by watching, write what you saw, and make one change at a time.",
    ],
    vocab: [
      { term: "Game state", def: "Which screen or mood the game is in right now: title, playing, paused, won or lost." },
      { term: "Juice", def: "Small bits of feedback, like sounds and sparks, that make actions feel good." },
      { term: "Playtest", def: "Watching someone play your game to find where they get stuck." },
      { term: "One more try", def: "The feeling that makes a player restart at once, usually from fair deaths and quick retries." },
    ],
    tryIt: "Finish your platformer with a title screen, a pause, a remembered best time and one sound. Press Download, open the file, and hand it to a friend to playtest while you stay quiet.",
  },
};
