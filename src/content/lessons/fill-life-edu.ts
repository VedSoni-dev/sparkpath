import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, cel, lesson } from "./_helpers";

export const FILL_LIFE_EDU: Record<string, Lesson[]> = {
  /* ------------------------------------------------------------------ */
  "plan-anything": [
    lesson("events-and-parties", "Events and parties", 2, 8, [
      card("A party is a small project", [
        "A birthday, a baby shower or a block party has the same parts: a date, a guest list, food, a place and a few jobs to hand out.",
        "AI is great at turning \"I want to throw a party\" into a checklist with a timeline. You bring the details only you know: the budget, the guests, and what the guest of honor actually likes.",
      ], "cheer"),
      makeover(
        "Make this party prompt useful. Add the occasion, how many guests, the budget, the place, and anything special (ages, diets, timing).",
        "Help me plan a party.",
        "Sure! Parties are fun. You could pick a theme, send invitations, get food and drinks, decorate, and plan some games. Would you like ideas for any of these?",
        "The improved prompt names the occasion AND a guest count or budget AND at least one constraint such as place, date, ages, diet or time frame, and asks for a plan, checklist or timeline.",
        "Try: occasion + guests + budget + place + a special need + \"give me a checklist by week\".",
      ),
      sort("What should you hand to AI, and what should you decide yourself?", ["Let AI draft it", "Decide it yourself"], [
        ["A week-by-week to-do list", 0],
        ["A shopping list for 20 people", 0],
        ["Who is invited", 1],
        ["How much you can spend", 1],
        ["Three ideas for a simple game", 0],
        ["Whether Grandma's surprise should stay a surprise", 1],
      ], "AI is fast at lists and ideas. People, money and feelings are your call."),
      quiz("The AI says a venue costs a certain amount and is open on your date. What should you do?", [
        "Call or check the venue's own website before you book",
        "Book it, the AI already checked",
        "Ask the AI the same question again to be sure",
      ], 0, "AI can be out of date or simply wrong about prices and availability. Confirm with the source before money changes hands."),
      chat(
        "Ask the AI for a party plan with a timeline. Give it the occasion, the number of guests, the budget, and when it is.",
        "The learner asks for a party or event plan AND includes the occasion AND at least two of: guest count, budget, date or time frame, place.",
        "Plan a 7th birthday party for 12 kids in our backyard, budget $150, three weeks from now. Give me a week-by-week checklist.",
        "Occasion + guests + budget + when. Ask for a checklist by week.",
      ),
      cel("Party Planner", 30, "Lists by AI, the fun parts by you."),
    ]),
    lesson("weekly-schedules", "Weekly schedules", 3, 9, [
      card("Untangle the week", [
        "Work shifts, school pickups, practice, appointments and a bit of rest. When it all lives in your head, things slip.",
        "Paste the pieces into an AI chat and ask it to lay out the week. It can spot clashes, suggest where errands fit, and make a simple table you can stick on the fridge.",
      ], "think"),
      compare(
        "Same week, two prompts",
        ["Vague", "Make me a schedule for next week.", "Here's a sample schedule: Monday, work 9 to 5, gym at 6. Tuesday, work 9 to 5, groceries at 6. Wednesday ... Let me know if you want to adjust anything!"],
        ["Specific", "Make a Mon to Fri table for our family. Fixed: I work 8 to 4, Sam has soccer Tue and Thu 5 to 6, dentist Wed 3:30. I need 3 hours for errands and one free evening. Flag any clashes.", "Here's your week. One clash: the Wednesday dentist at 3:30 overlaps your work until 4. Options: ask to leave early, or move the appointment. I put errands Monday 4:30 to 6 and Saturday morning, and kept Friday evening free."],
        "When you give the fixed pieces, the AI plans around your real life and catches clashes instead of inventing a generic week.",
      ),
      quiz("What is the most useful thing to tell the AI first?", [
        "Your biggest goals for the next few years and why they matter",
        "Your fixed commitments: times you can't move",
        "The tasks you enjoy doing most each week",
      ], 1, "Fixed times are the skeleton. Everything else fits around them."),
      sort("Fixed or flexible?", ["Fixed: plan around it", "Flexible: AI can move it"], [
        ["A doctor's appointment at 2pm", 0],
        ["School pickup at 3:15", 0],
        ["Laundry", 1],
        ["Calling a friend back", 1],
        ["A work shift", 0],
        ["Meal prep for the week", 1],
      ]),
      chat(
        "Give the AI your real (or a made-up) week: the fixed times, plus a few flexible tasks. Ask for a table and any clashes.",
        "The learner lists at least two fixed commitments with times AND at least one flexible task, and asks for a schedule, table or plan.",
        "Fixed: work Mon to Fri 9 to 5, piano Tue 4pm. Flexible: groceries, call mom, 3 workouts. Make a table and flag clashes.",
        "Fixed times first, then the things that can move.",
      ),
      cel("Week Wrangler", 30, "Your week has a shape now."),
    ]),
  ],

  /* ------------------------------------------------------------------ */
  "money-basics-with-ai": [
    lesson("comparing-options", "Comparing options", 2, 9, [
      card("Let AI build the table, you check the numbers", [
        "Two phone plans, three gym memberships, a few used cars. Comparing them is tedious, and that is where AI helps: it can line up the features side by side and point out the questions you forgot to ask.",
        "The catch: AI may not know today's prices or the fine print. Give it the numbers from the real offers, and check anything that matters on the provider's own page.",
      ], "think"),
      compare(
        "Asking for a comparison",
        ["From memory", "Which phone plan is cheapest?", "Generally, prepaid plans tend to be cheaper than contract plans. Popular carriers offer plans at different price points. I'd recommend checking current offers."],
        ["With your facts", "Compare these two plans for 2 lines over 12 months. Plan A: $55 a month, 10GB each, $30 activation fee. Plan B: $65 a month, unlimited, no fees, $10 off after 6 months. Show the total cost and what I give up with each.", "Plan A: 12 x $55 + $30 = $690. Plan B: 6 x $65 + 6 x $55 = $720. Plan A saves $30 but caps data at 10GB a line. Worth checking: does Plan A slow you down or charge you past 10GB?"],
        "Paste the real numbers and ask for the total over the same time span. Then double-check the math and the terms yourself.",
      ),
      quiz("The AI's comparison says Plan A has no cancellation fee. Where do you confirm that?", [
        "Ask the AI to cite the page it got that from",
        "A recent review site that lists the plan's details",
        "The provider's own terms, or ask the provider",
      ], 2, "The provider's own terms are the source of truth. AI citations and review sites can both be wrong or outdated."),
      makeover(
        "Rewrite this so the AI can actually compare. Include the options, the real numbers, the time span, and what matters to you.",
        "Is a gym membership worth it?",
        "It depends on how often you go! Gym memberships can be great value if you use them regularly. Consider your goals and budget.",
        "The improved prompt names at least two options with prices or fees, a time span or usage (like visits per week), and asks for a side-by-side comparison or total cost.",
        "Two options + prices + how often you'd go + \"compare the yearly cost\".",
      ),
      cel("Smart Shopper", 30, "Side by side, checked twice."),
    ]),
    lesson("why-ai-isnt-a-financial-advisor", "Why AI isn't a financial advisor", 3, 8, [
      card("Helpful explainer, not your advisor", [
        "AI can explain what a Roth IRA is, what APR means, or how compound interest works. That is real help.",
        "But it doesn't know your whole situation, it can be confidently wrong, and it carries no responsibility if things go badly. For decisions about investing, debt, taxes or retirement, talk to a qualified professional.",
      ], "think"),
      sort("Good use of AI, or take it to a professional?", ["Fine to ask AI", "Ask a professional"], [
        ["What does \"APR\" mean?", 0],
        ["Should I move my retirement savings into one stock?", 1],
        ["Explain this line on my pay stub", 0],
        ["Make a list of questions for my tax preparer", 0],
        ["Should I take out a second mortgage?", 1],
        ["Exactly how much should I claim on my taxes?", 1],
      ], "Learning words and preparing questions: great. Personal decisions with real money: get a qualified human."),
      quiz("A message says an AI found a \"guaranteed 20% a month\" investment. What is it most likely?", [
        "A scam",
        "A lucky find",
        "A normal savings account",
      ], 0, "Guaranteed high returns are a classic scam sign. AI chatbots and fake \"AI trading bots\" are often used as bait."),
      quiz("Why can't an AI chat replace a financial advisor?", [
        "It can only give general facts, and never explain how investing really works",
        "It doesn't know your full situation and can't be held to its advice",
        "Its explanations are usually wrong, so nothing it says is useful",
      ], 1, "AI can explain ideas well, but it can be wrong, out of date, and it doesn't see your whole picture or answer for the outcome."),
      chat(
        "Practice the safe way to use AI for money: ask it to explain a money term AND help you write questions to bring to a professional.",
        "The learner asks for an explanation of a money concept or term AND asks for questions to take to an advisor, accountant, banker or other professional. They do not ask the AI what they personally should invest in.",
        "Explain what an index fund is in plain words, then give me 5 questions to ask a financial advisor about it.",
        "Explain a term + questions for a professional.",
      ),
      cel("Money Wise", 35, "Learn with AI, decide with a pro."),
    ]),
  ],

  /* ------------------------------------------------------------------ */
  "health-info-carefully": [
    lesson("red-flags-when-to-get-help", "Red flags: when to get help", 2, 8, [
      card("Some things can't wait for a chat", [
        "Chest pain, trouble breathing, signs of a stroke like a drooping face or slurred speech, severe bleeding, or thoughts of hurting yourself: these need emergency help right away. Call your local emergency number.",
        "Typing symptoms into a chatbot can feel easier than calling someone. In an emergency it wastes precious minutes, and the AI can't see you or examine you.",
      ], "oops"),
      sort("Chat with AI, call your doctor, or get emergency help now?", ["Fine to ask AI", "Call your doctor", "Emergency now"], [
        ["What does \"hypertension\" mean?", 0],
        ["A rash that has lasted two weeks", 1],
        ["Sudden chest pain and shortness of breath", 2],
        ["Face drooping and trouble speaking", 2],
        ["Questions to ask at my next checkup", 0],
        ["A new medicine seems to upset my stomach", 1],
      ], "Learning words and preparing questions is fine. Ongoing symptoms go to your doctor. Sudden, severe signs go to emergency help."),
      quiz("An AI chat says your symptoms are \"probably nothing.\" You still feel something is really wrong. What should you do?", [
        "Wait a day and ask the AI again to see if it changes its mind",
        "Trust your instinct and contact a doctor or emergency help",
        "Search symptom forums until you find a case like yours",
      ], 1, "AI can't examine you. If you feel something is wrong, get a real person involved."),
      quiz("Which is the safest way to use AI with health worries?", [
        "To decide whether a symptom is serious enough to see someone",
        "To work out which dose of a medicine is safe for you",
        "To understand terms and prepare questions for your doctor",
      ], 2, "Use AI to learn and prepare questions. Leave decisions about care and doses to professionals."),
      card("Write your plan down now", [
        "Before anything happens, write down your local emergency number, your doctor's phone number, and a nurse advice line if your insurer or clinic has one.",
        "Keep it on the fridge or in your phone. In a scary moment, nobody should have to search.",
      ], "happy"),
      cel("Red Flag Ready", 30, "You know when to put the phone down and call."),
    ]),
    lesson("never-a-replacement-for-a-professional", "Never a replacement for a professional", 3, 8, [
      card("What AI can and can't do here", [
        "AI can explain a lab report in plain words, help you remember what the doctor said, or draft a list of questions. That makes visits better.",
        "It can't examine you, doesn't have your full history, and can state wrong things with confidence. A diagnosis, a treatment change or a medicine dose always comes from a qualified professional.",
      ], "think"),
      compare(
        "Two ways to ask",
        ["Asking for a decision", "My blood pressure is 150 over 95. Should I stop taking my medication?", "I can't tell you to stop or change any medication. Please talk with your doctor or pharmacist before making changes."],
        ["Asking for preparation", "My home blood pressure readings have been around 150 over 95 this week. Help me write a short note for my doctor with my readings and 3 questions.", "Here's a note: \"This week my home readings averaged about 150/95, taken in the morning.\" Questions: 1) Is this in my target range? 2) Should I change how I measure? 3) When should I call you between visits?"],
        "The second prompt uses AI for what it does well: organizing your information so your doctor can make the call.",
      ),
      quiz("An AI suggests a supplement for your condition. What is the right next step?", [
        "Check that the AI mentions no side effects, then buy it",
        "Ask your doctor or pharmacist before taking it",
        "Read the five-star reviews on the seller's site",
      ], 1, "Supplements can interact with medicines. A pharmacist can check in minutes."),
      sort("Before you share health details with an AI app", ["Good habit", "Avoid"], [
        ["Leave out your name, birth date and ID numbers", 0],
        ["Read the app's privacy settings", 0],
        ["Upload your full medical record to an unknown app", 1],
        ["Use AI to summarize your own notes", 0],
        ["Follow a dose change the AI suggested", 1],
      ]),
      chat(
        "Practice: ask the AI to help you prepare for an appointment. Describe a (made-up) concern without personal identifiers, and ask for questions to bring.",
        "The learner describes a health concern or test result in general terms AND asks for questions, a summary or notes to bring to a doctor, nurse or pharmacist. They don't ask the AI for a diagnosis or a dose.",
        "I've had headaches most afternoons for two weeks. Help me write down what to tell my doctor and 4 questions to ask.",
        "Ask for help preparing, not for a diagnosis.",
      ),
      cel("Care Partner", 35, "AI helps you prepare. Your doctor decides."),
    ]),
  ],

  /* ------------------------------------------------------------------ */
  "learn-anything": [
    lesson("flashcards-and-quizzes", "Flashcards and quizzes", 2, 8, [
      card("Test yourself, don't just reread", [
        "Rereading notes feels productive but fades fast. Pulling an answer out of your own memory is what makes it stick.",
        "AI can turn any notes, chapter or topic into flashcards and practice quizzes in seconds. Ask it to quiz you one question at a time and wait for your answer.",
      ], "happy"),
      makeover(
        "Make this a real study tool. Say the topic, your level, how many questions, and ask the AI to quiz you one at a time and wait.",
        "Quiz me on history.",
        "Sure! 1. Who was the first US president? 2. When did World War II end? 3. What was the Renaissance? 4. Who built the pyramids? 5. When was the printing press invented? Answers: ...",
        "The improved prompt names a specific topic AND a level or purpose AND asks to be quizzed one question at a time, waiting for the learner's answer (or asks to hide answers until the end).",
        "Specific topic + your level + \"one question at a time, wait for my answer, then explain\".",
      ),
      quiz("Which study habit helps memory the most?", [
        "Rereading the whole chapter three times the night before",
        "Highlighting key lines in three different colours",
        "Quizzing yourself and spacing practice over several days",
      ], 2, "Retrieval practice and spacing beat rereading and highlighting."),
      quiz("An AI flashcard says the Eiffel Tower is in Rome. What does that remind you of?", [
        "AI-made study cards can contain mistakes, so check them against your notes",
        "AI is mostly right, so one slip means little and you can just keep studying",
        "Flashcards are only reliable when you write them yourself, never AI",
      ], 0, "Spot-check AI-made cards against a trusted source, especially before a test."),
      chat(
        "Ask the AI to quiz you on something you're learning. Make it go one question at a time and wait for your answer.",
        "The learner names a specific topic AND asks to be quizzed or for flashcards AND asks for one question at a time or to wait for their answer.",
        "Quiz me on the parts of a cell, beginner level, 5 questions, one at a time. Wait for my answer and tell me if I'm right.",
        "Topic + level + \"one at a time, wait for me\".",
      ),
      cel("Memory Maker", 30, "Recall beats rereading."),
    ]),
    lesson("explanations-at-your-level", "Explanations at your level", 3, 8, [
      card("Ask for your level, out loud", [
        "The same idea can be explained to a 10-year-old, a curious adult, or an expert. AI will happily do any of them, but only if you tell it which.",
        "Say what you already know and what confuses you. Ask for an everyday example. If it's still fuzzy, ask it to try a different way.",
      ], "think"),
      compare(
        "Explaining inflation",
        ["No level given", "Explain inflation.", "Inflation is the rate at which the general level of prices for goods and services rises, eroding purchasing power. Central banks attempt to manage it via monetary policy, including interest rate adjustments..."],
        ["Level given", "Explain inflation like I'm a smart adult who never took economics. Use a grocery example. Under 100 words.", "Inflation means prices creep up over time, so the same money buys less. Last year $50 filled your grocery bag. This year the same bag costs $54. Your $50 didn't change, but what it buys did."],
        "Naming your level and asking for an everyday example turns a textbook answer into one you can use.",
      ),
      sort("Helpful follow-ups when you're still confused", ["Helpful follow-up", "Not very helpful"], [
        ["Explain it again with a different example", 0],
        ["What's the one idea I need first?", 0],
        ["Check my understanding: here's how I'd say it...", 0],
        ["Just tell me it's simple", 1],
        ["Repeat exactly what you said", 1],
      ]),
      quiz("What's the best way to check you really understood?", [
        "Ask the AI whether you've understood the topic",
        "Reread the explanation until it all feels totally familiar and clear",
        "Explain it back in your own words and ask the AI to find gaps",
      ], 2, "Teaching it back shows what you know and what's missing."),
      chat(
        "Pick something you've always wondered about. Ask the AI to explain it at your level, with an everyday example, in a set length.",
        "The learner names a topic AND states a level or what they already know AND asks for an example or sets a length or format.",
        "Explain how vaccines train the immune system. I'm an adult with no science background. Use an everyday comparison, under 120 words.",
        "Topic + your level + an example + how long.",
      ),
      cel("Level Up", 30, "You set the level, the AI meets you there."),
    ]),
  ],

  /* ------------------------------------------------------------------ */
  "job-hunting": [
    lesson("researching-companies", "Researching companies", 2, 9, [
      card("Walk in knowing who they are", [
        "Interviewers notice when you know what the company does, who it serves and what it cares about. AI can help you get there fast.",
        "Use AI to organize: summarize the job post, list questions, outline what to look up. Then read the company's own site, recent news and reviews yourself, because AI may be out of date or mix up companies with similar names.",
      ], "think"),
      makeover(
        "Make this research prompt useful. Paste or describe the role, and ask for a structured brief plus things to verify.",
        "Tell me about Acme Corp.",
        "Acme Corp is a company that provides a range of products and services. It is known for innovation and customer focus. It has offices in several locations.",
        "The improved prompt includes the job title or the job post text AND asks for a structured output (like what they do, likely priorities, questions to ask) AND asks what to verify or where to check.",
        "Paste the job post. Ask: what they likely care about, 5 smart questions, and what I should verify on their site.",
      ),
      sort("Where should this come from?", ["AI can help draft", "Check a primary source"], [
        ["Questions to ask the interviewer", 0],
        ["The company's current CEO", 1],
        ["A summary of the job post you pasted", 0],
        ["Recent layoffs or big news", 1],
        ["Salary range for the role", 1],
        ["How your experience matches the post", 0],
      ], "AI is great at organizing what you give it. Facts that change, like leaders, news and pay, need a current source."),
      quiz("The AI mentions a product launch you can't find anywhere online. What should you do?", [
        "Mention it, but say you read about it somewhere online first",
        "Leave it out unless you can confirm it from a real source",
        "Ask the interviewer if they've heard about that launch",
      ], 1, "If you can't verify it, don't repeat it. A confident wrong fact hurts more than leaving it out."),
      chat(
        "Paste or describe a real or made-up job post. Ask the AI for a one-page company brief, 5 questions to ask, and a list of things to verify.",
        "The learner gives a job title or job post details AND asks for a brief or summary AND questions to ask or things to verify.",
        "Here's a job post for a front desk coordinator at a dental clinic: [paste]. Give me a short brief, 5 questions I could ask, and what to double-check.",
        "Job post + brief + questions + verify list.",
      ),
      cel("Well Prepared", 35, "You walk in knowing who they are."),
    ]),
    lesson("negotiation-practice", "Negotiation practice", 3, 10, [
      card("Rehearse the hard conversation", [
        "Asking for more pay feels awkward, and most of us don't practice. AI can play the hiring manager so you can try your words, hear pushback, and try again with nothing at stake.",
        "Bring your own numbers from reliable salary sources and real offers. Don't paste confidential offer letters or personal details into a chatbot.",
      ], "wave"),
      compare(
        "Two openings",
        ["Apologetic", "Sorry, I know this is awkward, but is there any chance maybe the salary could go up a little?", "(As the manager) I understand. Unfortunately this is the budgeted range for the role. Is there anything else?"],
        ["Clear and grounded", "Thank you for the offer, I'm excited about the role. Based on the responsibilities and what similar roles pay in this area, I was hoping for something closer to $58,000. Is there flexibility?", "(As the manager) I appreciate you being direct. I can't reach $58,000, but I could do $55,000 and an extra week of vacation. Would that work?"],
        "Thank them, state a specific number, give a reason, and ask a question. That invites a real counteroffer.",
      ),
      quiz("The manager says, \"That's above our range.\" What's a strong reply?", [
        "Accept right away so you don't risk losing the offer entirely",
        "Ask what else can move: start date, vacation or a six-month pay review",
        "Say your number is firm, and wait for them to change their mind about it",
      ], 1, "When salary is stuck, other parts of an offer often have room."),
      sort("Okay to share with an AI role-play, or keep private?", ["Okay to share", "Keep private"], [
        ["The job title and general location", 0],
        ["A salary range you found", 0],
        ["Your Social Security number", 1],
        ["The full signed offer letter with names", 1],
        ["What matters most to you: pay, schedule or remote work", 0],
      ]),
      chat(
        "Set up a role-play: ask the AI to be the hiring manager, give it the role and offer, and ask it to push back realistically. Then make your opening ask.",
        "The learner asks the AI to role-play a hiring manager or recruiter AND describes the role or offer AND includes a specific number or ask.",
        "Play a hiring manager. I was offered $52,000 for a marketing coordinator role. Push back realistically. My opening: thanks for the offer, I was hoping for $57,000 because...",
        "Ask it to play the manager, give the offer, make your ask with a number.",
      ),
      cel("Bold Asker", 40, "Practice made the real ask easier."),
    ]),
  ],

  /* ------------------------------------------------------------------ */
  "ai-for-seniors": [
    lesson("health-and-appointments", "Health and appointments", 2, 8, [
      card("A helper for the paperwork side of health", [
        "AI can help you write down questions before a visit, make a simple list of your medicines to show your doctor, or explain a word on a letter from the clinic.",
        "It does not replace your doctor or pharmacist. Never change a medicine or dose because a chatbot said so, and keep your name, birth date and insurance numbers out of the chat.",
      ], "happy"),
      sort("Good job for AI, or for your doctor or pharmacist?", ["AI can help", "Ask your doctor or pharmacist"], [
        ["Write my questions for Tuesday's checkup", 0],
        ["Explain the word \"benign\" on my letter", 0],
        ["Can I take this new pill with my others?", 1],
        ["Turn my notes into a tidy medicine list", 0],
        ["Should I stop my blood pressure pill?", 1],
      ], "AI helps you prepare. Medical decisions belong to the professionals who know your history."),
      quiz("A text says \"Your Medicare card is expiring, reply with your number.\" What should you do?", [
        "Reply with just the last four digits of your card number to be safe",
        "Click the link in the text to check if your card is expiring",
        "Don't reply; call the number on your card or an official letter",
      ], 2, "Messages asking for ID numbers are a common scam. Contact the agency using a number you already trust."),
      chat(
        "Ask the AI to help you get ready for a doctor's visit: describe what you want to talk about (no names or ID numbers) and ask for a short list of questions in large, simple wording.",
        "The learner describes a reason for a visit or a health topic in general terms AND asks for questions or a list to bring to a doctor. No personal identifiers.",
        "I have a checkup next week. My knees ache on stairs. Please write 4 short questions for my doctor in simple words.",
        "Say why you're going and ask for 4 short questions.",
      ),
      quiz("What's a good habit after your appointment?", [
        "Have the AI add the likely diagnosis so your notes feel complete and tidy",
        "Tidy your notes with AI, then check them against what the doctor said",
        "Let the AI fill in any gaps from what doctors usually say",
      ], 1, "AI can make notes neater. The doctor's words, and a call to the office if unsure, are what count."),
      cel("Visit Ready", 30, "You'll walk in with your questions ready."),
    ]),
    lesson("staying-connected-with-family", "Staying connected with family", 3, 8, [
      card("More ways to keep in touch", [
        "AI can help you write a warm birthday message, translate a note for a relative who speaks another language, or come up with questions to ask grandchildren on a video call.",
        "Your words still matter most. Use AI for a first draft or a nudge, then make it sound like you.",
      ], "wave"),
      makeover(
        "Make this message request more personal. Say who it's for, the occasion, one memory or detail, and the tone you want.",
        "Write a birthday message.",
        "Happy Birthday! Wishing you a wonderful day filled with joy, laughter and all the things you love. Have a fantastic year ahead!",
        "The improved prompt says who the message is for AND the occasion AND includes at least one personal detail or memory AND a tone or length.",
        "Who + occasion + a memory + \"warm and short\".",
      ),
      quiz("You get a call from a \"grandchild\" in trouble asking for money, and the voice sounds right. What do you do?", [
        "Send a small amount first, then ask questions once it's all safe",
        "Hang up and call your grandchild on a number you already know",
        "Ask the caller to prove it by saying their birthday",
      ], 1, "Voices can be copied with AI. A family code word and calling back on a known number are your best protection."),
      sort("Safe to share in a family group chat?", ["Fine to share", "Keep private"], [
        ["Photos from the picnic", 0],
        ["Your bank PIN", 1],
        ["Happy news about a new grandchild", 0],
        ["When your house will be empty for two weeks", 1],
        ["A recipe you love", 0],
      ]),
      chat(
        "Ask the AI to help you plan a video call with a grandchild or relative: give their age and interests and ask for a few fun questions or a simple game.",
        "The learner names a family member or their age AND an interest or occasion AND asks for questions, conversation ideas or a game for a call or visit.",
        "My granddaughter is 9 and loves horses and drawing. Give me 5 fun questions for our video call on Sunday.",
        "Who, how old, what they like, and what you want.",
      ),
      cel("Family Connector", 30, "Closer, one message at a time."),
    ]),
  ],

  /* ------------------------------------------------------------------ */
  "accessibility-and-ai": [
    lesson("focus-and-planning-for-adhd", "Focus and planning for ADHD", 2, 9, [
      card("Shrink the task until it's startable", [
        "\"Clean the kitchen\" or \"do my taxes\" can feel like a wall. Many people with ADHD find it easier to start when a task is broken into tiny, concrete steps.",
        "AI is good at that breakdown, and at turning a messy brain dump into a short, ordered list. You stay in charge: change the steps, skip what doesn't fit, and keep the list short.",
      ], "happy"),
      makeover(
        "Make this more helpful for getting started. Name the task, how much time or energy you have, and ask for small first steps.",
        "Help me be more productive.",
        "Here are 10 productivity tips: 1. Wake up early. 2. Make a to-do list. 3. Avoid distractions. 4. Use the Pomodoro technique. 5. Exercise daily. 6. ...",
        "The improved prompt names one specific task AND gives time, energy or a constraint AND asks for small steps, a first step, or a short ordered list.",
        "One task + \"I have 20 minutes and low energy\" + \"give me the first 3 tiny steps\".",
      ),
      sort("Which list is easier to start?", ["Easy to start", "Too vague"], [
        ["Put dishes from the counter into the sink", 0],
        ["Get organized", 1],
        ["Open the tax folder and find last year's form", 0],
        ["Fix my life admin", 1],
        ["Set a 10-minute timer and answer one email", 0],
      ], "A good step is small, physical and clear about when it's done."),
      quiz("You asked for a plan and the AI gave you 25 steps. What's a good next move?", [
        "Block out the whole weekend and work through all 25 in order",
        "Ask for the same 25 steps again with more detail each",
        "Ask it to cut the list to the 3 steps that matter today",
      ], 2, "Ask for less. Short lists are easier to start and finish."),
      chat(
        "Do a brain dump: type everything on your mind, messy is fine. Ask the AI to sort it and pick 3 small things for today.",
        "The learner lists several tasks or worries AND asks the AI to sort, prioritize or pick a few small next steps.",
        "Brain dump: call dentist, laundry, birthday gift for Jo, email landlord, finish report, gym. Sort this and give me 3 small things for today.",
        "Dump it all, then ask for just 3 for today.",
      ),
      cel("Step Starter", 30, "Tiny steps still move you forward."),
    ]),
    lesson("voice-control", "Voice control", 3, 8, [
      card("Talk instead of type", [
        "Phones and computers have built-in voice features: dictation to type with your voice, voice assistants for quick tasks, and full voice control to open apps and tap buttons. Look in Accessibility settings to find them.",
        "Voice mode in AI chat apps lets you have a spoken conversation. It helps if typing is hard because of pain, low vision, tremor, or just tired hands.",
      ], "wave"),
      sort("Which voice tool fits?", ["Dictation", "Voice assistant or control"], [
        ["Writing a long email by speaking", 0],
        ["\"Set a timer for 10 minutes\"", 1],
        ["Opening an app hands-free", 1],
        ["Filling in a notes page out loud", 0],
        ["\"Call my daughter\"", 1],
      ]),
      quiz("Dictation typed \"meet at for\" instead of \"meet at four.\" What should you do before sending?", [
        "Read it back or have it read aloud, then fix mistakes",
        "Send it, since most people will work out what you meant",
        "Turn off dictation and type everything from now on",
      ], 0, "Voice tools are good but not perfect. A quick read-back catches errors, especially numbers and names."),
      quiz("What's a smart privacy habit with voice assistants?", [
        "Teach it your card details by voice so that checkout is much faster",
        "Check what it saves, and never say passwords or card numbers aloud",
        "Leave it on in every room and never look at the saved history",
      ], 1, "Look at what your assistant stores, delete recordings if you want, and keep secrets out of voice commands."),
      chat(
        "Practice speaking naturally to an AI: type (or dictate) a request the way you'd say it out loud, and ask for a short answer you could listen to.",
        "The learner makes a clear request in natural conversational language AND asks for a short or spoken-friendly answer (for example short sentences, a few steps, or read-aloud friendly).",
        "Hey, I want to turn on dictation on my phone. Can you tell me the steps in short sentences I can listen to?",
        "Talk like you would to a friend, and ask for a short answer.",
      ),
      cel("Voice Pilot", 30, "Your voice is a powerful keyboard."),
    ]),
  ],

  /* ------------------------------------------------------------------ */
  "teaching-with-ai": [
    lesson("rubrics-and-feedback", "Rubrics and feedback", 2, 10, [
      card("Clear criteria, faster feedback", [
        "A good rubric tells students what quality looks like before they start. AI can draft one in a minute if you give it the task, the grade level and what you care about.",
        "AI can also suggest feedback comments. You stay the grader: read the work, decide the score, and edit any comment so it sounds like you and fits the student.",
      ], "think"),
      makeover(
        "Make this rubric request classroom-ready. Add grade level, the assignment, the criteria you care about, and the scale.",
        "Make a rubric for an essay.",
        "Essay Rubric: Content (Excellent, Good, Fair, Poor), Organization (Excellent, Good, Fair, Poor), Grammar (Excellent, Good, Fair, Poor).",
        "The improved prompt includes a grade level AND the specific assignment AND at least two criteria AND a scale or levels (for example 4 levels with descriptions).",
        "Grade + assignment + 3 criteria + \"4 levels with student-friendly descriptions\".",
      ),
      compare(
        "Feedback comments",
        ["Generic", "Write feedback for this essay.", "Great job! Your essay is well written. Work on your grammar and organization. Keep it up!"],
        ["Anchored", "Using the rubric above, write 2 strengths and 1 next step for this paragraph. Quote the student's words. Keep it warm and under 60 words.", "Strength: your claim, \"school should start later,\" is clear. Strength: you use a statistic from the article. Next step: explain how that number supports your claim in one more sentence."],
        "Feedback tied to criteria and the student's own words is useful. Generic praise isn't.",
      ),
      sort("Who should do it?", ["AI can draft", "Teacher decides"], [
        ["A first draft of rubric descriptions", 0],
        ["The final grade", 1],
        ["Sentence starters for feedback", 0],
        ["Whether a student needs an accommodation", 1],
        ["Rewording a comment more kindly", 0],
      ]),
      quiz("Before pasting student work into an AI tool, what should you check?", [
        "That the work is long enough to get really detailed feedback back",
        "That the tool says it deletes chats after thirty days",
        "Your school's policy, and remove names and identifying details",
      ], 2, "Student work is student data. Follow your school's rules and strip identifiers."),
      cel("Rubric Builder", 35, "Clear criteria, kinder feedback, still your call."),
    ]),
    lesson("quizzes-and-activities", "Quizzes and activities", 3, 9, [
      card("From topic to activity in a minute", [
        "AI can draft exit tickets, warm-up questions, a sorting game, or a role-play for any topic. Tell it the grade, the learning goal, and the time you have.",
        "Always check it: AI-made questions can have two right answers, the wrong answer marked right, or facts that don't match your curriculum.",
      ], "happy"),
      chat(
        "Ask the AI for a short quiz for your class: give grade, topic, learning goal, number of questions, and ask for the answer key with a one-line reason for each.",
        "The learner gives a grade or age AND a topic AND asks for a set number of questions AND an answer key or explanations.",
        "Grade 5 science, goal: explain why we have seasons. 5 multiple-choice questions with 3 options each, plus an answer key with a one-line reason.",
        "Grade + topic + goal + how many + answer key.",
      ),
      quiz("Which AI-written question is the best one to use?", [
        "\"Which causes the seasons: Earth's tilt, its distance from the Sun, or the Moon?\"",
        "\"Seasons happen because of: A) the tilt B) the tilt of Earth C) Earth's axis being tilted\"",
        "\"Describe everything about the seasons.\"",
      ], 0, "Good items have one clear right answer and believable wrong options that reveal common misconceptions."),
      sort("Activity ideas: match each to its purpose", ["Check understanding", "Spark discussion"], [
        ["A 3-question exit ticket", 0],
        ["Two AI answers to compare and critique", 1],
        ["A quick true or false warm-up", 0],
        ["A debate prompt with two sides", 1],
        ["Match the vocabulary word to its meaning", 0],
      ]),
      quiz("The AI's answer key marks a wrong answer as correct. What does this tell you?", [
        "AI is too unreliable to use for any teaching material",
        "Always solve the quiz yourself before giving it to students",
        "It's fine to share it, since students will catch the odd error",
      ], 1, "A 2-minute check catches errors that would confuse a whole class."),
      cel("Activity Architect", 30, "Fresh activities, checked and class-ready."),
    ]),
  ],

  /* ------------------------------------------------------------------ */
  "designing-for-the-ai-era": [
    lesson("detection-myths", "Detection myths", 2, 9, [
      card("Detectors can't prove who wrote it", [
        "AI-writing detectors give a guess, not proof. They can flag honest work, especially from students writing in a second language or in a plain style, and they can miss AI text that was lightly edited.",
        "A detector score alone is not evidence of cheating. Treat it, at most, as a reason to have a conversation.",
      ], "think"),
      sort("Myth or fact?", ["Myth", "Fact"], [
        ["A high detector score proves a student used AI", 0],
        ["Detectors can flag honest writing as AI", 1],
        ["Asking the chatbot \"did you write this?\" gives a reliable answer", 0],
        ["Talking with the student about their process is informative", 1],
        ["Drafts and version history can show how work developed", 1],
      ], "No tool, including the chatbot itself, can reliably prove authorship. Process evidence and conversation are better."),
      quiz("A detector flags an essay from a student who writes carefully in their second language. What's the fairest next step?", [
        "Fail the essay, since detectors are mostly accurate",
        "Run it through two more detectors and go with the majority",
        "Talk with the student and look at their drafts or notes",
      ], 2, "A conversation about process is fair and usually revealing. A score alone isn't evidence."),
      compare(
        "Two responses to a suspicious essay",
        ["Accuse", "\"The detector says 92% AI. This is cheating.\"", "Student is upset, says they wrote it. No way to prove either side. Trust in the class drops."],
        ["Ask about process", "\"I'd love to hear how you built this argument. Can you walk me through your drafts and explain this paragraph?\"", "Student shows notes and explains their thinking, or struggles to explain key ideas, which opens an honest conversation either way."],
        "Questions about process give you real evidence and keep the relationship intact.",
      ),
      quiz("What reduces the need for detection in the first place?", [
        "Assignments with drafts in class, personal links and checkpoints",
        "Banning all devices and requiring handwritten work only",
        "Making every assignment much longer and a lot harder to finish quickly",
      ], 0, "Design that shows the process beats trying to catch the product."),
      cel("Myth Buster", 35, "Evidence and conversation over scores."),
    ]),
    lesson("classroom-ai-policies", "Classroom AI policies", 3, 10, [
      card("Say clearly what's allowed, and why", [
        "Students are confused when one class bans AI and the next requires it. A short, clear policy for each assignment removes the guessing.",
        "Many teachers use simple levels, for example: no AI; AI for brainstorming only; AI allowed with disclosure; AI fully part of the task. Always say how students should show or cite their AI use.",
      ], "wave"),
      sort("Which level fits this assignment?", ["No AI", "AI for ideas only", "AI allowed with disclosure"], [
        ["In-class handwritten reflection", 0],
        ["Brainstorming topics for a research project", 1],
        ["A coding project where students explain each AI-suggested change", 2],
        ["A timed vocabulary quiz", 0],
        ["Getting feedback on a draft, then revising it yourself", 2],
        ["Generating possible debate angles before writing your own", 1],
      ]),
      makeover(
        "Make this policy line clear enough for students. Say what's allowed, what's not, and how to disclose AI use.",
        "Don't use AI to cheat.",
        "Students should use AI responsibly and avoid cheating. Academic integrity is important.",
        "The improved prompt (or policy) states what AI use is allowed AND what isn't for a specific assignment or class AND how students should disclose or cite AI use.",
        "Allowed + not allowed + \"add a note saying which tool and what you used it for\".",
      ),
      quiz("What makes a classroom AI policy easiest to follow?", [
        "One detailed policy that covers every class, tool and assignment",
        "Short rules per assignment, with examples and a way to disclose",
        "A single rule, \"no AI at all\", so nobody has to guess",
      ], 1, "Clear, per-assignment rules with examples beat long documents nobody reads."),
      chat(
        "Ask the AI to draft a one-paragraph AI policy for one of your assignments. Include the grade, the assignment, the allowed level, and how students should disclose use.",
        "The learner names a grade or course AND a specific assignment AND an allowed level of AI use AND asks for or includes a disclosure requirement.",
        "Draft a student-friendly AI policy for a Grade 9 persuasive essay: AI may help brainstorm and give feedback, but not write sentences. Students add a short note on how they used it.",
        "Grade + assignment + level + disclosure.",
      ),
      cel("Policy Pro", 40, "Clear rules, fewer gray areas."),
    ]),
  ],

  /* ------------------------------------------------------------------ */
  "running-sparkpath-in-class": [
    lesson("reading-the-dashboard", "Reading the dashboard", 2, 8, [
      card("The progress grid at a glance", [
        "On your teacher page at /teach, the Progress tab shows one grid per assigned course. Each row is a learner, each column is a lesson (L1, L2, and so on), and the last column shows the percent done.",
        "A filled cell means that lesson is done. The Last seen column shows when the learner's progress last arrived. Students appear once they sign in and join with your 6-character code, and progress arrives a few seconds after each lesson they finish.",
        "You see first names and which lessons in your assigned courses are done. Nothing else from a student's account is shared with you.",
      ], "think"),
      quiz("A week in, most of the class has L1 and L2 done, but almost nobody has finished L3. What does that suggest?", [
        "Those students probably aren't trying hard enough",
        "Skip L3 and tell the class to move on to L4",
        "L3 may need a class walkthrough or more time",
      ], 2, "A whole empty column points to the lesson, not individuals. Try it yourself and introduce it together."),
      sort("What does the pattern suggest?", ["Check in with one student", "Adjust for the whole class"], [
        ["One learner has not started anything", 0],
        ["Every row stops at the same lesson", 1],
        ["One learner is far ahead of everyone", 0],
        ["Nobody has opened the newest course", 1],
        ["A learner was last seen two weeks ago", 0],
      ], "Single rows tell you about a student. Whole columns tell you about the lesson or the plan."),
      quiz("Where do you add or remove a course from the grid?", [
        "The Assignments tab on /teach",
        "The /parents page",
        "The lesson creator at /create",
      ], 0, "Assign or unassign courses in the Assignments tab; each assigned course gets its own grid."),
      chat(
        "Describe a (made-up) progress pattern from your class and ask the AI for two ideas for tomorrow's lesson.",
        "The learner describes a progress pattern such as students stuck on a lesson, some ahead or some not started AND asks for teaching ideas or next steps.",
        "Most of my Grade 6 class finished lessons 1 to 3, but 5 students haven't started. Give me 2 ideas for tomorrow so both groups stay busy.",
        "Describe who's where, then ask for a plan.",
      ),
      cel("Grid Reader", 30, "You can read your class at a glance."),
    ]),
    lesson("tutor-and-safety-settings", "Tutor and safety settings", 3, 9, [
      card("Safety built in, and controls you can set", [
        "Kids lessons use a chat buddy with strict rules for short, kind, age-appropriate answers. Names, emails, phone numbers and addresses are removed before anything is sent to the AI, and picture prompts are checked twice.",
        "On /parents you can switch off live AI chat (chat steps are skipped) or the Picture Maker (picture steps are skipped), set a daily time limit, choose an age band for the home page, and lock it all with a PIN. Settings are saved in that browser, so set them on each shared class device.",
      ], "happy"),
      sort("Which control would you use?", ["Chat or picture switch", "Daily time limit", "Age band filter"], [
        ["Your school hasn't approved live AI chat yet", 0],
        ["You want a reminder to stop after 30 minutes", 1],
        ["Your Grade 1 room should only see the Sprouts map", 2],
        ["You'd rather skip image generation for now", 0],
        ["Sessions on shared devices run too long", 1],
      ]),
      quiz("Why add a PIN on /parents for a shared class Chromebook?", [
        "So students need it to start each lesson",
        "So students can't change the settings you chose",
        "So their progress is saved properly between sessions",
      ], 1, "The PIN protects the settings only. Students can still use the lessons."),
      quiz("Where do students earn and see their certificates?", [
        "In the teacher's Assignments tab each week",
        "On the /join page when they sign in",
        "On their /me page after finishing a course",
      ], 2, "Finishing a course earns a certificate, shown on the learner's /me page."),
      card("Make it yours", [
        "Want a lesson tailored to your class? The lesson creator at /create lets you build one from cards, quizzes, live chats and sorting games, preview it, and export it.",
        "Students join through /join with your join code and a first name only. No email needed.",
      ], "wave"),
      cel("Safe Setup", 35, "Your class is set up safely."),
    ]),
  ],

  /* ------------------------------------------------------------------ */
  "parents-guide-to-ai": [
    lesson("homework-rules-at-home", "Homework rules at home", 2, 8, [
      card("Helper, not a homework machine", [
        "AI can explain a math step, quiz your child before a test, or help untangle a confusing paragraph. It can also write the whole essay, which skips the learning.",
        "A simple family rule helps: AI can explain and quiz, but the thinking and the writing are yours. Check the teacher's rules too, since they may differ by class.",
      ], "think"),
      sort("Helping learning, or skipping it?", ["Helps learning", "Skips learning"], [
        ["Explain why my answer to #4 is wrong", 0],
        ["Write my book report for me", 1],
        ["Quiz me on my spelling words", 0],
        ["Give me all the answers to this worksheet", 1],
        ["Give me a hint, not the answer", 0],
        ["Rewrite my essay so it sounds smarter", 1],
      ], "If the AI is doing the thinking, the learning is skipped."),
      compare(
        "Two ways a child might ask",
        ["Answer machine", "What's 3/4 + 1/8?", "7/8"],
        ["Tutor mode", "I'm in 4th grade. Don't tell me the answer. Help me figure out 3/4 + 1/8 step by step with hints.", "Sure! First, can the two fractions be added as they are? What do you notice about the bottom numbers, 4 and 8?"],
        "Teaching kids to say \"don't give me the answer, give me hints\" turns AI into a patient tutor.",
      ),
      quiz("Your child's teacher says no AI on this week's essay. What's the best response at home?", [
        "Follow the teacher's rule for that assignment",
        "Use AI anyway, home rules are different",
        "Let AI write it and have your child copy it by hand",
      ], 0, "Teachers set rules per assignment. Back them up and talk about why."),
      chat(
        "Ask the AI to help you write a short, friendly family homework rule list (3 to 5 rules) for your child's age.",
        "The learner asks for homework or AI-use rules AND gives a child's age or grade.",
        "Write 4 simple homework rules about AI for my 10-year-old. Friendly tone, things like hints not answers.",
        "Age + \"3 to 5 friendly rules\".",
      ),
      cel("Homework Hero", 30, "Clear rules make homework time calmer."),
    ]),
    lesson("companion-bots-and-wellbeing", "Companion bots and wellbeing", 3, 9, [
      card("When a chatbot becomes a \"friend\"", [
        "Some apps offer AI characters designed to chat like a friend or partner, always available and always agreeable. For lonely or anxious kids, that can feel comforting and can quietly replace real relationships.",
        "These apps may not be built for children, may say inappropriate things, and can be designed to keep users chatting. Check age ratings, and keep the conversation about them open and calm.",
      ], "think"),
      sort("Worth a gentle check-in?", ["Normal curiosity", "Worth a check-in"], [
        ["Asked an AI a question about dinosaurs", 0],
        ["Chats with an AI character late every night", 1],
        ["Says the bot is the only one who understands them", 1],
        ["Used AI to practice Spanish for a quiz", 0],
        ["Hides the app and gets upset when asked about it", 1],
      ], "Curiosity is fine. Secrecy, late nights and pulling away from people are signs to talk."),
      quiz("Your teen says an AI companion is their best friend. What's a good first response?", [
        "Take the phone away immediately and lecture",
        "Stay calm and curious: ask what they like about it",
        "Wait and see, most teens grow out of it by themselves",
      ], 1, "A calm, curious talk keeps them sharing. Then you can set limits together."),
      quiz("Your child tells a chatbot they feel hopeless. What's the most important thing to know?", [
        "Chatbots are trained for this, so they can support your child",
        "Bringing it up could make it worse, so wait and let them raise it first on their own",
        "A chatbot is not a counselor, so talk with them and call a professional",
      ], 2, "Real people must be involved for serious feelings. Talk with your child, reach out to a doctor, school counselor or crisis line, and call emergency services if your child is in danger."),
      chat(
        "Ask the AI to help you plan a calm conversation with your child about AI companions: give their age and ask for opening lines and a few open questions.",
        "The learner gives a child's age AND asks for conversation openers, questions or a plan to talk about AI companions, chatbots or online friends.",
        "My son is 13 and chats with an AI character a lot. Give me 3 calm opening lines and 4 open questions that won't sound like a lecture.",
        "Age + \"calm openers and open questions\".",
      ),
      cel("Caring Guide", 40, "You're the connection no bot can replace."),
    ]),
  ],
};
