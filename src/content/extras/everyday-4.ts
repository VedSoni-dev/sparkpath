import type { LessonExtra } from "@/lib/types";

export const EXTRAS_EVERYDAY_4: Record<string, LessonExtra> = {
  "run-the-house-with-ai/a-week-of-meals-in-minutes": {
    hook: "Half a bag of spinach, four eggs and a tired Tuesday. Can an AI turn that into five dinners nobody complains about?",
    goals: [
      "Give the AI your real ingredients, people and busy nights",
      "State allergies as strict rules and ask for label flags",
      "Check the plan against your week and the packets in your kitchen",
    ],
    examples: [
      {
        type: "example",
        title: "Using up the fridge before payday",
        context: "At home: a family of four",
        setup: "Rukhsana has three days until payday, a fridge of odds and ends, and two hungry teenagers.",
        steps: [
          "She lists what she has: rice, eggs, a tin of tomatoes, frozen peas, half a cabbage, chicken thighs.",
          "She asks for three dinners using only those plus store-cupboard basics, and a list of anything she must buy.",
          "The AI suggests egg fried rice, a chicken and tomato stew, and cabbage with noodles. The shopping list is two items.",
          "She swaps the noodle dish for a second night of stew, because her teenagers won't eat cabbage.",
        ],
        takeaway: "Starting from what you have keeps the plan cheap. You still edit it for the people at your table.",
      },
      {
        type: "example",
        title: "A coeliac guest for Sunday lunch",
        context: "Hosting relatives",
        setup: "Gloria's sister-in-law has coeliac disease and is coming for Sunday lunch with the whole family.",
        steps: [
          "Gloria tells the AI the guest must avoid gluten completely, and asks for a roast dinner menu everyone can share.",
          "She asks it to flag every ingredient where shop-bought versions often contain gluten, like gravy granules, stock cubes and stuffing.",
          "The AI marks gravy, stock and the dessert's biscuit base with CHECK LABEL.",
          "She reads each packet in the shop and messages her sister-in-law to ask what she usually uses.",
        ],
        takeaway: "The AI helps you see where the risk hides. The label and the guest themselves are the final word.",
      },
      {
        type: "example",
        title: "A plan that ignored the calendar",
        context: "When it goes wrong",
        setup: "Femi asked for 'a week of healthy dinners' and got a lovely list he never cooked.",
        steps: [
          "Wednesday's slow-cooked stew needed three hours. Femi gets home at 6:30 that night.",
          "Friday's dish needed fresh fish, but his shop only delivers on Saturdays.",
          "He asks again, adding: 'Wednesday and Thursday under 20 minutes. I shop once, on Saturday.'",
          "The new plan puts the stew on Sunday and leftovers on Wednesday.",
        ],
        takeaway: "A plan that doesn't know your week only looks good. Give it the times and the shopping day.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Can the AI plan it, or do you check it yourself?",
        bins: ["The AI can plan it", "You check it yourself"],
        items: [
          { text: "Turning leftovers into a Thursday lunch", bin: 0 },
          { text: "A shopping list grouped by aisle", bin: 0 },
          { text: "Whether a jar of sauce is safe for a nut allergy", bin: 1 },
          { text: "Ideas to use up half a bag of spinach", bin: 0 },
          { text: "Whether a 'may contain' warning matters for your child", bin: 1 },
        ],
      },
      {
        type: "quiz",
        question: "Which detail would most improve an AI meal plan for a busy family?",
        options: [
          "Which nights are rushed and how many minutes you have",
          "A request for the plan to be healthy and well balanced",
          "The name of a celebrity chef whose recipes you like",
        ],
        answer: 0,
        explain: "Time on busy nights is a real limit that changes which meals work. 'Healthy' alone doesn't tell the AI much.",
      },
    ],
    recap: [
      "List what's in the fridge and cupboard first; the AI plans around it.",
      "Say who's eating and which nights are rushed.",
      "State allergies as strict rules and ask for CHECK LABEL flags.",
      "Read the real packet every time, and follow your doctor's advice on serious allergies.",
    ],
    vocab: [
      { term: "May contain", def: "A warning on packaging that a food might have traces of an allergen from the factory." },
      { term: "Batch cooking", def: "Cooking a larger amount once so it covers more than one meal." },
      { term: "Store-cupboard basics", def: "Things most kitchens keep, like oil, salt, flour, rice and tins." },
    ],
    tryIt: "Tonight, list five things in your fridge that need using and ask the AI for two dinners built around them.",
  },

  "run-the-house-with-ai/family-schedule-and-chores": {
    hook: "Two pickups at 4:30, a late shift, and the bins are still in the hall. Could one page sort out the week?",
    goals: [
      "Turn everyone's fixed commitments into one weekly view with clashes marked",
      "Build a chore chart that matches jobs to age and time",
      "Keep names, schools and addresses out of the chat",
    ],
    examples: [
      {
        type: "example",
        title: "The Thursday clash",
        context: "At home: two working parents",
        setup: "Bernadette works until 5 and her partner has late shifts twice a week. Swimming and football keep overlapping.",
        steps: [
          "She lists the week using roles: 'me', 'partner', 'older child, 11', 'younger child, 7'.",
          "She asks the AI to lay it out by day and mark every time two people need to be in different places.",
          "It finds Thursday: swimming pickup at 4:30 and football drop-off at 5, both on her.",
          "She asks a neighbour to share the swimming run on Thursdays, and adds that to the plan.",
        ],
        takeaway: "Seeing the week on one page makes the clash obvious. The fix still comes from people you know.",
      },
      {
        type: "example",
        title: "A chore chart the teenagers agreed to",
        context: "With older children",
        setup: "Hyun-joo is tired of nagging her 13- and 16-year-olds about the kitchen.",
        steps: [
          "She asks the AI for a chart for two teenagers and two adults, rotating weekly, with what 'done' means for each job.",
          "The first draft gives the 13-year-old all the evening jobs on her busiest club nights.",
          "Hyun-joo adds the club nights and asks it to move the jobs to lighter days.",
          "At Sunday dinner the teenagers swap two jobs between them, and the chart goes on the fridge.",
        ],
        takeaway: "Fair means it fits each person's week. Letting the family adjust it is what makes it stick.",
      },
      {
        type: "example",
        title: "A schedule with a made-up time",
        context: "When it goes wrong",
        setup: "Wanjiru pasted notes about the school week, but forgot to include when parents' evening starts.",
        steps: [
          "The AI's tidy schedule says 'Parents' evening, 6pm'.",
          "Wanjiru checks the school email. It says appointments run from 3:30.",
          "The AI had filled the gap with a guess instead of asking.",
          "She fixes the time and adds to her prompt: 'If a time is missing, write ASK instead of guessing.'",
        ],
        takeaway: "AI fills gaps with plausible guesses. Check every time against the original, and ask it to flag missing ones.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You want the AI to build a family schedule. Which way of naming people is best?",
        options: [
          "Roles and ages, like 'older child, 12' and 'partner'",
          "Full names and school, so the AI can be precise",
          "No people at all, just a list of the week's events",
        ],
        answer: 0,
        explain: "Roles and ages give the AI enough to assign jobs without sharing anyone's personal details.",
      },
      {
        type: "chat",
        goal: "Ask the AI for a weekly chore chart that rotates the least-liked jobs, using roles and ages instead of names.",
        check: "The learner asks for a chore chart or rota, mentions at least one person by role or age, and asks for rotation, fairness or fitting around busy days.",
        placeholder: "Make a weekly chore chart for me, my partner, a 14-year-old and an 8-year-old. Rotate the bathroom and bins each week...",
        hint: "Say who, by role and age, and which jobs nobody wants.",
      },
    ],
    recap: [
      "Write down the fixed commitments first, then ask the AI to find the clashes.",
      "Use roles and ages, not full names, schools or addresses.",
      "A fair chart matches jobs to age and time and rotates the unpopular ones.",
      "Check every time against the letter or email it came from.",
    ],
    vocab: [
      { term: "Rota", def: "A list showing who does which job and when, usually in turns." },
      { term: "Clash", def: "Two things that need the same person, or the same car, at the same time." },
      { term: "Definition of done", def: "A short line saying exactly what a finished job looks like." },
    ],
    tryIt: "Ask the AI to find the clashes in next week using roles only, then check each time against your calendar.",
  },

  "run-the-house-with-ai/fix-it-from-a-photo": {
    hook: "The dishwasher is full of grey water and the repair visit costs money. What can you safely check first, and when do you stop?",
    goals: [
      "Describe a fault clearly: model, symptom, error code and what you've tried",
      "Ask for safe householder steps with a clear point to stop",
      "Know the stop rules for gas, electrics and water",
    ],
    examples: [
      {
        type: "example",
        title: "A washing machine that won't spin",
        context: "In the kitchen",
        setup: "Paulette's washing machine finishes the cycle with heavy, soaking clothes and an error code on the display.",
        steps: [
          "She photographs the error code and the model sticker inside the door.",
          "She asks the AI what that code usually means for this kind of machine, and for safe checks with the power off.",
          "It suggests checking the drain filter and the hose, and says error codes vary by brand, so check the manual.",
          "The filter is full of fluff and a hair clip. After cleaning it, the machine spins.",
        ],
        takeaway: "A photo of the code and model number, plus 'safe checks only', gets you steps you can do.",
      },
      {
        type: "example",
        title: "A boiler showing low pressure",
        context: "Heating in winter",
        setup: "Abdi's radiators are cold and the boiler gauge is lower than usual.",
        steps: [
          "He tells the AI the boiler's make, what the gauge shows and that there is no gas smell.",
          "The AI explains that some boilers can be topped up by the householder using a filling loop, and says to follow the boiler's manual exactly.",
          "Abdi's manual shows the steps for his model, and he follows them.",
          "The pressure drops again two days later. He stops there and books a Gas Safe registered engineer, as the AI and manual both advise for repeated drops.",
        ],
        takeaway: "Some small jobs are fine for householders. A problem that keeps coming back is a signal to call a qualified engineer.",
      },
      {
        type: "example",
        title: "Advice that went too far",
        context: "When it goes wrong",
        setup: "Colm's oven element stopped heating and he asked a chatbot for help.",
        steps: [
          "The AI described taking off the back panel and testing the element with a meter.",
          "Colm notices it never said to switch the oven off at the wall or the fuse box first.",
          "He asks: 'Is this a job for a householder?' The AI says replacing an element is often best left to an electrician or appliance technician.",
          "He books a technician and keeps the model number ready for the call.",
        ],
        takeaway: "If a step involves panels, wires or gas, stop and ask whether it's a householder job. When unsure, call a professional.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Water is dripping through the ceiling under the bathroom and you can't find where it's coming from. What's the right first move?",
        options: [
          "Ask the AI for a step-by-step guide to opening up the ceiling",
          "Turn off the main water valve, keep clear of lights, call a plumber",
          "Put a bucket under it and wait to see if it stops by itself",
        ],
        answer: 1,
        explain: "Water you can't stop, especially near light fittings, needs the water off and a professional.",
      },
      {
        type: "makeover",
        task: "Rewrite this so the AI gives safe, ordered steps and tells you when to stop.",
        weak: "fridge not cold",
        weakReply: "Try replacing the compressor relay, recharging the refrigerant, or replacing the thermostat.",
        check: "The rewrite names the appliance and the symptom in more detail (how warm, since when, any noise or code, what was tried) and asks for safe householder steps and when to call a professional.",
        hint: "Say since when, what you've tried, and ask: 'safe steps only, and when do I call someone?'",
      },
    ],
    recap: [
      "Give the model number, the symptom, any error code and what you've tried.",
      "Ask for safe householder steps, in order, with the power off where it applies.",
      "Gas smell: leave and call the emergency line from outside. Sparks, burning or water near electrics: call an electrician.",
      "If a step needs panels, wires or gas parts, stop and call a professional.",
    ],
    vocab: [
      { term: "Model number", def: "The code on an appliance's sticker that identifies exactly which version it is." },
      { term: "Stopcock", def: "The main valve that turns off the water supply to your home." },
      { term: "Error code", def: "Letters or numbers an appliance shows to say what kind of fault it found." },
    ],
    tryIt: "Find the model sticker on one appliance and the main water valve in your home, and photograph both for later.",
  },

  "run-the-house-with-ai/compare-before-you-buy": {
    hook: "Hundreds of five-star reviews, all from the same week. Is that a great product, or a warning sign?",
    goals: [
      "Write your needs, budget and deal-breaker before you compare",
      "Ask the AI for a comparison against your needs, then check the shop's page",
      "Use AI to find patterns in reviews without trusting a single verdict",
    ],
    examples: [
      {
        type: "example",
        title: "A washing machine for a small flat",
        context: "A big purchase",
        setup: "Joaquín's washing machine has died and he has a narrow space under the counter.",
        steps: [
          "He measures the gap and writes down his budget and must-haves: quiet, a quick wash, fits the gap.",
          "He asks the AI for a table of features to compare and questions to check on each listing.",
          "The table includes depth, noise level, programme times and delivery and removal of the old machine.",
          "He checks the measurements on each maker's page, and finds one the AI liked is too deep.",
        ],
        takeaway: "Your needs set the comparison. The maker's page settles the facts.",
      },
      {
        type: "example",
        title: "Reading reviews for a car seat",
        context: "Buying for a baby",
        setup: "Sunita is choosing a car seat and the reviews all seem to say different things.",
        steps: [
          "She pastes twenty reviews into the AI and asks for repeated complaints and vague ones.",
          "It finds several mentions of a tricky fitting in smaller cars.",
          "Sunita asks the shop whether the seat fits her car model, and checks it meets the current safety standard on the maker's site.",
          "She also books a free fitting check offered by the shop.",
        ],
        takeaway: "Reviews give clues. For safety products, the standard, the maker and a proper fitting matter most.",
      },
      {
        type: "example",
        title: "A price the AI made up",
        context: "When it goes wrong",
        setup: "Ruth asked an AI which air fryer was cheapest and got a confident answer with prices.",
        steps: [
          "The AI listed three models with exact prices.",
          "Ruth checks the shop: one model is no longer sold, and the other prices are different.",
          "She asks the AI instead for what features to compare, without prices.",
          "She checks today's prices herself on two shop sites.",
        ],
        takeaway: "Treat AI prices and stock as old news. Ask it what to compare, then check live details yourself.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Helpful review, or tells you little?",
        bins: ["Helpful review", "Tells you little"],
        items: [
          { text: "'The lid leaked after three weeks of daily smoothies.'", bin: 0 },
          { text: "'Great product!!! Five stars!!!'", bin: 1 },
          { text: "'Fast delivery, well packed.'", bin: 1 },
          { text: "'Fits a 60cm gap, but only just. Measure first.'", bin: 0 },
          { text: "A review praising a feature this product doesn't have", bin: 1 },
        ],
      },
    ],
    recap: [
      "Write your needs, budget and one deal-breaker before you look.",
      "Ask the AI what to compare, then check specs and prices on the maker's or shop's page.",
      "Bursts of vague five-star reviews tell you little; read the detailed ones.",
      "AI can spot patterns in reviews but can't prove one is fake.",
    ],
    vocab: [
      { term: "Deal-breaker", def: "One thing that rules a product out, however good the rest is." },
      { term: "Spec", def: "Short for specification: the exact measurements and features listed by the maker." },
      { term: "Verified purchase", def: "A label some shops put on reviews from people they know bought the item." },
    ],
    tryIt: "Before your next purchase, write one deal-breaker, then paste ten reviews into the AI and ask for the repeated complaints.",
  },

  "run-the-house-with-ai/forms-letters-and-fine-print": {
    hook: "A bill twice the usual size, and a school form with a deadline tomorrow. Can AI explain both without seeing your account number?",
    goals: [
      "Cover account numbers and personal details before sharing a document",
      "Ask what to do, by when, at what cost, and what happens if you don't",
      "Confirm money and legal answers with the official source",
    ],
    examples: [
      {
        type: "example",
        title: "A letter about a water meter",
        context: "Household bills",
        setup: "Mei-Lin gets a letter from her water company full of words like 'tariff' and 'assessed charge'.",
        steps: [
          "She types out the two key paragraphs, leaving out her name, address and account number.",
          "She asks: 'What is this offering, what do I need to do, by when, and could my bill go up or down?'",
          "The AI explains it's an offer to switch to a metered bill and lists questions to ask.",
          "She calls the number printed on her last real bill to ask about her own usage.",
        ],
        takeaway: "The explanation needs the words, not your details. Your own numbers come from the company.",
      },
      {
        type: "example",
        title: "A school trip form",
        context: "From the school",
        setup: "Kofi's daughter brings home a four-page trip pack the night before it's due.",
        steps: [
          "He photographs the pages with his daughter's name and class covered by a sticky note.",
          "He asks the AI for a to-do list: what to sign, what to pay, what to pack, and the deadlines.",
          "The list says: sign page 2, pay the trip cost through the school's usual system, pack a packed lunch and waterproof.",
          "He checks each item against the pack and sees the AI missed a medical form on page 4.",
        ],
        takeaway: "AI turns a pack into a to-do list fast. Read the original once more, because it can miss a page.",
      },
      {
        type: "example",
        title: "An 'overdue bill' message",
        context: "When it goes wrong",
        setup: "Mrs Petrova gets a text saying her energy account is overdue and will be closed unless she pays today.",
        steps: [
          "She pastes only the message text into the AI, without clicking the link.",
          "The AI points out the urgency, the unknown link and the threat as common scam signs.",
          "She logs in through the company's app she already uses. The account is fine.",
          "She deletes the text and tells her daughter about it.",
        ],
        takeaway: "Use AI to spot warning signs, then check with the company through a route you already trust.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You want the AI to explain a confusing charge on your phone bill. What's the safest thing to share?",
        options: [
          "A cropped photo of just the charge and its short explanation",
          "The whole bill, so the AI has all the context it might need",
          "Your login, so the AI can look at the account history itself",
        ],
        answer: 0,
        explain: "The charge and its wording are enough to explain it. Nobody, including an AI, needs your login.",
      },
      {
        type: "chat",
        goal: "Paste or type a short paragraph from a real letter or bill, with names and numbers removed, and ask what you need to do, by when, and what it costs.",
        check: "The learner shares or describes a letter, bill or form and asks for an explanation or the actions, deadline or cost. They do not include real account numbers or passwords.",
        placeholder: "I've removed my details. This paragraph is from my council tax letter: '...'. What do I need to do, by when, and what does it cost?",
        hint: "Swap any numbers for [account number] before you paste.",
      },
    ],
    recap: [
      "Cover account numbers, names, addresses and anything about your child before sharing.",
      "Ask: what is this, what do I do, by when, what does it cost, what if I don't?",
      "Check dates and amounts against the original yourself.",
      "Confirm money and legal answers using contact details you already trust.",
    ],
    vocab: [
      { term: "Estimated reading", def: "A bill based on a guess of your usage, not a real meter reading." },
      { term: "Standing charge", def: "A fixed daily amount on some energy bills, paid however much you use." },
      { term: "Redact", def: "To hide or cover private details on a document before sharing it." },
    ],
    tryIt: "Take one letter from your pile, cover the numbers, and ask the AI: what do I need to do, and by when?",
  },
};
