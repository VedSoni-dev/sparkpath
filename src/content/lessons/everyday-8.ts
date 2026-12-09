import type { Lesson } from "@/lib/types";
import { card, quiz, chat, makeover, sort, compare, picture, cel, lesson } from "./_helpers";

export const EVERYDAY_8: Record<string, Lesson[]> = {
  "coach-plan-and-play": [
    lesson("a-weekend-everyone-wants", "A weekend everyone wants", 0, 10, [
      card(
        "Give the AI the facts of your weekend",
        [
          "An AI assistant can't plan a good Saturday from 'something fun for the kids'. It needs the real limits: who's coming and their rough ages, how much you want to spend, how far you'll drive, how long before someone gets tired, and what the forecast says.",
          "Add one thing each person wants. The younger one wants to see animals, the older one wants something fast, you want an hour outside without a screen. A plan built around those wants is one nobody sulks through.",
        ],
        "wave",
        [
          { label: "Vague", text: "\"Fun weekend ideas for kids?\"" },
          { label: "Useful", text: "\"Saturday for me and two kids, 6 and 11. About $60 total, no more than 40 minutes' drive, home by 5. The 6-year-old loves animals, the 11-year-old wants something active. Forecast: showers after lunch.\"" },
        ],
      ),
      card(
        "Ask for kinds of places, then check the real ones",
        [
          "AI suggestions about specific local venues can be out of date or made up: a farm that closed, a price from years ago, opening hours that don't exist. Ask it for the kinds of outings that fit, then name places you know, or look each one up on its own website before you load the car.",
          "You don't need to share your address or the kids' names. 'A mid-size town, an hour from the coast' and 'younger kid, 6' give the AI plenty to work with.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI plans a Saturday your whole family would enjoy.",
        "What should we do this weekend?",
        "Great question! Here are some ideas: visit a museum, go to the beach, try a new restaurant, have a picnic, go bowling, or explore a theme park. Have fun!",
        "The rewrite says who is going (roles or rough ages, no names needed) and gives at least one real limit such as budget, drive time, weather, or a time to be home. Bonus if it mentions what someone wants to do.",
        "Who's going, a budget, how far you'll drive, and one thing each person wants.",
      ),
      sort(
        "Fine as an idea, or check it first?",
        ["Fine as an idea", "Check it on the real source"],
        [
          ["Pack a frisbee and a ball for the park", 0],
          ["The farm park opens at 9:30 on Saturdays", 1],
          ["Plan an indoor backup in case it rains after lunch", 0],
          ["Family tickets at the climbing wall cost $40", 1],
          ["Swap the long hike for a shorter loop if legs get tired", 0],
          ["The lake trail is open again after winter repairs", 1],
        ],
        "Ideas are the AI's strength. Times, prices and whether a place is open come from the place itself.",
      ),
      quiz(
        "The AI suggests a nature center 25 minutes away, with free entry and a reptile show at 2pm. What's the smart move?",
        [
          "Check the center's own website for hours, prices and the show",
          "Go, since the AI gave a specific time and price for the trip",
          "Ask the AI again whether it's sure the reptile show is at 2pm",
        ],
        0,
        "Specific times and prices are where AI is most often wrong. The center's own page is the source that counts.",
      ),
      chat(
        "Plan this weekend for real. Tell the AI who's going (roles and rough ages), your budget, how far you'll drive, the forecast, and one thing each person wants. Ask for a Saturday plan with a rainy backup.",
        "The learner says who is going (roles or ages are fine) and asks for a weekend or day plan, with at least one real limit such as budget, distance, weather, timing, or what someone wants.",
        "Saturday with my two kids, 7 and 12. About $50, under 45 minutes' drive, back by 4. The 7-year-old wants animals, the 12-year-old wants something active. Rain likely after 1pm...",
        "Roles and ages are enough. Add one want per person and a time to be home.",
      ),
      cel("Weekend Planner", 30, "Your Saturday has a plan and a rainy backup."),
    ]),

    lesson("coach-a-kids-team", "Coach a kids' team", 1, 11, [
      card(
        "A practice plan in the time it takes to park",
        [
          "Tell the AI the sport, the age group, how many kids usually show up, how long you have, what equipment you have, and the one thing the team keeps getting wrong. Ask for a plan with times: a warm-up, two or three short drills, a game, and a cool-down.",
          "Young players learn more from lots of touches on the ball than from standing in lines. Ask the AI to keep every kid moving, and to turn drills into small games where it can.",
        ],
        "wave",
        [
          { label: "Vague", text: "\"Soccer drills for kids.\"" },
          { label: "Useful", text: "\"Practice plan for 10 kids, ages 7 to 8, one hour, 12 balls and 8 cones. They bunch up around the ball. Short drills, no long lines, end with a small-sided game.\"" },
        ],
      ),
      card(
        "Kids' details stay off the chat",
        [
          "You don't need players' names, medical notes or family situations to plan a practice or write a team email. Use 'the team', 'a few beginners' or jersey numbers, and add the names yourself in your own email or team app.",
          "Safety calls aren't the AI's to make. If a player takes a knock to the head and seems off, take them out for the day, tell the parents, and follow your league's concussion rules. Heat, injuries and allergies follow the league's guidance and the advice of a medical professional.",
        ],
        "think",
      ),
      compare(
        "Writing the start-of-season email to parents",
        [
          "Pasted the roster",
          "Write an email to parents. Players: [full names], [one has asthma], [one's parents are separating, send to both]. Practice Tuesdays.",
          "Dear parents! Welcome to the season. A reminder that [child's name] has asthma, so please make sure an inhaler is packed. Practices are Tuesdays...",
        ],
        [
          "Kept it general",
          "Write a friendly start-of-season email to parents of an under-9 soccer team. Practice Tuesdays 5:30 to 6:30. Ask them to bring water and shin guards, and to tell me privately about any medical needs. Under 150 words.",
          "Hi everyone, welcome to the season! Practice is every Tuesday, 5:30 to 6:30. Please send your child with a full water bottle and shin guards. If your child has any medical needs I should know about, please message me privately. See you on the field!",
        ],
        "The first chat put one child's medical detail into a group email. The second got a better email and kept private details where they belong: between you and each family.",
      ),
      sort(
        "Plan it with the AI, or decide it yourself?",
        ["The AI can help plan it", "Your call, or the league's"],
        [
          ["A 10-minute warm-up that uses cones and balls", 0],
          ["A drill to stop the team bunching around the ball", 0],
          ["Whether a player who bumped heads can go back in", 1],
          ["Ideas to give every kid a turn in each position", 0],
          ["Stopping practice when thunder is heard nearby", 1],
          ["What to do about a parent shouting at the referee", 1],
        ],
        "The AI is a good drill book. Head knocks, weather and conflicts follow league rules and your judgement on the field.",
      ),
      quiz(
        "The AI's practice plan has 12 kids in one line waiting to take a shot. What should you ask it to change?",
        [
          "Add a longer warm-up so the kids are ready for the shooting line",
          "Split into small groups or games so every kid gets more touches",
          "Make the drill harder so the stronger players don't get bored",
        ],
        1,
        "Long lines mean most kids stand still. Small groups keep everyone moving and give each kid more touches.",
      ),
      chat(
        "Plan your next practice (or one for a team you'd like to coach). Tell the AI the sport, the age group, how many kids, how long, what equipment you have, and the one thing the team needs to work on. Ask for a timed plan.",
        "The learner names a sport or activity and asks for a practice or session plan, giving at least one detail like age group, number of kids, time, equipment, or a skill to work on. No children's names needed.",
        "Basketball, 8 kids aged 9 to 10, one hour, 6 balls and a half court. They never pass. Give me a timed practice plan with games, not lines...",
        "Sport, ages, headcount, time, gear, and one problem to fix.",
      ),
      cel("Coach Ready", 30, "Your next practice keeps every kid moving."),
    ]),

    lesson("road-trips-and-family-travel", "Road trips and family travel", 2, 11, [
      card(
        "Plan the day around the kids, not the map",
        [
          "A map app knows the fastest route. It doesn't know your youngest gets carsick after an hour or that everyone falls apart at 4pm. Tell the AI the trip length, who's in the car with rough ages, when you're leaving, and what usually goes wrong. Ask for a plan with stops, snacks and things to do.",
          "Driving tired is a real risk. Plan regular breaks (roughly every two hours is common advice), share the driving if you can, and don't let a schedule push you past the point of being alert.",
        ],
        "wave",
      ),
      card(
        "Routes, hours and rules come from the source",
        [
          "The AI can suggest the shape of a trip, but it can be wrong about road closures, opening hours, ferry times or what a stop costs. Check routes and closures in a map or traffic app, and hours and prices on each place's own site.",
          "For car seats, follow the seat's manual and your local rules. For passports, visas or border rules, use the official government site. Before a long drive, check tires, lights and fluids, and anything to do with brakes goes to a mechanic.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI plans a drive that works for your family.",
        "Plan a road trip.",
        "Road trips are a great way to bond! Pick a scenic destination, pack snacks, make a playlist, and don't forget to enjoy the journey. Here are ten classic road trip destinations...",
        "The rewrite gives the trip length or distance, who is in the car (roles or rough ages), and at least one real need such as stop times, carsickness, a leaving time, budget, or things to keep kids busy.",
        "Trip length, who's in the car, leaving time, and what usually goes wrong.",
      ),
      compare(
        "Asking about a stop along the way",
        [
          "Trusted the details",
          "Good place to stop for lunch halfway on our drive?",
          "Try the Riverside Diner just off the highway at the halfway point. It's open daily from 7am to 9pm, has a big playground, and kids eat free on weekends.",
        ],
        [
          "Asked what to check",
          "We'll be halfway around 12:30 with two kids, 5 and 9. What kind of lunch stop works best, and what should I check before we rely on one?",
          "Look for a stop with a playground or open space, restrooms, and quick food, a few minutes off the highway. Before you rely on it, check the hours and whether it's open that day on the place's own page or a recent map listing.",
        ],
        "The first answer sounded certain, but the diner, its hours and the deal could all be invented. The second tells you what to look for and what to check.",
      ),
      quiz(
        "The AI's trip plan says to drive straight through for five hours so you arrive before dinner. What do you change?",
        [
          "Leave an hour earlier so five hours straight is easier on everyone",
          "Ask the AI to find a faster route that cuts the drive to four hours",
          "Add real breaks for food, legs and the driver, and arrive a bit later",
        ],
        2,
        "A tired driver is the biggest risk on a long trip. Breaks cost a little time and keep everyone safer and calmer.",
      ),
      chat(
        "Plan a real drive you have coming up (or one you'd like to do). Tell the AI the trip length, who's in the car (roles and ages, no names), when you're leaving, and what usually goes wrong. Ask for a day plan with stops, snacks and car games.",
        "The learner describes a trip with at least a length, distance or kind of destination, and asks for a plan with stops, timing, packing, or ways to keep kids busy. Roles or ages are fine.",
        "About 5 hours' drive, me plus two kids, 6 and 10. Leaving at 8am. The 6-year-old gets carsick and the 10-year-old gets bored after an hour...",
        "Trip length, leaving time, who's in the car, and the usual trouble spot.",
      ),
      cel("Road Ready", 30, "Your trip has stops, snacks and a plan for the hard hour."),
    ]),

    lesson("homework-help-without-doing-it", "Homework help without doing it", 3, 11, [
      card(
        "Make the AI a tutor, not an answer key",
        [
          "Ask an AI to 'solve this' and it will, which teaches your kid nothing. Tell it instead to explain the idea a different way, give a similar example to try, and ask questions one at a time without giving the answer.",
          "Check what the school allows first. Many schools have rules about AI for homework, and the teacher's instructions win over anything a chat says.",
        ],
        "wave",
        [
          { label: "Answer key", text: "\"What is 3/4 + 1/6?\"" },
          { label: "Tutor", text: "\"My kid is stuck adding fractions with different bottom numbers. Explain it a new way, give one example, then ask them one question at a time. Don't give the answer.\"" },
        ],
      ),
      card(
        "It can be wrong, and it can teach a different method",
        [
          "AI assistants make mistakes, including in arithmetic and dates, and they say them confidently. Check any answer against the textbook, the worked example on the worksheet, or by working it through yourself.",
          "The AI may also teach a method the class hasn't used, which can confuse more than help. Paste in the worked example from the worksheet or describe how the teacher showed it, and ask the AI to use that method. Leave out the school's name and your kid's name.",
        ],
        "think",
      ),
      compare(
        "Stuck on a math word problem",
        [
          "Asked for the answer",
          "A train leaves at 2:40 and arrives at 4:15. How long is the trip?",
          "The trip is 1 hour and 35 minutes.",
        ],
        [
          "Asked for help thinking",
          "My 10-year-old is stuck on this: a train leaves at 2:40 and arrives at 4:15, how long is the trip? Don't give the answer. Ask one question at a time to help them work it out, like a patient tutor.",
          "Let's work it out together. First question: how many minutes is it from 2:40 to 3:00? Take your time, and tell me what you get.",
        ],
        "The first answer is correct, but only the second leaves your kid able to do the next problem without you.",
      ),
      sort(
        "Helping them learn, or doing it for them?",
        ["Helping them learn", "Doing it for them"],
        [
          ["Asking the AI for a new example like the one they're stuck on", 0],
          ["Pasting the essay question and handing in what comes back", 1],
          ["Asking the AI to quiz them on spelling words before the test", 0],
          ["Getting the AI to explain a science idea with a kitchen example", 0],
          ["Having the AI fill in the worksheet while they watch a show", 1],
          ["Asking it to rewrite their paragraph so it sounds older", 1],
        ],
        "If your kid could do the next one alone afterward, the AI helped. If the AI did the thinking, it didn't.",
      ),
      quiz(
        "The AI explains long division differently from how the teacher showed it, and your kid is now more confused. What helps most?",
        [
          "Keep going with the AI's way, since it gets to the right answer",
          "Show the AI the worksheet's worked example and ask it to use that",
          "Ask the AI for a third way to do it, to see which one clicks best",
        ],
        1,
        "Matching the class method keeps homework and school pulling in the same direction.",
      ),
      chat(
        "Pick a real homework topic your kid is stuck on (or one from your own school days). Ask the AI to act as a patient tutor: explain it a new way, then ask one question at a time, and not give the final answer.",
        "The learner names a subject or a specific problem and asks the AI to tutor, explain, or ask questions rather than just give the answer. No child's name or school needed.",
        "My 12-year-old is stuck on finding the area of a triangle. Act as a patient tutor: explain it with a simple picture idea, then ask one question at a time. Don't give the answer...",
        "Name the topic and grade level, and say: 'Don't give the answer.'",
      ),
      cel("Homework Coach", 30, "You set up a tutor, not a cheat sheet."),
    ]),

    lesson("bedtime-stories-and-made-up-games", "Bedtime stories and made-up games", 4, 10, [
      card(
        "Your kid picks the pieces, the AI helps tell it",
        [
          "Ask your kid for three things: a hero, a place and a problem. A shy badger, a lighthouse, a lost key. Give those to the AI with how long the story should take to read aloud and the mood you want, like calm and a little funny.",
          "Keep the hero a made-up character, or use a nickname. There's no need to type your kid's full name, school or anything about where you live into a story prompt.",
        ],
        "wave",
        [
          { label: "Flat", text: "\"Tell a bedtime story.\"" },
          { label: "Theirs", text: "\"A 5-minute bedtime story about a shy badger who finds a lost key in a lighthouse. Calm, a little funny, a happy ending, and nothing scary for a 6-year-old.\"" },
        ],
      ),
      card(
        "Read it before you read it out",
        [
          "AI stories sometimes slip in a scary moment, a sad ending or a word you'd rather not explain at 8pm. Skim it first, and ask for changes: 'make the storm gentler', 'cut the part where the dog gets lost'.",
          "The same goes for games. Tell the AI the space, the time, the ages and what you have on hand, and ask for rules short enough to explain in a minute. Check anything with running, climbing or water for safety before you start.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI makes a game your kids would play on a rainy afternoon.",
        "Give me a game for the kids.",
        "Here's a fun idea: play a board game! Classic choices include chess, checkers or a card game. Or try charades or hide and seek. Have fun!",
        "The rewrite says the ages or number of kids, where they'll play (indoors, small room, yard), and at least one limit or wish such as time, things on hand, no running, or a theme they like.",
        "Ages, the space, what you have on hand, and how long it should last.",
      ),
      picture(
        "Draw the hero from tonight's story: a made-up character, not a real child. Describe the animal or creature, one detail that makes it special, and a calm bedtime look.",
        "For example: 'a small shy badger in a striped scarf holding an old brass key, soft watercolor, night sky, gentle colors'.",
      ),
      quiz(
        "Your 5-year-old asked for a dragon story. The AI's version has the dragon's family vanish in a storm. What do you do?",
        [
          "Read it anyway, since kids enjoy a little drama before bed",
          "Ask the AI to keep the family safe and make the storm gentle",
          "Skip the AI tonight and pick a book from the shelf instead",
        ],
        1,
        "A quick change keeps the story theirs and right for bedtime. Reading it first is how you catch it.",
      ),
      chat(
        "Make tonight's story. Use three pieces your kid picked (or would pick): a hero, a place and a problem. Tell the AI how long it should take to read aloud, the mood, and anything to avoid.",
        "The learner asks for a story and gives at least two story pieces (a character, place or problem), and at least one detail like length, mood, age, or something to avoid. No real child's full name or personal details.",
        "A 5-minute bedtime story for a 6-year-old: a robot who's scared of the dark, on a ship, who has to find the lost cat. Calm and a bit funny, no scary bits...",
        "Hero, place, problem, how long, and the mood.",
      ),
      cel("Storyteller", 30, "Tonight's story is one only your family has."),
    ]),
  ],
};
