import type { Lesson } from "@/lib/types";
import { card, quiz, chat, makeover, sort, compare, picture, cel, lesson } from "./_helpers";

export const EVERYDAY_9: Record<string, Lesson[]> = {
  "make-time-for-your-hobbies": [
    lesson("learn-a-new-skill-fast", "Learn a new skill fast", 0, 10, [
      card(
        "Tell it where you are and how much time you have",
        [
          "An AI assistant can act like a patient tutor, but only if it knows your starting point. Say what you can already do, what you want to be able to do, and how many minutes you really have each week.",
          "Ask for the smallest next step, not the whole subject. 'Teach me guitar' gets a textbook. 'Teach me the three chords I need for one campfire song' gets you playing this week.",
        ],
        "wave",
        [
          { label: "Vague", text: "\"How do I learn fly fishing?\"" },
          { label: "Useful", text: "\"I've spin-fished for years but never cast a fly rod. I have two evenings a week. What should I practise first, and how will I know I've got it?\"" },
        ],
      ),
      card(
        "Make it quiz you, then go watch someone do it",
        [
          "After an explanation, ask the AI to test you with a few questions, or to describe the three most common beginner mistakes. Explaining it back is how you find the parts you only thought you understood.",
          "Some things you learn with your hands and eyes: a knot, a chisel angle, a strum. Ask the AI what to look for, then watch a real person do it in a video or at the shop, and copy them.",
        ],
        "think",
      ),
      compare(
        "Learning to smoke a pork shoulder",
        [
          "Asking for everything",
          "Teach me how to smoke meat.",
          "Smoking is a low-and-slow method that uses wood smoke for flavor. There are many types of smokers: offset, pellet, kamado, electric and more. Popular woods include hickory, oak, apple and mesquite. Common cuts include brisket, ribs, pork shoulder...",
        ],
        [
          "Asking for the next step",
          "I have a charcoal kettle grill and I've only done burgers. I want to smoke one pork shoulder on Saturday. Give me the plan in order, the two mistakes beginners make most, and how I check it's safely cooked.",
          "1) Set up the kettle for two-zone cooking: coals on one side, meat on the other. 2) Aim for a steady low temperature and adjust with the vents, not by opening the lid. 3) Use a probe thermometer in the thickest part. Common mistakes: chasing the temperature with the lid open, and pulling it too early. For the safe internal temperature, check your local food-safety guidance.",
        ],
        "The first answer was a tour of the subject. The second fit his grill, his weekend and his skill, and pointed to the official source for the safety number.",
      ),
      quiz(
        "You've asked the AI to explain how to sharpen a chisel. What's the best way to know you understood it?",
        [
          "Read the explanation through a second time, slowly and carefully",
          "Ask it to quiz you, then try it on an old chisel and compare results",
          "Ask for a longer version that covers every possible sharpening method",
        ],
        1,
        "Answering questions and trying it on scrap shows the gaps. Rereading only feels like learning.",
      ),
      makeover(
        "Rewrite this so the AI gives you a starting plan you could use this week.",
        "How do I get into running?",
        "Running is a great way to get fit! Start slowly, invest in good shoes, stay hydrated, and listen to your body. Many people find running clubs motivating. Consider setting a goal like a 5K or even a marathon!",
        "The rewrite says the learner's starting point (current fitness or experience), how much time they have each week, and a concrete goal or next step. A bonus if it asks the AI to quiz them, list beginner mistakes, or say when to check with a doctor.",
        "Where you are now, minutes per week, and one goal you can reach in a month.",
      ),
      chat(
        "Pick a hobby you want to get better at. Tell the AI what you can do now, what you want to be able to do, and your real time each week. Ask for the first step, how to practise it, and three questions to test yourself.",
        "The learner names a hobby or skill, says something about their current level or their available time, and asks for a first step, a short plan, or to be quizzed. Lenient on format.",
        "I've owned a guitar for years but only know two chords. I have about 20 minutes most nights after the kids are in bed. What should I learn first, and quiz me after...",
        "Start with 'I can already...' and 'I have about ... minutes a week'.",
      ),
      cel("Quick Learner", 30, "You turned a big hobby into a first step you can take this week."),
    ]),

    lesson("plans-and-cut-lists-for-a-build", "Plans and cut lists for a build", 1, 11, [
      card(
        "Give it real sizes, then ask for the plan",
        [
          "An AI assistant can turn a rough idea into a step-by-step plan, a materials list and a cut list. It works far better with real numbers: the finished size you want, the lumber you plan to buy, and the tools you own.",
          "Ask it to show its working: each part, its size, how many, and which board it comes from. A plan you can follow line by line is a plan you can check line by line.",
        ],
        "wave",
        [
          { label: "Vague", text: "\"Plans for a raised garden bed.\"" },
          { label: "Useful", text: "\"A raised bed 4 ft by 8 ft, two boards high, from 2x6 lumber. I have a circular saw and a drill. Give me a cut list, the screws, and the build steps.\"" },
        ],
      ),
      card(
        "Measure twice, check the AI three times",
        [
          "AI makes arithmetic mistakes with confidence, and it often forgets details a woodworker never would: a 2x4 is really about 1.5 by 3.5 inches, every saw cut eats roughly the blade's width, and boards are rarely perfectly straight.",
          "So check every measurement and cut list yourself before you cut. Add up the parts, sketch the joints, and compare it with a published plan for something similar. Anything that holds a person's weight, like a loft bed, a swing or a deck, follows a tested plan, local code and a pro's advice, not a chat.",
        ],
        "oops",
      ),
      compare(
        "A cut list for a simple bookshelf",
        [
          "Taking it on trust",
          "Cut list for a bookshelf 36 inches tall and 30 inches wide, using 1x10 boards.",
          "Sides: 2 at 36 in. Top: 1 at 30 in. Shelves: 3 at 30 in. Total: about 16 feet of 1x10. Happy building!",
        ],
        [
          "Asking it to show the working",
          "Cut list for a bookshelf 36 in tall and 30 in wide outside, from 1x10 boards (actual thickness about 3/4 in). The top and shelves sit between the sides. Show how you got each length and allow for saw cuts.",
          "Sides: 2 at 36 in. The top and 3 shelves fit between the sides, so each is 30 minus two side thicknesses: 30 - 1.5 = 28.5 in, 4 pieces. Allow about 1/8 in per cut when laying out boards. Double-check these against your actual boards before cutting.",
        ],
        "The first list made the shelves 30 inches, so they would never fit between the sides. Giving the real thickness and asking for the working caught the mistake on paper, not on the saw.",
      ),
      sort(
        "Trust the AI's number, or check it yourself first?",
        ["Fine as a starting idea", "Check it yourself before you cut"],
        [
          ["A list of build steps in a sensible order", 0],
          ["Ideas for finishes that suit an outdoor bench", 0],
          ["The length of each shelf in a cut list", 1],
          ["How many boards to buy for the whole project", 1],
          ["The spacing of the joists for a backyard deck", 1],
          ["Questions to ask at the lumber yard", 0],
        ],
        "Ideas and order are low-risk. Every number you'll cut to, and anything structural, gets checked by you, and a deck goes to a tested plan, the local code and a pro.",
      ),
      quiz(
        "The AI's cut list for a planter box adds up to exactly one 8-foot board, with no wood left over. What should you do?",
        [
          "Buy exactly one board, since the math adds up to the full length",
          "Check the math, allow for saw cuts and bad ends, and buy a spare",
          "Ask the AI again and buy whatever the second answer tells you to",
        ],
        1,
        "Each cut removes wood and board ends are often rough or split, so a list with zero waste won't work in the shop.",
      ),
      chat(
        "Describe something you want to build: what it's for, the finished size, the wood or material you plan to use, and the tools you have. Ask for a materials list, a cut list that shows how each size was worked out, and the steps in order.",
        "The learner describes a project with at least one size or material and asks for a plan, a cut list or a materials list. Lenient on format.",
        "I want a simple workbench for the garage, about 5 ft long and 36 in tall, from 2x4s and a sheet of plywood. I have a circular saw and a drill. Show the working for each cut...",
        "Finished size, material, tools. Then: 'show how you got each length'.",
      ),
      cel("Cut List Checker", 30, "You got a build plan and checked every number before cutting."),
    ]),

    lesson("gear-research-without-the-rabbit-hole", "Gear research without the rabbit hole", 2, 10, [
      card(
        "Decide what you need before you look at gear",
        [
          "Gear research can eat the hours you meant to spend on the hobby. Before you read a single review, write down what you'll actually do, your budget, what you already own, and the one thing it must do well.",
          "Then ask the AI for a short list of features that matter for that use, and what beginners overspend on. You want three options to compare, not thirty tabs.",
        ],
        "wave",
        [
          { label: "Vague", text: "\"What's the best fishing rod?\"" },
          { label: "Useful", text: "\"First rod for bass from a small boat and the bank, mostly weekends. I'd rather not spend much. What length and action should I look for, and what do beginners waste money on?\"" },
        ],
      ),
      card(
        "AI knows what to compare, not what's on sale today",
        [
          "AI suggestions about models, prices and stock are often out of date, and it sometimes describes products or features that don't exist. Use it to learn the terms and what matters, then check the real listing, the maker's site and the store.",
          "Ask it to say plainly what it isn't sure of. A good answer separates 'what to look for' from 'specific models I think fit', and tells you to confirm the models.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI helps you choose a beginner smoker, not just names one.",
        "What smoker should I buy?",
        "Great question! The best smokers on the market include top pellet grills, offset smokers for the purist, and kamado grills for versatility. Investing in quality gear will take your barbecue to the next level!",
        "The rewrite says how the learner will use it (how many people, how often, what food), gives a budget or price range, and names at least one must-have or limit, such as space, fuel type or time. A bonus if it asks for features to compare rather than a single verdict.",
        "How many people, how often, your budget, and what you don't want to fuss with.",
      ),
      sort(
        "Something to learn from the AI, or to confirm yourself?",
        ["Learn it from the AI", "Confirm it on the real listing"],
        [
          ["What 'action' means on a fishing rod", 0],
          ["Today's price at your local store", 1],
          ["Why a beginner might choose a pellet smoker", 0],
          ["Whether a model still comes with a carry case", 1],
          ["Which features matter for running in the rain", 0],
          ["The exact warranty on a power drill", 1],
        ],
        "Concepts and trade-offs are what AI is good at. Prices, contents and warranties change, so read them on the real page.",
      ),
      quiz(
        "The AI recommends a beginner guitar by name, with a price and a list of what's included. What's the sensible next step?",
        [
          "Buy it, since the AI has already done all the comparing for you",
          "Check the model, price and contents on the store or maker's page",
          "Ask two other AI tools and buy whichever model they both mention",
        ],
        1,
        "AI details about specific products can be old or wrong. The real listing is where you confirm them.",
      ),
      chat(
        "Pick one piece of gear you've been meaning to buy for your hobby. Tell the AI how you'll use it, your budget, what you own already and one deal-breaker. Ask for the features to compare, what beginners overspend on, and a short shortlist to check.",
        "The learner names a piece of hobby gear and gives at least one of: how they'll use it, a budget, what they own, or a deal-breaker. They ask for features to compare, advice on what to skip, or a shortlist.",
        "I want running shoes for road running, 3 times a week. I have flat feet. Budget is modest. What should I compare, and what's not worth paying extra for...",
        "Use, budget, what you have, and one deal-breaker.",
      ),
      cel("Smart Shopper", 30, "You picked gear for how you'll really use it, not for the ads."),
    ]),

    lesson("practice-plans-that-stick", "Practice plans that stick", 3, 10, [
      card(
        "Plan around the week you actually have",
        [
          "Practice plans fail when they're built for someone with free evenings. Tell the AI your real week: work hours, kids' games, the nights you're wiped out. Ask it to fit short, specific sessions into the gaps.",
          "Twenty focused minutes three times a week can beat one long session you keep cancelling. Each session should have one job: a chord change at a set speed, ten casts at a target, one mile at an easy pace.",
        ],
        "wave",
        [
          { label: "Vague", text: "\"Practise guitar more.\"" },
          { label: "Clear", text: "\"Mon, Wed, Fri, 20 minutes after bedtime: 5 min chord changes G to C, 10 min the song's verse, 5 min play it through once.\"" },
        ],
      ),
      card(
        "Track it, then let the AI adjust it",
        [
          "Keep a tiny log: date, what you did, one line on how it went. After two weeks, paste the log into the AI and ask what's improving, what's stuck and what to change next.",
          "For running or anything physical, build up gradually and ask the AI to keep the increases small. If you have a health condition, have had a long break, or feel pain that doesn't settle, check with a doctor before pushing on.",
        ],
        "think",
      ),
      compare(
        "A practice plan for a new runner",
        [
          "Built on a wish",
          "Make me a running plan to get fit fast.",
          "Week 1: run 5 miles daily. Week 2: add speed intervals. Week 3: 8-mile long run on weekends. Push through the soreness, no pain no gain!",
        ],
        [
          "Built on a real week",
          "I haven't run in years. I can do Tue and Thu at 6am and Sat morning, 30 minutes each. Build a 4-week plan from walk-run intervals, with small weekly increases, and tell me which signs mean ease off or see a doctor.",
          "Weeks 1-2: walk 5 min, then alternate 1 min easy jog and 2 min walk, about 20 min. Weeks 3-4: 2 min jog, 2 min walk. Keep jogs at a pace where you can talk. Ease off for soreness that lasts; stop and see a doctor for chest pain, dizziness or pain that changes how you move.",
        ],
        "The first plan ignored the starting point and pushed through pain. The second fit three real slots, built up slowly and said when to stop.",
      ),
      quiz(
        "Two weeks in, you've missed most of your evening guitar sessions. What's the most useful thing to ask the AI?",
        [
          "For a stricter plan with longer sessions, so you can catch up on lost time",
          "To rebuild the plan around the times you did practise, with shorter sessions",
          "For tips on motivation and discipline so you can stick to the plan you have",
        ],
        1,
        "Your log shows when practice really happens. A plan that fits those slots is one you'll keep.",
      ),
      makeover(
        "Rewrite this so the AI builds a practice plan that fits your life.",
        "Give me a practice plan for fishing.",
        "Here's your plan! Practise casting for an hour every day, study fish behavior, learn ten new knots this week, and spend every weekend on the water. Consistency is key!",
        "The rewrite names a specific skill to improve, gives the days or minutes the learner really has, and asks for sessions with one clear focus each. A bonus if it asks for a way to track progress or adjust after a week or two.",
        "Which skill, which days, how many minutes, and how you'll know it's working.",
      ),
      chat(
        "Tell the AI your real week, including the busy nights and family commitments, and the hobby skill you want to improve. Ask for a four-week practice plan with short sessions, one focus each, and a simple way to log progress.",
        "The learner names a hobby or skill and gives at least one real time limit (days, minutes, or busy nights), and asks for a practice plan or schedule. Lenient on format.",
        "Weeknights are taken by soccer practice Mon and Wed. I can do 20 minutes Tue, Thu and Sun. I want my fly casting accurate to 30 feet. Build me a 4-week plan...",
        "Days and minutes first, then the one skill, then 'how do I log it?'",
      ),
      cel("Steady Practice", 30, "Your practice now fits the week you really have."),
    ]),

    lesson("share-what-you-made", "Share what you made", 4, 10, [
      card(
        "Say what you did, in your own words",
        [
          "A good post about a hobby tells people what you made or caught, one thing you learned, and one thing you'd do differently. AI can help you tighten your notes into a caption, but start from your words so it still sounds like you.",
          "Give it the facts: what, how long it took, what went wrong. Then ask for two or three short versions and pick or edit one. Cut anything that sounds like an ad.",
        ],
        "wave",
        [
          { label: "Sounds like an ad", text: "\"Bring rustic charm to your backyard with this stunning handcrafted cedar planter!\"" },
          { label: "Sounds like you", text: "\"First planter box. Cedar, about four hours, two of them fixing a cut I measured wrong. The tomatoes don't care.\"" },
        ],
      ),
      card(
        "Check the photo before you post",
        [
          "Look at the background before you share. House numbers, a street sign, a car plate, a school logo on a kid's shirt or the exact spot of your best fishing hole can all show up in a photo. Crop them, and think twice before naming or showing your kids.",
          "Many phones store the location a photo was taken. Check your phone's settings or the app's share options if you'd rather not include it. If you use AI to touch up or make an image, say so, and never pass off an AI picture as your real build or catch.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI writes a post that sounds like a person, not a product page.",
        "Write a post about the bench I built.",
        "Introducing my latest creation: a stunning, rustic outdoor bench crafted with passion! This timeless piece combines function and beauty. Woodworking is a journey, not a destination! #DIY #Woodworking #Handmade",
        "The rewrite gives real details about the build (material, time, a problem or lesson) and asks for a plain, short or casual tone, or asks the AI to keep the learner's own words. A bonus if it asks for no hype or fewer hashtags.",
        "Add what it's made of, how long it took, one thing that went wrong, and 'keep it plain'.",
      ),
      sort(
        "Fine to post, or fix before you share?",
        ["Fine to post", "Fix it first"],
        [
          ["A close photo of your finished birdhouse on the workbench", 0],
          ["Your catch with the house and street sign in the background", 1],
          ["A caption that says AI helped you with the wording", 0],
          ["An AI-made picture captioned as 'my first smoked brisket'", 1],
          ["Your kid holding a fish, with their full name and school in the caption", 1],
          ["A short video of you playing the song you learned", 0],
        ],
        "Your work is yours to show. Locations, kids' details and pictures you didn't really make need fixing first.",
      ),
      quiz(
        "Your fishing photo looks great, but you're not sure what it gives away. What should you check first?",
        [
          "Whether the fish looks big enough to impress the people who follow you",
          "The background, any names, and whether the photo's location is attached",
          "Whether a filter would make the colors and the water look more striking",
        ],
        1,
        "Backgrounds and location data can say where you live or fish. Check those before anything cosmetic.",
      ),
      picture(
        "Make a simple title card for a post or a photo album about your hobby project, like 'First Build: Cedar Planter' or 'Spring Garden, Week 1'. Keep it clean and plain, with no people in it.",
        "Name the project, the style (simple, rustic, clean) and the colors. Leave people and places out.",
        ["build", "garden", "guitar", "fishing", "smoked", "run", "project", "first"],
      ),
      cel("Proud Maker", 30, "You shared your work honestly, in your own words."),
    ]),
  ],
};
