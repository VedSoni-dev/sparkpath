import type { LessonExtra } from "@/lib/types";

export const EXTRAS_EVERYDAY_9: Record<string, LessonExtra> = {
  "make-time-for-your-hobbies/learn-a-new-skill-fast": {
    hook: "The guitar has been in the closet for three years. You have twenty minutes a night. What do you learn first?",
    goals: [
      "Tell the AI your starting point, your goal and your real time each week",
      "Ask for the smallest next step instead of the whole subject",
      "Have the AI quiz you, then learn the hands-on parts from a real person",
    ],
    examples: [
      {
        type: "example",
        title: "Three chords for one song",
        context: "Guitar after bedtime",
        setup: "Curtis can play two chords and wants to play one song for his daughter's birthday in a month.",
        steps: [
          "He tells the AI the song, the two chords he knows, and that he has about 20 minutes most nights.",
          "It lists the chords the song needs and suggests learning one new chord a week, with the changes practised slowly.",
          "He asks it to quiz him on finger positions, and gets one wrong that he'd been playing for years.",
          "He watches a video of the change he finds hardest and copies the hand shape.",
        ],
        takeaway: "One song is a goal you can finish. The quiz found an old mistake the explanation alone would have missed.",
      },
      {
        type: "example",
        title: "First tomatoes from seed",
        context: "In the backyard",
        setup: "Hector has grown tomatoes from store-bought plants but never from seed.",
        steps: [
          "He tells the AI what he's done before and asks what's different about starting from seed.",
          "It explains starting indoors, light and hardening off, and says the timing depends on his area's last frost.",
          "He checks the frost date with his local extension service rather than using the AI's guess.",
          "He asks for a one-page timeline working back from that date.",
        ],
        takeaway: "The AI explains the method. Local facts like frost dates come from a local source.",
      },
      {
        type: "example",
        title: "A knot explained wrong",
        context: "When it goes wrong",
        setup: "Olu asked an AI how to tie a fishing knot and followed the written steps on the dock.",
        steps: [
          "The steps said to wrap the line five times, then pass it back through a loop that didn't exist yet.",
          "The knot slipped on his first cast.",
          "He found a clear video of the same knot and tied it along with the video.",
          "Now he uses the AI for which knot suits which job, and videos or a tackle shop to learn the tying.",
        ],
        takeaway: "Written steps for hand skills can be wrong or hard to follow. Watch someone do it and copy them.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which first message will get you the most useful start on learning to smoke ribs?",
        options: [
          "Explain everything there is to know about barbecue and smoking",
          "I have a kettle grill and one Saturday. Give me a plan for ribs",
          "What are the best smoking woods and why do the experts use them",
        ],
        answer: 1,
        explain: "It gives the AI your equipment, your time and one clear goal, so the answer fits what you can do this week.",
      },
      {
        type: "chat",
        goal: "Ask the AI to explain one small part of your hobby, then ask it to quiz you with three questions and tell you the most common beginner mistake.",
        check: "The learner names a hobby skill and asks to be quizzed, tested, or told common mistakes.",
        placeholder: "Explain how to keep a charcoal grill at a steady low temperature. Then quiz me with three questions and tell me the most common beginner mistake.",
        hint: "Pick one small thing, then say 'quiz me'.",
      },
    ],
    recap: [
      "Say what you can do now, what you want, and your real minutes each week.",
      "Ask for the smallest next step, like one song, one knot or one cook.",
      "Have the AI quiz you or list beginner mistakes to find the gaps.",
      "Learn hand skills by watching a real person, and check local facts locally.",
    ],
    vocab: [
      { term: "Starting point", def: "What you can already do, which tells the AI where to begin." },
      { term: "Next step", def: "The smallest piece of the skill you can practise and finish this week." },
      { term: "Hardening off", def: "Moving seedlings outside a little more each day so they get used to sun and wind." },
    ],
    tryIt: "Tonight, tell the AI your starting point and your weekly minutes for one hobby, and ask for this week's first step.",
  },

  "make-time-for-your-hobbies/plans-and-cut-lists-for-a-build": {
    hook: "The AI's cut list looks neat. Then the first shelf won't fit between the sides. Where did the math go wrong?",
    goals: [
      "Give the AI finished sizes, real board dimensions and the tools you own",
      "Ask it to show how it worked out every length",
      "Check every measurement yourself before cutting, and send structural work to a tested plan or a pro",
    ],
    examples: [
      {
        type: "example",
        title: "A raised bed for the garden",
        context: "A weekend backyard build",
        setup: "Desmond wants a 4 by 8 foot raised bed, two boards high, from 2x6 lumber.",
        steps: [
          "He gives the AI the size, the lumber, and that he has a circular saw and a drill.",
          "It gives a cut list, the screws and corner posts, and the steps in order.",
          "He checks the math with a pencil: the long sides, the short sides, and how the corners overlap.",
          "One short side was listed at 4 feet when the overlap meant it should be shorter. He fixes it before buying.",
        ],
        takeaway: "How the corners meet changes the lengths. A pencil check of the joints catches it before the lumber yard.",
      },
      {
        type: "example",
        title: "Shelves for the garage",
        context: "Storage in the garage",
        setup: "Rafael wants freestanding shelves for paint cans and tool boxes.",
        steps: [
          "He asks for a plan and a cut list, and to say how much weight each shelf should hold.",
          "The AI gives a plan and adds that load depends on the lumber, the span and the fasteners.",
          "He compares it with a published shelf plan from a lumber store and uses their spans.",
          "He keeps the heavy paint cans on the bottom shelf.",
        ],
        takeaway: "For anything carrying weight, a tested plan beats a chat's estimate.",
      },
      {
        type: "example",
        title: "A tree swing plan",
        context: "When it goes wrong",
        setup: "Wes asked an AI how to hang a swing for his kids from a backyard tree.",
        steps: [
          "It gave a confident plan with a rope size and a branch thickness.",
          "Wes noticed it said nothing about the tree's health or the load from a swinging child.",
          "He asked a certified arborist to look at the branch before anything went up.",
          "The arborist picked a different branch and recommended rated hardware.",
        ],
        takeaway: "Anything that holds a person's weight needs a tested plan and someone qualified to check it, not a chat.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A plan says to cut four 2x4 legs at 30 inches each from one 10-foot board. What's the problem?",
        options: [
          "Nothing, because four 30-inch legs add up to exactly ten feet",
          "It leaves no room for saw cuts or rough ends, so you'll come up short",
          "2x4s are sold in 8-foot lengths, so a 10-foot board can't be bought",
        ],
        answer: 1,
        explain: "Each cut eats a little wood and the ends are often damaged, so a plan with zero spare length fails at the saw.",
      },
      {
        type: "makeover",
        task: "Rewrite this so the AI gives a cut list you can check.",
        weak: "Cut list for a toolbox.",
        weakReply: "Sides: 2 at 18 in. Ends: 2 at 8 in. Bottom: 1 at 18 by 8 in. Handle: 1 dowel. Enjoy your new toolbox!",
        check: "The rewrite gives a finished size, the material and its thickness, and asks the AI to show how each length was worked out or to allow for saw cuts.",
        hint: "Outside size, board thickness, and 'show how you got each length'.",
      },
    ],
    recap: [
      "Give the finished size, the real board thickness and your tools.",
      "Ask the AI to show how each length was worked out.",
      "Check every number with a pencil and add spare for saw cuts and bad ends.",
      "Anything that carries a person's weight follows a tested plan, local code and a pro.",
    ],
    vocab: [
      { term: "Cut list", def: "Every piece you need to cut, with its size and how many." },
      { term: "Nominal size", def: "The name of a board, like 2x4, which is bigger than its real size." },
      { term: "Kerf", def: "The width of wood a saw blade removes with each cut." },
    ],
    tryIt: "Take a small project you've been meaning to build, ask for a cut list with the working shown, and check it with a pencil.",
  },

  "make-time-for-your-hobbies/gear-research-without-the-rabbit-hole": {
    hook: "Forty tabs open, three hours gone, and you still haven't bought the rod. Can one good question cut it to three choices?",
    goals: [
      "Write your use, budget, what you own and one must-have before you look",
      "Ask the AI what to compare and what beginners overspend on",
      "Confirm models, prices and contents on the real listing",
    ],
    examples: [
      {
        type: "example",
        title: "A first bass rod",
        context: "Weekend fishing",
        setup: "Gus fishes a few weekends a year and keeps reading rod reviews instead of fishing.",
        steps: [
          "He tells the AI where he fishes, what for, and that he wants to keep it cheap.",
          "It explains rod length and action for his kind of fishing, and says a rod-and-reel combo is fine to start.",
          "He asks a local tackle shop which combos they stock that match those features.",
          "He buys one in an afternoon and goes fishing that weekend.",
        ],
        takeaway: "Knowing which two or three features matter turned endless reading into one shop visit.",
      },
      {
        type: "example",
        title: "A smoker for a small patio",
        context: "Barbecue at home",
        setup: "Kenji cooks for four, has a small patio, and doesn't want to tend a fire all day.",
        steps: [
          "He lists his use, his space and that he wants something steady with little fuss.",
          "The AI explains the trade-offs between pellet, electric, kamado and offset smokers for his needs.",
          "It suggests a shortlist and says to check current models and prices himself.",
          "He checks the size of each on the maker's site and rules one out for his patio.",
        ],
        takeaway: "The AI framed the choice. The maker's page settled whether it fit.",
      },
      {
        type: "example",
        title: "A feature that didn't exist",
        context: "When it goes wrong",
        setup: "Sven asked an AI to compare two GPS running watches.",
        steps: [
          "The comparison said one watch had built-in music storage.",
          "On the maker's page, that model didn't, though a pricier version did.",
          "He asked the AI to separate what it was sure of from what he should check.",
          "He made his final choice from the two makers' own spec pages.",
        ],
        takeaway: "AI can mix up models and features. Check anything you're paying for on the real listing.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Worth the money for a beginner, or skip for now?",
        bins: ["Worth it to start", "Usually fine to skip at first"],
        items: [
          { text: "Safety glasses and hearing protection for a new table saw", bin: 0 },
          { text: "A probe thermometer for a first smoke", bin: 0 },
          { text: "A top-end carbon rod for your first season", bin: 1 },
          { text: "A clip-on tuner for a new guitar", bin: 0 },
          { text: "A full set of 30 specialty chisels", bin: 1 },
        ],
      },
      {
        type: "chat",
        goal: "Ask the AI to explain the three features that matter most for one piece of gear you want, and what beginners usually overspend on.",
        check: "The learner names a piece of hobby gear and asks which features matter, what to compare, or what to skip.",
        placeholder: "For a first acoustic guitar for an adult beginner, what are the three features that matter most, and what do beginners overspend on?",
        hint: "Name the gear and how you'll use it.",
      },
    ],
    recap: [
      "Write down your use, budget, what you own and one must-have first.",
      "Ask what to compare and what beginners overspend on, not 'what's best'.",
      "Keep the list to about three options.",
      "Confirm models, prices, sizes and contents on the real listing or in the store.",
    ],
    vocab: [
      { term: "Shortlist", def: "The few options left after you rule out what doesn't fit." },
      { term: "Rod action", def: "How much of a fishing rod bends under load, from the tip only to most of the rod." },
      { term: "Spec sheet", def: "The maker's list of a product's exact sizes, features and contents." },
    ],
    tryIt: "Before you open another review, write your use, budget and one must-have, then ask the AI for three features to compare.",
  },

  "make-time-for-your-hobbies/practice-plans-that-stick": {
    hook: "The plan said an hour every night. You managed twice in two weeks. What would a plan you'd actually keep look like?",
    goals: [
      "Build a practice plan around your real week, including the busy nights",
      "Give every session one clear focus",
      "Keep a short log and use it to adjust the plan",
    ],
    examples: [
      {
        type: "example",
        title: "Casting practice around soccer season",
        context: "A packed family calendar",
        setup: "Luis coaches his son's soccer team twice a week and wants better accuracy with a fly rod.",
        steps: [
          "He gives the AI his free slots: 20 minutes Tuesday and Thursday, an hour Sunday.",
          "It suggests yard casting at a target on weeknights and a trip to the water on Sundays.",
          "He logs the distance he can hit the target from each session.",
          "After two weeks, the AI notices he improves on Sundays and suggests a short warm-up on weeknights too.",
        ],
        takeaway: "Short sessions in real slots, plus a log, gave the AI something useful to adjust.",
      },
      {
        type: "example",
        title: "From couch to a 5K",
        context: "Running before work",
        setup: "Tariq hasn't run in years and has a family 5K fun run coming up in a few months.",
        steps: [
          "He tells the AI his starting point, three 30-minute slots and the date of the run.",
          "It gives a walk-run plan that builds slowly and lists signs to ease off or see a doctor.",
          "Because of an old knee injury, he checks the plan with his doctor before starting.",
          "He logs each run and asks the AI to adjust when one week felt too hard.",
        ],
        takeaway: "A slow build fits a real body. Health questions go to a doctor, not the chat.",
      },
      {
        type: "example",
        title: "A plan built for a free weekend",
        context: "When it goes wrong",
        setup: "Bram asked for a woodworking practice plan without saying anything about his week.",
        steps: [
          "The plan had two-hour shop sessions every evening.",
          "He has kids' bedtime until 8:30 and no shop time on weeknights.",
          "He asks again, with one 90-minute Saturday slot and two 15-minute weeknight slots for sharpening and planning.",
          "The new plan uses weeknights for small jobs and Saturday for the build.",
        ],
        takeaway: "A plan that doesn't know your week only looks good. Give it the times you really have.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which session is the best fit for a 20-minute weeknight slot?",
        options: [
          "Work on guitar in general and see where the time goes tonight",
          "Chord changes G to C for 10 min, then play the verse through twice",
          "Learn three new songs from start to finish before you go to bed",
        ],
        answer: 1,
        explain: "One clear focus that fits the time gives you something to log and improve.",
      },
      {
        type: "makeover",
        task: "Rewrite this so the AI makes a garden plan you can keep up with.",
        weak: "Make me a gardening schedule.",
        weakReply: "Water daily, weed every morning, fertilize weekly, prune on weekends and plan next season's beds. A garden rewards dedication!",
        check: "The rewrite says what the learner grows or wants to grow, the time they really have (days or minutes), and asks for short tasks that fit those slots.",
        hint: "What's in the garden, which days, how many minutes.",
      },
    ],
    recap: [
      "Give the AI your real week, busy nights included.",
      "Short, focused sessions in real slots beat long ones you cancel.",
      "Keep a one-line log and ask the AI to adjust after two weeks.",
      "For physical hobbies, build up slowly and check health questions with a doctor.",
    ],
    vocab: [
      { term: "Practice log", def: "A short record of each session: date, what you did, how it went." },
      { term: "Focus", def: "The one thing a single session is about." },
      { term: "Walk-run", def: "A beginner running method that mixes short jogs with walking breaks." },
    ],
    tryIt: "Find three real slots in next week, and ask the AI for one focused session for each.",
  },

  "make-time-for-your-hobbies/share-what-you-made": {
    hook: "The planter box is done and the photo looks good. Before you post it, what does the caption say, and what's in the background?",
    goals: [
      "Turn your own notes into a short, honest post with AI help",
      "Check photos for addresses, kids' details and location data",
      "Be clear when AI helped with words or images",
    ],
    examples: [
      {
        type: "example",
        title: "A caption for a first build",
        context: "Posting a woodworking project",
        setup: "Pete built a cedar planter and wants to post it without sounding like an advert.",
        steps: [
          "He writes three lines: cedar, four hours, one wrong cut he had to redo.",
          "He asks the AI for two short captions that keep his words and skip the hype.",
          "He picks one and changes a word that didn't sound like him.",
          "He crops the photo so the house number on the fence isn't showing.",
        ],
        takeaway: "Your notes keep it real. The AI tidies them, and you check what the photo shows.",
      },
      {
        type: "example",
        title: "A smoked brisket for the family chat",
        context: "Sharing with family",
        setup: "Rafael wants to send his first brisket to the family group with what he learned.",
        steps: [
          "He gives the AI what he did, how long it took, and what he'd change next time.",
          "It drafts a short message and a short note he can keep for his next cook.",
          "He sends the message and saves the note in his phone.",
        ],
        takeaway: "Sharing a lesson learned gives you a record to start from next time.",
      },
      {
        type: "example",
        title: "A photo that said too much",
        context: "When it goes wrong",
        setup: "Desmond posted a photo of his kid with a big catch, tagged at the lake.",
        steps: [
          "A friend pointed out the post showed his kid's school sweatshirt and the exact lake access.",
          "He deleted it and turned off location tagging in the app.",
          "He reposted a cropped photo with just the fish and a first name.",
          "Now he looks at the background and the location before every post.",
        ],
        takeaway: "The background and location say more than you think. Check them every time.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You used AI to brighten your photo and to tidy the caption. What's the honest way to post it?",
        options: [
          "Post it with no mention, since everyone edits their photos these days",
          "Post it and say AI helped with the editing and the wording of the post",
          "Post it and say you did everything yourself so it looks more impressive",
        ],
        answer: 1,
        explain: "A short note keeps it honest, and the work itself is still yours.",
      },
      {
        type: "chat",
        goal: "Give the AI three facts about something you made, caught, cooked or played, and ask for two short captions that keep your words and skip the hype.",
        check: "The learner shares at least two real details about a hobby result and asks for a caption or post in a plain or casual tone.",
        placeholder: "First birdhouse. Pine scraps, a Saturday afternoon, the roof is a bit crooked. Give me two short captions in my words, no hype.",
        hint: "What, how long, and one thing that went wrong.",
      },
    ],
    recap: [
      "Start from your own notes: what you made, how long, what went wrong.",
      "Ask for short versions and cut anything that sounds like an ad.",
      "Check the background and location before posting, and be careful with kids' details.",
      "Say when AI helped, and never pass off an AI image as your real work.",
    ],
    vocab: [
      { term: "Caption", def: "The short text that goes with a photo or video." },
      { term: "Location data", def: "Information some phones save with a photo about where it was taken." },
      { term: "Crop", def: "Cutting the edges off a photo to remove what you don't want shown." },
    ],
    tryIt: "Pick a recent photo of your hobby, check its background, and ask the AI for two plain captions from your own notes.",
  },
};
