import type { LessonExtra } from "@/lib/types";

export const EXTRAS_EVERYDAY_8: Record<string, LessonExtra> = {
  "coach-plan-and-play/a-weekend-everyone-wants": {
    hook: "One kid wants animals, one wants speed, the forecast says rain and the budget is tight. Can an AI help you plan a Saturday nobody sulks through?",
    goals: [
      "Give the AI who's going, the budget, the distance and the forecast",
      "Build the plan around one want from each person",
      "Check hours, prices and openings on each place's own page",
    ],
    examples: [
      {
        type: "example",
        title: "Two kids, two wants, one Saturday",
        context: "A day out on a budget",
        setup: "Hiro has the kids on Saturday: one is 6 and loves animals, the other is 11 and wants something with speed. He has about $60 and doesn't want to drive more than 40 minutes.",
        steps: [
          "He tells the AI the ages, the budget, the drive limit and a home-by time of 5pm.",
          "He asks for two or three kinds of outings that give each kid their thing, not specific venues.",
          "The AI suggests a petting farm in the morning and a bike trail or go-karts after lunch, with a picnic to save money.",
          "He picks a farm he already knows, then checks its website: it's open, but card only. He also checks the go-kart prices himself.",
        ],
        takeaway: "The AI gives the shape of the day. The places and prices come from sources you trust.",
      },
      {
        type: "example",
        title: "Rain moves in after lunch",
        context: "When the forecast changes",
        setup: "Kofi planned a beach afternoon, then the Saturday forecast changed to heavy rain from 1pm.",
        steps: [
          "He tells the AI the morning plan still works, but the afternoon needs to move indoors.",
          "He lists what the family has at home: board games, a big cardboard box, baking basics.",
          "The AI suggests a cardboard fort build, then baking cookies and a family game tournament with a scoreboard.",
          "He keeps the beach for Sunday, when the forecast looks better.",
        ],
        takeaway: "A rainy backup made in advance stops the afternoon from turning into hours of screens.",
      },
      {
        type: "example",
        title: "The attraction that wasn't there",
        context: "When it goes wrong",
        setup: "Wes asked the AI for 'fun places near us' and it named a mini golf course with a price and opening times.",
        steps: [
          "He nearly drove straight there, then looked it up.",
          "The course had closed the year before. The price the AI gave was invented.",
          "He asks the AI again, this time for kinds of outings, and fills in real places he finds on a map app.",
          "He adds a rule for next time: no address, no booking, until he's seen the place's own page.",
        ],
        takeaway: "AI can describe a place that doesn't exist with total confidence. Look before you drive.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which detail would most improve the AI's plan for your Saturday?",
        options: [
          "Your budget, drive limit and the time you need to be home",
          "A request that the plan be fun, exciting and memorable",
          "The name of the biggest theme park in your part of the country",
        ],
        answer: 0,
        explain: "Real limits change which plans work. 'Fun' doesn't tell the AI anything it can use.",
      },
      {
        type: "chat",
        goal: "Ask the AI for a rainy-day backup using only what you have at home. List a few things in the house and the kids' rough ages.",
        check: "The learner asks for indoor or rainy-day ideas and mentions at least one thing they have at home or the kids' ages.",
        placeholder: "Rain all afternoon. Kids are 5 and 9. We have cardboard boxes, tape, board games and flour. Give me three ideas for 3 hours...",
        hint: "List what's in the house and how long you need to fill.",
      },
    ],
    recap: [
      "Give the AI the real limits: who, budget, distance, time and weather.",
      "Ask for one thing each person wants and build the day around it.",
      "Ask for kinds of outings, then name real places you know.",
      "Check hours, prices and openings on the place's own page before you drive.",
    ],
    vocab: [
      { term: "Rainy backup", def: "A second plan, made in advance, for when the weather changes." },
      { term: "Made-up detail", def: "A name, price or time the AI states confidently that isn't real. Also called a hallucination." },
      { term: "Limit", def: "A fact the plan has to fit, like a budget, a drive time or a time to be home." },
    ],
    tryIt: "Before Friday night, ask each person at home for one thing they want this weekend, then give the list to the AI with your budget.",
  },

  "coach-plan-and-play/coach-a-kids-team": {
    hook: "Practice starts in 20 minutes and you have cones, a bag of balls and no plan. An AI can hand you one before you park.",
    goals: [
      "Ask for a timed practice plan that fits your age group, numbers and gear",
      "Keep players' names and medical details out of the chat",
      "Know which calls belong to you and the league, not the AI",
    ],
    examples: [
      {
        type: "example",
        title: "The team that bunches around the ball",
        context: "Under-8 soccer practice",
        setup: "Rafael coaches ten 7-year-olds who all chase the ball in one big cluster.",
        steps: [
          "He tells the AI: ten kids, ages 7 to 8, one hour, 12 balls, 8 cones, and the bunching problem.",
          "He asks for small games instead of drills in lines, and a reason each game helps spread them out.",
          "The AI gives a 4-zone game where each player has to stay in their zone, then a 3 v 3 with two small goals each side.",
          "He tries it, and cuts the zone game short when it confuses the youngest players.",
        ],
        takeaway: "Name the one problem you see on the field and the AI can aim the whole practice at it.",
      },
      {
        type: "example",
        title: "The group text to parents",
        context: "Team communication",
        setup: "Callum needs to tell parents that Saturday's game has moved to an earlier time and they need to bring a light and a dark shirt.",
        steps: [
          "He asks the AI for a short, friendly message with the new time, the shirt request, and a line to reply if they can't make it.",
          "He doesn't paste in the roster or who's been missing practice.",
          "The AI's draft says 'see you at the usual field'. He replaces that with the real field name himself.",
          "He checks the new time against the league's schedule before sending.",
        ],
        takeaway: "The AI writes the message. You add the names and details, and check them against the league.",
      },
      {
        type: "example",
        title: "A knock to the head",
        context: "When it goes wrong",
        setup: "During a game, a player bumps heads with a teammate. A parent on the sideline asks an AI if it's okay to let him back on.",
        steps: [
          "The chat gives a list of symptoms to watch for, and says if none appear he may be fine.",
          "The coach, Tunde, doesn't wait on the chat. The player seemed dazed, so he sits out the rest of the game.",
          "Tunde tells the parents and follows the league's concussion rules, which say a medical professional decides when he plays again.",
          "Later, Tunde asks the AI to help him write a short reminder of those rules for the other parents.",
        ],
        takeaway: "When in doubt, sit them out. Head knocks follow league rules and a medical professional, not a chat.",
      },
    ],
    practice: [
      {
        type: "makeover",
        task: "Rewrite this so the AI gives you a practice plan you could run tonight.",
        weak: "Basketball drills.",
        weakReply: "Here are some great basketball drills: layup lines, free throw practice, suicides, and a full-court scrimmage. Keep the energy high!",
        check: "The rewrite gives at least two of: age group, number of kids, time available, equipment, or a skill the team needs to work on. Asks for a plan, not just drills.",
        hint: "Ages, headcount, minutes, gear, and the one thing they keep getting wrong.",
      },
      {
        type: "quiz",
        question: "You want the AI's help writing to a parent whose child keeps missing practice. What should you leave out of the chat?",
        options: [
          "The child's full name and the reason the family gave you",
          "The practice days and the time each session starts",
          "That you want the message to sound kind and not like a telling-off",
        ],
        answer: 0,
        explain: "The AI can write a kind, clear message without anyone's name or family details. Add the name yourself when you send it.",
      },
    ],
    recap: [
      "Give the sport, ages, headcount, time, gear and one problem to fix.",
      "Ask for small games that keep every kid moving, not long lines.",
      "Use 'the team' or jersey numbers; keep names and medical details off the chat.",
      "Head knocks, weather and injuries follow league rules and a medical professional.",
    ],
    vocab: [
      { term: "Small-sided game", def: "A game with fewer players per side, like 3 v 3, so every kid touches the ball more." },
      { term: "Touches", def: "How many times each player handles the ball in a session." },
      { term: "Concussion protocol", def: "Your league's written steps for a possible head injury, including who decides when a player returns." },
    ],
    tryIt: "Before your next practice, ask the AI for a one-hour plan aimed at the one thing your team keeps getting wrong.",
  },

  "coach-plan-and-play/road-trips-and-family-travel": {
    hook: "Five hours in the car, one kid who gets carsick and one who's bored by the first exit. A good plan makes the day bearable.",
    goals: [
      "Plan a drive around the kids' limits, not just the fastest route",
      "Build in breaks for food, legs and a rested driver",
      "Check routes, hours, car seats and travel documents with the real source",
    ],
    examples: [
      {
        type: "example",
        title: "The carsick hour",
        context: "A long drive with young kids",
        setup: "Eduardo has a five-hour drive with kids aged 6 and 10. The younger one always feels sick after about an hour.",
        steps: [
          "He tells the AI the length, the leaving time, the ages and the carsickness.",
          "He asks for a plan with stops about every two hours, and things to do that don't need looking down at a screen or book.",
          "The AI suggests car games with no reading, a light breakfast, fresh air at each stop, and the younger one sitting where they can see out the front.",
          "He asks his pharmacist about carsickness remedies for a 6-year-old rather than taking the AI's suggestions on medicine.",
        ],
        takeaway: "The AI is good at the rhythm of the day. Anything about medicine goes to a pharmacist or doctor.",
      },
      {
        type: "example",
        title: "Packing for a cabin weekend",
        context: "Packing list",
        setup: "Sanjay is taking his family to a rented cabin for two nights in the fall.",
        steps: [
          "He tells the AI how many people and rough ages, the nights, the season, and that there's a kitchen but no washing machine.",
          "He asks for a packing list grouped by person and by car, with a short 'don't forget' list at the top.",
          "The list includes rain gear, a first-aid kit, flashlights and phone chargers.",
          "He checks the rental's own listing and finds it already supplies bedding, so he crosses that off.",
        ],
        takeaway: "A grouped list from the AI saves time. The booking's own details tell you what to cross off.",
      },
      {
        type: "example",
        title: "The closed road",
        context: "When it goes wrong",
        setup: "Gareth asked an AI for a scenic route to the lake and it described a mountain pass road in detail.",
        steps: [
          "The route sounded perfect: views, a lookout and a picnic spot.",
          "The night before, he checked a map app and the state road site. The pass was closed for the season.",
          "He asked the AI for a different scenic stop on the open route, then checked that one too.",
          "He now checks every road the AI suggests in a live map before the trip.",
        ],
        takeaway: "AI doesn't know about today's closures. A live map and the official road site do.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Ask the AI, or check the official source?",
        bins: ["The AI can help", "Check the official source"],
        items: [
          { text: "Car games that don't need reading or screens", bin: 0 },
          { text: "Whether your child's car seat is right for their size", bin: 1 },
          { text: "A packing list grouped by person", bin: 0 },
          { text: "What documents you need to cross a border", bin: 1 },
          { text: "Snack ideas that won't make a mess in the car", bin: 0 },
          { text: "Whether a mountain road is open this weekend", bin: 1 },
        ],
      },
      {
        type: "chat",
        goal: "Ask the AI for five car games for your kids' ages that need no screens, no reading and nothing to pack.",
        check: "The learner asks for car games or travel activities and gives at least one detail like ages, trip length, or no screens.",
        placeholder: "Five car games for kids aged 6 and 10. No screens, no reading, nothing to pack. Some quiet ones for the last hour...",
        hint: "Ages, how long the drive is, and any rules like no screens.",
      },
    ],
    recap: [
      "Tell the AI the trip length, who's in the car, the leaving time and what usually goes wrong.",
      "Plan regular breaks, and don't let a schedule push a tired driver on.",
      "Check routes and closures in a live map, and hours on each place's own site.",
      "Car seats follow the manual and local rules; travel documents follow the official government site.",
    ],
    vocab: [
      { term: "Driver fatigue", def: "Tiredness that slows reactions at the wheel. Breaks and sharing the driving help." },
      { term: "Live map", def: "A map or traffic app that shows today's closures, roadworks and delays." },
      { term: "Buffer time", def: "Extra time added to a plan so a delay doesn't wreck the day." },
    ],
    tryIt: "For your next drive longer than two hours, ask the AI for a plan with stops, snacks and three no-screen car games.",
  },

  "coach-plan-and-play/homework-help-without-doing-it": {
    hook: "It's 8pm, the worksheet is on the table and you don't remember how to do this either. The AI can help, as long as it doesn't do it.",
    goals: [
      "Set the AI up as a tutor that asks questions instead of giving answers",
      "Match the method the class is using",
      "Check the AI's answers and the school's rules on AI",
    ],
    examples: [
      {
        type: "example",
        title: "Fractions with different bottoms",
        context: "Math homework, age 10",
        setup: "Joel's daughter is stuck adding 3/4 and 1/6, and Joel hasn't done fractions in decades.",
        steps: [
          "He photographs the worked example at the top of the worksheet (cropping out the school name) and shares it with the AI.",
          "He asks the AI to explain the idea using that method, then ask his daughter one question at a time without giving the answer.",
          "The AI asks: 'What number can both 4 and 6 go into?' She tries 24, and the AI shows that 12 works too and is smaller.",
          "She does the next problem on her own. Joel checks it against the answers in the back of the book.",
        ],
        takeaway: "Using the worksheet's own method and asking questions keeps the learning with your kid.",
      },
      {
        type: "example",
        title: "Quiz me on the planets",
        context: "Test revision",
        setup: "Owen's son has a science test on the solar system on Friday.",
        steps: [
          "Owen asks the AI to quiz his son with ten short questions from the topic list on the class handout.",
          "He asks it to give one question at a time, wait for an answer, and explain any wrong ones.",
          "One AI answer about the number of moons doesn't match the textbook. They go with the textbook and the teacher.",
          "They do a second round on just the ones he missed.",
        ],
        takeaway: "AI makes a tireless quiz partner. The textbook and the teacher settle any disagreement.",
      },
      {
        type: "example",
        title: "The essay that wasn't his",
        context: "When it goes wrong",
        setup: "Hamid's son asked an AI to write a paragraph about a book and copied it in.",
        steps: [
          "The teacher noticed it didn't sound like him and asked him to explain it in class. He couldn't.",
          "Hamid checked the school's policy: AI could be used to brainstorm, but the writing had to be the student's own.",
          "Next time, Hamid had his son ask the AI for three questions to think about, then write his own answers.",
          "His son's paragraph was rougher, but it was his, and he could talk about it.",
        ],
        takeaway: "Rough work your kid understands beats polished work they can't explain.",
      },
    ],
    practice: [
      {
        type: "makeover",
        task: "Rewrite this so the AI helps your kid learn instead of doing the homework.",
        weak: "Answer question 4: What were the main causes of the American Revolution?",
        weakReply: "The main causes were taxation without representation, the Stamp Act, the Townshend Acts, the Boston Massacre, and the Intolerable Acts...",
        check: "The rewrite asks the AI to tutor, explain, give hints or ask questions, and says not to give the answer directly. Bonus for a grade level or the class's method.",
        hint: "Ask for questions or hints, one at a time, and say: 'Don't write the answer.'",
      },
      {
        type: "quiz",
        question: "The AI helps your kid check a long subtraction problem and says their answer is wrong. What's the best next step?",
        options: [
          "Have your kid change the answer to the one the AI says",
          "Work it through together, or check it with a calculator",
          "Ask the AI a second time to see if the answer stays the same",
        ],
        answer: 1,
        explain: "AI can get arithmetic wrong. Working it out, or a calculator, settles it.",
      },
    ],
    recap: [
      "Tell the AI to explain, give an example and ask questions, not give answers.",
      "Show it the worksheet's method so home and class match.",
      "Check answers against the textbook, a calculator or your own working.",
      "Follow the school's rules on AI, and leave names and the school out of the chat.",
    ],
    vocab: [
      { term: "Tutor mode", def: "Asking the AI to teach with questions and hints instead of giving the answer." },
      { term: "Worked example", def: "A problem solved step by step, often at the top of a worksheet, showing the method the class uses." },
      { term: "AI policy", def: "A school's rules about when and how students may use AI for their work." },
    ],
    tryIt: "Next homework night, save a tutor prompt that says 'ask one question at a time, don't give the answer', and use it.",
  },

  "coach-plan-and-play/bedtime-stories-and-made-up-games": {
    hook: "'Tell me a story about a badger in a lighthouse.' You're out of ideas by 8pm. The AI isn't, and your kid still gets to be the author.",
    goals: [
      "Turn your kid's hero, place and problem into a story that fits bedtime",
      "Read and adjust a story or game before you use it",
      "Make up games that fit your space, ages and what you have",
    ],
    examples: [
      {
        type: "example",
        title: "The badger and the lighthouse",
        context: "Bedtime story, age 6",
        setup: "Kenji's son picks a shy badger, a lighthouse and a lost key.",
        steps: [
          "Kenji asks the AI for a five-minute story with those three pieces, calm and a little funny, nothing scary.",
          "He skims it first. A storm scene is a bit much, so he asks for a gentle wind instead.",
          "He asks for one moment where his son can shout a line along with him.",
          "The badger becomes a regular. Each night his son picks a new problem for it.",
        ],
        takeaway: "Your kid's ideas make the story theirs. Your skim makes it right for bedtime.",
      },
      {
        type: "example",
        title: "Three kids, one wet Sunday",
        context: "Rainy-day game",
        setup: "Dmitri has three kids aged 5 to 11 indoors, a living room, pillows, tape and a deck of cards.",
        steps: [
          "He tells the AI the ages, the space and what he has, and asks for a game that works for all three, with no running.",
          "The AI suggests a treasure hunt with picture clues for the youngest and riddle clues for the oldest.",
          "He asks it to write eight clues that lead around the living room and kitchen, ending at a snack.",
          "He reads the clues first and swaps one that sent the kids up onto the kitchen counter.",
        ],
        takeaway: "Give the ages, the space and what you have, and check the game for anything unsafe.",
      },
      {
        type: "example",
        title: "The story that got too real",
        context: "When it goes wrong",
        setup: "Luis typed his daughter's full name, school and best friend's name into a story prompt so the story would feel personal.",
        steps: [
          "The story was sweet, but he realized he'd put his daughter's details into a chat he doesn't control.",
          "Next time he uses a made-up hero who shares her favorite things: a fox who loves swimming and drawing.",
          "His daughter likes it just as much, and adds new details herself.",
          "He keeps the real names for when he tells the story out loud.",
        ],
        takeaway: "A made-up hero with your kid's favorite things feels just as personal, and keeps their details private.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which story prompt is most likely to give you something right for bedtime?",
        options: [
          "A calm 5-minute story about a sleepy owl, nothing scary, happy end",
          "An exciting adventure story with lots of action and a big twist",
          "A story starring my daughter, with her full name and her school",
        ],
        answer: 0,
        explain: "Length, mood and what to avoid shape a bedtime story. No personal details needed.",
      },
      {
        type: "chat",
        goal: "Ask the AI for a game your kids could play indoors tonight. Give their rough ages, the space, and what you have on hand.",
        check: "The learner asks for a game and gives at least one detail like ages, the space, time, or items they have.",
        placeholder: "Indoor game for kids aged 4 and 8, small living room, 30 minutes. We have pillows, a blanket, paper and tape. No running...",
        hint: "Ages, space, what's in the house, and how long.",
      },
    ],
    recap: [
      "Let your kid choose a hero, a place and a problem.",
      "Tell the AI the length, the mood and anything to avoid.",
      "Skim every story or game before you use it, and ask for changes.",
      "Use made-up heroes or nicknames; keep full names, schools and addresses out.",
    ],
    vocab: [
      { term: "Story seed", def: "The few pieces a story grows from: a hero, a place and a problem." },
      { term: "Read-aloud length", def: "How long a story takes to read out loud. Asking in minutes works better than asking in words." },
      { term: "House rules", def: "The safety limits you set for a game, like no running or no climbing on furniture." },
    ],
    tryIt: "Tonight, ask your kid for a hero, a place and a problem, and make a five-minute story from them.",
  },
};
