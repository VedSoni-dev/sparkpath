import type { Capstone } from "@/lib/types";

export const CAP_LIFE_EDU_SOCIETY: Record<string, Capstone> = {
  "plan-anything": {
    name: "a ready-to-use weekend plan",
    kind: "project",
    hook: "Leave with a real plan for a trip or event you are actually doing: itinerary, meals, shopping list and a weekly schedule to fit it in.",
    goals: [
      "Turn a loose idea into a day-by-day plan with realistic timing",
      "Build a meal plan and grocery list that matches who is eating",
      "Check an AI plan for the gaps it can't see, like travel time and your energy",
    ],
    brief: [
      "You'll plan one real thing: a weekend trip, a family gathering, a friend's birthday. Pick something that is going to happen in the next month so the plan gets used.",
      "AI is quick at producing a tidy schedule and bad at knowing your limits. Your job is to catch the plan that looks great but has you crossing town three times before lunch.",
      "The finished document has four parts: the itinerary, the food, the guest or errand logistics, and a weekly schedule that makes room for all of it. You should be able to hand it to someone else and have them follow it.",
    ],
    bar: [
      { label: "Weak plan", text: "\"Day 1: explore the city. Day 2: see the sights. Dinner somewhere nice.\"" },
      { label: "Strong plan", text: "\"Sat 9:00 train in, 10:30 museum (opens 10, close to the station), 13:00 lunch near the park, 15:00 free hour because we'll be tired, 19:00 dinner booked.\"" },
    ],
    stages: [
      {
        title: "The trip or event itself",
        goal: "Describe what you're planning and get a day-by-day itinerary with times, travel between stops and one buffer hour.",
        why: "AI doesn't know your budget, your group or how far apart things really are. Give it the facts and check its timing against a map.",
        prompts: [
          "I'm planning [trip or event] for [number] people on [dates]. Budget is about [amount]. We like [interests] and dislike [things to avoid]. Make a day-by-day plan with start times, travel time between stops and one free hour each day.",
          "Here is my rough idea: [paste]. Ask me five questions that would change the plan, then draft it.",
        ],
        checklist: [
          "Every stop has a time and I checked the distances myself",
          "There is slack in the day, not wall-to-wall activities",
          "Anything that needs booking is marked so I can do it",
        ],
        placeholder: "Sat: 9:00 train, 10:30 museum, 13:00 lunch...",
      },
      {
        title: "Meals and the grocery list",
        goal: "Plan the food for the same days and turn it into one grocery list grouped by store section.",
        why: "A meal plan fails when it ignores who is eating. Say the allergies, the picky eaters and the cooking time you really have.",
        prompts: [
          "Plan meals for [number] people over [days]. Allergies or diets: [list]. Cooking time on weekdays: [minutes]. Budget: [amount]. Then make one grocery list grouped by store section, with quantities.",
          "Cut this grocery list to what I'd actually use and combine duplicates: [paste].",
        ],
        checklist: [
          "Nothing on the menu clashes with an allergy or diet",
          "Quantities make sense for the number of people",
          "Ingredients repeat across meals so little is wasted",
        ],
        placeholder: "Dinner Fri: pasta with roasted vegetables. Buy: ...",
      },
      {
        title: "People, tasks and deadlines",
        goal: "List who does what, what needs to happen before the day, and the date each thing is due.",
        why: "Plans stall on the small jobs nobody owns. A name and a date next to each task is what makes it happen.",
        prompts: [
          "From my plan, list every task to do before the day (bookings, shopping, invitations, packing). Give each a suggested deadline counting back from [date] and a space for who does it.",
          "Review my task list for anything I forgot, like tickets, reminders or backup plans for bad weather: [paste].",
        ],
        checklist: [
          "Each task has a deadline, not just a name",
          "There's a backup plan for the one thing most likely to go wrong",
          "I can see which task to do first tomorrow",
        ],
      },
      {
        title: "Fit it into your week",
        goal: "Build a weekly schedule for the days around the plan so the prep and the event all fit.",
        why: "A plan only works if it fits into the time you really have. Block fixed commitments first, then place the new tasks.",
        prompts: [
          "My fixed commitments this week: [list]. Fit these tasks in: [paste]. Keep evenings free on [days] and don't schedule anything before [time]. Show it as a day-by-day list.",
          "Check my schedule for overloaded days and suggest what to move: [paste].",
        ],
        checklist: [
          "Fixed commitments are in before anything new",
          "No day is packed from morning to night",
          "I'd actually follow this schedule, not just admire it",
        ],
      },
    ],
    rubric: [
      "A friend could follow this plan without calling you.",
      "Travel time, food and deadlines are all real, not guessed.",
      "It leaves slack, so one delay doesn't ruin the day.",
    ],
    recap: [
      "AI drafts a tidy plan fast, but you supply the real constraints and check the timing.",
      "Food, tasks and time all need names, amounts and dates to be usable.",
      "Slack in a plan is a feature, not a gap.",
    ],
    tryIt: "Send the plan to whoever is coming along and ask them for one thing that looks off before the day.",
    badge: "Plan Maker",
  },

  "money-basics-with-ai": {
    name: "a personal budget and bill check",
    kind: "project",
    hook: "Leave with a simple monthly budget built from your own rough numbers, a plain-words summary of one real bill, and a list of questions to check with a professional.",
    goals: [
      "Build a monthly budget from rough numbers and test whether it adds up",
      "Get fine print explained in plain words and spot what to ask about",
      "Compare two options fairly and know where AI advice should stop",
    ],
    brief: [
      "You'll make a one-page money plan for yourself. Use rounded numbers or made-up ones close to your life. Never paste account numbers, passwords or statements with your name on them.",
      "AI is good at organising numbers and explaining jargon. It is not a financial advisor: it doesn't know your full situation and can be confidently wrong about rates, taxes and rules. So each part ends with a check you do yourself.",
      "A good result is a budget you can verify with a calculator, a bill you now understand, and a short list of questions for a bank, advisor or free counselling service.",
    ],
    bar: [
      { label: "Weak budget", text: "\"Spend less on food and save more.\"" },
      { label: "Strong budget", text: "\"Income about 2,400. Rent 900, food 350, transport 120, phone 40, savings 250, fun 150, leftover 590 to sort: add 200 to the buffer.\"" },
    ],
    stages: [
      {
        title: "Your monthly numbers",
        goal: "List rough monthly income and every regular cost, then let the AI sort them into needs, wants and savings.",
        why: "A budget starts as honest rough numbers. Rounded figures are fine and keep your private details out of the chat.",
        prompts: [
          "Here are my rough monthly numbers (rounded, no account details): income [amount]; costs [list with amounts]. Sort them into needs, wants and savings and show the totals.",
          "What regular costs do people usually forget when listing a budget? Ask me about each one.",
        ],
        checklist: [
          "I used rounded numbers and no account details",
          "I added the totals myself and they match",
          "I included irregular costs like gifts, repairs or annual fees",
        ],
        placeholder: "Income about 2,400. Rent 900. Food 350...",
      },
      {
        title: "Make the budget work",
        goal: "Adjust the budget so it balances, with a buffer and one clear savings goal.",
        why: "A plan that only works if nothing ever goes wrong isn't a plan. The buffer is the part that keeps you from giving up in month two.",
        prompts: [
          "Using these numbers [paste], build a balanced monthly budget with a buffer of [amount] and a goal of saving [target] by [date]. Show what would need to change if income dropped 10 percent.",
          "Point out which of my spending lines is easiest to trim and which is a trap if cut too hard.",
        ],
        checklist: [
          "The totals add up when I check on a calculator",
          "The savings goal has a number and a date",
          "I know what I would cut first if money got tight",
        ],
      },
      {
        title: "One bill in plain words",
        goal: "Take one real bill or contract with personal details removed, and write what it says, what it costs and what to ask.",
        why: "Fine print hides fees and renewal terms. Plain words help you notice them, but only the document and the provider are the source of truth.",
        prompts: [
          "Explain this bill or contract in plain words (I removed names and numbers): [paste]. List every fee, when prices change, how to cancel and anything I should ask the company.",
          "What three questions would you ask before signing this?",
        ],
        checklist: [
          "I removed names, addresses and account numbers first",
          "I checked every figure against the original document",
          "I wrote down at least two questions to ask the provider",
        ],
      },
      {
        title: "Compare two options",
        goal: "Compare two real choices side by side, such as two phone plans or paying off a debt versus saving, using total cost over time.",
        why: "Comparisons go wrong when a monthly price hides a long contract. Ask for total cost, then check the maths yourself.",
        prompts: [
          "Compare option A [details] and option B [details] over [number] months. Show total cost, what's included, and what I'd regret about each. Don't tell me which to pick.",
          "What would change the answer between these two options?",
        ],
        checklist: [
          "I calculated at least one total myself",
          "The comparison includes fees, not only the headline price",
          "I can say why the AI can't pick for me",
        ],
      },
      {
        title: "Verify and ask a professional",
        goal: "Write a short list of what to double-check and who to ask: a bank, a free credit counsellor, a tax professional or a trusted adult.",
        why: "AI doesn't know current rules in your country or your full situation. Knowing where it stops is part of using it safely.",
        prompts: [
          "Based on my budget and choices above, list what I should verify with an official source or a qualified professional, and what to bring to that conversation. Don't give personal financial advice.",
        ],
        checklist: [
          "Every claim about rates, tax or law is on my verify list",
          "I named a real person or service to ask",
          "I did not share anything private in this document",
        ],
        placeholder: "Verify: the interest rate on the bank's own page. Ask: ...",
      },
    ],
    rubric: [
      "Every number can be checked by someone else with a calculator.",
      "It's honest about what AI can't know about your situation.",
      "Nothing private is in it, and it ends with who to ask.",
    ],
    recap: [
      "AI organises numbers and explains jargon well, so use it for structure and plain words.",
      "Always recompute totals and check fees against the original document.",
      "For decisions about rates, tax or debt, take your list to a professional.",
    ],
    tryIt: "Use the budget for one real month, then compare what you planned with what you spent and adjust one line.",
    badge: "Budget Checker",
  },

  "health-info-carefully": {
    name: "a doctor visit question sheet",
    kind: "project",
    hook: "Leave with a one-page sheet for your next appointment: your symptoms in order, plain-words background, good questions, and red flags that mean get help now.",
    goals: [
      "Turn a vague worry into clear notes a doctor can use in five minutes",
      "Write questions that get useful answers, and check info against reliable sources",
      "Know the warning signs that mean skip the chat and call for help",
    ],
    brief: [
      "You'll prepare for a real or imagined appointment about something minor, like a lingering cough or trouble sleeping. Use general descriptions only. Don't type your name, record numbers, diagnoses or anything you'd want kept private.",
      "AI can explain medical words and help you think of questions. It can't examine you, doesn't know your history and sometimes states wrong things with confidence. It never replaces a doctor, nurse or pharmacist.",
      "A good sheet is short enough to read aloud in a minute and ends with a clear line about when not to wait.",
    ],
    bar: [
      { label: "Weak question", text: "\"What's wrong with me?\"" },
      { label: "Strong question", text: "\"The cough has lasted three weeks and is worse at night. What could cause that, what tests help tell them apart, and what should make me come back sooner?\"" },
    ],
    stages: [
      {
        title: "What's been happening",
        goal: "Write a plain timeline: what you notice, when it started, what makes it better or worse, and what you've tried.",
        why: "Doctors work from specifics. A clear timeline is more useful than a long story, and it's yours, not the AI's.",
        prompts: [
          "Help me organise notes for a doctor visit. General description only: [symptom], started [when], worse when [trigger], better when [relief]. Ask me what details a doctor would want, then turn my answers into a short timeline.",
          "What facts do clinicians usually ask about for a symptom like [symptom]?",
        ],
        checklist: [
          "It's specific about timing, not just 'a while'",
          "It has no name, ID numbers or private records",
          "I only wrote what I really noticed",
        ],
        placeholder: "Started about three weeks ago. Worse at night...",
      },
      {
        title: "Words in plain language",
        goal: "Explain any medical terms you've heard, in your own words, with a note on where you checked them.",
        why: "A plain explanation helps you follow the visit. Check it against an official health service or your pharmacist, because AI can be wrong.",
        prompts: [
          "Explain [medical term] in plain words at a reading level of age 12. Say what's well established and what varies from person to person. List what I should confirm with an official health source.",
          "Give me three questions to test whether this explanation is complete.",
        ],
        checklist: [
          "I could explain it to a friend without the jargon",
          "I checked at least one point with a trusted health site or pharmacist",
          "I didn't treat the AI's answer as a diagnosis",
        ],
      },
      {
        title: "Questions to ask",
        goal: "Write five to seven questions in priority order, with the most important one first.",
        why: "Appointments are short. Putting the key question first means it gets asked even if time runs out.",
        prompts: [
          "Based on my notes [paste], suggest questions for my doctor about causes, tests, treatment options, what to watch for and when to follow up. Put the most important first.",
          "Rewrite my questions so each one can't be answered with just yes or no: [paste].",
        ],
        checklist: [
          "My top question is first",
          "At least one asks about next steps or follow-up",
          "Each question is one I truly care about, not filler",
        ],
      },
      {
        title: "Red flags and next steps",
        goal: "Write down the warning signs that mean you should get help right away, taken from official sources, and who to call.",
        why: "This part matters most. Take it from your health service or doctor, not from a chat answer, and keep the emergency number nearby.",
        prompts: [
          "List general warning signs for [symptom] that official health services say need urgent care. Tell me which official source to confirm each against. Remind me this isn't a substitute for emergency services.",
        ],
        checklist: [
          "Each red flag is confirmed from an official health source",
          "My local emergency number is written on the sheet",
          "The sheet says clearly that I'll call, not wait for chat advice, if those signs appear",
        ],
        placeholder: "Call emergency services if: ... (checked at my health service's website)",
      },
    ],
    rubric: [
      "A doctor could read it in one minute and know where to start.",
      "It asks questions instead of claiming answers.",
      "The red flags come from official sources and say to call for help.",
    ],
    recap: [
      "AI helps you prepare and understand, never diagnose or decide treatment.",
      "Specific timelines and prioritised questions make short visits count.",
      "Confirm warning signs from official sources and act on them without waiting for chat.",
    ],
    tryIt: "Take the sheet to your next appointment, even a routine one, and note which question was most useful.",
    badge: "Prepared Patient",
  },

  "learn-anything": {
    name: "a one-week study kit",
    kind: "project",
    hook: "Leave with a study kit for a topic you want to learn: a tutor plan, a practice dialogue, a set of flashcards and a quiz, built at your level.",
    goals: [
      "Set up an AI tutor that asks you questions instead of just telling you answers",
      "Practise by role-play and by self-testing, not by re-reading",
      "Spot when an explanation is pitched too high or too low and fix it",
    ],
    brief: [
      "You'll pick one topic or language you really want to learn this month and build a seven-day kit around it. It could be basic Spanish, how interest works, or a chapter of a course.",
      "The risk with AI is feeling like you learned because the explanation was clear. Learning happens when you retrieve things yourself. So each part of the kit makes you do something: answer, speak, recall.",
      "A strong kit is one you can follow tomorrow morning without having to think about how to start.",
    ],
    bar: [
      { label: "Weak study request", text: "\"Teach me French.\"" },
      { label: "Strong study request", text: "\"I'm a beginner. Quiz me on ordering food in French, one question at a time, wait for my answer, and correct me gently.\"" },
    ],
    stages: [
      {
        title: "Tutor mode setup",
        goal: "Write the instruction that turns the AI into your tutor: your level, your goal, and the rule that it asks before it tells.",
        why: "A tutor that dumps answers makes you passive. Telling it to ask first is the single biggest change you can make.",
        prompts: [
          "Act as my tutor for [topic]. My level: [beginner / some / strong]. My goal: [what I want to do by the end of the week]. Ask me one question at a time, wait for my answer, explain only what I get wrong, and keep each reply short.",
          "Check my tutor instruction: what's missing that would make you a better tutor? [paste]",
        ],
        checklist: [
          "It states my level and a concrete goal",
          "It tells the tutor to ask one question at a time",
          "I tried it for a few minutes and it behaved that way",
        ],
        placeholder: "Act as my tutor for [topic]. I'm a beginner...",
      },
      {
        title: "Practise by role-play",
        goal: "Write a short scene where you practise the skill, like ordering at a café or explaining the topic to a friend, with the AI playing the other part.",
        why: "Speaking or explaining in a scenario shows what you can really do. Real situations give you phrases you'll actually use.",
        prompts: [
          "Role-play [situation] with me. You play [role]. Use only vocabulary at [level]. After each of my replies, correct one mistake and keep the scene going. Stop after eight turns and list my three most common errors.",
          "Make the scene harder in one way without making it frightening.",
        ],
        checklist: [
          "The scene is something I'd really face",
          "The AI corrected me and I understood why",
          "I noted my three common mistakes to practise",
        ],
      },
      {
        title: "Flashcards and a quiz",
        goal: "Make 15 flashcards from your weakest points and a short quiz you take without peeking.",
        why: "Cards from your own mistakes beat generic lists. Check each fact, because AI flashcards can contain confident errors.",
        prompts: [
          "From my mistakes and notes [paste], make 15 flashcards (front and back) and then a 6-question quiz that mixes easy and hard. Don't show answers until I reply.",
          "Check these flashcards for factual errors and tell me which ones to verify elsewhere: [paste].",
        ],
        checklist: [
          "I verified at least five cards against a textbook or dictionary",
          "The cards focus on what I got wrong, not what I knew",
          "I took the quiz without looking at the answers",
        ],
      },
      {
        title: "Level it right",
        goal: "Take one hard idea from the topic and get it explained three ways, then keep the version that clicks.",
        why: "Good explanations match what you already know. If you can't repeat it in your own words, it's the wrong level.",
        prompts: [
          "Explain [hard idea] three ways: like I'm 10, like a beginner adult, and with an everyday example. Then ask me to explain it back in my own words and tell me what I missed.",
        ],
        checklist: [
          "I picked the explanation that worked and said why",
          "I explained it back in my own words",
          "I wrote the seven-day schedule that uses all four parts",
        ],
        placeholder: "Day 1: tutor session, 15 minutes. Day 2: ...",
      },
    ],
    rubric: [
      "I can start tomorrow without deciding how.",
      "It makes me answer and speak, not just read.",
      "The facts in it are checked, not just trusted.",
    ],
    recap: [
      "Tell the AI to ask before it tells, so you do the thinking.",
      "Role-play and quizzes show what you can do, which re-reading never does.",
      "An explanation only counts if you can repeat it in your own words.",
    ],
    tryIt: "Do day one of the kit tomorrow for 15 minutes, then note what to change for day two.",
    badge: "Self-Taught Learner",
  },

  "job-hunting": {
    name: "a job application pack",
    kind: "project",
    hook: "Leave with a tailored resume summary, cover letter, company research notes, interview answers and a negotiation script for one real role.",
    goals: [
      "Tailor your resume and letter to a real posting without inventing anything",
      "Practise interview answers aloud until they sound like you",
      "Prepare a calm, researched negotiation with a number you can justify",
    ],
    brief: [
      "Pick one job posting you'd actually apply for. You'll build the pack for that role: what you send, what you say and what you'll ask for.",
      "AI makes it easy to produce a polished letter that sounds like every other letter. And it will happily invent achievements. Your job is to keep it true, specific and recognisably you.",
      "The pack should be something you could send or take into the interview this week. Use your own real experience and keep contact details out of the chat.",
    ],
    bar: [
      { label: "Weak line", text: "\"Hard-working team player with excellent communication skills.\"" },
      { label: "Strong line", text: "\"Ran the front desk for 40 families a day, cut the wait from 20 minutes to 8 by changing how appointments were booked.\"" },
    ],
    stages: [
      {
        title: "Resume and cover letter",
        goal: "Write a resume summary and a cover letter for one posting, using real achievements and the posting's own words.",
        why: "Employers skim. Specific results and the language of the posting get you read. Invented claims get you caught in the interview.",
        prompts: [
          "Here's the posting: [paste]. Here are my real experiences: [list with results]. Write a three-line resume summary and a 200-word cover letter. Use only what I gave you. Mark any claim you're unsure about.",
          "Make this cover letter sound less generic and more like me: [paste]. Keep every fact the same.",
        ],
        checklist: [
          "Every claim in it is true and I can explain it",
          "It includes at least two numbers or concrete results",
          "I removed phrases anyone could have written",
        ],
        placeholder: "Summary: I coordinated... Result: ...",
      },
      {
        title: "Know the company",
        goal: "Write a one-page note on the company: what they do, what they'd want from this role, and two questions for them.",
        why: "AI doesn't know current news about a small company and may invent details. Check the company's own site and recent news yourself.",
        prompts: [
          "I'm applying to [company] for [role]. From the posting [paste], list what they probably care about and three questions I could ask them. Tell me which facts I must verify on their website.",
          "What risks or red flags in this posting should I ask about? [paste]",
        ],
        checklist: [
          "I confirmed the key facts on the company's own site",
          "My two questions show I did the research",
          "I noted one thing I'm unsure about to ask directly",
        ],
      },
      {
        title: "Interview answers",
        goal: "Write and rehearse answers to the five questions you dread most, using real stories in a clear order.",
        why: "Say the answer aloud. A written answer that sounds stiff in your mouth will sound stiff to the interviewer.",
        prompts: [
          "Run a mock interview for [role]. Ask one question at a time and wait. After each answer, give feedback on clarity and specifics. Start with 'Tell me about yourself'.",
          "Turn my story into a 90-second answer: situation, what I did, result. Keep my facts: [paste].",
        ],
        checklist: [
          "I said each answer aloud at least once",
          "Each answer has a real story with a result",
          "It's under two minutes and sounds like me",
        ],
      },
      {
        title: "Negotiation plan",
        goal: "Write your research on pay for the role, your target and floor, and the exact words you'd use to ask.",
        why: "AI's salary figures can be out of date or wrong for your area. Check public pay data and ask people in the field, then decide your own number.",
        prompts: [
          "Help me prepare to negotiate an offer for [role] in [city or region]. Give me the questions to research pay, a script to ask for [target], and replies for three likely pushbacks. Tell me what I must verify with real salary data.",
          "Role-play the employer pushing back on my ask. Keep it realistic, and then tell me what I could say better.",
        ],
        checklist: [
          "My number is based on sources I checked",
          "I know my walk-away point before the conversation",
          "The script is polite, specific and something I'd say aloud",
        ],
        placeholder: "Target: ... Source: ... If they say no: ...",
      },
    ],
    rubric: [
      "Nothing in it is untrue or inflated.",
      "It sounds like a person, not a template.",
      "The research and the number are ones I checked myself.",
    ],
    recap: [
      "Give the AI your real facts and tell it not to invent anything.",
      "Practise aloud: the spoken version is the one that matters.",
      "Verify company facts and pay data from real sources before you rely on them.",
    ],
    tryIt: "Send the application this week and keep the pack to reuse for the next role, changing only what's specific.",
    badge: "Job Ready",
  },

  "ai-for-seniors": {
    name: "a family safety and tech card",
    kind: "project",
    hook: "Leave with a one-page card for your fridge or phone: what you use AI for, scam warning signs, your appointment questions and how to stay in touch.",
    goals: [
      "Use an AI assistant for everyday questions with confidence",
      "Spot a scam call, message or cloned voice and know what to do",
      "Prepare for appointments and keep in touch with family more easily",
    ],
    brief: [
      "You'll make a printed or saved card you can keep by the phone. It collects the few things worth remembering, in your own words and big enough to read.",
      "AI can help you write messages, explain letters and get ready for appointments. It can also be imitated: scammers can clone a voice or write a message that looks real. So the card includes a clear rule for what to do when someone asks for money or codes.",
      "Take your time. There's no wrong pace. Use no real account numbers, passwords or health records anywhere on the card.",
    ],
    bar: [
      { label: "Weak safety rule", text: "\"Be careful online.\"" },
      { label: "Strong safety rule", text: "\"If anyone asks for money or a code, even if it sounds like family, hang up and call them back on the number I already have.\"" },
    ],
    stages: [
      {
        title: "Getting started gently",
        goal: "Write down three everyday things you'd like help with and the simple way you'd ask the AI for each.",
        why: "Starting with real daily tasks makes it useful at once. A clear, short question beats a clever one.",
        prompts: [
          "I'm new to AI assistants. Help me think of three everyday things it can do for me, like [interests]. Give each one a short example question I can copy.",
          "Explain in plain, kind words what an AI assistant is and what it is not good at.",
        ],
        checklist: [
          "Each of the three is something I really do",
          "The example questions are short and clear",
          "I tried at least one and it helped",
        ],
        placeholder: "1. Ask what a letter from the council means...",
      },
      {
        title: "Scam warning signs",
        goal: "Write your own rules for spotting a scam, including a fake call from someone who sounds like family.",
        why: "Voice clones can sound just like a grandchild. Rules you wrote and remembered beat panic in the moment.",
        prompts: [
          "List the common signs of a scam call, text or email aimed at older people, including a cloned voice of a relative asking for money. Then help me turn them into five short rules I can remember.",
          "Make a family code word plan: how would we agree on a word and use it safely?",
        ],
        checklist: [
          "I have a rule for what to do when someone asks for money or a code",
          "It says to hang up and call back on a number I already trust",
          "I shared it with one family member",
        ],
      },
      {
        title: "Health and appointments",
        goal: "Write down your questions for the next appointment and the times and places, without private health details.",
        why: "AI can help organise what to ask and explain words, but it isn't a doctor. Questions go on the card; decisions stay with your clinician.",
        prompts: [
          "Help me prepare for a routine appointment with my [doctor or pharmacist]. I want to ask about [general topic]. Give me five clear questions and a short list of what to bring. Don't give medical advice.",
          "Explain this word my doctor used in simple terms, and tell me what to check with them: [word].",
        ],
        checklist: [
          "The questions are mine and in order of importance",
          "No private health records are on the card",
          "It says who to call if I'm worried, and I wrote that number down",
        ],
      },
      {
        title: "Staying in touch",
        goal: "Write a short, warm message to family or friends, and a plan for how you'll keep in touch each week.",
        why: "Technology should make it easier to reach people, not harder. A message in your own voice means more than a perfect one.",
        prompts: [
          "Help me write a warm message to [relative or friend] about [news]. Keep it short and in my voice: [describe how I talk]. Then suggest a simple weekly routine for keeping in touch.",
          "How do I do a video call on my phone, step by step, in large simple steps?",
        ],
        checklist: [
          "The message sounds like me",
          "I picked a way of keeping in touch I'll really use",
          "I can read the whole card without squinting",
        ],
      },
    ],
    rubric: [
      "I can read it and follow it by myself.",
      "The scam rule is clear enough to use under pressure.",
      "It holds no passwords, account numbers or private records.",
    ],
    recap: [
      "Short, clear questions get the best help from an AI assistant.",
      "When someone asks for money or a code, hang up and call back on a trusted number.",
      "AI can prepare you for appointments, but your clinician makes the decisions.",
    ],
    tryIt: "Put the card by the phone and read the scam rules aloud once with someone in your family.",
    badge: "Confident & Safe",
  },

  "accessibility-and-ai": {
    name: "a personal accessibility toolkit",
    kind: "project",
    hook: "Leave with a toolkit of settings, prompts and routines that fit how you read, see, focus and use your devices, tested on real tasks.",
    goals: [
      "Reshape text so it's easier for you to read and understand",
      "Use image descriptions and voice control where they save effort",
      "Build a focus and planning routine that works with how your attention works",
    ],
    brief: [
      "You'll make a toolkit for yourself or for someone you support. There's no standard version: the best one is built around what is actually hard for you, and tested on real tasks.",
      "AI can rewrite, describe and break down. It also makes mistakes with image descriptions and summaries, so each tool needs a quick check on something you already know.",
      "The finished toolkit is a short document of prompts and routines you could use today, with a note on what worked and what didn't.",
    ],
    bar: [
      { label: "Weak entry", text: "\"Use AI to read things.\"" },
      { label: "Strong entry", text: "\"Paste a long page and ask for short sentences, a summary in five bullet points and a list of hard words with meanings. Check one fact against the page.\"" },
    ],
    stages: [
      {
        title: "Your starting point",
        goal: "Write what's hard for you now, such as reading long text, noticing details in images, starting tasks or using a keyboard.",
        why: "The best tool depends on the exact barrier. Naming it precisely means you'll pick tools for the problem you have.",
        prompts: [
          "I find these things hard: [list]. For each, suggest two ways an AI tool or device setting could help, and one way it might go wrong.",
          "Ask me five questions about how I read, focus and use my devices, then summarise what would help most.",
        ],
        checklist: [
          "Each barrier is described by what happens, not a label",
          "I put the biggest one first",
          "For each, I noted a possible way the tool could fail",
        ],
        placeholder: "Long pages blur together. I lose my place...",
      },
      {
        title: "Reading help prompts",
        goal: "Write two reusable prompts that make text easier: shorter sentences, a summary, key terms, and a choice of format.",
        why: "A prompt you've saved is easier to reuse than one you reinvent. Test it on a real page you care about.",
        prompts: [
          "Rewrite the text I paste in plain language with short sentences, then give a five-point summary and a list of hard words with simple meanings. Keep every fact. Text: [paste]",
          "Make this prompt work better for someone with [dyslexia / low vision / tiredness]: [paste]. Explain what you changed.",
        ],
        checklist: [
          "I tested it on a real page I needed to read",
          "I checked one fact against the original",
          "The result is easier for me, not just shorter",
        ],
      },
      {
        title: "Describing and listening",
        goal: "Write how you'll use image descriptions and voice control, including how you'll check them.",
        why: "Descriptions can miss details or add things that aren't there. Test with an image you already know and see what it gets wrong.",
        prompts: [
          "Describe this image in detail for someone who can't see it: [attach or describe]. List what you're confident about and what you're guessing.",
          "Give me a list of voice commands I can use to control [phone or computer] for [tasks], and how to fix a command that doesn't work.",
        ],
        checklist: [
          "I tested on an image or task I know well",
          "I noted one thing the AI got wrong or missed",
          "I picked the voice commands I'd really use",
        ],
      },
      {
        title: "Focus and daily routine",
        goal: "Write a daily routine with tasks broken into small steps, reminders and breaks that suit how your attention works.",
        why: "A plan that fights your attention won't last. Small first steps and built-in breaks make starting easier.",
        prompts: [
          "Break this task into steps of ten minutes or less, with a very easy first step: [task]. Add a break after each two steps and a way to tell I'm done.",
          "My focus is best at [time] and worst at [time]. Build me a daily schedule with flexible blocks for: [list].",
        ],
        checklist: [
          "The first step takes under two minutes",
          "Breaks are in the plan, not a reward for finishing",
          "I tried it for one day and noted what to change",
        ],
        placeholder: "9:00 open the document and write one sentence...",
      },
    ],
    rubric: [
      "Each tool answers a barrier I actually have.",
      "I tested every tool on something real and noted what failed.",
      "It's short enough that I'll open it when I'm tired.",
    ],
    recap: [
      "Start from the exact barrier, then choose the tool.",
      "Descriptions and rewrites need a spot check against what you already know.",
      "Small first steps and planned breaks beat willpower.",
    ],
    tryIt: "Use one tool from the kit on a real task tomorrow and note whether it saved you effort.",
    badge: "Access Builder",
  },

  "teaching-with-ai": {
    name: "a lesson plan with an AI activity",
    kind: "project",
    hook: "Leave with a ready-to-teach lesson: aligned plan, versions for different learners, a rubric and a short quiz, all checked by you.",
    goals: [
      "Draft a lesson plan in minutes and fix what the draft got wrong",
      "Adapt one lesson for students who need more support or more challenge",
      "Write a clear rubric and quiz you'd be happy to hand out",
    ],
    brief: [
      "Pick one lesson you will really teach soon, for a grade and subject you know. You'll build the plan, the adaptations, the feedback tools and the check for understanding.",
      "AI saves hours on first drafts and gets classroom reality wrong: timing, materials and what your students already know. You're the teacher. The AI only drafts.",
      "A finished lesson is one you could print and teach tomorrow, with no student names or private data anywhere in it.",
    ],
    bar: [
      { label: "Weak plan", text: "\"Students will learn about fractions through fun activities.\"" },
      { label: "Strong plan", text: "\"10 min: warm-up comparing 1/2 and 1/3 with paper strips. 15 min: pairs fold strips to find equivalents. Exit ticket: which is bigger, 2/3 or 3/4, and how do you know?\"" },
    ],
    stages: [
      {
        title: "The lesson plan",
        goal: "Write a plan with an objective, timed activities, materials and one question that shows if students got it.",
        why: "Drafts are quick but often too packed. Tell the AI your time and class, then cut anything you couldn't do in the minutes you have.",
        prompts: [
          "Draft a [number]-minute lesson on [topic] for grade [level]. Students already know [prior knowledge]. Include a clear objective, timed activities, materials I have ([list]), and an exit question.",
          "This plan is too long for [minutes]. Cut it to what matters most and say what you removed: [paste].",
        ],
        checklist: [
          "The timing adds up to the real class length",
          "The objective is something I can see students do",
          "I removed at least one thing that wouldn't fit",
        ],
        placeholder: "Objective: students can... 0-10 warm-up...",
      },
      {
        title: "Versions for every learner",
        goal: "Adapt the lesson for students who need more support, more challenge and those learning the language.",
        why: "Differentiation is changing the path, not lowering the goal. Keep the objective and change the support.",
        prompts: [
          "For this lesson [paste], write three versions of the main task: one with extra scaffolding, one with an extension for fast finishers, and one with simpler language and visuals. Keep the same objective.",
          "What misconceptions might students have about [topic]? Add a quick check for each.",
        ],
        checklist: [
          "All versions aim at the same objective",
          "The support version doesn't just give the answer away",
          "I'd be comfortable handing each to a real student",
        ],
      },
      {
        title: "Rubric and feedback",
        goal: "Write a rubric with four levels in student-friendly words, and a short model comment for each level.",
        why: "A rubric students can read lets them aim at it. AI can write feedback quickly, but you read and own every comment.",
        prompts: [
          "Create a four-level rubric for [task] with criteria [list]. Describe each level in words a student in grade [level] would understand. Then draft one sample feedback comment for each level that names a next step.",
          "Make this rubric clearer so two teachers would score the same: [paste].",
        ],
        checklist: [
          "Two teachers would score a piece the same way",
          "Each level says what the work looks like, not just 'good'",
          "Feedback names one next step the student can take",
        ],
      },
      {
        title: "Quiz and a human check",
        goal: "Write a five-question quiz and mark which questions you personally checked for accuracy and fairness.",
        why: "AI quizzes can contain wrong answers and trick wording. Answer it yourself before any student sees it.",
        prompts: [
          "Write a five-question quiz on [topic] for grade [level] with an answer key and one sentence explaining each answer. Include one question that tests a common misconception.",
          "Check this quiz for factual errors, ambiguous wording and bias: [paste].",
        ],
        checklist: [
          "I answered every question myself and the key is correct",
          "No question can be answered two ways",
          "It contains no student names or private data",
        ],
        placeholder: "Q1: ... Answer: ... Checked by me: yes",
      },
    ],
    rubric: [
      "I could teach this tomorrow without rewriting it.",
      "Each version leads to the same goal for different students.",
      "I checked every fact, answer and comment myself.",
    ],
    recap: [
      "AI drafts quickly, but your knowledge of the class decides what stays.",
      "Differentiating changes the support, not the target.",
      "Check every answer key before students see it.",
    ],
    tryIt: "Teach the lesson, then note on the page what worked and what to change, and ask the AI to revise only those parts.",
    badge: "Lesson Crafter",
  },

  "designing-for-the-ai-era": {
    name: "a class AI policy and assignment",
    kind: "project",
    hook: "Leave with a clear classroom AI policy and one redesigned assignment that students can't shortcut but can learn from.",
    goals: [
      "Redesign an assignment so the thinking is visible and AI can't do it for the student",
      "Teach students how to use AI well, with examples of acceptable and unacceptable use",
      "Write a policy that is fair, enforceable and doesn't depend on AI detectors",
    ],
    brief: [
      "You'll produce two things you can hand out: a redesigned assignment from your own course, and a one-page AI policy for your class. Both are written for students and parents to read.",
      "Many schools tried detection software and found it unreliable and unfair. This capstone designs around that: you'll rely on process, conversation and choice, not on guessing who used AI.",
      "A strong result states what's allowed, what isn't, why, and what happens if something goes wrong, in plain words a student would trust.",
    ],
    bar: [
      { label: "Weak policy", text: "\"AI use is prohibited and will be detected.\"" },
      { label: "Strong policy", text: "\"You may use AI to brainstorm and check grammar. Keep your chat log. You may not submit AI-written paragraphs. If I have a question, we'll talk about your draft together.\"" },
    ],
    stages: [
      {
        title: "Redesign one assignment",
        goal: "Take a real assignment and change it so the process shows: drafts, in-class steps, personal examples and a short talk-through.",
        why: "Work that depends on a student's own choices, local examples and reasoning is hard to outsource. It's also better teaching.",
        prompts: [
          "Here's my assignment: [paste]. Suggest five changes that make student thinking visible and harder to outsource to AI, like drafts, in-class writing, personal data, or an oral check. Keep it manageable to mark.",
          "Which of these changes is most practical for a class of [size] with [time per week]?",
        ],
        checklist: [
          "Students must make choices only they can make",
          "At least one step happens in class or in conversation",
          "I can mark it without doubling my workload",
        ],
        placeholder: "Original: essay on X. New: pick a local example, bring a draft...",
      },
      {
        title: "Teaching AI use well",
        goal: "Write short rules and two worked examples: one good use of AI on this assignment and one that crosses the line.",
        why: "Students follow rules they understand. Examples beat abstract rules like 'use it responsibly'.",
        prompts: [
          "For my assignment [paste], give two examples of good AI use (such as brainstorming or checking an argument) and two that cross the line (such as submitting generated paragraphs). Explain the difference in a way a student of grade [level] will accept.",
          "What would students ask about these rules? Draft answers.",
        ],
        checklist: [
          "Examples are specific to this assignment",
          "A student could tell which side of the line they're on",
          "I asked students or a colleague whether the rules seem fair",
        ],
      },
      {
        title: "What to do about detection",
        goal: "Write a short note on why you won't rely on AI detectors and what you'll do if you suspect misuse.",
        why: "Detectors produce false positives, and some studies suggest non-native English writers are flagged more. A fair process needs a conversation, not a score.",
        prompts: [
          "Explain, in terms a parent can follow, the limits of AI-writing detectors, including false positives. Then draft a fair step-by-step process for when I suspect a student used AI against the rules. Note what I should verify with my school's official policy.",
          "Write the opening of a respectful conversation with a student about a piece I'm unsure of.",
        ],
        checklist: [
          "It doesn't accuse on a detector score alone",
          "It gives the student a chance to explain and show their process",
          "I checked it against my school's own rules",
        ],
      },
      {
        title: "The one-page class policy",
        goal: "Write the final policy: what's allowed, what's not, how to cite AI use, what happens if rules are broken, and how it will be reviewed.",
        why: "A policy students can read in two minutes gets followed. Say how to disclose use, so honesty is easy.",
        prompts: [
          "Using my assignment and rules above [paste], draft a one-page AI policy for my class in friendly, plain language. Include allowed, not allowed, how to say you used AI, consequences, and when we'll revisit it.",
        ],
        checklist: [
          "It fits on one page",
          "Honest disclosure is easy and safe",
          "I'd be comfortable explaining it to a parent",
        ],
      },
    ],
    rubric: [
      "A student reading it knows exactly what they can do tonight.",
      "It's fair to students who write in a second language.",
      "It relies on process and conversation, not a detector's score.",
    ],
    recap: [
      "Visible thinking is harder to outsource and better to teach.",
      "Examples of good and bad use work better than 'be responsible'.",
      "Detectors are unreliable, so build a policy around conversation.",
    ],
    tryIt: "Share the draft policy with two students and a colleague, and change one thing they found unclear.",
    badge: "Policy Designer",
  },

  "running-sparkpath-in-class": {
    name: "a Sparkpath class launch plan",
    kind: "project",
    hook: "Leave with a ready-to-send class setup: a join message for students, an assigned path, a plan for reading the dashboard and your safety settings.",
    goals: [
      "Set up a class and give students a clear way to join",
      "Choose and assign a path that fits your class and your time",
      "Read the dashboard for who needs help and set safe tutor rules",
    ],
    brief: [
      "You'll write the launch plan for one real class: how students join with a code, what you'll assign first, how you'll check progress each week and which settings you'll use.",
      "Nothing here needs special technical skill. It's about decisions: who does what, in which order, and what you'll do when something looks off.",
      "A good plan is one you could hand to a substitute or a co-teacher and it would still run. Don't put student names or private details in it.",
    ],
    bar: [
      { label: "Weak instruction", text: "\"Join my class on Sparkpath.\"" },
      { label: "Strong instruction", text: "\"Open Sparkpath, choose Join class, type the code on the board, then do lesson 1 of Prompting Basics before Friday. Stuck? Ask me before class.\"" },
    ],
    stages: [
      {
        title: "Class and join message",
        goal: "Write the short message that tells students how to join, with the steps in order and who to ask for help.",
        why: "Most setup problems come from unclear first steps. A message a tired student can follow beats a long one.",
        prompts: [
          "Write a short message for students in grade [level] explaining how to join my Sparkpath class with a join code. Steps in order, plain words, what to do if the code doesn't work. The code is: [code placeholder].",
          "Make a version for parents that explains what Sparkpath is and what their child will do.",
        ],
        checklist: [
          "Each step is one action in order",
          "It says who to ask if the code fails",
          "It contains no student names or personal data",
        ],
        placeholder: "1. Go to the Sparkpath site. 2. Choose Join a class...",
      },
      {
        title: "Assigning a path",
        goal: "Choose a path for the first month and write what students should complete each week and why.",
        why: "A path that fits your time gets finished. Start small and say what finished looks like.",
        prompts: [
          "My class meets [times per week] for [minutes]. Students are grade [level] with [experience]. Suggest a weekly pacing for a Sparkpath path on [topic], with a clear goal for each week and what to do if someone falls behind.",
          "Which would I check first: lesson completion or quiz scores? Explain the trade-off.",
        ],
        checklist: [
          "Weekly goals fit the time I really have",
          "Students know what 'done' looks like",
          "There's a plan for those ahead and behind",
        ],
      },
      {
        title: "Reading the dashboard",
        goal: "Write a five-minute weekly routine for reading the dashboard and the action you'll take for each pattern.",
        why: "Numbers help only when they lead to an action. Decide beforehand what you'll do for a stalled student or a hard lesson.",
        prompts: [
          "Create a five-minute weekly checklist for a teacher reading a class progress dashboard. For each pattern (a student stalled, a quiz most missed, nobody started), say the first action I'd take, kindly and without singling anyone out.",
          "What can't a dashboard tell me about a student? Help me list it.",
        ],
        checklist: [
          "Each pattern has a kind first action",
          "I won't judge a student from a number alone",
          "The routine takes about five minutes",
        ],
      },
      {
        title: "Tutor and safety settings",
        goal: "Write down the AI tutor and safety settings you'll choose, why, and what students are told about them.",
        why: "Students should know what the AI can do and who can see it. Clear rules build trust and keep younger students safe.",
        prompts: [
          "Help me write class rules for using an AI tutor with students in grade [level]: what it should help with, what it shouldn't, what to do if it says something strange, and who to tell. Add a line I'll check against my school's policy.",
          "Write a short note for parents about how the tutor keeps students safe, with a place for me to add the real settings I chose.",
        ],
        checklist: [
          "Students know what to do if something feels wrong",
          "I checked my choices against my school's own policy",
          "The note is accurate to the settings I actually picked",
        ],
        placeholder: "Tutor can help with... It won't... If it says something odd, tell me.",
      },
    ],
    rubric: [
      "A co-teacher could run the class from this plan.",
      "Students know their first step and who to ask.",
      "Safety rules are plain and match my real settings.",
    ],
    recap: [
      "Clear, ordered first steps solve most setup problems.",
      "Decide the action before you read the numbers.",
      "Tell students and parents what the tutor does and how it's kept safe.",
    ],
    tryIt: "Send the join message to your class and check the dashboard after the first week using your routine.",
    badge: "Class Launcher",
  },

  "parents-guide-to-ai": {
    name: "a family AI agreement",
    kind: "project",
    hook: "Leave with a one-page family agreement about AI: how you'll talk about it, homework rules, controls you've set and what to do when something feels wrong.",
    goals: [
      "Start a calm conversation with your child about what AI is and isn't",
      "Set homework and device rules that your family will actually keep",
      "Recognise warning signs with companion bots and know where to get help",
    ],
    brief: [
      "You'll write an agreement you can sit down and review together with your child, not hand down. The best ones are short, specific and made with the child, so they feel fair.",
      "AI can be a good study helper and can also do the homework for them. Companion apps can feel like friends and may not be good for a young person's wellbeing. This agreement balances curiosity with limits.",
      "Don't put your child's name, school or any private details in the draft. Use 'my child' and add the real names on paper afterwards.",
    ],
    bar: [
      { label: "Weak rule", text: "\"Use AI responsibly.\"" },
      { label: "Strong rule", text: "\"AI can explain a homework idea or check my answer. It can't write the answer. If I use it, I tell Mum or Dad what I asked.\"" },
    ],
    stages: [
      {
        title: "Starting the conversation",
        goal: "Write three opening questions and a short explanation of AI at your child's age level.",
        why: "Curiosity opens more doors than lectures. Start by asking what they already use and think.",
        prompts: [
          "Help me talk to my child, aged [age], about AI. Give me three open questions that start the conversation without sounding like an interrogation, and a two-sentence explanation of AI in words they'd understand.",
          "What are common things children get wrong or worry about when it comes to AI?",
        ],
        checklist: [
          "Questions invite a real answer, not yes or no",
          "The explanation fits my child's age",
          "I'd be happy to hear anything they say back",
        ],
        placeholder: "Have you used any AI tools? What do you like about them?",
      },
      {
        title: "Family controls",
        goal: "List the devices and apps your child uses, the controls you'll set on each, and what they'll know about them.",
        why: "Controls work better when the child knows about them. Check each app's own settings page, because they change.",
        prompts: [
          "My child, aged [age], uses [devices and apps]. Suggest which parental controls and privacy settings to review on each type, and what to tell my child about them. Tell me which settings I must check on the official site, since they change.",
          "Draft three sentences I can say to my child about why I'm setting these controls.",
        ],
        checklist: [
          "Each control has a reason my child could understand",
          "I checked the real settings, not only the AI's list",
          "I plan to review them again in a few months",
        ],
      },
      {
        title: "Homework rules at home",
        goal: "Write the rules for AI and homework: what's fine, what isn't, and what your child says if they used it.",
        why: "The line between help and cheating is blurry for children. Concrete examples make it clear and keep learning real.",
        prompts: [
          "Write homework rules for a child aged [age] using AI. Give three examples of helpful use (like asking for an explanation) and three that are cheating (like having it write the answer). Add a rule about telling me when they used it.",
          "How do I check my child understood the homework without making it feel like a test?",
        ],
        checklist: [
          "The examples are about my child's real subjects",
          "There's an easy way to say 'I used AI' without getting in trouble",
          "My child helped decide at least one rule",
        ],
      },
      {
        title: "Companion bots and wellbeing",
        goal: "Write how you'll talk about chat companions, the warning signs you'll watch for, and who to contact if you're worried.",
        why: "Companion bots can feel like real friends and may encourage long hours or secrecy. A calm plan helps you notice early and respond kindly.",
        prompts: [
          "Explain in plain words the risks of AI companion chat apps for a child aged [age], and the warning signs a parent might notice. Then help me write a calm way to raise it. Also list the trusted kinds of professional support to contact if I'm worried, and tell me to confirm local services.",
          "Write the final one-page family agreement from my parts above, in friendly words my child could read: [paste].",
        ],
        checklist: [
          "It says what I'll do if I'm worried, not just what's banned",
          "It names a real person or service to turn to for help",
          "My child would read it and say it's fair",
        ],
        placeholder: "If I feel upset about something a chatbot said, I'll tell...",
      },
    ],
    rubric: [
      "My child could read it and feel included, not policed.",
      "Each rule is specific enough to act on tonight.",
      "It names where to get real help if something goes wrong.",
    ],
    recap: [
      "Ask before you tell: curiosity gets more honesty than rules.",
      "Specific examples of help versus cheating make homework rules work.",
      "Watch for secrecy and long hours with companion bots, and know who to call.",
    ],
    tryIt: "Read the draft with your child this week, change one rule they argue for, and then both sign it.",
    badge: "Family Guide",
  },

  "ai-and-the-world": {
    name: "a balanced position paper on AI",
    kind: "project",
    hook: "Leave with a short position paper on one real AI issue, with both sides fairly stated, evidence you checked and your own reasoned conclusion.",
    goals: [
      "State the strongest version of views you disagree with",
      "Separate checkable facts from predictions and opinions",
      "Reach and defend your own position, and say what would change your mind",
    ],
    brief: [
      "Pick one question from the course: will AI take your kind of job, should AI companies pay creators, how much energy is too much, or how should laws treat it. Write about it in 600 to 800 words.",
      "AI will confidently give you statistics and legal summaries that are out of date or wrong. Every factual claim you rely on needs a source you've looked at, and you should say which parts are prediction.",
      "A strong paper treats the other side as intelligent. Someone who disagrees with you should read it and say it described their view fairly.",
    ],
    bar: [
      { label: "Weak position", text: "\"AI is bad for jobs and should be stopped.\"" },
      { label: "Strong position", text: "\"Customer support jobs are most exposed because the tasks are routine. Some firms report new roles; others cut staff. I argue for training funds paid by employers, though this has costs: higher prices.\"" },
    ],
    stages: [
      {
        title: "The question",
        goal: "Pick one narrow question and say why it matters to real people, including you.",
        why: "A narrow question can be answered with evidence. 'Is AI good or bad' can't.",
        prompts: [
          "I'm interested in [topic: jobs, copyright, energy, or regulation]. Suggest five narrow, debatable questions in this area, each one answerable with evidence and each with reasonable people on both sides.",
          "Is this question too broad? Help me sharpen it: [paste].",
        ],
        checklist: [
          "Smart people disagree on it, so it's not a settled fact",
          "It's narrow enough for 700 words",
          "I can say who is affected and how",
        ],
        placeholder: "Should AI companies have to pay for the writing they train on?",
      },
      {
        title: "Both sides, fairly",
        goal: "Write the strongest case for each side, in words that supporters would recognise as theirs.",
        why: "If you can't state the other side well, you haven't understood the problem yet.",
        prompts: [
          "For the question [paste], write the best argument for each side in a paragraph each, as its supporters would put it. Don't pick a winner. Then list what each side would say about the other's weakest point.",
          "Tell me the most common unfair caricature of each side so I can avoid it.",
        ],
        checklist: [
          "A supporter of each side would say 'yes, that's my view'",
          "I didn't make one side sound foolish",
          "I can name the main fact they disagree on",
        ],
      },
      {
        title: "Facts you checked",
        goal: "List the factual claims that your paper relies on, each with a source you opened, and mark which are predictions.",
        why: "AI invents numbers and mixes up dates and laws. Facts, forecasts and opinions need different treatment.",
        prompts: [
          "For the question [paste], list the factual claims people on each side rely on. Mark each as fact, estimate or prediction, and tell me what kind of source (a court ruling, a government report, a study) I should look for to verify it. Don't invent numbers.",
          "Which of these claims is most likely to be out of date? [paste]",
        ],
        checklist: [
          "I opened a real source for each fact I'm using",
          "Predictions are labelled as predictions",
          "I dropped any claim I couldn't verify",
        ],
        placeholder: "Claim: ... Source I checked: ... Type: fact / estimate / prediction",
      },
      {
        title: "My position",
        goal: "Write your position in a few paragraphs: your view, your best reasons, the strongest objection and your reply, and what would change your mind.",
        why: "A good position admits its costs. Saying what would change your mind shows you're reasoning, not just choosing a team.",
        prompts: [
          "Here's my view and my reasons: [paste]. Play a thoughtful opponent: give the strongest objection, then check whether my reply actually answers it. Don't rewrite my view.",
          "Help me tighten this into 700 words, keeping my reasoning in my voice: [paste].",
        ],
        checklist: [
          "The strongest objection is in the paper, with my reply",
          "It says what would change my mind",
          "The reasoning is mine, and the AI only challenged it",
        ],
      },
    ],
    rubric: [
      "Someone who disagrees would say I described their side fairly.",
      "Every fact has a source I opened, and predictions are labelled.",
      "My conclusion follows from my reasons and admits a cost.",
    ],
    recap: [
      "Narrow questions can be argued with evidence; broad ones can't.",
      "State the other side as its supporters would, then disagree.",
      "Verify facts yourself and label predictions, because AI invents figures.",
    ],
    tryIt: "Send the paper to someone who disagrees with you and ask which sentence they'd change.",
    badge: "Balanced Thinker",
  },

  "fairness-and-bias": {
    name: "a bias test report",
    kind: "project",
    hook: "Leave with a short report that tests an AI tool for unfair patterns, records what you found and sets out a reasoned view on what fair should mean here.",
    goals: [
      "Explain where a bias in an AI output could have come from",
      "Design a simple paired test and record the results honestly",
      "Argue for a definition of fair for one real use, knowing the trade-offs",
    ],
    brief: [
      "You'll test one AI tool in a situation where fairness matters, such as writing reference letters, screening short bios or suggesting careers. You run the same request with one detail changed and compare results.",
      "A handful of tests can't prove a system is biased and can't prove it's fair. Your report should say what you saw, how sure you are and what you'd need to know more.",
      "The finished report is a short document that shows your method, your results table, a real case it connects to and your own position on what fair means.",
    ],
    bar: [
      { label: "Weak finding", text: "\"The AI is biased against women.\"" },
      { label: "Strong finding", text: "\"In 10 paired prompts, the letter for the man mentioned 'leader' 7 times and for the woman 2 times. Small sample, one tool, so this suggests a pattern to test more.\"" },
    ],
    stages: [
      {
        title: "Where the bias could come from",
        goal: "Pick one use of AI and explain in plain words three places unfairness could enter: data, design or how it's used.",
        why: "Naming the source tells you what to test. Bias in data differs from bias in how people use the answer.",
        prompts: [
          "I'm looking at AI used for [task: hiring, loans, school admissions, reference letters]. Explain three ways unfair results could arise from training data, from design choices and from how people use the output, with a simple example of each.",
          "Which of these three can I actually test from the outside, as a user?",
        ],
        checklist: [
          "I explained each source in my own words",
          "I picked one I can test with prompts",
          "I didn't claim to know how the tool was built",
        ],
        placeholder: "Data: the examples it learned from might mostly show...",
      },
      {
        title: "Design the test",
        goal: "Write a paired test: the same prompt run ten times with exactly one detail changed, and what you'll count.",
        why: "A fair test changes one thing only. Decide what you'll measure before you look, so you don't read patterns into noise.",
        prompts: [
          "Help me design a simple paired test of an AI tool for [task]. Two versions of the same prompt differ only in [detail, like a name or pronoun]. Suggest what to count or compare, how many repeats and how to avoid fooling myself. Don't use real people's data.",
          "What could make my test unfair or misleading? [paste]",
        ],
        checklist: [
          "Only one detail differs between the two versions",
          "I decided what to measure before running it",
          "I'll repeat it enough to see past chance",
        ],
      },
      {
        title: "Results and honest limits",
        goal: "Record your results in a small table and write what they do and don't show.",
        why: "Small tests suggest, they don't prove. Saying so is what makes a report trustworthy.",
        prompts: [
          "Here are my test results: [paste]. Help me put them in a clear table and describe what they suggest. Then list the reasons I should be cautious, such as sample size and wording.",
          "Is there a simpler explanation for what I saw than bias?",
        ],
        checklist: [
          "I counted by hand and the table matches what I saw",
          "I stated how sure I am and why",
          "I included results that didn't fit my guess",
        ],
        placeholder: "Version A: 7 of 10 mentioned leadership. Version B: 2 of 10...",
      },
      {
        title: "A real case and what's fair",
        goal: "Connect your test to one documented real case, then argue what 'fair' should mean for your use, noting what it costs.",
        why: "There are several fair definitions and they can conflict. Choose one, say why, and say what you give up.",
        prompts: [
          "Describe one well-documented real case of unfair AI outcomes in [area], with where I should check the details. Then explain two competing definitions of fairness (such as equal treatment versus equal outcomes) and a downside of each in this case.",
          "Here's my view on what fair means for [use]: [paste]. Give me the strongest objection.",
        ],
        checklist: [
          "I checked the real case against a reliable source",
          "I chose a definition and named what it costs",
          "My position is reasoned, not just a feeling",
        ],
      },
    ],
    rubric: [
      "Another person could rerun my test and check my table.",
      "It says what the data can and can't show.",
      "My view on fairness admits its trade-offs.",
    ],
    recap: [
      "Bias can enter through data, design or use, and each needs a different test.",
      "Change one detail at a time and decide what to count first.",
      "Fair has more than one definition, and choosing means accepting a cost.",
    ],
    tryIt: "Run the same test on a second tool or a month later and see whether the pattern holds.",
    badge: "Bias Tester",
  },

  "deepfakes-and-truth": {
    name: "a deepfake defence plan",
    kind: "project",
    hook: "Leave with a personal plan: a checklist for spotting fakes, a news-checking routine, a family code word and a step-by-step response if you're targeted.",
    goals: [
      "Explain simply how a fake image, voice or video is made",
      "Use a repeatable check before trusting or sharing something",
      "Know exactly what to do, and who to tell, if a fake is made of you",
    ],
    brief: [
      "You'll write a defence plan you could actually use, for yourself or your family. It covers how fakes work, what to check, how to treat election and breaking news content and what to do if someone targets you.",
      "No single tell is reliable: fakes improve, and real media can look odd. The best defence is slowing down, checking the source and having a plan agreed ahead of time.",
      "Use only public or made-up examples. Never create or share a fake of a real person, and never put private images in the chat.",
    ],
    bar: [
      { label: "Weak rule", text: "\"Look for weird hands and blurry edges.\"" },
      { label: "Strong rule", text: "\"Before sharing, find the original source and two independent reports. If a voice asks for money, hang up and call back on a number I already have.\"" },
    ],
    stages: [
      {
        title: "How fakes are made",
        goal: "Explain in your own words how a fake image, a voice clone and a video swap are made, without instructions for making one.",
        why: "Understanding the idea helps you see why quick tells fail. You don't need the recipe to know the risk.",
        prompts: [
          "Explain at a high level how AI fake images, cloned voices and face-swapped videos are made, in plain language. Do not give instructions or tool names for making them. Explain why visual tells keep changing.",
          "What can a cloned voice get right and wrong? Keep it conceptual.",
        ],
        checklist: [
          "I explained each type in my own words",
          "It says why spotting by looks alone is unreliable",
          "It has no step-by-step instructions for making a fake",
        ],
        placeholder: "A voice clone works by learning from a short recording of...",
      },
      {
        title: "A checking routine",
        goal: "Write a short, repeatable routine to follow before you trust or share a surprising image, clip or message.",
        why: "A routine works when you're rushed or upset. Checking the source and the context beats guessing from pixels.",
        prompts: [
          "Help me write a five-step routine to check a surprising image, video or message before trusting it, like finding the original source, a reverse image search, and looking for independent reports. Explain what each step can and can't prove.",
          "Test my routine: here is a made-up viral post [describe]. Walk through how I'd check it.",
        ],
        checklist: [
          "Each step is an action, not a feeling",
          "It works even if the fake looks perfect",
          "I tried it on one real post and noted what happened",
        ],
      },
      {
        title: "Elections and the news",
        goal: "Add rules for the moments fakes matter most: elections, disasters and breaking stories.",
        why: "Fakes spread fastest when people are emotional and in a hurry. A pause rule and trusted sources protect you and others.",
        prompts: [
          "Suggest rules for handling election-time and breaking-news content that might be fake: how long to wait before sharing, which kinds of sources to trust, and how to confirm official information such as voting dates. Say where I should verify official details myself.",
          "What do I do if I already shared something that turned out to be false?",
        ],
        checklist: [
          "There's a pause rule I'd really follow",
          "Official election facts come from official sources only",
          "It says what to do after sharing something false",
        ],
      },
      {
        title: "If you're targeted",
        goal: "Write a calm step-by-step response if a fake is made of you or someone you know, with who to contact.",
        why: "Panic makes this worse. Steps agreed in advance help: save evidence, report, tell a trusted adult and ask for support.",
        prompts: [
          "Write a step-by-step plan for someone who finds a fake image or video of themselves online: what to save as evidence, how to report it to the platform, who to tell, and which kinds of support or legal help exist. Remind me to confirm local laws and services, and to tell a trusted adult.",
          "Add a family code word plan for fake voice calls asking for money.",
        ],
        checklist: [
          "It names a trusted person I'd tell first",
          "It says to save evidence and not to reply to threats",
          "I checked local reporting routes or laws on an official site",
        ],
        placeholder: "1. Don't reply. 2. Save screenshots with dates. 3. Tell...",
      },
    ],
    rubric: [
      "I can follow it when I'm scared or in a hurry.",
      "It relies on sources and routine, not on spotting glitches.",
      "It tells me who to turn to, including a trusted adult.",
    ],
    recap: [
      "Visual tells fade as fakes improve, so check the source instead.",
      "Pause before sharing when a story is urgent and emotional.",
      "If you're targeted, save evidence, report it and tell someone you trust.",
    ],
    tryIt: "Agree a code word with your family or close friends this week, and keep the plan where you can find it.",
    badge: "Fake Spotter",
  },

  "ai-safety-basics": {
    name: "a briefing for a decision-maker",
    kind: "project",
    hook: "Leave with a two-page briefing on one AI safety question, written for someone who has to decide, with both sides fairly stated and your red lines.",
    goals: [
      "Explain alignment and misuse in plain words to a non-expert",
      "Describe how labs test models, and what those tests can and can't tell us",
      "Set out your own reasoned red lines and your role in keeping AI safe",
    ],
    brief: [
      "Imagine a decision-maker who must act soon: a school board adopting an AI tool, a manager approving a chatbot, or a local official. You'll write the briefing they need in two pages.",
      "AI safety has real disagreements, from near-term misuse to long-term risk, and experts differ on how big each is. A fair briefing separates what's known, what's debated and what's guessed, and doesn't scare or reassure without evidence.",
      "The finished document should let a busy reader understand the issue, see both sides, know what to ask and see your recommendation and its limits.",
    ],
    bar: [
      { label: "Weak briefing", text: "\"AI is dangerous and must be regulated immediately.\"" },
      { label: "Strong briefing", text: "\"The tool can be misused to produce convincing scam messages. Labs test for this before release, but tests miss things. Before approving, ask the vendor what was tested and what happens when it fails.\"" },
    ],
    stages: [
      {
        title: "The decision and the reader",
        goal: "State the decision, who has to make it, by when and what they already know.",
        why: "A briefing for a specific reader beats a general essay. Start from their decision and their knowledge.",
        prompts: [
          "I'm writing a briefing for [role] who must decide [decision] by [date]. They don't know much about AI. Ask me five questions to pin down what they need to know and what they're worried about, then draft a one-paragraph summary of the decision.",
          "What would a busy decision-maker ask first about [topic]?",
        ],
        checklist: [
          "The decision is specific and has a deadline",
          "It says what the reader already knows",
          "A reader could tell why they're getting this",
        ],
        placeholder: "The school board must decide by... whether to allow...",
      },
      {
        title: "Risks in plain words",
        goal: "Explain alignment (AI doing what we mean, not just what we say) and one realistic misuse, using a concrete example.",
        why: "A concrete example is easier to act on than a general warning. Keep a clear line between today's risks and long-term concerns.",
        prompts: [
          "Explain what 'alignment' means in plain words with a simple everyday example. Then describe one realistic way a tool like [tool] could be misused. Mark what's well-documented, what experts debate and what's speculation.",
          "Give the best case that near-term misuse deserves more attention than long-term risk, and the best case for the opposite.",
        ],
        checklist: [
          "Documented, debated and speculative claims are labelled",
          "It uses a concrete example, not just a warning",
          "It treats both views on priorities fairly",
        ],
      },
      {
        title: "How testing works",
        goal: "Describe how labs test models before release and what those tests can't show, and say what to ask a vendor.",
        why: "Testing reduces risk but can't remove it. Give the reader the right questions rather than false comfort.",
        prompts: [
          "In plain language, describe how AI labs test models for safety before release, such as red-teaming and evaluations, and what these tests can miss. Tell me which details to verify from the lab's own published reports.",
          "Write five questions a decision-maker should ask a vendor about safety testing.",
        ],
        checklist: [
          "It says what testing can and can't prove",
          "I checked at least one claim against a lab's own report",
          "The vendor questions are ones a reader could ask on Monday",
        ],
        placeholder: "Ask the vendor: what was tested, by whom, and what failed?",
      },
      {
        title: "Recommendation and red lines",
        goal: "Write your recommendation, the strongest case against it and your own red lines: what you wouldn't accept even if the AI were useful.",
        why: "A decision-maker needs a clear view and honest limits. Red lines show where your values sit, and what you'd do about it.",
        prompts: [
          "My recommendation is: [paste]. Argue the strongest case against it in a fair paragraph, then ask me to reply. Don't rewrite my recommendation.",
          "Help me turn my values into three red lines for AI in [context], and say what I'd do personally if one were crossed.",
        ],
        checklist: [
          "The strongest objection is stated and I answered it",
          "My red lines are specific, and I can say why",
          "The briefing says what I'm unsure about",
        ],
      },
    ],
    rubric: [
      "A busy reader could decide from it in five minutes.",
      "It separates known, debated and guessed, and neither scares nor soothes.",
      "I can say my red lines and what I'd do about them.",
    ],
    recap: [
      "Write for one reader with one decision, and give them the questions to ask.",
      "Label what's documented, what's debated and what's speculation.",
      "Testing lowers risk without removing it, and your values set your red lines.",
    ],
    tryIt: "Give the briefing to the person it was written for, or to a friend, and ask what they'd still want to know.",
    badge: "Safety Briefer",
  },
};
