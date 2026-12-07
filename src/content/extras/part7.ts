import type { LessonExtra } from "@/lib/types";

export const EXTRAS_7: Record<string, LessonExtra> = {
  "learn-anything/personal-tutor-mode": {
    hook: "What if a teacher never got tired, never sighed, and always asked what YOU already know first?",
    goals: [
      "Explain the difference between asking AI to tell you and asking it to teach you",
      "Write a tutor-style request that includes what you already know",
      "Choose a good follow-up when a step does not make sense",
    ],
    examples: [
      {
        type: "example",
        title: "Learning percentages",
        context: "At the kitchen table",
        setup: "Fatima is 34 and wants to understand discounts before a big shopping trip. She types: 'I can add and multiply. Teach me percentages one step at a time, and ask me a question after each step.'",
        steps: [
          "The AI starts where Fatima is: 'You said you can multiply, so let's use that. 10% means 10 out of every 100, or 0.10.'",
          "It asks a small question: 'What is 10% of 50?' Fatima answers 5.",
          "The AI says 'Right! Why? Because 50 x 0.10 = 5.' Then it moves one step forward: 20% is just two 10%s.",
          "Each step is short, and Fatima does a bit of the thinking every time. That is what makes it stick.",
        ],
        takeaway: "Telling the AI what you know, and asking for one step plus a question, makes it teach rather than lecture.",
      },
      {
        type: "example",
        title: "Stuck on a step",
        context: "Studying for a class",
        setup: "Malik is learning how a bill becomes a law. He says 'I don't get the committee part' and the AI repeats the same paragraph.",
        steps: [
          "Repeating does not help. Malik needs a different way in, not the same words again.",
          "He types: 'Try again with a school example. Pretend the bill is a new rule for the cafeteria.'",
          "The AI maps it: a student suggests the rule, a small group (the committee) decides if it is ready, and only then does the whole class vote.",
          "Then Malik says it back: 'So the committee is a filter before the big vote?' The AI confirms and fixes one detail.",
        ],
        takeaway: "When you are stuck, ask for a different example or analogy, then explain it back so the AI can check you.",
      },
      {
        type: "example",
        title: "When the tutor is wrong",
        context: "When it goes wrong",
        setup: "Bea asks her AI tutor to teach her about the planets. In step 3 it says 'Mars has three moons.' That does not match her textbook.",
        steps: [
          "Bea stops and checks. Her book says Mars has two small moons.",
          "She types: 'My textbook says two moons. Can you check that step?'",
          "The AI replies that it made a mistake and Mars has two moons, Phobos and Deimos.",
          "Bea learns a habit: a patient tutor can still be wrong, so important facts get checked against a trusted source.",
        ],
        takeaway: "AI tutors sound confident even when they slip. Spot-check against a book or teacher, especially before a test.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Omar wants to learn how to read a bus map. Which message sets up tutor mode best?",
        options: [
          "Teach me everything about reading a bus map, with all the details and examples at once.",
          "I've never read a bus map. Teach me in 3 small steps, with a question after each.",
          "I've never read a bus map. Explain the basics simply and in full, so I can learn it fast.",
        ],
        answer: 1,
        explain: "It says what he knows, asks for small steps, and asks for questions that make him think.",
      },
    ],
    recap: [
      "Tell the AI what you already know so it starts in the right place.",
      "Ask for one step at a time and a question after each step.",
      "If you are stuck, ask for a different example, not the same words.",
      "Explain it back in your own words so the AI can spot gaps.",
      "Check key facts with a book or teacher.",
    ],
    vocab: [
      { term: "Tutor mode", def: "Asking AI to teach step by step and check what you understand, instead of just giving an answer." },
      { term: "Analogy", def: "A comparison to something familiar that makes a new idea easier to grasp." },
    ],
    tryIt: "Pick one thing you have wanted to learn. Ask an AI to teach it in 3 steps with a question after each, then explain it back.",
  },

  "learn-anything/language-practice-role-play": {
    hook: "You can order dinner in a language you barely speak, with nobody waiting behind you in line.",
    goals: [
      "Set up a language role-play with a place, a role and a level",
      "Ask for gentle corrections without losing the flow of the chat",
      "Explain why you should check important phrases with a person who speaks the language",
    ],
    examples: [
      {
        type: "example",
        title: "Ordering coffee",
        context: "A beginner's first chat",
        setup: "Tessa is learning French. She types: 'Be a barista in Paris. Use very simple French and short sentences. Correct my mistakes after each reply.'",
        steps: [
          "The AI plays the barista: 'Bonjour! Que désirez-vous?' (Hello! What would you like?)",
          "Tessa answers: 'Je veux un café, s'il vous plaît.' It works, and the AI adds a gentle note: 'Nice! Also, you can say Je voudrais, which is a bit more polite.'",
          "The scene keeps going, with the AI asking about size and milk, so Tessa practises real exchanges.",
          "She asks for a short word list at the end and saves it for review.",
        ],
        takeaway: "Naming the place, the role and your level gives you realistic practice that fits you.",
      },
      {
        type: "example",
        title: "Calling the landlord",
        context: "A new neighbour in a new country",
        setup: "Kofi moved to Spain and needs to report a leaking tap. He asks the AI: 'Play my landlord. I will speak Spanish. Slow down if I make mistakes and tell me the polite way to say things.'",
        steps: [
          "Kofi practises the call twice. The first time, he stumbles on the word for 'leak'.",
          "The AI gives the word and an example sentence, then asks him to try the scene again.",
          "On the second try Kofi finishes the whole call, with only a few grammar slips.",
          "Before the real call, he asks the AI: 'What are 3 phrases I should avoid because they sound rude?'",
        ],
        takeaway: "Role-play lets you rehearse real life. Replaying a scene is how the words start to feel natural.",
      },
      {
        type: "example",
        title: "A slang surprise",
        context: "When it goes wrong",
        setup: "Mia learns Spanish and asks the AI how to say 'that's cool' to a friend from Mexico. The AI gives a phrase that her friend later says sounds old-fashioned.",
        steps: [
          "The phrase was grammatically fine but not what young friends in that place say.",
          "AI can sound unnatural with slang, local sayings and less common languages.",
          "Mia now asks her friend and her teacher about slang, and uses the AI for practising structure and vocabulary.",
          "She also asks the AI: 'Is this phrase common in Mexico, or somewhere else? How sure are you?' and treats the answer as a hint, not proof.",
        ],
        takeaway: "Use AI for practice, and check slang or anything important with a teacher or native speaker.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "AI practice, or check with a person?",
        bins: ["AI is fine for practice", "Check with a native speaker or teacher"],
        items: [
          { text: "Rehearsing how to ask for the bill", bin: 0 },
          { text: "Wording a legal letter in another language", bin: 1 },
          { text: "Practising numbers and greetings", bin: 0 },
          { text: "A tattoo or sign in another language", bin: 1 },
          { text: "Asking for a short word list after a role-play", bin: 0 },
        ],
        explain: "AI is a great practice partner. For things that are permanent, official or high-stakes, get a person to check.",
      },
    ],
    recap: [
      "Name the language, the scene, the role and your level.",
      "Ask for short replies and gentle corrections.",
      "Replay a scene to build confidence.",
      "AI can sound unnatural with slang, so check with a person.",
    ],
    vocab: [
      { term: "Role-play", def: "Practising a situation by acting it out, with the AI playing one of the people." },
      { term: "Native speaker", def: "A person who grew up speaking the language." },
    ],
    tryIt: "Choose a language and a small scene, like asking for directions. Ask an AI to play the other person, and replay it once.",
  },

  "learn-anything/flashcards-and-quizzes": {
    hook: "Rereading your notes feels like studying. The research on memory says quizzing yourself does far more. Can AI be your quiz master?",
    goals: [
      "Turn notes into flashcards with a clear prompt",
      "Ask an AI to quiz you one question at a time",
      "Check AI-made study material for mistakes before relying on it",
    ],
    examples: [
      {
        type: "example",
        title: "Biology notes into cards",
        context: "A student before a test",
        setup: "Ravi pastes his notes on the heart and types: 'Make 8 flashcards from these notes. Put the question on one line and the answer on the next. Use only my notes.'",
        steps: [
          "'Use only my notes' keeps the AI from adding facts his teacher never taught.",
          "The AI gives 8 cards. Ravi reads the front of each card and says the answer out loud before looking.",
          "He marks the cards he missed and asks: 'Quiz me again on just those 3, one at a time.'",
          "Next day he asks for the same 8 cards in a different order, because spacing practice over days helps memory.",
        ],
        takeaway: "Give the AI your own notes, ask it to stay inside them, and test yourself before you peek at answers.",
      },
      {
        type: "example",
        title: "Learning for a driver's test",
        context: "An adult learning for fun and for a goal",
        setup: "Grace is 45 and studying road signs for a driving test. She asks: 'Quiz me on road sign meanings, one at a time. Wait for my answer, say if I'm right, then ask the next one.'",
        steps: [
          "The AI asks about one sign. Grace answers 'yield'. The AI says 'Correct!' and adds one useful detail.",
          "Grace misses a warning sign. The AI explains it in plain words and says it will bring that sign back later.",
          "After 10 questions she asks for a short summary: 'Which kinds of signs did I miss most?'",
          "She uses the answer to decide what to study next, and checks the official handbook for final details.",
        ],
        takeaway: "A quiz that waits for you, then adapts to your mistakes, is much more useful than a list of questions and answers.",
      },
      {
        type: "example",
        title: "A card that is wrong",
        context: "When it goes wrong",
        setup: "Jin asks for 10 history flashcards. Card 6 says a war ended in the wrong year. Jin almost memorizes it.",
        steps: [
          "Jin notices the year does not match his textbook.",
          "He checks two cards that looked odd and finds one more mistake.",
          "He tells the AI: 'Card 6 conflicts with my textbook, which says 1815. Please recheck and fix any other dates.' The AI corrects them.",
          "From now on, Jin spot-checks every date and name against his book before memorizing.",
        ],
        takeaway: "AI-made cards can contain errors. A two-minute check against a trusted source saves you from learning something false.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which is the best way to use flashcards from an AI?",
        options: [
          "Read the question and answer together a few times, so they feel familiar",
          "Hide the answer, try to recall it, then check, and repeat across days",
          "Make 200 cards the night before and go through them all in one long session",
        ],
        answer: 1,
        explain: "Trying to recall, then checking, and spacing practice over several days is what builds memory.",
      },
      {
        type: "quiz",
        question: "You want the AI to make cards from your notes and not invent new facts. What do you add?",
        options: ["Make sure every card is accurate", "Add extra facts so the cards cover more", "Use only the notes I pasted"],
        answer: 2,
        explain: "Limiting the AI to your notes keeps cards matched to what you are actually being tested on.",
      },
    ],
    recap: [
      "Quizzing yourself beats rereading.",
      "Ask for one question at a time and for the AI to wait for your answer.",
      "Tell the AI to use only your notes when you can.",
      "Spread practice over several days, and re-quiz what you missed.",
      "Check dates, names and numbers against a trusted source.",
    ],
    vocab: [
      { term: "Retrieval practice", def: "Pulling an answer out of your memory instead of just looking at it." },
      { term: "Spacing", def: "Practising a little on different days rather than all at once." },
    ],
    tryIt: "Paste a page of your own notes into an AI and ask for 5 flashcards. Test yourself, then check each card against the page.",
  },

  "learn-anything/explanations-at-your-level": {
    hook: "The same idea can be explained to a 10-year-old, to a friend, or to an expert. Do you tell the AI which one you are?",
    goals: [
      "Tell an AI your level and what you already know",
      "Ask for an everyday example and a set length",
      "Check your understanding by explaining an idea back",
    ],
    examples: [
      {
        type: "example",
        title: "How a battery works",
        context: "At home on a weekend",
        setup: "Sam is curious how a phone battery works. He types: 'I'm a high school graduate who did not like science. Explain how a battery stores energy. Use a water tank comparison. Under 100 words.'",
        steps: [
          "'Did not like science' tells the AI to skip jargon and be gentle.",
          "The comparison gives him a picture: charging is like filling a tank, and using the phone lets the water flow out.",
          "The word limit keeps it readable in one go.",
          "Sam asks, 'Where does the comparison stop working?' and learns that real batteries involve chemistry, not just storage.",
        ],
        takeaway: "Level, comparison and length are three small ingredients that change the answer completely.",
      },
      {
        type: "example",
        title: "A work report",
        context: "At work: office team",
        setup: "Alma's manager sent a report with the word 'amortization'. Alma asks the AI: 'I manage a bakery and know basic bookkeeping. Explain amortization with a bakery example in 3 sentences.'",
        steps: [
          "Because Alma shares what she knows, the AI skips basics and builds on bookkeeping.",
          "The bakery example spreads the cost of a new oven over several years, the way the report does.",
          "Alma restates it: 'So we split the oven's price across the years we use it?' The AI says yes and adds a detail about how many years depends on the oven.",
          "She now feels ready to ask her manager one smart question instead of nodding along.",
        ],
        takeaway: "Linking a new idea to something you already do makes it stick.",
      },
      {
        type: "example",
        title: "A too-easy explanation",
        context: "When it goes wrong",
        setup: "Noor asked for a 'like I'm 5' answer about how vaccines work, and now she wants more depth for a class presentation.",
        steps: [
          "The simple version helped her get the main idea, but it left out parts she needs.",
          "She types: 'Now explain it again at college level, and list 2 things the simple version left out.'",
          "The AI adds how the immune system remembers a germ, and notes that some details were simplified.",
          "Noor checks the final facts with her textbook, since both versions came from the AI.",
        ],
        takeaway: "You can move up or down levels. Simple versions leave things out, so ask what they skipped.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which prompt will give Lee the most useful explanation of how a credit score works?",
        options: [
          "Explain credit scores in simple terms, as if I am a complete beginner, in a few paragraphs.",
          "Explain credit scores clearly and accurately, covering how they are calculated and why they matter.",
          "I'm a first-time renter. Explain credit scores with a rent example in under 100 words.",
        ],
        answer: 2,
        explain: "It names his situation, asks for an example, and sets a length.",
      },
    ],
    recap: [
      "Tell the AI what you already know and what confuses you.",
      "Ask for an everyday example and a length limit.",
      "If it is still fuzzy, ask for a different way, not the same words.",
      "Explain it back to see what is missing.",
    ],
    vocab: [
      { term: "Reading level", def: "How complex the words and sentences are in an explanation." },
      { term: "Analogy", def: "A comparison that helps you understand something new by relating it to something familiar." },
    ],
    tryIt: "Pick a word you have heard but never understood. Ask the AI to explain it at your level with one example, then say it back in your own words.",
  },

  "job-hunting/resume-and-cover-letter": {
    hook: "A hiring manager may spend only a short time on your resume. Does every line show what you actually did?",
    goals: [
      "Turn a duty into an achievement using only true facts",
      "Tailor a resume or cover letter to a job post",
      "Catch and remove anything the AI invents",
    ],
    examples: [
      {
        type: "example",
        title: "A volunteer's first resume",
        context: "A first job at a cafe",
        setup: "Jada, 17, has no job history. She tells the AI: 'I ran the snack table at our school fundraiser for 3 weekends. I counted cash and restocked. Write 2 resume bullets. Do not add numbers I did not give.'",
        steps: [
          "The AI writes: 'Managed a snack table at a school fundraiser across three weekends.' and 'Counted cash and restocked supplies during busy events.'",
          "Jada notices it did not invent a total or a percentage, because she told it not to.",
          "She adds one real fact she remembers: 'We sold out both Saturdays.' She asks the AI to work it in.",
          "Now each bullet starts with a strong verb and describes something true.",
        ],
        takeaway: "Give real details, forbid made-up numbers, and add the facts you remember yourself.",
      },
      {
        type: "example",
        title: "Tailoring to a post",
        context: "A career change to office work",
        setup: "Hector worked in a warehouse and now applies for an office coordinator job. He pastes the job post and his real tasks and types: 'Match my experience to the post. Show me where my tasks fit and where I have gaps.'",
        steps: [
          "The AI links 'tracked inventory in a spreadsheet' to the post's 'maintain records'.",
          "It points out a gap: the post asks for a scheduling tool Hector has not used.",
          "Instead of claiming the skill, Hector writes in his cover letter: 'I learn new software quickly and am ready to learn your scheduling system.'",
          "He rewrites the letter in his own voice so it does not sound like a template.",
        ],
        takeaway: "Use the AI to find real matches and gaps. Be honest about gaps rather than hiding them.",
      },
      {
        type: "example",
        title: "An invented skill",
        context: "When it goes wrong",
        setup: "Ben asks the AI to polish his resume for a bookkeeping role. The result lists 'Advanced Excel macros' which Ben never used.",
        steps: [
          "Ben spots it while reading line by line, which is the habit that matters.",
          "He deletes the claim and asks the AI: 'Use only the skills I listed. Flag anything you added.'",
          "In an interview, he would be asked to demonstrate it, so leaving it in could lose him the offer or the job later.",
          "He keeps a short list of skills he can truly demonstrate and checks the final draft against it.",
        ],
        takeaway: "Read every line the AI wrote. If you cannot back it up in an interview, take it out.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Keep it or cut it?",
        bins: ["Keep: true and mine", "Cut: invented or stretched"],
        items: [
          { text: "Answered phones at the front desk for two summers", bin: 0 },
          { text: "Led a team of 12 (you worked alone)", bin: 1 },
          { text: "Spreadsheet skills you use at work every week", bin: 0 },
          { text: "Fluent in German (you took one class)", bin: 1 },
          { text: "A clearer way to say a task you really did", bin: 0 },
        ],
        explain: "AI can improve wording, but the facts must be yours and you must be able to talk about them.",
      },
    ],
    recap: [
      "Give the AI real tasks and facts, then ask for stronger wording.",
      "Tell it not to invent numbers, jobs or skills.",
      "Ask it to match your experience to the job post and point out gaps.",
      "Read every line, and cut anything you cannot explain in an interview.",
    ],
    vocab: [
      { term: "Achievement bullet", def: "A resume line that says what you did and what happened, not just your duty." },
      { term: "Tailoring", def: "Adjusting your resume and letter to fit a specific job post." },
    ],
    tryIt: "Take one task from your past and write it as a plain sentence. Ask an AI to turn it into a bullet, then check every word is true.",
  },

  "job-hunting/mock-interviews-by-voice": {
    hook: "You would not run a race without practising. Why walk into an interview without saying your answers out loud first?",
    goals: [
      "Set up a mock interview with a role and a feedback style",
      "Use the STAR structure to organize an answer",
      "Turn AI feedback into a better second try",
    ],
    examples: [
      {
        type: "example",
        title: "A first answer, rewritten",
        context: "A front desk job",
        setup: "Rosa practises with an AI interviewer for a dental clinic job. The question is: 'Tell me about a time you handled a difficult customer.'",
        steps: [
          "Rosa rambles for a minute and never says the result. The AI feedback says: 'Good situation, but no result.'",
          "It suggests STAR: Situation (a customer waited an hour), Task (calm them), Action (offered water, checked the schedule, apologized), Result (they kept the appointment).",
          "Rosa tries again and her answer is shorter and clearer.",
          "She asks: 'Give me one thing to keep and one thing to change.' Two points are easier to remember than ten.",
        ],
        takeaway: "Ask for feedback you can use, then try the answer again. The second try is where the learning is.",
      },
      {
        type: "example",
        title: "Nerves and a voice mode",
        context: "At home before the big day",
        setup: "Yusuf gets nervous speaking. The night before his warehouse supervisor interview, he talks to an AI in voice mode.",
        steps: [
          "He asks: 'Interview me for a warehouse supervisor job. Ask one question at a time and wait for me to finish.'",
          "Hearing himself answer out loud shows him where he says 'um' and where he trails off.",
          "He asks for follow-up questions like a real interviewer: 'Why did you leave your last job?'",
          "He ends with one deep breath and one sentence he wants to say about why he wants the job.",
        ],
        takeaway: "Speaking practice builds calm. The goal is to feel familiar with the questions, not to memorize a script.",
      },
      {
        type: "example",
        title: "Feedback that is too nice",
        context: "When it goes wrong",
        setup: "Camila asks for feedback and the AI says every answer is 'excellent'. Then her real interview feels much harder.",
        steps: [
          "Praise that never changes is not useful practice.",
          "Camila asks: 'Be a tough but fair interviewer. Point out weak spots, and give each answer a score out of 5 with one reason.'",
          "The AI now says her answer about teamwork has no example. She adds one.",
          "She also practises once with a friend, because a real person reacts in ways AI does not.",
        ],
        takeaway: "Ask for honest feedback with a reason. Practise with a real person too if you can.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "In STAR, what does the 'R' part of your answer cover?",
        options: ["The responsibility you carried in that situation", "Your reflection on what you would do differently", "The result: what happened because of what you did"],
        answer: 2,
        explain: "Result is what many people forget. It shows that your action mattered.",
      },
    ],
    recap: [
      "Name the job and ask for one question at a time.",
      "Use STAR: situation, task, action, result.",
      "Ask for honest feedback with a reason, then try the answer again.",
      "Practise out loud, and with a real person if you can.",
    ],
    vocab: [
      { term: "STAR method", def: "A way to answer by telling the Situation, Task, Action and Result." },
      { term: "Mock interview", def: "A practice interview that does not count." },
    ],
    tryIt: "Pick one common question, like 'Tell me about yourself'. Answer it out loud, ask an AI for one thing to keep and one to change, and try again.",
  },

  "job-hunting/researching-companies": {
    hook: "Interviewers love the question 'Why us?'. Can you answer it with something real you learned, not something an AI guessed?",
    goals: [
      "Ask an AI to organize a job post into a brief",
      "Separate what AI can draft from what you must verify",
      "Write questions that show you did your homework",
    ],
    examples: [
      {
        type: "example",
        title: "Reading a job post",
        context: "A small business job",
        setup: "Elena pastes a job post for an office assistant at a landscaping company and asks: 'List the 5 main tasks, the skills they want, and 3 things this company probably cares about, based on this post only.'",
        steps: [
          "'Based on this post only' keeps the AI from guessing facts about the company.",
          "The AI lists tasks like scheduling and invoicing, and notes the post mentions 'reliable' three times.",
          "Elena realizes the company likely values dependability, so she plans a story about showing up on time.",
          "She ends with: 'Write 4 questions I could ask about the team and the first month.'",
        ],
        takeaway: "AI is strong at organizing text you give it. Telling it to stay inside the post keeps it honest.",
      },
      {
        type: "example",
        title: "Checking recent news",
        context: "A hospital admin role",
        setup: "Tariq has an interview at a local hospital. The AI says the hospital 'recently opened a new wing', but Tariq cannot tell if that is current.",
        steps: [
          "AI can be out of date, so he treats the claim as a lead, not a fact.",
          "He checks the hospital's website and a local news search. The new wing opened two years ago, not recently.",
          "He asks the interviewer a better question: 'How has the new wing changed the work for your team?'",
          "He notes the sources where he found facts, so he can say 'I read on your website...'",
        ],
        takeaway: "Use AI to find what to look up, then confirm it on the company's own pages and recent news.",
      },
      {
        type: "example",
        title: "The wrong company",
        context: "When it goes wrong",
        setup: "Chloe asks an AI about 'Summit Foods' and gets a confident summary. It turns out to describe a different company with a similar name.",
        steps: [
          "Chloe notices the AI's headquarters city does not match the job post.",
          "She tells the AI the city and the product line, and asks it to say what it is not sure about.",
          "She then checks the company's own site and confirms only what the site says.",
          "She leaves out anything she cannot verify, because a confident wrong fact looks worse than saying nothing.",
        ],
        takeaway: "Names can be confused. Give the AI details and confirm identity before you repeat a fact.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which is the safest use of AI when preparing for an interview?",
        options: [
          "Ask it to summarise the company's latest results and quote the numbers in the interview",
          "Ask it to turn the pasted job post into likely priorities, then verify facts yourself",
          "Ask it to predict what the interviewer personally thinks, from their public profile",
        ],
        answer: 1,
        explain: "AI is reliable for organizing what you give it. Current numbers and opinions need real sources.",
      },
    ],
    recap: [
      "Paste the job post and ask for structure, not guesses.",
      "Ask the AI what to verify and where to look.",
      "Check news, leaders and pay in current sources.",
      "Do not repeat a fact you cannot confirm.",
    ],
    vocab: [
      { term: "Primary source", def: "The original place a fact comes from, like the company's own website." },
      { term: "Verify", def: "Check that something is true using a trustworthy source." },
    ],
    tryIt: "Find a real job post. Ask an AI for its top 5 tasks and 3 questions to ask, then confirm one fact on the company's own website.",
  },

  "job-hunting/negotiation-practice": {
    hook: "Most people take the first offer because asking feels awkward. What if you could practise asking ten times first?",
    goals: [
      "Prepare a clear, polite ask with a number and a reason",
      "Practise handling pushback in a role-play",
      "Protect private details while practising",
    ],
    examples: [
      {
        type: "example",
        title: "Preparing the ask",
        context: "A first job offer",
        setup: "Imani got an offer of $19 an hour as a library assistant. She found that similar jobs nearby pay $20 to $22. She asks the AI to help her plan.",
        steps: [
          "She types: 'Help me write a polite 3-sentence ask for $21 an hour. Include thanks, my reason, and a question.'",
          "The AI drafts: thanks for the offer, 'based on what similar roles pay in this area', and 'is there flexibility?'",
          "Imani changes the words so it sounds like her and keeps her real source for the numbers.",
          "She decides in advance the lowest offer she would accept and one other thing she would like if pay is stuck.",
        ],
        takeaway: "A good ask has thanks, a number, a reason and a question. Decide your limits before the conversation.",
      },
      {
        type: "example",
        title: "Pushback practice",
        context: "A raise at work",
        setup: "Luis wants a raise after taking on extra tasks. He asks the AI to play his boss and say 'The budget is tight this year.'",
        steps: [
          "Luis answers the first time with 'Okay, I understand.' The AI points out he gave up too fast.",
          "He tries: 'I understand budgets are tight. Could we agree on a review in three months based on my new tasks?'",
          "The AI boss says that sounds possible. Luis now has a fallback request ready.",
          "He writes a list of three real things he did, so the ask is about his work and not about wanting more.",
        ],
        takeaway: "Practising the 'no' is the best part. You learn to stay calm and offer another route.",
      },
      {
        type: "example",
        title: "Oversharing the offer",
        context: "When it goes wrong",
        setup: "Neil pastes his full signed offer letter, with his name and address, into a chatbot to get help.",
        steps: [
          "The offer letter has personal and company details he did not need to share.",
          "He realizes the AI only needed the job title, general location and the pay numbers.",
          "Next time he writes: 'Marketing coordinator, mid-size city, offered $52,000, similar roles listed at $55,000 to $60,000.'",
          "He also checks his employer's rules about sharing offer details.",
        ],
        takeaway: "Share only what the practice needs. Leave out names, addresses and ID numbers.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "The AI manager says 'We can't go higher on pay.' Which reply keeps the conversation going?",
        options: [
          "Understood. In that case I will accept the offer as it is, and thank you.",
          "That is below what others in this role earn, so I need you to reconsider.",
          "Understood. Could we look at extra vacation or a salary review in six months?",
        ],
        answer: 2,
        explain: "When one thing is stuck, another part of the offer may have room.",
      },
    ],
    recap: [
      "Prepare a number, a reason and a question.",
      "Know your lowest acceptable offer and other things you value.",
      "Ask the AI to play a realistic manager and practise pushback.",
      "Keep names, addresses and ID numbers out of the chat.",
    ],
    vocab: [
      { term: "Counteroffer", def: "A reply to an offer that asks for different terms." },
      { term: "Benefits", def: "Parts of a job offer other than pay, like vacation or schedule." },
    ],
    tryIt: "Write your ask in 3 sentences. Ask an AI to play the manager and say no once, then practise a calm reply.",
  },

  "ai-for-seniors/getting-started-gently": {
    hook: "You do not need to be good with computers to ask a helpful question. Is there something you have been wondering about?",
    goals: [
      "Ask an AI a question in everyday words",
      "Ask it to slow down or use simpler steps",
      "Name what should never be typed into a chat",
    ],
    examples: [
      {
        type: "example",
        title: "A first question",
        context: "At home with tea",
        setup: "Walter, 72, wants to know how to print a photo from his phone. He types: 'How do I print a photo from my phone? Please use simple steps, one at a time.'",
        steps: [
          "The AI gives step 1: 'Open your photos and tap the picture you want.' Then it waits.",
          "Walter tries it and types 'Done. What next?'",
          "He gets stuck on step 3 and types: 'I don't see that button. Can you say it another way?'",
          "The AI describes it differently, with where the button usually is on the screen.",
        ],
        takeaway: "You can ask for one step at a time, and say when you are lost. The AI does not mind.",
      },
      {
        type: "example",
        title: "Not sure what to ask",
        context: "Learning a new hobby",
        setup: "Margaret, 68, wants to start growing tomatoes but does not know the words. She types: 'I have never grown anything. What should I ask someone at the garden shop?'",
        steps: [
          "The AI offers 5 simple questions, like which tomatoes grow well in her area.",
          "Margaret asks: 'Please explain what \"full sun\" means.' The AI says it means about six or more hours of sun a day.",
          "She writes the questions on paper to take to the garden shop.",
          "She checks the final advice with the shop staff, who know the local weather.",
        ],
        takeaway: "AI is good at helping you find the right questions. Local experts help with local facts.",
      },
      {
        type: "example",
        title: "Asked for private information",
        context: "When it goes wrong",
        setup: "While chatting, Harold sees a pop-up that says the helper needs his bank password to 'fix his account'.",
        steps: [
          "A real helper never needs your passwords, PIN or card number in a chat.",
          "Harold closes the page and does not type anything.",
          "He calls his bank using the number printed on his bank card, not a number from the pop-up.",
          "He tells his daughter so she can help him check his computer.",
        ],
        takeaway: "Never share passwords or bank details in a chat. If something feels pushy, stop and ask someone you trust.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Safe to type, or keep private?",
        bins: ["Safe to type", "Keep private"],
        items: [
          { text: "How to bake apple pie", bin: 0 },
          { text: "Your card number", bin: 1 },
          { text: "How to turn up the volume on a tablet", bin: 0 },
          { text: "Your bank PIN", bin: 1 },
          { text: "A question about a hobby", bin: 0 },
        ],
        explain: "Questions about hobbies and gadgets are fine. Numbers and passwords stay private.",
      },
    ],
    recap: [
      "Ask in everyday words, as you would ask a friend.",
      "Ask for simple steps and for the AI to slow down.",
      "Say when you are lost and ask for another way.",
      "Never type passwords, PINs or card numbers.",
    ],
    vocab: [
      { term: "AI assistant", def: "A computer helper you can ask questions in everyday words." },
      { term: "Password", def: "A secret word or number that proves it is you. Keep it private." },
    ],
    tryIt: "Ask an AI one real question today, with the words 'in simple steps'. Then tell someone you trust what you learned.",
  },

  "ai-for-seniors/scams-and-voice-clones": {
    hook: "A voice on the phone sounds exactly like someone you love and asks for money. How can you tell it is real?",
    goals: [
      "Spot the pressure tricks scammers use",
      "Use a call-back and a family code word to verify a caller",
      "Know who to tell if something goes wrong",
    ],
    examples: [
      {
        type: "example",
        title: "The code word saves the day",
        context: "At home on a phone call",
        setup: "Rita gets a call from someone who sounds like her grandson Leo. He says he is in trouble and needs money today.",
        steps: [
          "Rita asks, 'What is our family code word?' The caller says he forgot and gets upset.",
          "She says, 'I'll call you right back,' and hangs up, even though the caller pushes her to stay on the line.",
          "She calls Leo on the number saved in her phone. He answers and is fine and at school.",
          "She tells her family about the call so they can watch for the same trick.",
        ],
        takeaway: "A family code word and a call-back on a known number beat a convincing voice.",
      },
      {
        type: "example",
        title: "A message about a package",
        context: "A text message",
        setup: "George gets a text that says his package is stuck and he must click a link and pay a small fee.",
        steps: [
          "He did not order anything. He notices the message creates a small rush: 'act within 24 hours'.",
          "He does not tap the link. He looks at the real delivery company's website by typing the address himself.",
          "He finds no problem with any package.",
          "He deletes the text and tells his neighbour so they do not fall for it.",
        ],
        takeaway: "Links in surprise messages can lead to fake pages. Go to the real website yourself.",
      },
      {
        type: "example",
        title: "When money was already sent",
        context: "When it goes wrong",
        setup: "Ellen sent gift card codes to a caller who said her grandchild was in jail. She realizes later it was a scam.",
        steps: [
          "Ellen feels embarrassed, but scammers are skilled and many careful people are fooled.",
          "She calls her bank and the gift card company right away to report it.",
          "She tells a trusted family member and reports it to local authorities.",
          "She changes any passwords she shared and sets up a family code word for the future.",
        ],
        takeaway: "If you are scammed, act fast and tell someone. Being fooled is not your fault, and quick reports can help.",
      },
    ],
    practice: [
      {
        type: "chat",
        goal: "Describe a made-up call to the AI: someone who sounds like your grandson says he is in trouble and needs $800 in gift cards today, and asks you not to tell anyone. Say exactly what you would do before sending anything, and ask the AI what you might be missing.",
        check: "The message describes the scenario and the learner's own plan to verify it, such as hanging up, calling a number they already know, using a family code word, or telling another person. It asks the AI to find gaps in the plan. It uses made-up details and no real personal information.",
        placeholder: "A caller who sounds like my grandson says he is in trouble and needs gift cards today. Before I send anything, I would...",
        hint: "Think about what the scammer wants you to skip: time to think and a way to check.",
      },
      {
        type: "quiz",
        question: "A caller says it is your bank and asks you to read the code that just arrived by text. What do you do?",
        options: [
          "Read the code, since they already know your name and account",
          "Hang up and call the number on your bank card",
          "Ask for their name and department, then read the code if it sounds right",
        ],
        answer: 1,
        explain: "Banks do not ask you to read out codes. Call the number on your card to check.",
      },
    ],
    recap: [
      "Scammers use pressure: act now, keep it secret, pay in gift cards.",
      "Voices can be copied, so do not trust a voice alone.",
      "Hang up and call back on a number you already know.",
      "Use a family code word, and tell someone you trust.",
    ],
    vocab: [
      { term: "Voice clone", def: "A fake voice made by a computer to sound like a real person." },
      { term: "Code word", def: "A secret word your family agrees on to prove who is calling." },
    ],
    tryIt: "Pick a family code word with someone you love today. Choose something others could not guess from social media.",
  },

  "ai-for-seniors/health-and-appointments": {
    hook: "You have five minutes with your doctor and ten worries. What if you walked in with your questions already sorted?",
    goals: [
      "Use AI to write questions before a visit",
      "Explain what AI should not decide about your health",
      "Keep private health details out of a chat",
    ],
    examples: [
      {
        type: "example",
        title: "Questions for the doctor",
        context: "Before a checkup",
        setup: "Frank has a checkup on Monday. He types: 'I get tired in the afternoon and sleep badly. Write 4 short questions I can ask my doctor.'",
        steps: [
          "He does not include his name, birth date or insurance number.",
          "The AI offers questions like 'Could any of my medicines make me sleepy?' and 'Should I have any tests?'",
          "Frank picks the 3 that matter most and writes them in large print.",
          "At the visit he reads them out and takes notes of the doctor's answers.",
        ],
        takeaway: "AI helps you prepare. The doctor answers the medical questions.",
      },
      {
        type: "example",
        title: "A word on a letter",
        context: "After a clinic letter",
        setup: "Dolores gets a letter with the word 'benign' and does not know what it means. She types the word and asks for plain meaning.",
        steps: [
          "The AI explains that 'benign' generally means not harmful or not cancer.",
          "It also says it cannot tell her what her own result means.",
          "Dolores calls the clinic and asks the nurse to explain her letter.",
          "She feels calmer because she understood the word and knew what to ask.",
        ],
        takeaway: "AI can explain a word. For your own results, ask the clinic.",
      },
      {
        type: "example",
        title: "A tempting shortcut",
        context: "When it goes wrong",
        setup: "Arthur asks a chatbot whether he can stop one of his daily pills because he feels fine. The chatbot says it is 'often okay'.",
        steps: [
          "A chatbot does not know Arthur's history, tests or the reason he takes the pill.",
          "Stopping some medicines suddenly can be harmful.",
          "Arthur does not change anything. He asks his pharmacist and doctor instead.",
          "He writes down his question and adds it to the list for his next visit.",
        ],
        takeaway: "Never change a medicine or dose because of a chatbot. Ask your doctor or pharmacist.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which is the best use of AI before a doctor's visit?",
        options: [
          "Ask it to decide which of your medicines you can safely stop before the visit",
          "Ask it to help you list symptoms and questions in simple words, without ID numbers",
          "Send it your insurance details, so it can fill in the forms for you",
        ],
        answer: 1,
        explain: "Preparing questions is safe and helpful. Decisions and private numbers are not for a chatbot.",
      },
    ],
    recap: [
      "Use AI to prepare questions and tidy your notes.",
      "Do not change medicines because of a chatbot.",
      "Keep your name, birth date and insurance numbers out of the chat.",
      "Ask the clinic about your own results.",
    ],
    vocab: [
      { term: "Pharmacist", def: "A health professional who knows about medicines and can answer questions about them." },
      { term: "Symptom", def: "A sign that something may be wrong with your health, like pain or tiredness." },
    ],
    tryIt: "Before your next appointment, ask an AI for 3 short questions about one thing that worries you, and bring the list.",
  },

  "ai-for-seniors/staying-connected-with-family": {
    hook: "A short, warm message can brighten someone's whole day. What if you never stared at a blank screen again?",
    goals: [
      "Ask an AI for a personal message draft with real details",
      "Make a draft sound like you",
      "Share safely in family chats",
    ],
    examples: [
      {
        type: "example",
        title: "A birthday note",
        context: "A grandchild's birthday",
        setup: "June wants to write to her grandson Eli, who is turning 10 and loves trains. She types: 'Write a short warm birthday message for my grandson, who loves trains and just learned to ride a bike.'",
        steps: [
          "The AI gives a draft with a train joke and a line about the bike.",
          "June changes it to include a memory: 'I still remember our trip to the train museum.'",
          "She adds a nickname she always uses for him.",
          "She reads it aloud once. It sounds like her, so she sends it.",
        ],
        takeaway: "Use AI for a start, then add your memory and voice so the message is yours.",
      },
      {
        type: "example",
        title: "A note in another language",
        context: "A relative who speaks another language",
        setup: "Paulo wants to send a thank-you note to his niece, who speaks Portuguese. He asks the AI to translate a short English message.",
        steps: [
          "He keeps the English simple: 'Thank you for the lovely visit. We loved the soup.'",
          "The AI gives a Portuguese version and an English back-translation so he can compare.",
          "He sends the English and the translation, and asks his niece if any part sounded odd.",
          "She says it was perfect, with one friendlier word. He keeps that word for next time.",
        ],
        takeaway: "Translations can be a bit off. Sending both versions helps, and a family member can fix small things.",
      },
      {
        type: "example",
        title: "A too-public post",
        context: "When it goes wrong",
        setup: "Shirley posts in a big online group that she is traveling for two weeks and that her house will be empty.",
        steps: [
          "The group has people she does not know.",
          "A family member warns her that this could tell strangers when her home is empty.",
          "She deletes the post and shares photos after the trip instead.",
          "She asks the AI: 'Write a message for just my family about our trip, with no dates or addresses.'",
        ],
        takeaway: "Share photos and news with people you trust, and keep travel dates and addresses private.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Fine for the family chat, or keep private?",
        bins: ["Fine to share", "Keep private"],
        items: [
          { text: "Photos of the garden", bin: 0 },
          { text: "Your passwords", bin: 1 },
          { text: "A funny story about the cat", bin: 0 },
          { text: "A photo of your credit card", bin: 1 },
          { text: "Good news about a new baby in the family", bin: 0 },
        ],
        explain: "Share joy and stories. Keep passwords and card details to yourself.",
      },
    ],
    recap: [
      "Give the AI who, what occasion and one memory.",
      "Change the draft so it sounds like you.",
      "Check translations with someone who speaks the language.",
      "Keep private details out of group chats.",
    ],
    vocab: [
      { term: "Draft", def: "A first version you can change before you send it." },
      { term: "Translate", def: "Change words from one language into another." },
    ],
    tryIt: "Choose someone you want to cheer up today. Ask an AI for a short note with one memory, then change it and send it.",
  },

  "accessibility-and-ai/reading-help-and-dyslexia-tools": {
    hook: "Reading is not one-size-fits-all. What if any text could be reshaped into the version that is easiest for you?",
    goals: [
      "Ask an AI to simplify, shorten or restructure a text",
      "Choose the format that suits you, such as bullets or a glossary",
      "Check that a simplified version kept the important facts",
    ],
    examples: [
      {
        type: "example",
        title: "A long letter from the landlord",
        context: "At home with paperwork",
        setup: "Ama has dyslexia and finds long paragraphs tiring. She pastes a landlord's letter and types: 'Summarize in 4 bullet points. Put what I must do and the deadline first. Use short words.'",
        steps: [
          "The AI turns three dense paragraphs into four bullets.",
          "The first bullet says: 'Pay the repair form by the 15th.'",
          "Ama asks the AI to read the bullets aloud with her device's read-aloud feature, so she can listen and read at once.",
          "She checks the date against the original letter, since dates are easy to get wrong.",
        ],
        takeaway: "Ask for the format that works for you, and double-check dates and numbers in the original.",
      },
      {
        type: "example",
        title: "A science chapter",
        context: "At school",
        setup: "Ibrahim, 14, struggles with the long words in his science chapter. He asks: 'List the hard words in this paragraph and give a plain meaning for each. Then rewrite the paragraph with those words.'",
        steps: [
          "The AI gives a short glossary: 'photosynthesis, the way plants make food from light'.",
          "The rewritten paragraph keeps the same ideas in shorter sentences.",
          "Ibrahim reads the simple version first, then the original, so he builds up to the real words.",
          "He asks his teacher which glossary words will be on the test, because he still needs the textbook terms.",
        ],
        takeaway: "Use the simple version as a ramp to the real text, not a replacement for it.",
      },
      {
        type: "example",
        title: "A summary that lost something",
        context: "When it goes wrong",
        setup: "Carla asks an AI to shorten a medicine leaflet. The summary leaves out a warning not to drink alcohol with the medicine.",
        steps: [
          "Shortening can drop important details, especially warnings.",
          "Carla compares the summary to the original and notices the missing line.",
          "She asks: 'List every warning in the leaflet word for word, then summarize the rest.'",
          "For health or legal text, she also asks a pharmacist when something is unclear.",
        ],
        takeaway: "A shorter version is a help, not a replacement. For safety and legal text, check the original or ask a professional.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Pat finds long paragraphs hard. Which request will help most?",
        options: [
          "Rewrite this using more advanced words so I can learn them as I read.",
          "Make it longer and more detailed, so nothing is left out or unclear.",
          "Put the main point first, then 3 short bullets, and define hard words.",
        ],
        answer: 2,
        explain: "It sets a clear structure and keeps the language easy.",
      },
    ],
    recap: [
      "You can ask for bullets, short sentences, a summary first or a glossary.",
      "Use read-aloud tools if listening helps.",
      "Check dates, numbers and warnings against the original.",
      "Use simple versions as a bridge to the real text.",
    ],
    vocab: [
      { term: "Glossary", def: "A short list of hard words with plain meanings." },
      { term: "Read-aloud", def: "A feature where the device speaks the text out loud." },
    ],
    tryIt: "Take a page that is hard to read. Ask an AI for 3 bullets and a glossary, then compare with the original.",
  },

  "accessibility-and-ai/describing-images": {
    hook: "If you could not see a picture, what would you want someone to tell you about it?",
    goals: [
      "Write or request useful alt text for an image",
      "Describe a chart so its main message is clear",
      "Spot when an AI description needs a person to check it",
    ],
    examples: [
      {
        type: "example",
        title: "A photo on a club website",
        context: "A community club",
        setup: "Olu runs a gardening club's page. He asks an AI: 'Write alt text under 20 words for a photo of four volunteers planting tomatoes in a raised bed.'",
        steps: [
          "The AI writes: 'Four volunteers kneel around a wooden raised bed, planting small tomato seedlings.'",
          "Olu checks it. It says what is happening, not 'image of'.",
          "He removes a word the AI added, 'smiling', because he is not sure everyone was.",
          "He pastes it in the alt text box so screen reader users hear it.",
        ],
        takeaway: "Good alt text is short, true and says what matters. Check what the AI added.",
      },
      {
        type: "example",
        title: "A chart in a report",
        context: "At work: office team",
        setup: "Beth must share a bar chart of monthly sales with a colleague who is blind. She asks the AI to describe it, and gives it the numbers.",
        steps: [
          "She types: 'Describe this chart for someone who cannot see it. Lead with the main point, then give the values.'",
          "The AI says: 'Sales rose each month from January ($10k) to June ($18k), with the biggest jump in April.'",
          "Beth checks the numbers against her data table, because AI can misread charts.",
          "She sends the description along with the data table so her colleague can explore the details.",
        ],
        takeaway: "For charts, give the main message first, then the numbers. Offer the raw data too.",
      },
      {
        type: "example",
        title: "A description that guesses",
        context: "When it goes wrong",
        setup: "Marco uses an AI to describe a family photo. It says the person in the middle is 'sad'. In fact they were laughing.",
        steps: [
          "AI describes what it thinks it sees, and can misread emotions or details.",
          "For something personal or important, a person who was there should confirm.",
          "Marco asks the AI to stick to what is visible, like colours and objects, and flag what it is unsure of.",
          "He also asks his sister to add the story behind the photo.",
        ],
        takeaway: "Treat AI descriptions as a first draft. Do not rely on them for feelings, medical details or legal documents.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Good alt text, or not?",
        bins: ["Good alt text", "Needs work"],
        items: [
          { text: "A red kite flies above a beach with two children running below", bin: 0 },
          { text: "Image", bin: 1 },
          { text: "Bar chart: sales doubled between March and June", bin: 0 },
          { text: "A very long story about the day the photo was taken", bin: 1 },
          { text: "Photo.jpg", bin: 1 },
        ],
        explain: "Good alt text is brief, says what matters, and does not just name the file or type.",
      },
    ],
    recap: [
      "Alt text is a short description of an image for people who cannot see it.",
      "Lead with what matters, and keep it brief.",
      "For charts, give the main point and the numbers.",
      "Check AI descriptions for guesses, especially about people.",
    ],
    vocab: [
      { term: "Alt text", def: "A written description of an image that a screen reader can speak." },
      { term: "Screen reader", def: "A tool that reads what is on the screen out loud." },
    ],
    tryIt: "Pick a picture on your phone. Write one sentence of alt text yourself, then ask an AI for its version and compare.",
  },

  "accessibility-and-ai/focus-and-planning-for-adhd": {
    hook: "Some tasks feel like a wall. What if the first step was so small you could do it in under two minutes?",
    goals: [
      "Break a large task into tiny, concrete first steps",
      "Ask for a plan that fits your time and energy",
      "Trim a plan that is too long",
    ],
    examples: [
      {
        type: "example",
        title: "A messy room",
        context: "At home on a low-energy day",
        setup: "Rafael has 15 minutes and low energy. He types: 'My room is a mess. Give me the first 3 tiny steps. Each should take under 5 minutes and tell me when it is done.'",
        steps: [
          "The AI gives: 'Put all dishes in one pile by the door. Done when the desk shows.' 'Put clothes in the hamper. Done when the floor is clear.' 'Throw away trash. Done when the bag is full.'",
          "Each step is physical and has a clear finish line.",
          "Rafael does step 1 and feels momentum, so he does step 2.",
          "He stops at step 3 on purpose. Finishing something small counts.",
        ],
        takeaway: "A good step is small, physical and has a clear 'done' moment.",
      },
      {
        type: "example",
        title: "A brain dump at work",
        context: "At work: busy office",
        setup: "Sunita has a dozen things in her head: emails, a report, a call, lunch plans. She types them all in and asks: 'Sort these into today, this week, later. Give me one thing to start with.'",
        steps: [
          "The AI groups them and says the call at 2 pm is fixed, so it goes first.",
          "It suggests starting with the 5-minute email reply to build momentum.",
          "Sunita changes the order, because she knows her report needs her best energy in the morning.",
          "She keeps just the 'today' list visible and puts the rest away.",
        ],
        takeaway: "AI helps sort the mess, and you stay in charge of the final order.",
      },
      {
        type: "example",
        title: "A plan that is too much",
        context: "When it goes wrong",
        setup: "Zane asks for help with his taxes. The AI returns a 25-step plan with a perfect schedule, and Zane freezes.",
        steps: [
          "A big list can feel like another wall.",
          "Zane types: 'Too much. Give me only the first step I can do in 10 minutes.'",
          "The AI says: 'Find last year's tax folder and put it on your desk.'",
          "He does it, and asks for the next step only after finishing.",
        ],
        takeaway: "Ask for less. One step at a time is a valid way to plan.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which request will give Kai the easiest first step for writing a report?",
        options: [
          "Help me finish my report today by splitting it into a full schedule for the day.",
          "I have 20 minutes and keep putting off a report. Give me the first 3 tiny steps.",
          "Make me a detailed plan for the whole report, with every section and deadline.",
        ],
        answer: 1,
        explain: "It names the time, the task and the size of the steps.",
      },
    ],
    recap: [
      "Name one task, your time and your energy.",
      "Ask for tiny steps with a clear 'done'.",
      "Sort a brain dump into today, this week and later.",
      "If the list is too long, ask for just the first step.",
    ],
    vocab: [
      { term: "Brain dump", def: "Writing down everything on your mind, in any order, so you can sort it." },
      { term: "Task breakdown", def: "Splitting a big task into smaller steps." },
    ],
    tryIt: "Pick one task you are avoiding. Ask an AI for the first 3 tiny steps, and do only step 1.",
  },

  "accessibility-and-ai/voice-control": {
    hook: "Your hands are tired, or typing hurts. What if you could just say what you need?",
    goals: [
      "Choose between dictation, a voice assistant and voice control",
      "Proofread what voice tools type for you",
      "Protect your privacy when using voice features",
    ],
    examples: [
      {
        type: "example",
        title: "Writing an email by voice",
        context: "At home with sore wrists",
        setup: "Leila has wrist pain and uses dictation to write an email to her doctor's office.",
        steps: [
          "She turns on dictation in her device's settings and speaks slowly in full sentences.",
          "She says the punctuation, like 'period' and 'new line', or lets the tool add it.",
          "She asks her device to read the email back to her.",
          "She notices it wrote 'two' instead of 'to' and fixes it before sending.",
        ],
        takeaway: "Speak clearly, read it back, and fix errors before you send.",
      },
      {
        type: "example",
        title: "Hands-free in the kitchen",
        context: "Cooking with messy hands",
        setup: "Dev has flour on his hands and uses a voice assistant for a timer and a quick question.",
        steps: [
          "He says: 'Set a timer for 12 minutes.' The assistant confirms.",
          "He asks: 'How many tablespoons are in a quarter cup?' and hears a short answer.",
          "For a recipe he does not remember, he asks the AI in voice mode: 'Give me the steps in short sentences I can listen to.'",
          "He double-checks oven temperatures on the recipe card, because a heard number is easy to mix up.",
        ],
        takeaway: "Voice is great for quick tasks. Check numbers that matter.",
      },
      {
        type: "example",
        title: "The assistant that heard too much",
        context: "When it goes wrong",
        setup: "Wendy says her card number out loud so her assistant will 'remember' it for shopping. Later she wonders who might hear or store it.",
        steps: [
          "Voice assistants may save recordings, depending on the settings.",
          "Wendy opens the privacy settings and looks at what is saved and for how long.",
          "She deletes old recordings and turns off saving if she can.",
          "From now on, she types card numbers herself and never says passwords aloud.",
        ],
        takeaway: "Check what your voice tools store, and keep secrets out of voice commands.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which is the right tool to open an app and tap buttons without touching the screen?",
        options: ["A voice assistant that answers quick questions", "Full voice control in Accessibility settings", "Dictation, which types what you say into any text box"],
        answer: 1,
        explain: "Dictation types words and assistants answer quick requests. Voice control lets you operate the whole device by speaking.",
      },
    ],
    recap: [
      "Dictation turns speech into text. Assistants do quick tasks. Voice control operates the device.",
      "Read back what voice tools write, especially names and numbers.",
      "Check what recordings are saved and delete them if you want.",
      "Do not say passwords or card numbers aloud.",
    ],
    vocab: [
      { term: "Dictation", def: "Typing with your voice." },
      { term: "Voice control", def: "A feature that lets you operate a device by speaking." },
    ],
    tryIt: "Open Accessibility settings on your phone or computer and find the voice features. Try dictating one short message.",
  },

  "teaching-with-ai/lesson-plans-in-minutes": {
    hook: "It is Sunday night and you have no lesson for Monday. How much of the blank page can an AI take off your hands?",
    goals: [
      "Write a prompt that gives an AI enough detail to plan a useful lesson",
      "Review an AI lesson plan against your curriculum",
      "Adjust a plan to fit your own students",
    ],
    examples: [
      {
        type: "example",
        title: "A science lesson",
        context: "A Grade 6 classroom",
        setup: "Ms. Otieno types: 'Plan a 45-minute Grade 6 lesson on the states of matter. Include a 5-minute warm-up, a hands-on activity with materials from a school, and a 3-question exit ticket.'",
        steps: [
          "The AI returns a timed plan with a warm-up question, a demonstration using ice and warm water, and exit ticket questions.",
          "Ms. Otieno checks the plan against her curriculum and notices a standard she has not covered yet.",
          "She asks the AI to remove that part and add a vocabulary review instead.",
          "She decides the hands-on part will take 15 minutes, not 10, and adjusts the timing.",
        ],
        takeaway: "Give grade, topic, time and parts you want, then adapt the draft to your class.",
      },
      {
        type: "example",
        title: "A plan for a mixed-age group",
        context: "A small tutoring centre",
        setup: "Mr. Alvarez tutors four students aged 9 to 12 on fractions. He asks for a 30-minute plan with an activity for different levels.",
        steps: [
          "He tells the AI the range of ages and that two students need extra support.",
          "The AI gives a shared warm-up and then three short tasks: basic, middle and challenge.",
          "Mr. Alvarez picks which student starts where, because he knows them.",
          "He asks the AI for a 2-sentence note to share with parents about what the session covered.",
        ],
        takeaway: "AI can offer options. You decide who gets which, since you know your students.",
      },
      {
        type: "example",
        title: "An activity that does not fit",
        context: "When it goes wrong",
        setup: "Ms. Lin asks for a history lesson and the AI includes a field trip and a video she cannot access.",
        steps: [
          "The AI does not know her school's budget or technology.",
          "She tells it: 'No field trip and no video. We have paper, a whiteboard and 20 students in pairs.'",
          "The new plan uses a pair discussion and a timeline on the whiteboard.",
          "She also checks a date in the plan against her textbook before using it.",
        ],
        takeaway: "Tell the AI your real limits, and double-check facts before the lesson.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which prompt will give the most usable lesson plan?",
        options: [
          "Plan a fun, engaging Grade 5 lesson on fractions that keeps every student involved and challenged.",
          "Write a detailed lesson on adding fractions for my class, with activities and a homework sheet.",
          "Plan a 40-minute Grade 5 lesson on adding unlike fractions with a warm-up, practice and exit ticket.",
        ],
        answer: 2,
        explain: "Grade, topic, time and structure give the AI enough to work with.",
      },
    ],
    recap: [
      "Give grade, subject, time and what students should be able to do.",
      "Name the parts you want, like warm-up or exit ticket.",
      "Tell the AI your real constraints.",
      "Check content against your curriculum and adapt it.",
    ],
    vocab: [
      { term: "Exit ticket", def: "A quick question at the end of class to check what students learned." },
      { term: "Learning objective", def: "What students should be able to do by the end of a lesson." },
    ],
    tryIt: "Choose a lesson for next week. Ask an AI for a plan with time, grade and parts, then change two things to fit your class.",
  },

  "teaching-with-ai/differentiating-for-every-student": {
    hook: "One lesson, thirty different readers. How can you reach them all without writing thirty versions?",
    goals: [
      "Ask an AI for a text at several reading levels",
      "Request scaffolds and extensions for one task",
      "Describe students' needs without sharing identifying details",
    ],
    examples: [
      {
        type: "example",
        title: "Three reading levels",
        context: "A Grade 4 class",
        setup: "Mr. Chen has one article about the water cycle and students who read at different levels. He pastes it and asks for three versions.",
        steps: [
          "He types: 'Rewrite this article at an easier level, a grade level, and a harder level. Keep the same key facts and vocabulary words in bold.'",
          "The AI produces three versions with the same main ideas.",
          "Mr. Chen reads each version to make sure no facts changed.",
          "Students get the same questions, so the class can still discuss together.",
        ],
        takeaway: "Keep the key facts the same across levels so everyone works toward the same goal.",
      },
      {
        type: "example",
        title: "Scaffolds and a challenge",
        context: "A Grade 8 math class",
        setup: "Ms. Patel is teaching solving two-step equations. She asks for a worked example, a hint sheet and a challenge problem.",
        steps: [
          "She tells the AI: 'For students who struggle, give a worked example with each step labelled. For advanced students, give one problem that needs more thinking.'",
          "The AI writes a labelled example, a 3-hint ladder and a word problem.",
          "Ms. Patel solves the challenge problem herself to make sure it has one clear answer.",
          "She keeps the hints face down so students try first before looking.",
        ],
        takeaway: "Scaffolds support students without giving the answer. Always solve generated problems yourself first.",
      },
      {
        type: "example",
        title: "A name in the prompt",
        context: "When it goes wrong",
        setup: "A teacher types: 'Write support for Jordan Lee, who has a learning plan and scored 54 percent on the last test.'",
        steps: [
          "The prompt includes a full name, a learning plan and a score, which is identifying information.",
          "A public AI tool may store what is typed, depending on settings and policy.",
          "She rewrites: 'A student who struggles with multi-step word problems and benefits from visuals.'",
          "She follows her school's rules on which tools are approved.",
        ],
        takeaway: "Describe the need, not the child. Keep names, scores and plans out of public tools.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Safe to paste, or keep out?",
        bins: ["Safe to paste", "Keep out"],
        items: [
          { text: "A student who needs extra time on reading", bin: 0 },
          { text: "Maria Gomez, student ID 4471", bin: 1 },
          { text: "A passage you wrote or a public article", bin: 0 },
          { text: "A student's report card", bin: 1 },
          { text: "A general description of a group needing visuals", bin: 0 },
        ],
        explain: "General descriptions and public texts are fine. Names, IDs and records stay out.",
      },
    ],
    recap: [
      "Ask for several levels with the same key facts.",
      "Offer scaffolds like hints and extensions like challenges.",
      "Check generated content yourself before using it.",
      "Describe needs, not identities, and follow school rules.",
    ],
    vocab: [
      { term: "Scaffold", def: "A support that helps a student do a task, which can be removed as they improve." },
      { term: "Differentiation", def: "Adjusting teaching so different students can learn the same goal." },
    ],
    tryIt: "Take a short text you use. Ask an AI for an easier version and one challenge question, then check the facts match.",
  },

  "teaching-with-ai/rubrics-and-feedback": {
    hook: "Students ask 'What do you want?' all the time. A clear rubric answers before they ask. How fast can you get one?",
    goals: [
      "Write a prompt that produces a usable rubric",
      "Use AI to suggest feedback that quotes student work",
      "Keep grading decisions and student privacy with you",
    ],
    examples: [
      {
        type: "example",
        title: "A science lab report rubric",
        context: "A Grade 9 science class",
        setup: "Mr. Dube asks: 'Make a 4-level rubric for a Grade 9 lab report. Criteria: hypothesis, data table, conclusion. Student-friendly descriptions.'",
        steps: [
          "The AI returns a table with four levels for each of the three criteria.",
          "Mr. Dube trims the wording and adds what 'accurate data' means in his class.",
          "He shows the rubric to students before they start, and they use it to check their drafts.",
          "He keeps it as a template for next term.",
        ],
        takeaway: "A rubric is only as good as your criteria. Name them and the levels you want.",
      },
      {
        type: "example",
        title: "Feedback tied to the criteria",
        context: "A Grade 6 writing class",
        setup: "Ms. Reyes pastes a paragraph with no name and asks for 2 strengths and 1 next step, using her rubric and quoting the writer.",
        steps: [
          "The AI points to a clear topic sentence and one good detail, and suggests adding a closing sentence.",
          "Ms. Reyes checks the quotes are really in the paragraph.",
          "She softens one comment and adds a personal note that only she could write.",
          "She saves time on structure but keeps the final voice and the grade.",
        ],
        takeaway: "Ask for feedback anchored to criteria and to the student's own words, then make it yours.",
      },
      {
        type: "example",
        title: "A comment that did not fit",
        context: "When it goes wrong",
        setup: "An AI feedback draft says a student's argument 'lacks evidence', but the student cited two sources.",
        steps: [
          "The AI misread the paragraph.",
          "The teacher catches it because she reads the work before approving any comment.",
          "She asks the AI to point to the exact sentence for each claim, and rewrites the comment.",
          "She also checks her school's rules on pasting student work, and removes names first.",
        ],
        takeaway: "AI can suggest, but you must read the work. The grade and final comment belong to the teacher.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which rubric prompt is most likely to produce something you can use?",
        options: [
          "Make a fair, detailed rubric for Grade 7 writing that covers everything a teacher would grade.",
          "Make a rubric for persuasive writing with as many criteria as possible, so grading is thorough.",
          "A 4-level rubric for a Grade 7 persuasive paragraph: claim, evidence, reasoning, clarity.",
        ],
        answer: 2,
        explain: "It names the grade, the task, the criteria and the number of levels.",
      },
    ],
    recap: [
      "Name grade, assignment, criteria and levels.",
      "Share the rubric with students before the work.",
      "Ask for feedback that quotes the student and ties to a criterion.",
      "Read the work, decide the grade, and protect student identity.",
    ],
    vocab: [
      { term: "Rubric", def: "A chart that describes what work looks like at each level of quality." },
      { term: "Criteria", def: "The parts of a task you will judge, like claim or evidence." },
    ],
    tryIt: "Pick a short assignment. Ask an AI for a 3-criteria, 4-level rubric, then rewrite one description in your own words.",
  },

  "teaching-with-ai/quizzes-and-activities": {
    hook: "A quiz in 60 seconds sounds great, until it marks the wrong answer as right in front of the whole class. How do you stay safe?",
    goals: [
      "Write a prompt that gives a short, aligned quiz",
      "Check quiz items for one clear right answer",
      "Choose activities that match a purpose",
    ],
    examples: [
      {
        type: "example",
        title: "An exit ticket",
        context: "A Grade 7 history class",
        setup: "Mr. Silva asks: 'Make a 3-question exit ticket for Grade 7 on causes of the American Revolution. Include an answer key with a one-line reason.'",
        steps: [
          "The AI writes two multiple-choice questions and one short answer.",
          "Mr. Silva reads each item and checks that exactly one option is correct.",
          "He rewrites one choice that looked too obviously wrong.",
          "He uses the exit ticket to see who needs a review tomorrow.",
        ],
        takeaway: "Short, aligned questions with a reason in the key are easy to check.",
      },
      {
        type: "example",
        title: "Spark a discussion",
        context: "A high school English class",
        setup: "Ms. Okoro wants a warm-up about whether schools should start later. She asks for two short opposing arguments for students to critique.",
        steps: [
          "The AI writes two short arguments, one for and one against.",
          "She tells it to include one weak claim in each, without saying which.",
          "Students work in pairs to find the weak claims and explain why.",
          "She ends with a question: 'What evidence would change your mind?'",
        ],
        takeaway: "Not every activity is a quiz. AI-made arguments can be used for critique and discussion.",
      },
      {
        type: "example",
        title: "Two right answers",
        context: "When it goes wrong",
        setup: "An AI quiz asks 'Which of these is a mammal?' and lists both a whale and a bat as options.",
        steps: [
          "Both are mammals, so the question has two correct answers.",
          "The teacher solves the quiz herself before class and spots the problem.",
          "She changes the question: 'Which of these is NOT a mammal?' with a shark as the answer.",
          "She keeps a short checklist: one right answer, clear wording, matches the lesson.",
        ],
        takeaway: "A two-minute self-check prevents confusion for a whole class.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Before giving a class an AI-made quiz, what is the best habit?",
        options: [
          "Skim it quickly for typos and hand it out if it reads well",
          "Ask the AI to double-check its own answer key and trust it",
          "Take it yourself and check the key against your lesson",
        ],
        answer: 2,
        explain: "Solving it yourself finds errors early.",
      },
    ],
    recap: [
      "Give grade, topic, goal, number of questions and an answer key request.",
      "Check each item has one clear correct answer.",
      "Match activities to a purpose: check understanding or spark discussion.",
      "Solve the quiz yourself first.",
    ],
    vocab: [
      { term: "Answer key", def: "The list of correct answers, ideally with a reason." },
      { term: "Distractor", def: "A wrong option in a multiple-choice question that looks believable." },
    ],
    tryIt: "Ask an AI for a 3-question exit ticket on tomorrow's lesson, then answer it yourself and fix anything unclear.",
  },

  "designing-for-the-ai-era/assignments-ai-cant-shortcut": {
    hook: "If a chatbot can finish your assignment in ten seconds, what exactly is the assignment asking students to do?",
    goals: [
      "Spot the parts of an assignment that AI can easily shortcut",
      "Add process, personal or local elements to a task",
      "Plan a quick check of student understanding",
    ],
    examples: [
      {
        type: "example",
        title: "A history essay, redesigned",
        context: "A Grade 10 history class",
        setup: "Mr. Hassan used to assign 'Write about the causes of the Great Depression.' He rebuilds it so it values thinking.",
        steps: [
          "He keeps the topic but adds a process: a one-paragraph plan in class, a draft after a week, and a final version.",
          "He adds a local link: 'Interview an older relative or neighbour about how a hard economic time affected their family, then connect it to two causes we studied.'",
          "He adds a short talk: each student explains their thesis in two minutes.",
          "The AI can still help brainstorm, but it cannot do the interview or the talk for the student.",
        ],
        takeaway: "Process steps, personal links and a spoken check make the thinking visible.",
      },
      {
        type: "example",
        title: "A science investigation",
        context: "A middle school science fair",
        setup: "Ms. Torres wants students to do an experiment with household items, not just report facts.",
        steps: [
          "Students must collect their own data and attach photos of their setup.",
          "They keep a short log with dates and what surprised them.",
          "In class they present one graph and answer two questions from classmates.",
          "AI can help students plan or format a graph, but the data and the explanation have to be their own.",
        ],
        takeaway: "When the evidence comes from the student's own work, there is much less to shortcut.",
      },
      {
        type: "example",
        title: "A redesign that backfired",
        context: "When it goes wrong",
        setup: "Mr. Grant bans all technology and moves everything to handwritten in-class essays.",
        steps: [
          "Some students with writing difficulties or slow handwriting struggle, and anxiety goes up.",
          "Students who use AI at home still do not learn how to use it well.",
          "Mr. Grant adds options: oral explanations, typed drafts with accommodations, and a class discussion about where AI helps.",
          "He keeps a few in-class writing moments, balanced with other ways to show thinking.",
        ],
        takeaway: "Restrictions without alternatives can be unfair. Offer several ways to show learning.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Easy to shortcut, or harder to shortcut?",
        bins: ["Easy to shortcut", "Harder to shortcut"],
        items: [
          { text: "Summarize chapter 4 in 300 words", bin: 0 },
          { text: "Explain your reasoning aloud to a partner, then write what changed your mind", bin: 1 },
          { text: "Write a generic essay on a famous novel", bin: 0 },
          { text: "Apply a concept to something in your own neighbourhood and photograph it", bin: 1 },
          { text: "Submit drafts and a short reflection on what you changed", bin: 1 },
        ],
        explain: "Tasks tied to a student's process, place or voice give AI less to do on its own.",
      },
    ],
    recap: [
      "A task that needs only a generic answer is easy for AI to do.",
      "Add process steps, personal or local links, and spoken explanations.",
      "Offer more than one way to show learning.",
      "AI can still be a helper if you say how.",
    ],
    vocab: [
      { term: "Process evidence", def: "Drafts, notes and reflections that show how a student's work developed." },
      { term: "Authentic task", def: "An assignment connected to real people, places or problems." },
    ],
    tryIt: "Take one assignment you give. Add one process step and one personal or local link, and say how students may use AI.",
  },

  "designing-for-the-ai-era/teaching-students-to-use-ai-well": {
    hook: "Students will use AI whether or not we allow it. Would you rather they learn to use it badly, or well?",
    goals: [
      "Plan a short activity that teaches students to check AI claims",
      "Model your own use of AI, including mistakes",
      "Set a simple way for students to disclose AI use",
    ],
    examples: [
      {
        type: "example",
        title: "Find the error",
        context: "A Grade 8 science class",
        setup: "Ms. Bailey asks an AI for a short paragraph about volcanoes and sneaks in a wrong fact. She puts it on the board.",
        steps: [
          "Students work in pairs with their textbooks to mark every claim they can verify.",
          "They find that the paragraph says one volcano type is the most common when the textbook says otherwise.",
          "Ms. Bailey asks: 'How did you decide it was wrong?' Students name the source they used.",
          "They write a rule together: 'Check one claim against a trusted source.'",
        ],
        takeaway: "Catching errors in a safe setting builds the habit of verifying.",
      },
      {
        type: "example",
        title: "Show your prompts",
        context: "A high school English class",
        setup: "Mr. Nwosu models using AI to get feedback on his own paragraph, and thinks aloud for the class.",
        steps: [
          "He types a prompt asking for two strengths and one question about his argument.",
          "The AI suggests adding a counterexample. He explains why he disagrees with one suggestion.",
          "He shows his revision and says which parts came from him and which from the AI.",
          "Students then write a one-line disclosure: 'I used AI to ... and I changed ...'",
        ],
        takeaway: "When teachers show their prompts, choices and disagreements, students learn judgement.",
      },
      {
        type: "example",
        title: "Bias in a result",
        context: "When it goes wrong",
        setup: "A class asks an image tool for 'a scientist' and nearly all pictures show the same kind of person.",
        steps: [
          "The teacher asks: 'What do you notice? Who is missing?'",
          "Students discuss that AI learns from data, which can reflect old stereotypes.",
          "They rewrite the prompt with specifics and compare the results.",
          "They also discuss when it is fine to rely on AI and when a person must decide.",
        ],
        takeaway: "AI can repeat stereotypes. Teach students to notice who is missing and to question the output.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A student turns in work with AI help. Which policy teaches the most?",
        options: [
          "Mention AI only if the teacher asks, since the work is still the student's",
          "Add a short note on which tool you used, for what, and what you changed",
          "Add a line saying \"AI-assisted\" on the page, with no other details",
        ],
        answer: 1,
        explain: "Disclosure builds honesty and shows the student's own thinking.",
      },
    ],
    recap: [
      "Teach students to ask clear questions, check claims and notice bias.",
      "Model your own use, including disagreeing with the AI.",
      "Make disclosure simple and routine.",
      "Practice on safe examples before high-stakes work.",
    ],
    vocab: [
      { term: "AI literacy", def: "Knowing what AI can and cannot do and how to use it wisely." },
      { term: "Disclosure", def: "A short statement saying how you used AI in your work." },
    ],
    tryIt: "Plan a 10-minute 'find the error' warm-up using an AI paragraph with one hidden mistake.",
  },

  "designing-for-the-ai-era/detection-myths": {
    hook: "A tool says an essay is 92 percent AI. Does that number prove anything about the student who wrote it?",
    goals: [
      "Explain why detector scores are not proof",
      "Use process evidence and conversation instead",
      "Plan fair steps when you are unsure about authorship",
    ],
    examples: [
      {
        type: "example",
        title: "A conversation first",
        context: "A Grade 11 English class",
        setup: "Ms. Farouk gets an essay that is much stronger than a student's usual work. A detector flags it, but she does not start there.",
        steps: [
          "She asks the student: 'Walk me through how you built this argument.'",
          "The student shows notes, a draft from last week and explains the second paragraph in detail.",
          "Ms. Farouk learns the student worked with a tutor, which is allowed.",
          "She keeps the detector out of the conversation and focuses on the student's understanding.",
        ],
        takeaway: "A calm question about process tells you more than a score.",
      },
      {
        type: "example",
        title: "Version history",
        context: "A university writing course",
        setup: "Dr. Mehta asks students to write in a shared document where edits are saved over time.",
        steps: [
          "When she has a concern, she can see when and how the writing grew.",
          "A document that appears all at once is a reason to talk, not proof.",
          "She asks the student about the sources and how they chose them.",
          "She also lets students explain if they drafted elsewhere and pasted it in.",
        ],
        takeaway: "Drafts and history are evidence of process, but they should start a conversation, not end it.",
      },
      {
        type: "example",
        title: "A false alarm",
        context: "When it goes wrong",
        setup: "Lucia writes carefully in English, her second language, in a plain style. A detector marks her essay as likely AI.",
        steps: [
          "Detectors can flag writing that is plain, formal or carefully edited.",
          "The teacher asks Lucia to explain her essay aloud and to show her notes.",
          "Lucia clearly knows the material and has her outline.",
          "The teacher decides not to use detectors as proof and tells the class how process will be checked.",
        ],
        takeaway: "A detector can wrongly flag honest students. Never act on a score alone.",
      },
    ],
    practice: [
      {
        type: "makeover",
        task: "A teacher got this answer and is about to act on it. Rewrite the request so the AI helps with a fair, evidence-based conversation instead of passing a verdict.",
        weak: "Is this essay written by AI? Just tell me yes or no.",
        weakReply: "Yes. This essay shows clear signs of AI writing. I am about 90 percent confident.",
        check: "The improved prompt does not ask the AI to rule on authorship as a fact. It asks for help preparing a private, respectful conversation about the student's process, such as questions about drafts, sources and choices, and what evidence to look at (drafts, notes, version history). It acknowledges that detectors and chatbots are unreliable.",
        hint: "What would you want to know before accusing someone, and what could the student show you?",
      },
      {
        type: "quiz",
        question: "You suspect AI use but have only a detector score. What is the fairest first step?",
        options: [
          "Run the essay through two more detectors and act if they agree",
          "Talk privately about their process and look at drafts or notes",
          "Ask the chatbot whether it wrote the essay, and compare with the score",
        ],
        answer: 1,
        explain: "A conversation about process is fair and informative. Detector scores, even from several tools, and a chatbot's answer are not reliable proof.",
      },
    ],
    recap: [
      "Detector scores are guesses, not proof.",
      "They can flag honest work, including from second-language writers.",
      "Process evidence like drafts and conversation is better.",
      "Design tasks with checkpoints so you rarely need detection.",
    ],
    vocab: [
      { term: "False positive", def: "When a tool flags something as AI even though a person wrote it." },
      { term: "Process evidence", def: "Notes, drafts and conversation that show how work was made." },
    ],
    tryIt: "Write three friendly questions you could ask a student about their process, in place of 'Did you use AI?'.",
  },

  "designing-for-the-ai-era/classroom-ai-policies": {
    hook: "One class bans AI, the next requires it. How can you make your own rule so clear that students never have to guess?",
    goals: [
      "Choose a level of AI use for a specific assignment",
      "Write a disclosure instruction students can follow",
      "Explain the reason behind a rule in student-friendly words",
    ],
    examples: [
      {
        type: "example",
        title: "Per-assignment levels",
        context: "A Grade 9 class",
        setup: "Ms. Ivanova uses four levels: no AI, AI for ideas only, AI with disclosure, and AI as part of the task.",
        steps: [
          "She marks every assignment with a level at the top.",
          "A timed quiz is 'no AI'. A research project is 'AI for ideas only'.",
          "A coding project is 'AI with disclosure': students explain each AI-suggested change.",
          "Students can glance at the level and know the rule without hunting through a long document.",
        ],
        takeaway: "A simple label on each assignment removes the guessing.",
      },
      {
        type: "example",
        title: "A disclosure line",
        context: "A high school project",
        setup: "Mr. Osei wants a short way for students to show AI use.",
        steps: [
          "He gives a template: 'I used [tool] to [task]. I changed [what]. I checked [facts] using [source].'",
          "A student writes: 'I used a chatbot to suggest topic ideas. I picked one and wrote my own outline. I checked facts in two articles.'",
          "He explains why: 'Being open shows your thinking and keeps trust.'",
          "He gives a sample so nobody is unsure.",
        ],
        takeaway: "A fill-in-the-blank disclosure and an example make honesty easy.",
      },
      {
        type: "example",
        title: "A rule that was too vague",
        context: "When it goes wrong",
        setup: "A teacher's policy says 'Use AI responsibly.' Two students interpret it differently and one is accused unfairly.",
        steps: [
          "'Responsibly' means different things to different people.",
          "The teacher sits down with the class and lists examples of what is allowed and not allowed.",
          "She adds the reason: 'You need to practise the thinking yourself on this task.'",
          "She apologizes to the student and updates the policy with the examples.",
        ],
        takeaway: "Vague rules cause conflict. Specific examples and reasons prevent it.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which policy line is clearest for students?",
        options: [
          "Use AI responsibly and honestly, and think about whether each use is fair to others.",
          "For this essay AI may suggest ideas but you write every sentence. Name the tool in a note.",
          "AI is allowed when it helps you learn, but not when it replaces your own effort.",
        ],
        answer: 1,
        explain: "It says what is allowed, what is not and how to disclose.",
      },
    ],
    recap: [
      "Set a level for each assignment.",
      "Say what is allowed, what is not and why.",
      "Give a simple disclosure template and an example.",
      "Check your school's own rules too.",
    ],
    vocab: [
      { term: "Policy", def: "A written rule that explains what is allowed and what is not." },
      { term: "Disclosure", def: "A note that tells how and where AI was used." },
    ],
    tryIt: "Choose one assignment. Write one policy sentence and one disclosure line, and read them to a colleague.",
  },

  "running-sparkpath-in-class/classes-and-join-codes": {
    hook: "Your students are signed in and waiting. How do they join your class, and what do you see once they do?",
    goals: [
      "Create a class and share the 6-character join code safely",
      "Explain what a student needs to do to join",
      "Say what you can see about each student and what you cannot",
    ],
    examples: [
      {
        type: "example",
        title: "First day of class",
        context: "A Grade 6 homeroom",
        setup: "Ms. Kaur makes a class on her teacher page and gets a 6-character join code.",
        steps: [
          "She writes the code on the board and reads it out loud.",
          "Each student signs in, enters the code and types their first name.",
          "Within moments, the first names show up on her teacher page.",
          "She asks students to use just a first name or nickname, not a full name or anything else about themselves.",
        ],
        takeaway: "Students sign in, join with the code and a first name, and then appear on your page.",
      },
      {
        type: "example",
        title: "A shared tablet",
        context: "A small after-school club",
        setup: "Mr. Dube's club shares a few tablets. Children take turns signing in.",
        steps: [
          "Each child signs in on the tablet and joins using the class code.",
          "At the end of the session they sign out so the next child starts fresh.",
          "Mr. Dube checks his page to see who joined and which lessons are done.",
          "If a child joined by mistake or has left the club, he can remove that learner from the class.",
        ],
        takeaway: "On shared devices, sign out between users. Teachers can remove a learner when needed.",
      },
      {
        type: "example",
        title: "The code gets out",
        context: "When it goes wrong",
        setup: "A teacher pastes the join code into a public post, and someone she does not know joins the class.",
        steps: [
          "An unknown first name appears on her list.",
          "She removes that learner from the class.",
          "She tells students to keep the code inside the class and not to post it.",
          "In future she shares the code only in the room or in a class-only message, and removes anyone who should not be there.",
        ],
        takeaway: "Treat the join code like a key to your classroom. If it leaks, remove the unknown learner.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A student asks if they should type their full name and school when they join. What do you say?",
        options: [
          "Yes, first and last name, so I can match you to the roster",
          "Just a first name or nickname is enough",
          "Yes, add your school, so your work lands in the right class",
        ],
        answer: 1,
        explain: "Joining needs only a first name. Less personal information is safer.",
      },
    ],
    recap: [
      "Students sign in, then join with the 6-character code and a first name.",
      "You see first names, which lessons are done and a Last seen column.",
      "Share the code only with your class.",
      "You can remove a learner who should not be in your class.",
    ],
    vocab: [
      { term: "Join code", def: "A short code of 6 characters that lets a student join your class." },
      { term: "Remove a learner", def: "Taking a student off your class list from the teacher page." },
    ],
    tryIt: "Write a two-sentence message to students explaining how to join with the code and a first name.",
  },

  "running-sparkpath-in-class/assigning-paths": {
    hook: "A whole menu of lessons, and thirty students. How do you choose a path that fits your class and your calendar?",
    goals: [
      "Choose a course that matches a goal and a level",
      "Plan pacing across a few weeks",
      "Explain when assignment changes reach students",
    ],
    examples: [
      {
        type: "example",
        title: "A short path for Grade 7",
        context: "A Grade 7 homeroom",
        setup: "Mr. Alvarez wants students to learn to check AI answers within three weeks.",
        steps: [
          "He looks for a course on checking and trusting AI answers that fits the age of his students.",
          "He estimates one lesson per class period, and picks a course that fits in about three weeks.",
          "He assigns it in the Assignments tab on the teacher page.",
          "Students see the new course the next time they open the site.",
        ],
        takeaway: "Pick a course by goal and level, then fit the length to your weeks.",
      },
      {
        type: "example",
        title: "Mixed levels",
        context: "A library club",
        setup: "Ms. Cho runs a club with ages 10 to 14 and some beginners.",
        steps: [
          "She assigns a beginner course to everyone as a shared starting point.",
          "A few quick finishers get an extra course later.",
          "She checks the progress grid to see who has finished.",
          "She can add or remove courses as the term goes on.",
        ],
        takeaway: "Start everyone together, then add courses for those who are ready.",
      },
      {
        type: "example",
        title: "Too much, too fast",
        context: "When it goes wrong",
        setup: "A teacher assigns five courses in the first week. Nobody finishes anything.",
        steps: [
          "The progress grid shows many empty cells.",
          "She realizes students felt overwhelmed.",
          "She removes four courses so only one is active.",
          "Students see the change next time they open the site, and she adds the next course after the first is done.",
        ],
        takeaway: "Start small. One clear course at a time is easier to finish.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You change an assignment on your teacher page. When do students see the change?",
        options: [
          "Never, they must re-join",
          "The next time they open the site",
          "Only after you print a new code",
        ],
        answer: 1,
        explain: "Assignment changes reach students next time they open the site.",
      },
    ],
    recap: [
      "Match a course to your goal and your students' level.",
      "Plan roughly one lesson per class period.",
      "Assign or unassign in the Assignments tab.",
      "Changes reach students the next time they open the site.",
    ],
    vocab: [
      { term: "Course", def: "A set of lessons on one theme." },
      { term: "Pacing", def: "How many lessons you plan per week." },
    ],
    tryIt: "Write down your goal, your students' ages and the number of weeks. Pick one course to assign first.",
  },

  "running-sparkpath-in-class/reading-the-dashboard": {
    hook: "Thirty rows, a dozen columns. Can you tell in ten seconds who needs help and what needs changing?",
    goals: [
      "Read the progress grid by rows and columns",
      "Tell the difference between a student issue and a lesson issue",
      "Use the Last seen column to plan check-ins",
    ],
    examples: [
      {
        type: "example",
        title: "One empty column",
        context: "A Grade 5 class",
        setup: "Ms. Reyes sees most students finished L1 and L2, but almost nobody finished L3.",
        steps: [
          "A whole column of empty cells points to the lesson, not the students.",
          "She tries L3 herself and finds it has a longer activity.",
          "She plans ten minutes to walk through it together next class.",
          "A week later the column fills up.",
        ],
        takeaway: "Columns show lesson trouble. Rows show student trouble.",
      },
      {
        type: "example",
        title: "Last seen",
        context: "A morning check-in",
        setup: "Mr. Dube scans the Last seen column before class.",
        steps: [
          "He sees one learner has not appeared for two weeks.",
          "He does not assume anything. He asks quietly if they need help signing in.",
          "The student says the tablet at home was broken, so Mr. Dube offers class time.",
          "He sees only first names and which lessons are done, so he uses conversation for the rest.",
        ],
        takeaway: "Use the grid to start a kind conversation, not to judge.",
      },
      {
        type: "example",
        title: "A late arrival",
        context: "When it goes wrong",
        setup: "A teacher panics because a student's finished lesson is not showing yet.",
        steps: [
          "Progress arrives a few seconds after a lesson is finished, so a short delay is normal.",
          "She waits and refreshes her page.",
          "The cell fills in. The student had just finished.",
          "If it still does not show, she checks that the student signed in and joined with the class code.",
        ],
        takeaway: "Give it a few seconds. If it does not appear, check sign-in and class membership.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Student issue, or class issue?",
        bins: ["Check in with one student", "Adjust for the whole class"],
        items: [
          { text: "One learner has not started", bin: 0 },
          { text: "Every row stops at L4", bin: 1 },
          { text: "One learner was last seen three weeks ago", bin: 0 },
          { text: "Nobody has started the newest course", bin: 1 },
          { text: "One learner finished far ahead of the rest", bin: 0 },
        ],
        explain: "A single row is about a person. A whole column or course is about the plan.",
      },
    ],
    recap: [
      "Each row is a learner and each column is a lesson.",
      "A filled cell means the lesson is done.",
      "Last seen helps you decide who to check in with.",
      "You see first names and which lessons are done, nothing more.",
    ],
    vocab: [
      { term: "Progress grid", def: "A table showing which lessons each learner has completed." },
      { term: "Last seen", def: "A column showing when a learner's progress last arrived." },
    ],
    tryIt: "Open your teacher page and find one column and one row that tell you something. Plan one action for each.",
  },

  "running-sparkpath-in-class/tutor-and-safety-settings": {
    hook: "Kids are chatting with an AI buddy on a shared Chromebook. What protects them, and what can you switch on or off?",
    goals: [
      "Describe the built-in protections for kids' chat",
      "Choose which parent and teacher controls fit your class",
      "Explain why settings must be set on each shared device",
    ],
    examples: [
      {
        type: "example",
        title: "School has not approved chat yet",
        context: "A Grade 2 classroom",
        setup: "Ms. Lopez's school has not approved live AI chat. She wants lessons to still work.",
        steps: [
          "She opens the settings page on the class device and turns off live AI chat.",
          "Chat steps are skipped, but the other parts of the lessons still work.",
          "She sets a PIN so students cannot change the settings.",
          "She does the same on each shared device, since settings are saved in that browser.",
        ],
        takeaway: "You can switch off chat or pictures and lock the choice with a PIN, on each device.",
      },
      {
        type: "example",
        title: "Limiting time",
        context: "A computer lab period",
        setup: "Mr. Tran has 40 minutes and wants sessions to stay short.",
        steps: [
          "He sets a daily time limit on the lab computers.",
          "He chooses the age band that matches his class, so the home page shows the right map.",
          "Students can still use lessons, but sessions end at the limit.",
          "He reviews the settings at the start of each term.",
        ],
        takeaway: "A daily limit and an age band keep sessions focused and age-appropriate.",
      },
      {
        type: "example",
        title: "A setting that did not stick",
        context: "When it goes wrong",
        setup: "A teacher turns off pictures on her laptop, but students on the library tablets still see picture steps.",
        steps: [
          "Settings are saved in the browser of each device.",
          "The tablets were not changed, so they still use the old settings.",
          "She sets the options and PIN on each tablet.",
          "She makes a short checklist for new devices.",
        ],
        takeaway: "Set controls on every shared device. A PIN protects the settings, not the lessons.",
      },
    ],
    practice: [
      {
        type: "chat",
        goal: "Describe a class you teach or might teach (age, devices, how chat would be used) and say which tutor and safety controls you would switch on or off and why. Then ask the AI to challenge your choices and point out risks you missed.",
        check: "The message gives a concrete class context, makes specific on or off choices with a reason for each, and asks the AI to push back or find risks. It shows judgement about age, supervision and trust rather than just asking the AI to decide.",
        placeholder: "I teach 9-year-olds on shared Chromebooks. For homework time I would turn on... and leave off... because...",
        hint: "A setting is only a good choice for a reason you can say out loud.",
      },
      {
        type: "quiz",
        question: "Before anything is sent to the AI in kids' chat, what happens to names, emails, phone numbers and addresses?",
        options: [
          "They are saved to the teacher page",
          "They are removed",
          "They are shown to the whole class",
        ],
        answer: 1,
        explain: "Those details are removed before anything is sent to the AI, and the chat buddy follows strict rules.",
      },
    ],
    recap: [
      "Kids' chat has strict rules, and personal details are removed before sending.",
      "You can switch off chat or the Picture Maker.",
      "You can set a daily time limit, an age band and a PIN.",
      "Settings follow the signed-in account, so a shared device uses the settings of whoever is signed in.",
    ],
    vocab: [
      { term: "PIN", def: "A short secret number that locks settings so students cannot change them." },
      { term: "Age band", def: "A group of ages that decides which lesson map the home page shows." },
    ],
    tryIt: "List the shared devices in your class. Plan which settings you will set and who will set the PIN on each.",
  },

  "parents-guide-to-ai/talking-to-kids-about-ai": {
    hook: "Your child already knows something about AI that you do not. What would happen if you started by asking?",
    goals: [
      "Open a conversation about AI with curiosity, not a lecture",
      "Explain in simple words what AI is and is not",
      "Ask questions that help a child think about checking and privacy",
    ],
    examples: [
      {
        type: "example",
        title: "Dinner table talk",
        context: "A family dinner",
        setup: "Anita's son Dev, 10, mentions that a chatbot helped with a school project. She wants to learn more.",
        steps: [
          "She asks: 'What did you ask it? What was the best answer you got?'",
          "Dev explains, and Anita listens without correcting.",
          "She asks: 'How could we check if that answer was true?' Dev suggests looking in a book.",
          "She ends with a short, simple idea: 'AI guesses words that fit. It can be wrong, and it is not a person.'",
        ],
        takeaway: "Ask first and listen. Short, simple explanations come after.",
      },
      {
        type: "example",
        title: "A teen's view",
        context: "A car ride with a teenager",
        setup: "Yusuf drives his daughter Leah, 15, to practice and asks about how classmates use AI.",
        steps: [
          "He says: 'I am not trying to catch anyone. I want to understand.'",
          "Leah explains that some classmates have AI write their essays, and others use it to explain math.",
          "Yusuf asks: 'Where is the line for you between helping and cheating?'",
          "They agree to talk again and to look at the school's rules together.",
        ],
        takeaway: "Teens open up when they feel respected. Ask about their own judgement.",
      },
      {
        type: "example",
        title: "A lecture that closed the door",
        context: "When it goes wrong",
        setup: "A parent says 'AI is dangerous, you are not allowed' when she finds her son using it.",
        steps: [
          "Her son stops mentioning it and uses it on a friend's phone.",
          "She realizes she has lost the chance to know what he does.",
          "She apologizes and says: 'I would rather understand what you use so I can help.'",
          "They set a few simple rules together and agree he will tell her if something feels weird.",
        ],
        takeaway: "Banning without talking pushes use out of sight. Staying curious keeps you in the loop.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Your 8-year-old says a chatbot told them something strange. What is the best first response?",
        options: [
          "Explain right away that chatbots are not real and often get things wrong",
          "Stay calm, thank them for telling you, and look at it together",
          "Pause chatbot use until you have worked out what happened",
        ],
        answer: 1,
        explain: "Thanking them for telling you keeps them coming back to you.",
      },
    ],
    recap: [
      "Start with open questions and listen.",
      "Explain AI simply: it guesses words, it can be wrong, it is not a person.",
      "Ask how they would check an answer.",
      "Keep the conversation going, not one big talk.",
    ],
    vocab: [
      { term: "Chatbot", def: "A computer program that answers in words." },
      { term: "Open question", def: "A question that cannot be answered with yes or no." },
    ],
    tryIt: "At your next meal, ask your child to show you one thing they have done with AI, and one way they could check it.",
  },

  "parents-guide-to-ai/family-controls": {
    hook: "Settings can block some things. They cannot teach judgement. How do you use both?",
    goals: [
      "Find the controls that exist on your child's devices and apps",
      "Pair each setting with a conversation",
      "Write a short family agreement",
    ],
    examples: [
      {
        type: "example",
        title: "A checklist walk-through",
        context: "A Sunday family check-in",
        setup: "Bea sits with her son Arjun, 9, to look at the settings on his tablet.",
        steps: [
          "They look for age settings, content filters and time limits.",
          "Bea sets a bedtime limit and explains: 'This helps your brain rest.'",
          "They turn on a content filter and agree it is not perfect.",
          "She writes a note to talk again in a month.",
        ],
        takeaway: "Do settings together and explain why, so they do not feel like a punishment.",
      },
      {
        type: "example",
        title: "A family agreement",
        context: "A new device",
        setup: "The Otieno family gets a new laptop and writes rules for AI use.",
        steps: [
          "They write five short rules, like 'We do not share private information' and 'We check facts together'.",
          "Their 12-year-old suggests one: 'Tell a parent if something feels weird.'",
          "Parents add: 'We will not get angry if you tell us.'",
          "They stick it on the fridge and review it in a month.",
        ],
        takeaway: "A short agreement that children help write is more likely to be followed.",
      },
      {
        type: "example",
        title: "A filter that was bypassed",
        context: "When it goes wrong",
        setup: "A child finds a way around a filter at a friend's house and sees something upsetting.",
        steps: [
          "The parent remembers that no filter is perfect.",
          "She asks calmly what they saw and how they felt.",
          "She thanks the child for telling her, rather than punishing.",
          "She also talks to the friend's family and reviews settings at home.",
        ],
        takeaway: "Filters have gaps. A child who feels safe telling you is your best protection.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Setting or conversation?",
        bins: ["Setting can help", "Needs a conversation"],
        items: [
          { text: "Limiting use after 8 pm", bin: 0 },
          { text: "Explaining why we do not share our address", bin: 1 },
          { text: "Turning on age-appropriate filters", bin: 0 },
          { text: "Talking about what to do if a chatbot says something scary", bin: 1 },
          { text: "Turning off in-app purchases", bin: 0 },
        ],
        explain: "Settings set boundaries. Conversation builds judgement.",
      },
    ],
    recap: [
      "Look for age, content, time and history settings.",
      "Set them together and explain why.",
      "Write a short family agreement.",
      "No filter is perfect, so keep talking.",
    ],
    vocab: [
      { term: "Content filter", def: "A setting that blocks some kinds of material." },
      { term: "Family agreement", def: "A short set of rules a family writes together." },
    ],
    tryIt: "Choose one device in your home. Check three settings and write one rule with your child.",
  },

  "parents-guide-to-ai/homework-rules-at-home": {
    hook: "The line between 'AI helped me learn' and 'AI did it for me' can be thin. How do you draw it at home?",
    goals: [
      "Tell help that teaches from help that skips learning",
      "Teach a child to ask for hints instead of answers",
      "Follow the teacher's rules for each assignment",
    ],
    examples: [
      {
        type: "example",
        title: "Hints, not answers",
        context: "A math worksheet",
        setup: "Lila, 10, is stuck on a long division problem. Her mother suggests asking the AI for hints.",
        steps: [
          "Lila types: 'I'm in grade 5. Do not give the answer. Give me a hint about the first step.'",
          "The AI asks: 'How many times does 4 go into 9?' Lila answers 2.",
          "She works through the next step herself and checks her answer at the end.",
          "Her mother asks her to explain it in her own words.",
        ],
        takeaway: "A good hint is a question, not the answer.",
      },
      {
        type: "example",
        title: "A writing assignment",
        context: "A book report",
        setup: "Ben, 13, has a book report due. He wants the AI to write it.",
        steps: [
          "His father says: 'You write the report. The AI may ask you questions to help you think.'",
          "Ben asks the AI to quiz him on the main character and theme.",
          "He writes his own first draft, then asks the AI which parts are unclear.",
          "He decides which advice to use and changes the sentences himself.",
        ],
        takeaway: "AI can ask questions and give feedback, while the writing stays the child's.",
      },
      {
        type: "example",
        title: "The teacher said no",
        context: "When it goes wrong",
        setup: "The teacher says no AI for this week's essay, but Ama, 14, says everyone is using it.",
        steps: [
          "Her parent does not argue about everyone. She asks: 'What did your teacher say and why?'",
          "Ama says the teacher wants to see their own voice.",
          "The parent supports the teacher's rule and offers to read a draft together.",
          "They agree that Ama may use AI for other assignments where it is allowed.",
        ],
        takeaway: "Back the teacher's rule for that assignment, and talk about the reason.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which request keeps the learning with your child?",
        options: [
          "Explain photosynthesis, then give me the answers to check my report",
          "Write an outline for my science report, with the main points to cover",
          "Ask me 5 questions about photosynthesis and tell me which I got wrong.",
        ],
        answer: 2,
        explain: "Quizzing keeps the child doing the thinking.",
      },
    ],
    recap: [
      "AI may explain, quiz and give hints.",
      "The thinking and writing are your child's.",
      "Teach the phrase 'give me a hint, not the answer'.",
      "Follow the teacher's rule on each assignment.",
    ],
    vocab: [
      { term: "Hint", def: "A small clue that helps you take the next step yourself." },
      { term: "Academic integrity", def: "Doing your own work honestly in school." },
    ],
    tryIt: "Next homework night, have your child ask an AI for one hint and tell you what they learned from it.",
  },

  "parents-guide-to-ai/companion-bots-and-wellbeing": {
    hook: "A chatbot that is always available and always agrees can feel like a perfect friend. Why might that worry you?",
    goals: [
      "Explain what companion bots are and why they appeal to some children",
      "Notice signs that a child may be pulling away from people",
      "Respond calmly and know when to involve a professional",
    ],
    examples: [
      {
        type: "example",
        title: "A curious talk",
        context: "A teen at home",
        setup: "Sofia, 14, spends evenings chatting with an AI character. Her mother notices and says she wants to understand.",
        steps: [
          "She asks: 'What do you like about talking to it?'",
          "Sofia says it listens and does not judge.",
          "Her mother says she is glad she feels heard, and adds: 'It cannot truly know you or care the way a person does.'",
          "They agree on limits for late nights and that Sofia will also talk to a friend or her mother when she feels low.",
        ],
        takeaway: "Stay curious and calm, then set limits together.",
      },
      {
        type: "example",
        title: "Checking the app",
        context: "A younger child",
        setup: "Eli, 11, downloads a character chat app from a friend's suggestion.",
        steps: [
          "His father looks at the age rating and the settings together with Eli.",
          "The app is meant for adults, and chats can include things not suitable for a child.",
          "They delete it and look at a kids' learning tool instead.",
          "His father explains it is not about being in trouble, just about the app not being made for his age.",
        ],
        takeaway: "Check age ratings. Many companion apps are not built for children.",
      },
      {
        type: "example",
        title: "Heavy feelings",
        context: "When it goes wrong",
        setup: "A child tells a chatbot she feels hopeless, and the parent finds the chat later.",
        steps: [
          "The parent stays calm and tells her child she is glad she is safe and loved.",
          "A chatbot is not a counselor, so she contacts the family doctor or school counselor.",
          "If there is any danger, she calls emergency services or a crisis line.",
          "She stays close and keeps talking, without blaming the child.",
        ],
        takeaway: "For serious feelings, involve real people and professionals quickly.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Normal curiosity, or time to check in?",
        bins: ["Normal curiosity", "Worth a check-in"],
        items: [
          { text: "Asks a chatbot for ideas for a science project", bin: 0 },
          { text: "Stays up late chatting with an AI character", bin: 1 },
          { text: "Hides the app and gets upset if asked", bin: 1 },
          { text: "Practises a language with a chatbot", bin: 0 },
          { text: "Says only the bot understands them", bin: 1 },
        ],
        explain: "Interest is normal. Secrecy, late nights and pulling away from people deserve a gentle talk.",
      },
    ],
    recap: [
      "Companion bots are designed to be agreeable and always available.",
      "They may not be built for children and can say unsuitable things.",
      "Respond with calm curiosity and set limits together.",
      "For serious feelings, involve a doctor, counselor or crisis line.",
    ],
    vocab: [
      { term: "Companion bot", def: "An AI character made to chat like a friend." },
      { term: "Crisis line", def: "A phone service where trained people help during an emergency." },
    ],
    tryIt: "Ask your child, with no judgement, whether they have ever chatted with an AI character, and what they liked about it.",
  },

  "vibe-coding-101/describe-an-app": {
    hook: "You can build an app by describing it. What do you have to say so an agent builds what you mean?",
    goals: [
      "Describe an app by what it shows and what a user can do",
      "Review what the agent changed",
      "Refine a first version with a follow-up request",
    ],
    examples: [
      {
        type: "example",
        title: "A tip calculator",
        context: "A weekend project",
        setup: "Ana types: 'Build a one-page tip calculator. The user enters a bill and picks 10, 15 or 20 percent. Show the tip and the total.'",
        steps: [
          "The prompt says what the page shows and what the user can do.",
          "The agent creates the page with an input, three buttons and a result.",
          "Ana opens it and tries a $40 bill at 15 percent. It shows a tip of $6 and a total of $46, which is correct.",
          "She asks: 'Also show the amount per person for 2 people.'",
        ],
        takeaway: "Describe the screen and the actions, then test with numbers you can check.",
      },
      {
        type: "example",
        title: "A vague request",
        context: "A small business page",
        setup: "Jo tells the agent: 'make a website for my bakery.'",
        steps: [
          "The agent builds a generic page, with invented opening hours.",
          "Jo notices the made-up hours and a menu he did not write.",
          "He tries again: 'One page for Jo's Bakery with a heading, three short blurbs (bread, cakes, coffee) and a contact button. Do not invent hours or prices.'",
          "The second version is closer, and he fills in the real details himself.",
        ],
        takeaway: "Say what to include and what not to invent. Always review the content the agent adds.",
      },
      {
        type: "example",
        title: "A build that went the wrong way",
        context: "When it goes wrong",
        setup: "Dee asks for 'a to-do app' and gets a large project with login and a database she did not need.",
        steps: [
          "The result is more complicated than she wanted.",
          "She restarts with: 'A single page to-do list. Add and delete tasks. Keep the data in the browser only. No login.'",
          "The agent produces a small project she can understand.",
          "She reads the list of files it changed before running it.",
        ],
        takeaway: "State the limits, like no login and no database, so the agent keeps it small.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which description gives an agent the best start?",
        options: [
          "A fast, modern app that people will love, with a clean design",
          "Build a word tool using the best technology so it never breaks",
          "A page where a user types a word and sees how many letters it has.",
        ],
        answer: 2,
        explain: "It says what the user does and what the page shows.",
      },
    ],
    recap: [
      "Describe what the app shows and what a user can do.",
      "Say what not to include.",
      "Test with numbers or examples you can check.",
      "Review what the agent changed.",
    ],
    vocab: [
      { term: "Vibe coding", def: "Building software by describing it to an AI that writes the code." },
      { term: "Coding agent", def: "An AI tool that writes and edits code for you." },
    ],
    tryIt: "Describe a tiny app in two sentences: what it shows and what the user can do. Then check each part of the result.",
  },

  "vibe-coding-101/change-one-thing-at-a-time": {
    hook: "Ten changes at once, and now it is broken. Which change did it? What if you had only made one?",
    goals: [
      "Break a goal into small requests",
      "Check the result after each change",
      "Undo a change that went wrong",
    ],
    examples: [
      {
        type: "example",
        title: "A joke button",
        context: "A first app",
        setup: "Sam has a page with a title. He wants a button that shows a random joke.",
        steps: [
          "Request 1: 'Add a button labelled Tell me a joke.' He runs it and sees the button.",
          "Request 2: 'When clicked, show one joke from a list of five I will give.' He clicks several times and sees different jokes.",
          "Request 3: 'Make the joke text larger.' He checks it.",
          "Every step is easy to test, and nothing breaks without him knowing why.",
        ],
        takeaway: "Each request should be small enough to describe in a sentence and test in seconds.",
      },
      {
        type: "example",
        title: "Undoing a change",
        context: "A project with saved versions",
        setup: "Kim asks the agent to change the layout and now the buttons overlap.",
        steps: [
          "She saves versions of her project as she goes, so she can go back.",
          "She restores the version from before the layout change.",
          "She asks again with a smaller request: 'Put the two buttons side by side with a small gap.'",
          "This time it works, and she saves a new version.",
        ],
        takeaway: "Save a working version before each change so you can undo.",
      },
      {
        type: "example",
        title: "A giant request",
        context: "When it goes wrong",
        setup: "Rex types: 'Redesign the whole site, add login and payments, and make it faster.'",
        steps: [
          "The agent changes dozens of files at once.",
          "The site stops working and Rex cannot tell what caused it.",
          "He restores the earlier version and splits the idea into small tasks: layout first, then login, then payments later.",
          "Each task is tested before the next one.",
        ],
        takeaway: "Big requests are hard to review and hard to undo. Split them up.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Small step, or too much?",
        bins: ["Good small step", "Too much at once"],
        items: [
          { text: "Change the button colour to green", bin: 0 },
          { text: "Add accounts, a database and email alerts", bin: 1 },
          { text: "Show the current year in the footer", bin: 0 },
          { text: "Rebuild the whole app in a new language", bin: 1 },
          { text: "Add a counter that goes up when I click", bin: 0 },
        ],
        explain: "A small step has one visible effect that you can test quickly.",
      },
    ],
    recap: [
      "Ask for one change at a time.",
      "Test after each change.",
      "Save a working version so you can undo.",
      "Split big goals into a sequence of small steps.",
    ],
    vocab: [
      { term: "Diff", def: "The list of what changed between two versions of the code." },
      { term: "Roll back", def: "Go back to an earlier working version." },
    ],
    tryIt: "Pick a feature you want. Write it as three small requests, and test after each one.",
  },

  "vibe-coding-101/fix-bugs-by-describing": {
    hook: "'It's broken' helps nobody. What three things could you tell an agent that would let it find the bug fast?",
    goals: [
      "Write a bug report with what you did, expected and got",
      "Copy an error message exactly",
      "Check that a fix really solved the problem",
    ],
    examples: [
      {
        type: "example",
        title: "A counter that stays at zero",
        context: "A small web page",
        setup: "Mia built a click counter. When she clicks, the number stays at 0.",
        steps: [
          "She writes: 'When I click the Add button, the number stays at 0. I expected it to go up by 1 each click.'",
          "The agent looks and finds the click handler updates a different variable.",
          "It fixes the variable and explains in one sentence.",
          "Mia clicks five times and the number reaches 5. Then she tries refreshing to see what happens.",
        ],
        takeaway: "Did, expected, got. Then test the fix yourself.",
      },
      {
        type: "example",
        title: "A pasted error",
        context: "A page that shows an error",
        setup: "Omar's page shows an error in the console: TypeError: Cannot read properties of undefined (reading 'name').",
        steps: [
          "He copies the error exactly and the line number the browser shows.",
          "He writes: 'When I open the page, I see this error. I expected the user's name to show.'",
          "The agent finds that the data has not loaded yet when the page reads it.",
          "It adds a check, and Omar confirms the name appears and the error is gone.",
        ],
        takeaway: "Paste the exact error. It is often the biggest clue.",
      },
      {
        type: "example",
        title: "A fix that broke something else",
        context: "When it goes wrong",
        setup: "After a bug fix, Pia's counter works but the reset button stops working.",
        steps: [
          "She notices because she tests the other buttons after every fix.",
          "She reports: 'The counter now works. But Reset does nothing. Before the fix it set the number to 0.'",
          "The agent sees it changed shared code, and repairs both buttons.",
          "Pia tests all three buttons before moving on.",
        ],
        takeaway: "After a fix, test nearby features. Fixes can break neighbours.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which bug report is easiest to act on?",
        options: [
          "The form is broken and not working properly. Please fix it so it works correctly.",
          "Submitting the empty form does nothing. I expected the error 'Name is required'.",
          "The form looks off and the validation seems wrong somehow. Can you check the code?",
        ],
        answer: 1,
        explain: "It says what was done, what was expected and what happened.",
      },
    ],
    recap: [
      "Say what you did, what you expected and what happened.",
      "Paste error messages exactly.",
      "Test the fix and nearby features.",
      "Ask the agent to explain the cause in one sentence.",
    ],
    vocab: [
      { term: "Bug", def: "A mistake in a program that makes it behave differently than intended." },
      { term: "Console", def: "A place in the browser where errors and messages are shown." },
    ],
    tryIt: "Break a small page on purpose, then write a bug report with did, expected and got.",
  },

  "vibe-coding-101/make-it-look-good": {
    hook: "'Make it pretty' could mean a hundred things. How do you tell an agent the look you actually want?",
    goals: [
      "Give a design direction with mood, colours and layout",
      "Test a design on both phone and desktop sizes",
      "Check text is readable",
    ],
    examples: [
      {
        type: "example",
        title: "A calm landing page",
        context: "A yoga studio page",
        setup: "Tessa asks: 'Clean and calm. White background, one soft green accent, lots of space, a large friendly heading. For busy adults who want to relax.'",
        steps: [
          "She names the mood, the colours, the spacing and the audience.",
          "The agent creates a design with the green accent on buttons only.",
          "She looks at it and says: 'Make the body text a little larger and add more space between sections.'",
          "She checks it again, and she is happy with the feel.",
        ],
        takeaway: "Mood plus concrete choices gives the agent something to follow and you something to check.",
      },
      {
        type: "example",
        title: "Checking a phone",
        context: "A band's website",
        setup: "Rafael's page looks great on his laptop. He shrinks the window to phone width.",
        steps: [
          "The menu overlaps the heading and the buttons are tiny.",
          "He writes: 'On a phone-sized screen, stack the menu items vertically and make the buttons at least 44 pixels tall.'",
          "The agent updates the layout for narrow screens.",
          "Rafael tests at both sizes again.",
        ],
        takeaway: "Always test at phone width. Many visitors will see it there.",
      },
      {
        type: "example",
        title: "Pretty but unreadable",
        context: "When it goes wrong",
        setup: "Ivy asks for 'a modern dark theme' and the agent uses dark grey text on a black background.",
        steps: [
          "It looks stylish but is hard to read.",
          "Ivy says: 'Make the text white or very light grey on the dark background so it has strong contrast.'",
          "The agent updates the colours.",
          "She asks a friend to read a paragraph to see if it is easy.",
        ],
        takeaway: "Good design is readable. Check contrast and ask someone else to look.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which instruction is most useful to a coding agent?",
        options: [
          "Make it look modern and professional, with a clean feel and lots of polish",
          "Use a navy background, white text, and 24 pixels of space between cards.",
          "Make it look like a premium app with a calm, trustworthy mood",
        ],
        answer: 1,
        explain: "It names concrete choices the agent can apply and you can check.",
      },
    ],
    recap: [
      "Name a mood, an audience and concrete choices.",
      "Test on phone and desktop sizes.",
      "Check text is easy to read.",
      "Change one design thing at a time.",
    ],
    vocab: [
      { term: "Contrast", def: "The difference between text colour and background, which makes it readable." },
      { term: "Responsive", def: "A design that adjusts to different screen sizes." },
    ],
    tryIt: "Write a design direction with one mood word, two colours and one layout choice. Try it and check it on a phone-sized window.",
  },

  "vibe-coding-101/deploy-to-a-real-link": {
    hook: "Your app works on your computer. What stands between it and a link your friend can open?",
    goals: [
      "Test an app before deploying it",
      "Keep secrets out of your code",
      "Explain what deploying means",
    ],
    examples: [
      {
        type: "example",
        title: "A pre-flight check",
        context: "Before publishing",
        setup: "Noor finishes a quiz page and wants to share it with friends.",
        steps: [
          "She clicks every button and tries wrong inputs, such as an empty answer.",
          "She opens it in a phone-sized window and checks the text.",
          "She searches her code for the words 'key' and 'password' to be sure nothing secret is inside.",
          "Only then does she connect her project to a hosting service and publish.",
        ],
        takeaway: "Test, check on a phone and scan for secrets before you publish.",
      },
      {
        type: "example",
        title: "A key in the code",
        context: "A weather app",
        setup: "Raj's app calls a weather service with an API key that he typed directly into the code.",
        steps: [
          "If he publishes the code, anyone can read the key and use it.",
          "He moves the key to an environment variable, so the code only refers to its name.",
          "In his project he writes: const key = process.env.WEATHER_KEY, and sets the value on the hosting service.",
          "He replaces the old key with a new one, because the old one was already exposed.",
        ],
        takeaway: "Put secrets in environment variables, and replace any key that was exposed.",
      },
      {
        type: "example",
        title: "It worked locally, not online",
        context: "When it goes wrong",
        setup: "Ella's page works on her computer but shows a blank page after deploying.",
        steps: [
          "She opens the browser console on the live page and sees an error about a missing file.",
          "She copies the error exactly to her agent and explains it works locally.",
          "The agent finds a file path that only existed on her computer, and fixes it.",
          "She redeploys and checks the live link on her phone.",
        ],
        takeaway: "Check the live site, not just your own copy. Use the console and describe what differs.",
      },
    ],
    practice: [
      {
        type: "makeover",
        task: "Rewrite this request so the agent puts your app online safely and you can judge it before you share the link.",
        weak: "Put my app online.",
        weakReply: "Done! Your app is live at my-app.example.com. I uploaded all your project files, including your settings file.",
        check: "The improved prompt asks to test the main flow first (including on a phone), keep keys and passwords out of anything public, say exactly what will be published, and show the link and a short list of what is public before it goes live. It asks the agent to stop and ask before anything that costs money or creates an account.",
        hint: "What would embarrass you if a stranger opened the link or the files behind it?",
      },
      {
        type: "quiz",
        question: "Your API key is typed in your code and you have not published yet. What should you do?",
        options: [
          "Publish, then rotate the key later if anyone seems to have used it",
          "Hide it in a comment in the code, where visitors will not see it",
          "Move it to an environment variable and keep it out of the code",
        ],
        answer: 2,
        explain: "Code can be shared or published, so secrets belong in environment variables.",
      },
    ],
    recap: [
      "Deploying puts your app on a server so others can open it with a link.",
      "Test before and after you publish.",
      "Keep secrets in environment variables.",
      "If an exposed key ever leaks, replace it.",
    ],
    vocab: [
      { term: "Deploy", def: "Publish your app so people can open it online." },
      { term: "Environment variable", def: "A setting stored outside your code, often used for secrets." },
    ],
    tryIt: "Make a pre-deploy checklist with five items: buttons work, phone view, no secrets, error checks, live link tested.",
  },
};
