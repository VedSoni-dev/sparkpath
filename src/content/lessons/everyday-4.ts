import type { Lesson } from "@/lib/types";
import { card, quiz, chat, makeover, sort, compare, cel, lesson } from "./_helpers";

export const EVERYDAY_4: Record<string, Lesson[]> = {
  "run-the-house-with-ai": [
    lesson("a-week-of-meals-in-minutes", "A week of meals in minutes", 0, 10, [
      card(
        "Start from what is already in the fridge",
        [
          "An AI assistant plans much better meals when it knows what you actually have. Open the fridge and the cupboard and list what needs using up: half a bag of spinach, four eggs, a tin of chickpeas, rice, the chicken thighs in the freezer.",
          "Then add the facts of your week: how many people, which nights are rushed, any foods someone won't eat, and roughly what you want to spend on top. Those few lines turn a generic menu into one you would cook.",
        ],
        "wave",
        [
          { label: "Vague", text: "\"Give me a meal plan for the week.\"" },
          { label: "Useful", text: "\"Five dinners for 2 adults and 2 kids. I have chicken thighs, eggs, spinach, a tin of chickpeas and rice. Tuesday and Thursday need to be under 20 minutes. Use leftovers for one lunch.\"" },
        ],
      ),
      card(
        "Allergies: the AI helps, the packet decides",
        [
          "Tell the AI about every allergy clearly, and ask it to flag ingredients that often hide the allergen, like curry pastes, pesto, sauces, breads and cereal bars. It can still miss one, and it cannot see the packet in your shop.",
          "So the rule is easy to say and important to keep: the AI plans, you read the label on the real product every time, and for a serious allergy you follow the advice of your doctor or allergy specialist.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI can plan a week you would really cook.",
        "Make me a meal plan for the week.",
        "Here's a healthy week! Monday: salmon with quinoa and asparagus. Tuesday: beef stir-fry. Wednesday: homemade lasagne. Thursday: Thai green curry from scratch. Friday: homemade pizza with a fresh dough.",
        "The rewrite names some ingredients the learner already has, says who is eating (number of people or ages), and gives at least one real limit such as time on busy nights, a food someone avoids, an allergy, or a budget.",
        "List three or four things in your fridge, who's eating, and which nights are rushed.",
      ),
      compare(
        "Telling the AI about a nut allergy",
        [
          "Mentioned in passing",
          "My son can't have nuts. Give me some easy dinner ideas.",
          "Here are five easy dinners: chicken korma with rice, pasta with pesto and peas, fish fingers and wedges, veggie stir-fry, and bean chilli. Enjoy!",
        ],
        [
          "Stated as a rule",
          "My son has a peanut and tree nut allergy. This is strict. Plan five easy dinners, and for every ingredient where shop-bought versions often contain nuts or say 'may contain', put CHECK LABEL next to it.",
          "Five dinners: fish fingers and wedges; bean chilli with rice; chicken and veg traybake; omelette with spinach; pasta with tomato sauce (CHECK LABEL: jar sauce). I left out korma and pesto because they are often made with nuts. Breadcrumbs and fish fingers: CHECK LABEL.",
        ],
        "The first plan included two dishes that are often made with nuts. Stating the allergy as a strict rule and asking for label flags makes the gaps visible, and you still read every packet.",
      ),
      quiz(
        "The AI's lunchbox plan includes 'nut-free cereal bars' for a child with a nut allergy. What should you do?",
        [
          "Ask the AI again to confirm that the bars it named are nut-free",
          "Trust it, because you told the AI about the allergy at the very start",
          "Read the ingredients and allergy warning on the real packet first",
        ],
        2,
        "The AI cannot see the product on the shelf and recipes change, so the packet in your hand is the only reliable check.",
      ),
      chat(
        "Plan your real week. Tell the AI what's in your fridge and cupboards, who is eating, any allergies or foods to avoid, and which nights are busy. Ask for five dinners that use what you have, plus a short shopping list for the gaps.",
        "The learner names at least two ingredients they have and asks for several meals or a week's plan. Lenient: any one extra detail (people, time, allergy, dislikes or budget) is enough.",
        "I have rice, eggs, frozen peas, a bag of carrots and chicken thighs. We're 2 adults and a 9-year-old who hates mushrooms. Monday and Wednesday are busy...",
        "Say what you have first, then who's eating, then your busiest nights.",
      ),
      cel("Week Planned", 30, "You turned a full fridge into a week of dinners."),
    ]),

    lesson("family-schedule-and-chores", "Family schedule and chores", 1, 10, [
      card(
        "Get the whole week on one page",
        [
          "Most family weeks fall apart at the handovers: two pickups at the same time, a late shift on the night of the school play. Write down the fixed things first (work hours, school times, clubs, appointments) and ask the AI to lay them out by day and spot the clashes.",
          "You don't need anyone's full name, school name or address for this. 'Older child, 12' and 'Younger child, 7' work just as well, and keep the details at home.",
        ],
        "wave",
      ),
      card(
        "Fair is not the same as equal",
        [
          "A fair chore chart matches jobs to age and time, rotates the jobs nobody likes, and says what 'done' looks like. Ask the AI to build it around your real week, so the big jobs land on lighter days.",
          "Then show it to the family before it goes on the fridge. A chart people helped shape gets followed; one handed down usually gets ignored by Wednesday.",
        ],
        "think",
        [
          { label: "Vague", text: "\"Kids: tidy up.\"" },
          { label: "Clear", text: "\"Older child (12): empty the dishwasher Mon, Wed, Fri before school. Done means plates in the cupboard, not on the counter.\"" },
        ],
      ),
      sort(
        "Who could this chore suit?",
        ["A young child (about 6)", "A teenager", "An adult only"],
        [
          ["Matching socks from the clean laundry", 0],
          ["Watering the house plants", 0],
          ["Cooking a simple weeknight dinner", 1],
          ["Taking the bins out on collection night", 1],
          ["Cleaning the oven with oven-cleaner spray", 2],
          ["Resetting the fuse box after the power trips", 2],
        ],
        "Every child is different, so treat these as a starting point. Anything with strong chemicals or electrics stays with an adult.",
      ),
      makeover(
        "Rewrite this so the AI makes a chore chart your family would follow.",
        "Make a chore chart for my family.",
        "Here's a chore chart! Parent 1: cooking, laundry, cleaning. Parent 2: garden, bins. Kids: keep rooms clean and help out. Remember, teamwork makes the dream work!",
        "The rewrite says who lives in the house with rough ages or roles (full names not needed), lists real chores and how often they happen, and asks for something about fairness, such as rotating jobs, matching age, or fitting busy days.",
        "Name who's in the house by role and age, list the chores, and ask for a rotation.",
      ),
      quiz(
        "The AI turns your notes into a neat weekly schedule. What should you check before it goes on the fridge?",
        [
          "That the layout is easy to read when it is printed and pinned up",
          "That every time it lists matches the school letter or club email",
          "That it used everyone's full name so nobody mixes up the jobs",
        ],
        1,
        "AI can copy a time wrong or invent one to fill a gap. The letter or email it came from is the real source.",
      ),
      chat(
        "Write down the fixed things in one real week (work, school runs, clubs, appointments) using roles instead of names. Ask the AI to lay it out by day, point out any clashes, and suggest who could cover each one.",
        "The learner lists at least two commitments with a day or time and asks the AI to organise them, find clashes, or suggest cover. Lenient on format.",
        "Me: work 9 to 5 Mon to Thu. Partner: late shift Tue and Thu. Older child: football Tue 5pm. Younger child: swimming Thu 4:30. Find the clashes...",
        "Roles are enough: 'me', 'partner', 'older child'.",
      ),
      cel("House Organiser", 30, "Your week has a plan and everyone has a job."),
    ]),

    lesson("fix-it-from-a-photo", "Fix it from a photo", 2, 11, [
      card(
        "Describe it the way a repair person would",
        [
          "A good description gets you useful steps. Give the appliance and its model number (usually on a sticker inside the door or on the back), what it is doing versus what it should do, any error code or noise, and what you've already tried. A clear photo of the error display or the sticker helps.",
          "Ask for steps a householder can do safely, in order, with the appliance switched off and unplugged where that applies. Then ask the AI to say plainly at which point you should stop and call someone.",
        ],
        "wave",
      ),
      card(
        "The stop rules, before anything else",
        [
          "Smell gas: don't touch switches or flames, leave the house, and call your gas emergency number from outside. Sparks, a burning smell, a hot or scorched socket, or water near anything electric: keep away, switch off at the fuse box or breaker only if you can do it safely, and call an electrician.",
          "A leak you can't stop: turn off the main water valve (the stopcock) and call a plumber. Never open up a gas appliance, and never work inside anything still plugged in. The AI can't see your home and can be wrong, so these rules win over any step it gives you.",
        ],
        "oops",
      ),
      compare(
        "A dishwasher that won't drain",
        [
          "Vague ask",
          "dishwasher broken help",
          "Sorry to hear that! Common fixes: check the pump motor by removing the lower kick panel, test the drain pump with a multimeter, or replace the control board.",
        ],
        [
          "Clear ask",
          "My dishwasher leaves dirty water in the bottom after a cycle. Model number on the door sticker is [model]. I've checked the filter once. Give me safe steps a householder can do with it unplugged, in order, and tell me when to stop and call a technician.",
          "With it unplugged: 1) Take out and rinse the filter under the tap. 2) Check the drain hose behind the machine isn't kinked or squashed. 3) If it drains into a waste disposal unit, run that first. Check your manual for your model's exact steps. If water still sits there after this, stop: the pump may need a technician.",
        ],
        "The vague ask got repair jobs with tools and electrics. The clear ask got safe checks in order and a point to stop.",
      ),
      sort(
        "Try it yourself, or stop and call?",
        ["Safe to try yourself", "Stop and call a professional"],
        [
          ["Rinsing a clogged dishwasher filter, with the machine unplugged", 0],
          ["Checking a fridge door seal that has started to let in warm air", 0],
          ["A faint smell of gas near the cooker or boiler", 1],
          ["Water dripping from a ceiling light fitting", 1],
          ["A socket that feels warm and has brown marks around it", 1],
          ["A washing machine door that stays locked for a few minutes after a cycle", 0],
        ],
        "Gas, signs of overheating and water meeting electrics always go to a professional, whatever a chat says.",
      ),
      quiz(
        "You notice a faint smell of gas in the kitchen and ask the AI. It suggests checking the cooker knobs. What do you do?",
        [
          "Check the knobs as it says, open the windows and wait to see if it fades",
          "Leave the house without using switches and call the gas emergency line",
          "Send the AI a photo of the cooker so it can see exactly what is happening",
        ],
        1,
        "A gas smell is an emergency. Call from outside; the emergency line tells you what to do, not a chat.",
      ),
      chat(
        "Pick something at home that isn't working right (or broke recently). Describe it to the AI: the appliance, the model if you know it, what it's doing, and what you've tried. Ask for safe steps in order and when to stop and call someone.",
        "The learner names an appliance or household item and describes what is wrong, and asks for safe steps, troubleshooting, or when to call a professional.",
        "My washing machine stops halfway and shows an error code on the display. It's about 6 years old and I've cleaned the filter. What safe things can I check, and when should I call...",
        "Include the symptom, what you've tried, and ask: 'When should I stop and call someone?'",
      ),
      cel("Safe Fixer", 30, "You know when to fix it and when to call."),
    ]),

    lesson("compare-before-you-buy", "Compare before you buy", 3, 10, [
      card(
        "Decide what matters before you look",
        [
          "Before asking for 'the best' anything, write down your needs: the space it must fit, your budget, two or three must-haves and one deal-breaker. Then ask the AI to compare options against those, in a small table.",
          "AI suggestions about prices, models and features can be out of date or wrong. Use them to know what to look for, then confirm the details on the maker's or the shop's own page before you pay.",
        ],
        "wave",
      ),
      card(
        "Reading reviews like a detective",
        [
          "Some reviews tell you a lot and some tell you nothing. Watch for many five-star reviews posted within a few days, short praise with no detail ('Great product!'), the same phrases repeated, or reviews that describe a different item.",
          "You can paste review text into an AI and ask it to group the repeated complaints and point out vague or copied-looking ones. It can spot patterns, but it can't prove a review is fake, and the most useful reviews are often the detailed three- and four-star ones.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI helps you choose a vacuum that fits your home.",
        "What's the best vacuum?",
        "The best vacuum depends on your needs! Popular choices include cordless stick vacuums, which are light and handy, upright models with strong suction, and robot vacuums that clean while you relax.",
        "The rewrite describes the home or use (floors, stairs, pets, size of home), gives a budget, and names at least one must-have or deal-breaker. A bonus if it asks for a comparison table or questions to check before buying.",
        "Floors, pets, stairs, budget, and the one thing you can't live with.",
      ),
      compare(
        "Checking the reviews on a blender",
        [
          "Asking for a verdict",
          "Are the reviews on this blender good?",
          "Yes! It has a high star rating and lots of positive reviews, so customers seem to love it. It looks like a great choice.",
        ],
        [
          "Asking for patterns",
          "Here are 15 reviews I copied for a blender. Group any complaints that come up more than once, point out reviews that are vague or look copied, and tell me what you can't judge from these.",
          "Repeated complaints: the lid leaks when full (4 reviews), very loud on high (3). Vague: 5 reviews only say 'Great product, love it!' and were posted on the same two days, which is a pattern worth noting but not proof. Can't judge: how long it lasts, since most reviews are under a month old.",
        ],
        "A verdict hides the details. Asking for repeated complaints, vague reviews and blind spots gives you something you can check.",
      ),
      quiz(
        "A cordless vacuum has hundreds of five-star reviews, most from the same week, mostly saying 'Great product, fast delivery!' What does that tell you?",
        [
          "Lots of happy buyers in one week means it's very likely a good vacuum",
          "Those reviews say little about the vacuum, so look for detailed ones",
          "The seller is definitely cheating, so report it and avoid the brand",
        ],
        1,
        "Short praise about delivery tells you nothing about cleaning. It may be fake or may not; either way, detailed reviews are the ones to read.",
      ),
      chat(
        "Pick something you need to buy soon. Tell the AI what it's for, your budget, your must-haves and one deal-breaker. Ask for a comparison table of what to look at, plus questions to check on the shop's page before you buy.",
        "The learner names an item to buy and gives at least one need, budget, must-have or deal-breaker, and asks for a comparison, a checklist, or questions to check.",
        "I need a new kettle for a small kitchen. Budget is modest. It must be quiet and easy to fill from the tap. Deal-breaker: plastic taste. Compare what I should look for...",
        "Needs first, then budget, then one deal-breaker.",
      ),
      cel("Careful Shopper", 30, "You compare on what matters and read reviews with care."),
    ]),

    lesson("forms-letters-and-fine-print", "Forms, letters and fine print", 4, 11, [
      card(
        "Cover the numbers first",
        [
          "Before you paste or photograph a bill or letter, hide what identifies you: account and reference numbers, card numbers, your full name, address and date of birth, and anything about your child. Crop the photo, cover it with a sticky note, or type [account number] instead.",
          "The AI doesn't need any of those to explain what a charge means or what a form is asking. Never type a password or a one-time code into any chat.",
        ],
        "think",
      ),
      card(
        "Ask for what to do, by when",
        [
          "Ask the AI to explain in plain words: what this is about, what you need to do, by what date, what it costs, and what happens if you don't. Then read the original again to check it got the dates and amounts right.",
          "For anything about money, debt, benefits or legal rights, the AI helps you understand; the company, the school office or a free advice service confirms. Use the phone number printed on a real bill or the official website you typed in yourself.",
        ],
        "wave",
      ),
      sort(
        "Share it with the AI, or cover it first?",
        ["Fine to share", "Cover it first"],
        [
          ["The paragraph that explains a late-payment charge", 0],
          ["The account number at the top of the bill", 1],
          ["The wording of a school trip consent form", 0],
          ["Your child's date of birth and student ID", 1],
          ["The list of charges and the plan name on an energy bill", 0],
          ["A one-time code sent to your phone by the bank", 1],
        ],
        "The AI needs the words that explain things, not the numbers that identify you.",
      ),
      compare(
        "Asking about a high electricity bill",
        [
          "Everything in the photo",
          "Here's a photo of my whole electricity bill. Why is it so high this month?",
          "From your photo I can see your name, address and account number. The bill is higher because the reading is marked 'E'. You can pay through the link in the payment section.",
        ],
        [
          "Cropped and specific",
          "I've cropped out my name, address and account number. This electricity bill is much higher than last month. Explain each charge in plain words, tell me if the reading is actual or estimated, and what to ask the company.",
          "Line by line: a daily standing charge, then the units you used times the unit rate. The reading is marked 'E', which on many bills means estimated; check the key on your bill. If it is, you could give a real meter reading through the company's official app or website and ask for a corrected bill.",
        ],
        "The first photo shared everything and got a vague answer. The cropped one shared nothing personal and got an explanation plus a next step.",
      ),
      quiz(
        "A text says your power will be cut off today unless you pay through a link. The AI says it looks like a scam. What's the best next step?",
        [
          "Reply to the text and ask them to prove the account is really yours",
          "Ignore the link and call the number printed on a real bill to check",
          "Pay a small amount through the link to buy time while you check",
        ],
        1,
        "Check with the company using contact details you already trust, never the ones in the message.",
      ),
      makeover(
        "Rewrite this so the AI turns a school letter into a clear to-do, without sharing your child's details.",
        "Explain this school letter: [whole letter pasted, with child's name, class and date of birth]",
        "This letter from your child's school is about an upcoming trip. The school is excited to offer this opportunity. It includes information about the trip, as well as some forms and details for parents to review.",
        "The rewrite asks for specific things in plain words (such as the deadline, what to sign or pay, what to send or bring, and any choices to make) and either says the child's details were removed or uses placeholders like [child's name].",
        "Ask: 'What do I need to do, by when, and what does it cost?' Swap names for [child].",
      ),
      cel("Fine Print Reader", 30, "You can read the small print without giving away your numbers."),
    ]),
  ],
};
