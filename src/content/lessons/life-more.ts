import type { Lesson, Mood, Step } from "@/lib/types";

const card = (title: string, body: string[], mood?: Mood, example?: { label: string; text: string }[]): Step => ({
  type: "card",
  title,
  body,
  ...(mood ? { mood } : {}),
  ...(example ? { example } : {}),
});
const quiz = (question: string, options: string[], answer: number, explain: string): Step => ({
  type: "quiz",
  question,
  options,
  answer,
  explain,
});
const chat = (goal: string, check: string, placeholder: string, hint: string): Step => ({
  type: "chat",
  goal,
  check,
  placeholder,
  hint,
});
const done = (badge: string, xp: number, line: string): Step => ({ type: "celebrate", badge, xp, line });
const lesson = (slug: string, title: string, unit: number, minutes: number, steps: Step[]): Lesson => ({
  slug,
  title,
  unit,
  minutes,
  steps,
});

const LIFE: Record<string, Lesson[]> = {
  "plan-anything": [
    lesson("trips-and-itineraries", "Trips and itineraries", 0, 7, [
      card("A planner that never gets tired", [
        "AI is great at turning a vague trip idea into a day-by-day draft. It can balance busy and relaxed days, group places by area, and suggest backups for rain.",
        "The more it knows about you, the better the plan: where, how long, your budget, who is going, and what you enjoy.",
      ], "happy", [
        { label: "Weak", text: "Plan a trip to Lisbon." },
        { label: "Strong", text: "Plan 3 days in Lisbon for two adults who like food and walking, with a mid-range budget and one rainy-day backup." },
      ]),
      card("Check the facts before you book", [
        "AI can be out of date about opening hours, prices and travel rules, and it can invent places that don't exist.",
        "Treat the plan as a first draft. Confirm hours, tickets and travel requirements on official sites before you pay for anything.",
      ], "think"),
      chat(
        "Ask the AI to plan a short trip. Include the place, how many days, who is going, and one thing you enjoy.",
        "The learner asks for a trip or itinerary AND gives a destination AND a length of time AND at least one preference or detail about travellers.",
        "Plan a 2-day weekend in Chicago for me and a friend who loves museums and pizza.",
        "Try: place + days + who + what you like.",
      ),
      quiz("What should you do with an AI-made itinerary?", ["Book it all once it looks detailed and confident", "Treat it as a draft and check hours and prices yourself", "Use it for ideas, then skip checking the prices"], 1, "AI drafts quickly but can be out of date, so verify before you pay."),
      done("Trip Planner", 25, "You can turn a vague idea into a real itinerary draft."),
    ]),
    lesson("meals-and-grocery-lists", "Meals and grocery lists", 1, 7, [
      card("Dinner, decided", [
        "AI can build a week of meals around your tastes, time, budget and what is already in your fridge, then turn it into a grocery list sorted by store aisle.",
        "Tell it about allergies and dietary needs every time, and always double-check labels yourself.",
      ], "happy"),
      {
        type: "sort",
        title: "Which details should you tell the AI? Tap a card, then tap where it goes.",
        bins: ["Tell it", "Leave out"],
        items: [
          { text: "Allergies and diets", bin: 0 },
          { text: "How much time you have to cook", bin: 0 },
          { text: "Your card number", bin: 1 },
          { text: "What is already in the fridge", bin: 0 },
          { text: "Your home address", bin: 1 },
        ],
        explain: "Share what shapes the meal, and keep private numbers and addresses out.",
      },
      chat(
        "Ask the AI for 3 dinner ideas using ingredients you really have, plus a time limit.",
        "The learner asks for meal ideas AND names at least two ingredients AND mentions a time limit or number of servings.",
        "I have rice, eggs and spinach. Give me 3 dinners under 20 minutes for two people.",
        "Name 2 or 3 ingredients and how long you have.",
      ),
      quiz("Why should you check food labels yourself, even after asking AI?", ["AI is fine for allergies if you describe yours in detail", "AI usually gets recipes wrong, so labels are always better", "AI can misjudge allergens, and a mistake could hurt someone"], 2, "For allergies and medical diets, the label and your doctor are the authority."),
      done("Menu Maker", 25, "Meals and a tidy grocery list, on demand."),
    ]),
  ],
  "money-basics-with-ai": [
    lesson("building-a-budget", "Building a budget", 0, 8, [
      card("AI is a helper, not a financial advisor", [
        "AI can explain what a budget is, sort your spending into categories, and draft a simple plan. That is genuinely useful.",
        "But it is not a financial advisor. It doesn't know your full situation and can be wrong. For big decisions about debt, investing, taxes or retirement, talk to a qualified professional.",
      ], "think"),
      card("Keep private details private", [
        "You don't need to paste account numbers or passwords to get help. Use rounded numbers or made-up examples instead.",
        "Never share bank logins, card numbers or government ID numbers with an AI chat.",
      ], "oops"),
      chat(
        "Ask the AI to help you sketch a monthly budget using made-up numbers: an income and 4 or 5 spending categories.",
        "The learner asks for budget help AND gives an example monthly income figure AND names at least three spending categories or expenses.",
        "Say I earn 2,500 a month, rent is 900, food 300, transport 150. Help me build a simple budget.",
        "Use rounded or made-up numbers. No account details.",
      ),
      quiz("Which is the best use of AI for your budget?", ["Sorting spending into categories, then checking big choices with a professional", "Asking which stocks to buy with your savings, then following its picks", "Sharing your bank login so it can sort your real transactions automatically"], 0, "Use AI to organize and explain, and keep big money decisions and secrets for yourself and professionals."),
      done("Budget Starter", 30, "You can build a budget without handing over your secrets."),
    ]),
    lesson("bills-and-fine-print", "Bills and fine print explained", 1, 7, [
      card("Plain-English translator", [
        "Contracts, bills and terms of service are written to be thorough, not friendly. AI can rewrite them in plain words and point out parts to ask about, like fees, renewal dates and cancellation rules.",
        "Remove personal details like names and account numbers before pasting.",
      ], "wave"),
      card("Not legal or financial advice", [
        "AI can misread a clause or miss one. Its summary is a starting point for your questions, not a ruling.",
        "For anything binding or costly, ask the company in writing or consult a qualified professional such as a lawyer or a nonprofit credit counsellor.",
      ], "think"),
      chat(
        "Paste a short made-up clause such as \"This plan renews automatically each year unless cancelled 30 days before the renewal date\" and ask the AI to explain it simply and list questions to ask the company.",
        "The learner asks the AI to explain a bill, contract or fine-print passage in plain language, and pastes or describes some text.",
        "Explain this in simple words: This plan renews automatically each year unless cancelled 30 days before the renewal date.",
        "Ask for a plain explanation and 'what should I ask them?'",
      ),
      quiz("An AI summary of your contract says there are no fees. What now?", ["Trust it and sign", "Check the actual document and ask the company about anything unclear", "Assume the contract is fine because AI is good with words"], 1, "Summaries can miss details, so verify in the real text."),
      done("Fine Print Reader", 25, "You can decode a bill and know what to double-check."),
    ]),
  ],
  "health-info-carefully": [
    lesson("a-diagnosis-in-plain-words", "A diagnosis in plain words", 0, 7, [
      card("AI is not a doctor", [
        "AI can explain medical words in plain language, like what a term on your test results means. That can make an appointment less scary.",
        "But it is not a doctor. It can't examine you, doesn't know your history, and can be confidently wrong. It must never replace advice from a doctor, nurse or pharmacist.",
      ], "think"),
      card("How to use it safely", [
        "Use AI to understand words you were already given by a professional, then bring your questions back to them.",
        "If you feel seriously unwell or think it's an emergency, don't ask a chatbot. Call your local emergency number or seek care right away.",
      ], "oops"),
      chat(
        "Ask the AI to explain a general medical term in simple words, such as 'hypertension' or 'cholesterol', and what to ask a doctor about it.",
        "The learner asks for a plain-language explanation of a medical term or condition AND asks what to ask their doctor or healthcare professional.",
        "What does hypertension mean in simple words, and what should I ask my doctor?",
        "Pick a term from a letter or result you got, or just 'cholesterol'.",
      ),
      quiz("You get scary test results at night. What is the best move?", ["Ask a chatbot what the results mean and act on its advice tonight", "Look up terms with AI if you like, but call a doctor or health line", "Wait until the next routine appointment so you don't overreact"], 1, "AI can help with words, but a clinician interprets results."),
      done("Careful Reader", 25, "You use AI to understand, and doctors to decide."),
    ]),
    lesson("questions-for-your-doctor", "Questions for your doctor", 1, 6, [
      card("Walk in prepared", [
        "Appointments are short. AI can help you turn worries into a clear list: your symptoms, how long you've had them, what you've tried, and what you most want answered.",
        "The list helps your doctor. The diagnosis and treatment still come from them.",
      ], "happy", [
        { label: "Vague", text: "I feel tired." },
        { label: "Useful", text: "I've felt tired for 3 weeks, even after sleeping 8 hours. What could cause this, and what tests might help?" },
      ]),
      chat(
        "Ask the AI to help you write a short list of questions for a doctor visit about something general, such as a recurring headache or trouble sleeping. Don't share your name or ID.",
        "The learner asks for help preparing questions for a doctor visit about a health topic or symptom.",
        "Help me prepare 5 questions for my doctor about trouble sleeping.",
        "Say the topic and ask for a question list. Keep personal IDs out.",
      ),
      quiz("What is the AI's job in this lesson?", ["Replace the appointment so you can skip it", "Prescribe medicine when the doctor is busy", "Help you prepare a clear list of questions"], 2, "AI helps you prepare. Care and prescriptions come from licensed professionals."),
      done("Prepared Patient", 25, "You'll walk into appointments ready."),
    ]),
  ],
  "learn-anything": [
    lesson("personal-tutor-mode", "Personal tutor mode", 0, 7, [
      card("A patient tutor, any hour", [
        "AI can explain a topic, ask you questions, and adjust when you're stuck. It never gets tired of 'why?'.",
        "The trick is to ask it to teach, not just tell. Say what you already know and ask it to quiz you.",
      ], "happy", [
        { label: "Passive", text: "Explain photosynthesis." },
        { label: "Tutor mode", text: "I know plants use sunlight. Teach me photosynthesis one step at a time and quiz me after each step." },
      ]),
      chat(
        "Pick something you want to learn. Ask the AI to teach it step by step and to check your understanding with a question.",
        "The learner names a topic AND asks the AI to teach step by step or to quiz or check their understanding.",
        "Teach me how compound interest works, one step at a time, and quiz me after each step.",
        "Say what you know, then ask it to quiz you.",
      ),
      quiz("Which request makes the AI act more like a tutor?", ["Ask me a question first to see what I know, then teach", "Explain everything about the topic as completely as possible", "Write my answers in my own style so they sound like me"], 0, "Tutoring means checking what you know and building from there."),
      done("Self-Starter", 25, "You turned AI into a patient tutor."),
    ]),
    lesson("language-practice-role-play", "Language practice with role-play", 1, 7, [
      card("Practice without the pressure", [
        "AI will happily play a shopkeeper, a taxi driver or a new neighbour so you can practise a language in realistic situations.",
        "Ask it to keep replies short, use simple words, and gently correct your mistakes.",
      ], "wave"),
      card("Keep a native speaker in the loop", [
        "AI is usually good at common languages, but it can make errors or sound unnatural, especially with slang and less common languages.",
        "Use it for practice, and check anything important with a teacher or native speaker.",
      ], "think"),
      chat(
        "Choose a language you're learning (or want to try). Ask the AI to role-play a simple everyday situation and to correct you kindly.",
        "The learner names a language AND a situation or role (such as ordering food) AND asks for role-play, corrections or simple language.",
        "Role-play a cafe in Spanish. Keep it simple and correct my mistakes.",
        "Name the language, the scene, and ask for corrections.",
      ),
      quiz("What's a smart way to use AI for language practice?", ["Ask it to translate every sentence so you can read along", "Role-play real situations and ask for gentle corrections", "Memorise its vocabulary lists before trying to speak"], 1, "Practising conversation is where AI shines for languages."),
      done("Polyglot in Training", 25, "You can practise any language on demand."),
    ]),
  ],
  "job-hunting": [
    lesson("resume-and-cover-letter", "Resume and cover letter", 0, 8, [
      card("Your story, tightened", [
        "AI can tighten wording, turn duties into achievements, and tailor a resume to a job post. It works best when you give it real facts.",
        "Never let it invent jobs, skills or results. Employers check, and everything on the page must be true.",
      ], "think", [
        { label: "Duty", text: "Responsible for customer emails." },
        { label: "Achievement", text: "Answered 40+ customer emails a day and kept replies under 2 hours." },
      ]),
      chat(
        "Give the AI one real thing you've done at work, school or volunteering and ask it to rewrite it as a strong resume bullet. Don't invent numbers.",
        "The learner describes something they did AND asks for a resume bullet or rewrite.",
        "Rewrite this as a resume bullet: I helped organize our school's food drive.",
        "Describe one real task and ask for a stronger bullet.",
      ),
      quiz("The AI adds a skill you don't have to your resume. What do you do?", ["Keep it and learn the skill quickly before any interview", "Keep it, since the AI probably knows what employers want", "Remove it, because everything listed must be true"], 2, "Honesty matters, and you'll be asked about everything listed."),
      done("Resume Ready", 30, "You can polish your story without stretching the truth."),
    ]),
    lesson("mock-interviews-by-voice", "Mock interviews by voice", 1, 7, [
      card("Practice out loud", [
        "Interviews are a speaking skill, so practise speaking. With a voice mode or by typing answers, an AI can play the interviewer and ask follow-up questions.",
        "Ask for feedback on clarity, length and examples. The STAR method (situation, task, action, result) is a good structure.",
      ], "wave"),
      chat(
        "Ask the AI to be an interviewer for a job you'd like, ask one question at a time, and give brief feedback after each of your answers.",
        "The learner names a job or role AND asks the AI to interview them AND/OR to give feedback on their answers.",
        "Interview me for a customer service role. One question at a time, with feedback after each answer.",
        "Name the job and ask for one question at a time.",
      ),
      quiz("What does STAR stand for in interview answers?", ["Situation, Task, Action, Result", "Skills, Time, Attitude, Reference", "Start, Think, Answer, Repeat"], 0, "STAR is a simple structure for telling a clear story about what you did."),
      done("Interview Ready", 25, "You've practised before the pressure is real."),
    ]),
  ],
  "ai-for-seniors": [
    lesson("getting-started-gently", "Getting started gently", 0, 6, [
      card("No rush, no wrong questions", [
        "An AI assistant is like a patient helper you can ask in everyday words. You don't need special commands, and you can't break it by asking.",
        "You can ask it to explain things slowly, use bigger steps, or repeat in simpler words.",
      ], "happy"),
      card("A few simple habits", [
        "Don't share passwords, bank details or other private numbers in a chat. Check important facts with a person or trusted source.",
        "If something feels confusing or pushy, stop and ask someone you trust.",
      ], "think"),
      chat(
        "Ask the AI a question about something you'd like help with, such as a recipe, a hobby or how to use a gadget. Say you'd like simple steps.",
        "The learner asks any everyday question AND asks for simple, short or step-by-step help.",
        "How do I make a video call with my grandchildren? Please explain in simple steps.",
        "Ask something real, and add 'in simple steps'.",
      ),
      quiz("Which should you NOT type into an AI chat?", ["A question about gardening", "Your bank password", "A request for a recipe"], 1, "Passwords and private numbers stay private."),
      done("Gentle Start", 20, "You've started, and that's the hardest part."),
    ]),
    lesson("scams-and-voice-clones", "Scams and voice clones", 1, 7, [
      card("Voices can be faked", [
        "Scammers can use AI to copy a person's voice from a short clip. A call that sounds like your grandchild asking for urgent money may not be them.",
        "Scams create pressure: act now, keep it secret, pay with gift cards or transfers.",
      ], "oops"),
      card("Pause and verify", [
        "Hang up and call the person back on a number you already know. Agree on a family code word ahead of time. Never send money because of a single call or message.",
        "If you think you've been scammed, tell someone you trust and contact your bank and local authorities.",
      ], "think"),
      {
        type: "sort",
        title: "Safe move or risky move? Tap a card, then tap where it goes.",
        bins: ["Safe", "Risky"],
        items: [
          { text: "Hang up and call back on a saved number", bin: 0 },
          { text: "Send gift cards because the caller said it's urgent", bin: 1 },
          { text: "Ask a family code word", bin: 0 },
          { text: "Keep the call secret as the caller asks", bin: 1 },
          { text: "Talk it over with a trusted relative first", bin: 0 },
        ],
        explain: "Slowing down and checking with someone you trust beats any scammer's pressure.",
      },
      quiz("A caller sounds like your grandchild and begs for money right now. What first?", ["Hang up and call them on their usual number", "Send a smaller amount first, to be safe", "Ask the caller to prove who they are, then send the money"], 0, "Verify through a known number before doing anything."),
      done("Scam Spotter", 30, "You know how to pause and check."),
    ]),
  ],
  "accessibility-and-ai": [
    lesson("reading-help-and-dyslexia-tools", "Reading help and dyslexia tools", 0, 6, [
      card("Text that fits you", [
        "AI can rewrite hard text in simpler words, shorten long passages, break them into bullet points, or explain tricky terms. Many devices can also read text aloud.",
        "You decide what helps: shorter sentences, bigger steps, a summary first, or a glossary.",
      ], "happy"),
      chat(
        "Paste a paragraph (or write one) and ask the AI to rewrite it at an easier reading level in short sentences, with the key point first.",
        "The learner provides or describes some text AND asks the AI to simplify, summarize or rewrite it in an easier format.",
        "Rewrite this in short, simple sentences: The committee's deliberation was ultimately inconclusive owing to insufficient data.",
        "Ask for short sentences, bullets, or a plain summary.",
      ),
      quiz("Which is a helpful reading request?", ["Rewrite it in a more formal, advanced style", "Summarize in 3 bullets, then define any difficult words", "Make it longer so each idea has more room to explain"], 1, "You can shape the output to what's easiest for you."),
      done("Read Your Way", 25, "You can make any text work for you."),
    ]),
    lesson("describing-images", "Describing images", 1, 6, [
      card("Pictures into words", [
        "AI can describe photos, charts and screenshots in words, which helps people who are blind or have low vision, and anyone who wants a quick summary of a picture.",
        "Descriptions can miss details or make mistakes, so for important images, such as medical or legal ones, check with a person.",
      ], "think"),
      chat(
        "Ask the AI to write alt text (a short image description) for a picture you imagine, such as a dog catching a ball in a park.",
        "The learner asks for alt text or an image description AND describes or names a scene.",
        "Write alt text under 20 words for a photo of a golden dog leaping to catch a red ball in a sunny park.",
        "Describe a scene and ask for a short description.",
      ),
      quiz("What makes good alt text?", ["A full description of every object and colour in the image", "The file name of the image, like IMG_2045", "Short and says what matters in the image"], 2, "Good alt text is brief and conveys the purpose of the picture."),
      done("Image Describer", 25, "You turned pictures into useful words."),
    ]),
  ],
};

const CREATIVE: Record<string, Lesson[]> = {
  "image-generation": [
    lesson("subject-style-light-framing", "Subject, style, light, framing", 0, 7, [
      card("Four dials for any picture", [
        "Good image prompts name four things: the subject (what), the style (how it looks), the light (mood), and the framing (how close the camera is).",
        "Leaving one out lets the AI guess. Sometimes that's fun, but if you want control, say it.",
      ], "happy", [
        { label: "Weak", text: "a lighthouse" },
        { label: "Strong", text: "A lighthouse on a cliff, watercolour style, golden sunset light, wide shot" },
      ]),
      { type: "picture", goal: "Describe a picture using all four dials: subject, style, light and framing.", chips: false, mustIncludeAny: ["light", "sunset", "sunrise", "glow", "shadow", "moon", "neon", "golden", "dawn", "dusk"], hint: "Try: a fox in a snowy forest, oil painting, soft moonlight, close-up." },
      quiz("Which part of the prompt controls how close the camera feels?", ["Subject", "Framing", "Style"], 1, "Framing means close-up, wide shot, from above, and so on."),
      done("Four Dials", 25, "You can steer a picture with four simple choices."),
    ]),
    lesson("editing-part-of-a-picture", "Editing part of a picture", 1, 6, [
      card("Fix one thing, keep the rest", [
        "Many image tools let you change just one part, such as swapping a background or removing an object, while keeping everything else the same.",
        "Be specific about what to change and what to keep.",
      ], "think", [
        { label: "Vague", text: "make it better" },
        { label: "Specific", text: "Keep the cat exactly the same, but change the background to a cosy library." },
      ]),
      { type: "picture", goal: "Describe a scene, then imagine one edit. Write a prompt that names the subject and one thing to change, such as 'the same cat, but at night'.", chips: false, hint: "Try: a red bicycle by a canal, same bicycle but in autumn rain." },
      quiz("What makes an edit request work well?", ["Say what to change and what to keep", "Say only 'redo it'", "Delete everything and start over every time"], 0, "Clear change-and-keep instructions give more predictable results."),
      done("Fine Tuner", 25, "You can adjust a picture instead of starting over."),
    ]),
  ],
  "video-generation": [
    lesson("thinking-in-shots", "Thinking in shots", 0, 6, [
      card("Video is a chain of shots", [
        "A video is made of shots: short clips, each showing one thing. Wide shots set the scene, close-ups show feeling, and cuts connect them.",
        "Before generating anything, list your shots in order. It's far easier than describing a whole film at once.",
      ], "happy"),
      {
        type: "sort",
        title: "Which shot does the job? Tap a card, then tap where it goes.",
        bins: ["Wide shot", "Close-up"],
        items: [
          { text: "Show a whole city skyline at dawn", bin: 0 },
          { text: "Show tears in a character's eyes", bin: 1 },
          { text: "Show a crowd filling a stadium", bin: 0 },
          { text: "Show a hand pressing a button", bin: 1 },
        ],
        explain: "Wide shots show where; close-ups show detail and feeling.",
      },
      chat(
        "Ask the AI to turn a simple idea into a list of 4 shots, each with a type (wide, medium, close-up) and one sentence.",
        "The learner asks for a shot list or breakdown AND gives a video idea.",
        "Make a 4-shot list for a 20-second video of someone baking bread.",
        "Give a short idea and ask for a shot list.",
      ),
      done("Shot Thinker", 25, "You think in shots, like a filmmaker."),
    ]),
    lesson("describing-motion-and-camera", "Describing motion and camera", 1, 6, [
      card("Say what moves", [
        "For video prompts, name the subject's motion and the camera's motion separately. 'A runner sprints left while the camera tracks alongside' is clearer than 'a cool running scene'.",
        "Common camera moves: pan (turn left or right), tilt (up or down), zoom, and tracking.",
      ], "think"),
      quiz("Which prompt separates subject motion and camera motion?", ["A dog runs across a field while the camera slowly pans right", "A dramatic slow-motion shot of a dog in a golden field", "Make a video of a dog running across a green field"], 0, "Naming both movements gives the AI clear direction."),
      chat(
        "Write a video prompt for one 5-second shot. Say what the subject does AND what the camera does.",
        "The learner writes a video shot prompt that describes both what the subject does and a camera movement or angle.",
        "A paper boat drifts down a rainy gutter while the camera follows low at water level.",
        "Subject action + camera move, like 'slow zoom in'.",
      ),
      done("Camera Director", 25, "You can direct motion and camera together."),
    ]),
  ],
  "music-voice-and-podcasts": [
    lesson("describing-a-song", "Describing a song", 0, 6, [
      card("Words to sound", [
        "To describe music, name the genre, mood, tempo, instruments and when it will be used. 'Calm' is vague. 'Slow acoustic guitar, warm and hopeful' is a strong start.",
        "Describing the feel works better than naming a specific artist, and it avoids copying someone's work.",
      ], "happy", [
        { label: "Weak", text: "a nice song" },
        { label: "Strong", text: "Upbeat indie pop, 120 bpm, handclaps and bright synths, for a morning commute" },
      ]),
      {
        type: "makeover",
        task: "Improve this music prompt so the AI knows genre, mood and instruments.",
        weak: "make me some music",
        weakReply: "Here is a generic instrumental track with a medium beat and some notes.",
        check: "The improved prompt names a genre or style AND a mood or feeling AND at least one instrument or tempo or use.",
        hint: "Try: genre + mood + instruments + where it plays.",
      },
      done("Sound Describer", 25, "You can describe a song so a tool can find it."),
    ]),
    lesson("lyrics-with-ai-help", "Lyrics with AI help", 1, 7, [
      card("Lyrics have to be sung", [
        "On the page a line can look perfect and still be hard to sing. If your melody has eight notes in a line, eleven syllables will not fit, and a stressed word landing on a weak beat sounds wrong even when the words are good.",
        "So brief the AI like a lyricist with a tune in hand: which section, how many lines, how many syllables per line, and which lines rhyme.",
      ], "think", [
        { label: "Loose", text: "Write lyrics about moving to a new city." },
        { label: "Briefed", text: "Verse: 4 lines, 8 syllables each, rhyme lines 2 and 4, plain words, about the first night in an empty flat." },
      ]),
      {
        type: "makeover",
        task: "Improve this lyric request so the AI can write words that fit your melody.",
        weak: "write me a song about love",
        weakReply: "Love is like a flower, blooming every hour. Love is like a star, shining from afar.",
        check: "The better prompt names a song section (verse or chorus) AND gives a line count or syllable count or rhythm AND a rhyme pattern or a specific detail or situation.",
        hint: "Pick a section, set the line length in syllables, say which lines rhyme, and add one real detail.",
      },
      {
        type: "sort",
        title: "Verse job or chorus job?",
        bins: ["Verse", "Chorus"],
        items: [
          { text: "Sets the scene with specific details", bin: 0 },
          { text: "Repeats a short hook people can sing back", bin: 1 },
          { text: "Adds a new detail each time it comes round", bin: 0 },
          { text: "States the main feeling in one plain line", bin: 1 },
          { text: "Stays almost the same every time", bin: 1 },
          { text: "Moves the story forward", bin: 0 },
        ],
        explain: "Verses carry the story and change. The chorus holds the one idea you want people to remember.",
      },
      chat(
        "Take one line that feels too long to sing and ask the AI for three versions with the same meaning and a set number of syllables.",
        "The learner includes a line of lyrics AND asks for alternatives or versions with a specific syllable count, length or rhythm, keeping the meaning.",
        "Give me three versions of this line in 8 syllables, same meaning: 'I wandered through the quiet halls of my old house at night'.",
        "Paste the line, give a syllable count, ask for 3 options.",
      ),
      quiz(
        "The AI's chorus has lines of 7, 11, 6 and 9 syllables, but your melody fits 8 per line. What is the best move?",
        [
          "Sing it anyway and bend the melody to fit whatever comes out",
          "Ask for a longer chorus so the uneven lines even out over time",
          "Ask it to rewrite every line at 8 syllables with strong words on the beat",
        ],
        2,
        "Give the constraint and ask for a rewrite. The words should fit the tune, not the other way round.",
      ),
      done("Line Fixer", 25, "You brief the AI for singable lines and fix the ones that miss."),
    ]),
  ],
  "writing-with-ai": [
    lesson("brainstorm-without-losing-your-voice", "Brainstorm without losing your voice", 0, 7, [
      card("Ideas in, your voice out", [
        "AI is a fast brainstorming partner. It can give you 20 angles in seconds, but those are everyone's ideas until you choose, twist and rewrite them.",
        "Use it to widen your options, then write the final words yourself.",
      ], "happy"),
      {
        type: "makeover",
        task: "Improve this prompt so you get ideas that fit your project.",
        weak: "give me story ideas",
        weakReply: "1. A hero saves the world. 2. A mystery in a small town. 3. A love story.",
        check: "The better prompt gives specifics such as genre, audience, setting, tone or a number of ideas, and asks for fresh or unusual angles.",
        hint: "Add genre, who it's for, tone, and how many ideas.",
      },
      quiz("When is brainstorming with AI most useful?", ["To get one finished idea you can use without changes", "To skip the blank page by letting it pick for you", "To widen options before you choose and rewrite"], 2, "AI widens the pool; your taste picks the winner."),
      done("Idea Spark", 25, "You can brainstorm widely and stay original."),
    ]),
    lesson("outlines-and-drafts", "Outlines and drafts", 1, 7, [
      card("Structure first", [
        "An outline is a map. Ask AI for a few possible structures, pick one, then write each section yourself or edit AI drafts heavily.",
        "Drafts from AI tend to sound generic. Your examples, details and opinions are what make it good.",
      ], "think"),
      {
        type: "makeover",
        task: "Improve this prompt to get a useful outline.",
        weak: "outline for my essay",
        weakReply: "1. Introduction 2. Body 3. Conclusion",
        check: "The better prompt names the topic, the audience or purpose, a rough length, and the argument or angle, and asks for a section-by-section outline.",
        hint: "Say topic, who reads it, length, and your main point.",
      },
      quiz("What should you add to an AI draft to make it yours?", ["Your own examples, details and opinions", "A longer introduction, so it sounds more thorough", "Fancier words, so it sounds more professional"], 0, "Specific details and opinions are what readers remember."),
      done("Outline Builder", 25, "You can plan a piece before drafting it."),
    ]),
  ],
  "design-and-presentations": [
    lesson("decks-from-an-outline", "Decks from an outline", 0, 7, [
      card("From outline to slides", [
        "Give AI your outline and audience, and it can draft slide titles, key points and speaker notes. It saves time on the blank-page problem.",
        "Keep slides light: one idea per slide, few words, and a visual where it helps.",
      ], "happy", [
        { label: "Crowded", text: "A slide with 120 words in 10-point type." },
        { label: "Clear", text: "A slide with one headline and three short bullets." },
      ]),
      chat(
        "Ask the AI to turn a short outline into a 5-slide deck: a title for each slide and 3 short bullets.",
        "The learner gives a topic or outline AND asks for slides or a deck with titles and/or bullets.",
        "Make a 5-slide deck on why our team should adopt a 4-day meeting limit. Titles plus 3 short bullets each.",
        "Say topic, audience, slide count, and bullets per slide.",
      ),
      quiz("What makes a slide easy to read?", ["One idea and a few words", "As much text as will fit", "Tiny fonts"], 0, "Slides support a talk. They aren't the document."),
      done("Deck Drafter", 25, "You can go from outline to deck draft quickly."),
    ]),
    lesson("mockups-and-wireframes", "Mockups and wireframes", 1, 6, [
      card("Sketch before you polish", [
        "A wireframe is a simple layout showing where things go. AI can describe a page structure or generate rough mockups so you can react to something real.",
        "Treat it as a starting point and test it with real users.",
      ], "think"),
      chat(
        "Ask the AI to describe a wireframe for a simple page: what sections go where, from top to bottom.",
        "The learner names a page, app or screen AND asks for a layout, wireframe or list of sections.",
        "Describe a wireframe for a landing page for a dog-walking service: header, sections and call-to-action.",
        "Name the page and ask for sections top to bottom.",
      ),
      quiz("What is a wireframe?", ["A finished design with all colours", "A simple layout showing where things go", "A type of cable"], 1, "Wireframes focus on structure before style."),
      done("Wireframer", 25, "You can sketch layouts before polishing them."),
    ]),
  ],
  "creator-workflows": [
    lesson("content-calendars", "Content calendars", 0, 6, [
      card("A month at a glance", [
        "AI can draft a content calendar from your topics, platforms and posting rhythm. That gets you from 'what do I post?' to a plan you can edit.",
        "Be realistic about how often you can post. A smaller steady plan beats a huge one you drop.",
      ], "happy"),
      chat(
        "Ask the AI for a 2-week content calendar for a topic you care about. Say the platform and how many posts per week.",
        "The learner asks for a content calendar or posting plan AND names a topic AND a platform or posting frequency.",
        "Make a 2-week plan for a gardening channel, 3 posts a week, short videos.",
        "Topic + platform + posts per week.",
      ),
      quiz("What makes a calendar work?", ["More posts than you can make", "A rhythm you can really keep", "Posting at random"], 1, "Consistency you can sustain beats ambitious plans you abandon."),
      done("Calendar Keeper", 25, "You have a plan you can actually follow."),
    ]),
    lesson("one-idea-ten-formats", "One idea, ten formats", 1, 6, [
      card("Reuse, don't repeat", [
        "One idea can become a long video, a short clip, a thread, a newsletter, a quote card and more. AI can draft each version fitted to the format.",
        "Adjust each for the platform and your voice, rather than pasting the same text everywhere.",
      ], "think"),
      chat(
        "Pick one idea and ask the AI to turn it into three different formats, such as a short post, a script outline and an email.",
        "The learner gives one idea or topic AND asks for at least two different formats or versions.",
        "Turn my tip 'plan tomorrow tonight' into a tweet, a 30-second video script and a newsletter intro.",
        "Give one idea and name 2 or 3 formats.",
      ),
      quiz("What should you do after the AI drafts each format?", ["Check that the facts are right, then post it as written", "Edit it so it sounds like you and fits the platform", "Make all the versions the same length so they match"], 1, "Your voice and the platform's style are what make it land."),
      done("Idea Multiplier", 25, "One idea, many formats."),
    ]),
  ],
};

const EDU: Record<string, Lesson[]> = {
  "teaching-with-ai": [
    lesson("lesson-plans-in-minutes", "Lesson plans in minutes", 0, 7, [
      card("A first draft in minutes", [
        "AI can draft a lesson plan with objectives, activities, timing and materials. It saves the blank-page time so you can spend it on your students.",
        "You know your class, your curriculum and your standards. Treat the plan as a draft to adapt.",
      ], "happy", [
        { label: "Weak", text: "Lesson on fractions." },
        { label: "Strong", text: "A 40-minute lesson on adding fractions with unlike denominators for Grade 5, with a warm-up, guided practice and an exit ticket." },
      ]),
      chat(
        "Ask the AI for a lesson plan. Include grade or age, subject, length, and one thing you want students to be able to do.",
        "The learner asks for a lesson plan AND gives a grade or age AND a subject or topic AND a duration or objective.",
        "Plan a 45-minute Grade 8 science lesson on the water cycle with a hands-on activity.",
        "Grade + topic + minutes + goal.",
      ),
      quiz("What should you do with an AI lesson plan?", ["Use it as written, since it follows standard teaching methods", "Skim it for typos and then teach it exactly as written", "Check it against your curriculum and adapt it to your class"], 2, "Teachers are the experts on their class and standards."),
      done("Plan Pro", 25, "Lesson drafts in minutes, reviewed by you."),
    ]),
    lesson("differentiating-for-every-student", "Differentiating for every student", 1, 7, [
      card("One lesson, many paths", [
        "AI can rewrite a text at different reading levels, offer extension tasks for advanced learners, and suggest scaffolds for students who need more support.",
        "It can't know your students personally. Use your judgement about who needs what.",
      ], "think"),
      card("Protect student privacy", [
        "Don't paste names, grades, or any identifying information about students into a public AI tool. Use general descriptions instead, and follow your school's rules.",
      ], "oops"),
      chat(
        "Ask the AI to rewrite a short passage at a lower reading level and to suggest one extension question for stronger readers. Use a made-up passage.",
        "The learner asks for a text adapted to different levels, or scaffolds or extensions, for students.",
        "Rewrite this paragraph about volcanoes for a Grade 3 reading level, and add one challenge question for advanced readers.",
        "Ask for an easier version plus an extension.",
      ),
      quiz("Which is safe to paste into a public AI tool?", ["A general description like 'a student who finds fractions hard'", "A student's first name and a short note on their progress", "A class list using initials and test scores only"], 0, "Describe needs generally and keep identities out."),
      done("Every Learner", 30, "You can reach more students with one lesson."),
    ]),
  ],
  "designing-for-the-ai-era": [
    lesson("assignments-ai-cant-shortcut", "Assignments AI can't shortcut", 0, 7, [
      card("Design for thinking", [
        "If an assignment only needs a generic answer, AI can produce it. Tasks that depend on process, personal connection, class discussion or real-world data are harder to shortcut and more meaningful.",
        "Ask students to show drafts, explain choices out loud, or apply ideas to something local.",
      ], "think", [
        { label: "Easy to shortcut", text: "Write 500 words on the causes of World War I." },
        { label: "Harder to shortcut", text: "Interview a family member about a historical event, then link their story to two causes we studied." },
      ]),
      {
        type: "makeover",
        task: "Rewrite this assignment so it values the student's own thinking.",
        weak: "Write an essay about the French Revolution.",
        weakReply: "The French Revolution began in 1789 and changed France forever. It had many causes and effects...",
        check: "The improved assignment adds at least one of: a personal or local connection, a process step (draft, reflection, discussion), a specific source or evidence, or an oral explanation.",
        hint: "Add a process step, a local link, or a spoken defence.",
      },
      done("Assignment Designer", 25, "You can build tasks that reward real thinking."),
    ]),
    lesson("teaching-students-to-use-ai-well", "Teaching students to use AI well", 1, 7, [
      card("Skills, not bans", [
        "Students will meet AI whatever the rules are. Teach them to ask good questions, check claims, notice bias, and say when they've used it.",
        "Model it: show your own prompts, errors you caught, and how you verified.",
      ], "happy"),
      chat(
        "Ask the AI for 3 classroom activities that teach students to fact-check AI output. Say the grade.",
        "The learner asks for classroom activities, lessons or exercises about checking, verifying or using AI critically AND mentions a grade, age or subject.",
        "Give me 3 activities for Grade 10 that teach students to fact-check an AI answer.",
        "Grade + 'activities to check AI answers'.",
      ),
      quiz("What is a strong way to teach AI literacy?", ["Ban AI in class so students learn to think for themselves", "Teach students to question AI, verify it and credit its use", "Let students use it freely and mark only the final answers"], 1, "Verification and honesty are skills students need."),
      done("AI-Literate Teacher", 25, "You can teach students to use AI thoughtfully."),
    ]),
  ],
  "running-sparkpath-in-class": [
    lesson("classes-and-join-codes", "Classes and join codes", 0, 5, [
      card("Set up your class", [
        "A class groups your students so you can assign lessons and see progress. Students join with a short join code that you share with them.",
        "Share the code only with your class, and ask students to join with a first name or nickname rather than anything identifying.",
      ], "wave"),
      {
        type: "sort",
        title: "Which is a good habit for join codes? Tap a card, then tap where it goes.",
        bins: ["Good habit", "Avoid"],
        items: [
          { text: "Share the code with your class only", bin: 0 },
          { text: "Post it on a public website", bin: 1 },
          { text: "Ask students to use a nickname", bin: 0 },
          { text: "Ask for home addresses at sign-up", bin: 1 },
        ],
        explain: "Keep codes within your class and avoid collecting identifying details.",
      },
      chat(
        "Ask the AI to draft a short, friendly note to students explaining how to join the class with a code. Use a placeholder like [CODE].",
        "The learner asks for a note, message or instructions for students about joining a class or using a join code.",
        "Write a friendly 3-sentence note telling Grade 6 students to join our class with the code [CODE].",
        "Ask for a short note with [CODE] in it.",
      ),
      done("Class Starter", 20, "Your class is ready to welcome students."),
    ]),
    lesson("assigning-paths", "Assigning paths", 1, 5, [
      card("Pick a path for your class", [
        "A path is a set of lessons on one theme. Choose a path that matches your goals and your students' level, and assign it so everyone starts in the same place.",
        "Start small. A short path with a clear purpose is easier to finish than a long one.",
      ], "happy"),
      quiz("What is a good way to choose a path?", ["Pick the one with the most lessons, to be thorough", "Choose the newest one, since it's likely the best", "Match it to your goal and students' level"], 2, "Fit and purpose matter more than length."),
      chat(
        "Ask the AI to help you decide what to assign: say your students' age, your goal, and how many weeks you have.",
        "The learner asks for help choosing or planning what to assign AND gives an age or grade AND a goal or time frame.",
        "I teach Grade 7 and want students to learn to check AI answers in 3 weeks. How should I pace a short path?",
        "Age + goal + weeks.",
      ),
      done("Path Picker", 20, "You know how to match paths to your class."),
    ]),
  ],
  "parents-guide-to-ai": [
    lesson("talking-to-kids-about-ai", "Talking to kids about AI", 0, 6, [
      card("Start with curiosity", [
        "Ask your child what they already know and how they use AI. Listen first. Kids often know more than we assume, and they open up when it feels safe.",
        "Explain simply: AI is a tool that predicts words and patterns. It can be wrong, and it's not a person.",
      ], "happy", [
        { label: "Lecture", text: "AI is dangerous, don't use it." },
        { label: "Curious", text: "Show me something cool you did with AI. How would you check if it was right?" },
      ]),
      chat(
        "Ask the AI to suggest 5 open questions you could ask your child about AI. Say their age.",
        "The learner asks for conversation starters or questions to talk to a child about AI AND mentions an age.",
        "Give me 5 questions to talk to my 12-year-old about using AI at school.",
        "Say the age and ask for questions.",
      ),
      quiz("What is a good way to open the topic?", ["Ask what they already know and use", "Explain the rules and risks before anything else", "Show an impressive demo so they get excited first"], 0, "Curiosity builds trust and gives you real information."),
      done("Open Conversation", 25, "You can start the talk without a fight."),
    ]),
    lesson("family-controls", "Family controls", 1, 6, [
      card("Layers of protection", [
        "Many devices, apps and AI services offer settings for age limits, content filters, time limits and chat history. Check what's available where your child spends time.",
        "Settings help, but no filter is perfect. Talking regularly matters most.",
      ], "think"),
      {
        type: "sort",
        title: "Tool or talk? Tap a card, then tap where it goes.",
        bins: ["Settings can help", "Needs a conversation"],
        items: [
          { text: "Limiting screen time at night", bin: 0 },
          { text: "Explaining why not to share private info", bin: 1 },
          { text: "Turning on age-appropriate content filters", bin: 0 },
          { text: "Talking about how to spot something that feels off", bin: 1 },
        ],
        explain: "Settings set the boundaries, and conversations build judgement.",
      },
      chat(
        "Ask the AI to help you write a short, friendly set of family rules for using AI. Mention your child's age.",
        "The learner asks for family rules or guidelines about using AI AND mentions a child's age or family situation.",
        "Help me write 5 simple family rules for using AI for my 9-year-old.",
        "Say the age and ask for simple rules.",
      ),
      done("Family Guardian", 25, "You've got settings and conversation covered."),
    ]),
  ],
};

const HOW: Record<string, Lesson[]> = {
  "how-chatbots-think": [
    lesson("predicting-the-next-word", "Predicting the next word", 1, 6, [
      card("A very good guesser", [
        "At its core, a chatbot predicts what token should come next, over and over. After 'peanut butter and', the likely next word is 'jelly'.",
        "It learned these patterns from huge amounts of text. It builds a whole answer one piece at a time.",
      ], "think"),
      quiz("Which is the most likely next word? 'The sun rises in the ...'", ["east", "refrigerator", "purple"], 0, "Patterns in text make 'east' far more likely than the others."),
      chat(
        "Type the start of a sentence and ask the AI to continue it three different ways. Notice how the endings differ.",
        "The learner provides a sentence start AND asks the AI to continue, complete or finish it, ideally in more than one way.",
        "Continue this sentence three different ways: The old lighthouse keeper opened the door and...",
        "Write half a sentence and ask for 3 endings.",
      ),
      done("Next-Word Notice", 25, "You see how answers are built word by word."),
    ]),
    lesson("training-vs-using", "Training vs using", 2, 6, [
      card("Two different phases", [
        "Training is when a model learns patterns from lots of data. It takes lots of computing and happens before you use it.",
        "Using it (called inference) is when you type a message and it responds. Your chat doesn't usually retrain the model on the spot.",
      ], "think"),
      {
        type: "sort",
        title: "Training or using? Tap a card, then tap where it goes.",
        bins: ["Training", "Using"],
        items: [
          { text: "Learning patterns from huge amounts of text", bin: 0 },
          { text: "Answering your question right now", bin: 1 },
          { text: "Adjusting the model to get fewer wrong answers", bin: 0 },
          { text: "Writing an email draft for you", bin: 1 },
        ],
        explain: "Training builds the model. Using it is when it answers you.",
      },
      quiz("Why might a chatbot not know about very recent events?", ["Its makers hide new events on purpose", "Its training data ends at a cut-off date", "It can only learn from the people it chats with"], 1, "Its training data has a cut-off, unless it can search the web."),
      done("Train or Use", 25, "You know the difference between learning and answering."),
    ]),
    lesson("why-it-sounds-so-sure", "Why it sounds so sure", 3, 6, [
      card("Fluent is not the same as true", [
        "A model is built to write smooth, confident-sounding text. That fluency is a skill, but it doesn't mean the content is correct.",
        "When it doesn't know, it can still produce something that sounds right. That's a hallucination.",
      ], "oops"),
      card("What to do about it", [
        "Ask for sources and check them. Ask it to say when it's unsure. For important facts, verify with a second reliable source.",
      ], "think"),
      chat(
        "Ask the AI a factual question and then ask it how confident it is and how you could verify the answer.",
        "The learner asks a factual question AND/OR asks the AI how sure it is or how to verify the answer.",
        "What year was the printing press invented, and how could I double-check that?",
        "Ask something factual, then 'how can I verify this?'",
      ),
      quiz("A confident tone means the answer is...", ["Probably right, since it sounds so sure", "Right, as long as it names a source", "Not a reliable sign of correctness"], 2, "Tone isn't evidence, and named sources can be invented too. Check the facts."),
      done("Sure or Right?", 25, "You won't confuse confidence with accuracy."),
    ]),
    lesson("context-windows", "Context windows", 4, 6, [
      card("A limited working memory", [
        "A chatbot can only look at a certain amount of text at once. That limit is its context window, measured in tokens.",
        "Your messages, its replies and any pasted files all count. In a long chat, early parts may drop out or get less attention.",
      ], "think"),
      { type: "tokens", title: "How much fits?", sample: "Paste a paragraph here and see how many tokens it uses.", body: "Type or paste text and watch the token count. Longer text uses more of the context window." },
      quiz("Why might a very long chat lose track of early details?", ["The chat window has limited room, so older text may drop out", "The AI slowly forgets, like a person who gets tired", "Old messages are deleted automatically after an hour"], 0, "Context is limited, so restating key details or starting fresh helps."),
      done("Context Keeper", 25, "You know why long chats drift."),
    ]),
  ],
  "models-and-modes": [
    lesson("big-vs-small-models", "Big vs small models", 0, 6, [
      card("Different sizes, different jobs", [
        "AI providers often offer several model sizes. Bigger models tend to be more capable on hard tasks but slower and costlier. Smaller ones are faster and cheaper, and fine for simple jobs.",
        "Picking the right size is like picking the right tool: you don't need a truck to carry a bag.",
      ], "happy"),
      {
        type: "sort",
        title: "Which model size fits? Tap a card, then tap where it goes.",
        bins: ["Small and fast is fine", "Bigger model helps"],
        items: [
          { text: "Fix a typo in a sentence", bin: 0 },
          { text: "Analyze a long, complex contract", bin: 1 },
          { text: "Rename 20 files by a pattern", bin: 0 },
          { text: "Plan a tricky multi-step project", bin: 1 },
        ],
        explain: "Simple jobs rarely need the biggest model. Hard, open-ended jobs often do.",
      },
      quiz("Why not always use the biggest model?", ["It is less accurate on simple everyday tasks", "It can be slower and more expensive than needed", "It always needs more detailed prompts to work well"], 1, "Right-sizing saves time and cost."),
      done("Right-Sizer", 25, "You can match the model to the job."),
    ]),
    lesson("reasoning-models", "Reasoning models", 1, 6, [
      card("Thinking before answering", [
        "Some models are designed to work through a problem in steps before giving a final answer. They can do better on maths, logic and multi-step planning.",
        "They often take longer. For quick questions, a regular model may be all you need.",
      ], "think"),
      chat(
        "Ask the AI a problem that needs steps, and ask it to show its reasoning before the answer.",
        "The learner asks a multi-step problem, puzzle or maths question AND asks for step-by-step reasoning or working.",
        "If a train leaves at 3:15 and the trip takes 2 hours 50 minutes, when does it arrive? Show your steps.",
        "Pick a small puzzle and say 'show your steps'.",
      ),
      quiz("When is a reasoning model most useful?", ["Quick factual questions, like a capital city", "Short rewrites, like fixing a sentence's grammar", "Multi-step logic or maths problems"], 2, "Step-by-step problems benefit most from extra thinking."),
      done("Step Thinker", 25, "You know when to ask for more thinking."),
    ]),
    lesson("images-audio-and-video", "Images, audio and video", 2, 6, [
      card("More than text", [
        "Many models can work with more than text: reading images, listening to audio, and some can create images, speech or video. These are called multimodal abilities.",
        "Support differs by tool, so check what yours can do. Quality varies, and descriptions of images can contain mistakes.",
      ], "wave"),
      {
        type: "sort",
        title: "Which kind of input is it? Tap a card, then tap where it goes.",
        bins: ["Text", "Image, audio or video"],
        items: [
          { text: "A typed question", bin: 0 },
          { text: "A photo of a plant", bin: 1 },
          { text: "A voice message", bin: 1 },
          { text: "A pasted email", bin: 0 },
        ],
        explain: "Multimodal models can take more than one kind of input.",
      },
      quiz("What should you remember about AI describing a photo?", ["It can contain errors, so check important details", "It's accurate unless the photo is dark or blurry", "It's reliable if the photo is clear and well lit"], 0, "Descriptions are useful but not guaranteed."),
      done("Many Modes", 25, "You know AI can see and hear, with limits."),
    ]),
  ],
  "how-machines-learn": [
    lesson("learning-from-examples", "Examples in, patterns out", 0, 6, [
      card("Patterns, not rules", [
        "Instead of being told rules, machine learning systems are shown many examples and find patterns. Show it lots of labelled cat and dog photos, and it learns what tends to separate them.",
        "More varied, good examples usually give a better result.",
      ], "happy"),
      {
        type: "sort",
        title: "Which examples teach 'cat'? Tap a card, then tap where it goes.",
        bins: ["Cat", "Not a cat"],
        items: [
          { text: "A tabby sitting on a sofa", bin: 0 },
          { text: "A golden retriever", bin: 1 },
          { text: "A black cat in the garden", bin: 0 },
          { text: "A horse in a field", bin: 1 },
        ],
        explain: "Labelled examples are how the system learns the difference.",
      },
      quiz("What happens if all training photos of cats are indoors?", ["It will work fine, since a cat looks like a cat anywhere", "It may struggle with cats outdoors", "It will only recognise cats that are the same colour"], 1, "Narrow examples lead to narrow learning."),
      done("Example Learner", 25, "You know machines learn from examples."),
    ]),
    lesson("fine-tuning", "Fine-tuning", 1, 6, [
      card("Teaching a specialist", [
        "Fine-tuning takes an already trained model and trains it more on a smaller, focused set of examples, such as a company's support replies or a particular writing style.",
        "It can make a model better at a narrow job, but needs good data. Poor data can make things worse.",
      ], "think"),
      quiz("What is fine-tuning?", ["Rewriting the prompt until the output is right", "Adjusting settings like speed and creativity", "Extra training on focused examples"], 2, "It specializes a general model."),
      chat(
        "Ask the AI to explain fine-tuning with an everyday analogy, like a general doctor training as a specialist.",
        "The learner asks the AI to explain fine-tuning or specializing a model, preferably with an analogy.",
        "Explain fine-tuning an AI model with an analogy a teenager would get.",
        "Ask for an analogy.",
      ),
      done("Fine-Tuner", 25, "You know how models get specialized."),
    ]),
  ],
  "what-s-new-in-ai": [
    lesson("how-to-read-new-releases", "This month's releases", 0, 6, [
      card("News moves fast, so use a method", [
        "AI announcements come constantly. You don't need to follow every one. Use the same few questions each time you hear about something new.",
        "Ask: what does it actually do? Who says so, and is there evidence? Can I try it? Does it change anything I do?",
      ], "think"),
      {
        type: "sort",
        title: "Useful question or noise? Tap a card, then tap where it goes.",
        bins: ["Useful question", "Mostly noise"],
        items: [
          { text: "Can I try it myself on my own task?", bin: 0 },
          { text: "Is this 'the biggest breakthrough ever'?", bin: 1 },
          { text: "What does it cost and what are its limits?", bin: 0 },
          { text: "How many people shared the announcement?", bin: 1 },
        ],
        explain: "Concrete questions beat headlines and buzz.",
      },
      chat(
        "Ask the AI to give you 5 questions to ask about any new AI product before you decide to try it.",
        "The learner asks for questions or a checklist to evaluate a new AI product, feature or release.",
        "Give me 5 questions to ask before trying any new AI tool.",
        "Ask for an evaluation checklist.",
      ),
      done("Release Reader", 25, "You have a method for any new announcement."),
    ]),
    lesson("hype-vs-real", "Hype vs real", 3, 6, [
      card("Spotting hype", [
        "Hype uses big claims with little proof: 'revolutionary', 'solves everything', 'replaces humans'. Real progress usually comes with specifics, limits and a way to test it.",
        "Watch for demos that are carefully chosen. A good demo isn't the same as reliable everyday results.",
      ], "oops", [
        { label: "Hype", text: "This AI will change everything overnight!" },
        { label: "Real", text: "In our test it cut drafting time on routine emails, but it still needed human review." },
      ]),
      quiz("Which sign suggests a claim deserves more scrutiny?", ["It promises to fix everything with no downsides", "It lists known limits and explains how it was tested", "It shares an example you can try for yourself"], 0, "Claims with no limits or evidence deserve caution."),
      chat(
        "Write a made-up bold claim about an AI tool and ask the AI to help you find what questions would test it.",
        "The learner writes or asks about an AI claim AND asks how to test, verify or question it.",
        "A company says its AI is 'perfectly accurate'. What should I ask to check that?",
        "Invent a bold claim and ask how to test it.",
      ),
      done("Hype Filter", 25, "You can tell big promises from real progress."),
    ]),
  ],
};

const SOCIETY: Record<string, Lesson[]> = {
  "ai-and-the-world": [
    lesson("jobs-and-the-future-of-work", "Jobs and the future of work", 0, 7, [
      card("Change is likely, the details are uncertain", [
        "Experts disagree about exactly how AI will change work. Most agree that some tasks will be automated, some jobs will change, and new kinds of work will appear.",
        "It's more useful to think in terms of tasks than whole jobs. A job is a bundle of tasks, and AI may take on some of them.",
      ], "think"),
      {
        type: "sort",
        title: "Which kind of task is it? Tap a card, then tap where it goes.",
        bins: ["Easier to automate", "Needs human judgement or care"],
        items: [
          { text: "Sorting routine invoices", bin: 0 },
          { text: "Comforting a worried patient", bin: 1 },
          { text: "Drafting a standard email", bin: 0 },
          { text: "Deciding what a team should prioritize", bin: 1 },
        ],
        explain: "Repetitive, well-defined tasks are easier to automate. Judgement, trust and care are harder.",
      },
      quiz("What's a balanced way to think about AI and jobs?", ["Most jobs will vanish soon, so it's best to prepare for that", "Tasks will shift, so keep learning and adapting", "Little will change, since tools never replace workers"], 1, "The honest answer is change with uncertainty. Skills and adaptability help."),
      done("Work Watcher", 25, "You can think clearly about work and change."),
    ]),
    lesson("copyright-and-creators", "Copyright and creators", 1, 7, [
      card("Open questions", [
        "Many AI models were trained on books, images and music made by people. Whether that is fair use, needs permission, or should be paid for is being argued in courts and parliaments, and rules differ by country.",
        "Creators, companies and users hold different views, and many of these questions aren't settled.",
      ], "think"),
      card("What you can do", [
        "Check a tool's terms about ownership and commercial use. Credit AI help when it matters. Avoid prompts that imitate a living artist's work to copy them.",
      ], "happy"),
      chat(
        "Ask the AI to explain, in balanced terms, the main arguments on both sides of AI training on creators' work. Ask it to say what is still unsettled.",
        "The learner asks for a balanced explanation of arguments about AI, copyright, training data or creators' rights.",
        "Explain the main arguments for and against training AI on copyrighted work, and what's unsettled.",
        "Ask for both sides and what's undecided.",
      ),
      quiz("Which statement is accurate?", ["Anything the AI makes is free for anyone to use however they like", "AI output is automatically owned by the company behind the tool", "Rules differ by country and some questions are still open"], 2, "This area is still evolving."),
      done("Fair-Minded", 25, "You can discuss copyright with both sides in view."),
    ]),
  ],
  "fairness-and-bias": [
    lesson("where-bias-comes-from", "Where bias comes from", 0, 7, [
      card("Bias in, bias out", [
        "AI learns from data made by people, and that data can reflect unfair patterns, gaps and stereotypes. The system can then repeat or amplify them.",
        "Bias can enter through who is in the data, how things are labelled, and what the system is asked to optimize.",
      ], "think"),
      {
        type: "sort",
        title: "Which source of bias is it? Tap a card, then tap where it goes.",
        bins: ["Data problem", "Design problem"],
        items: [
          { text: "Training photos mostly show one group of people", bin: 0 },
          { text: "A hiring tool rewards 'similar to past hires'", bin: 1 },
          { text: "Some groups are barely in the data at all", bin: 0 },
          { text: "A system is judged only on speed, not fairness", bin: 1 },
        ],
        explain: "Bias can come from what goes in and how the system is built and measured.",
      },
      quiz("Why can AI repeat unfair patterns?", ["It learns from human-made data that may contain them", "Its programmers add them deliberately to favour some groups", "It's unfair only when the user asks for something unfair"], 0, "Systems reflect their data and design choices."),
      done("Bias Spotter", 25, "You see where unfairness can sneak in."),
    ]),
    lesson("testing-for-bias", "Testing for it", 1, 7, [
      card("Look at different groups", [
        "One way to test is to compare how a system performs for different groups, or to change a detail like a name in a prompt and see whether the answer changes unfairly.",
        "One test isn't proof either way. Good checks are repeated, varied and involve people affected.",
      ], "think"),
      chat(
        "Ask the AI the same simple request twice, changing only one detail (like a name), and compare the answers. Then tell it what you noticed.",
        "The learner makes a request to the AI AND mentions comparing, changing a detail, or checking for differences or bias.",
        "Write a short reference for a babysitter named Maria. Now do the same for a babysitter named Mark. Are there differences?",
        "Change just one detail and compare.",
      ),
      quiz("Why test the same request with one detail changed?", ["To check that the AI gives identical wording each time", "To see if the answer shifts unfairly", "To find the wording that gets the longest answer"], 1, "Controlled changes can reveal hidden patterns."),
      done("Fair Tester", 25, "You can run a simple bias check."),
    ]),
  ],
  "deepfakes-and-truth": [
    lesson("how-fakes-are-made", "How fakes are made", 0, 6, [
      card("Synthetic media", [
        "A deepfake is a fake image, audio or video made with AI to look or sound like a real person or event. Some are made for jokes or film, and some to deceive.",
        "Tools to make them are becoming easier to use, which is why a healthy habit of checking matters.",
      ], "think"),
      {
        type: "sort",
        title: "Which is usually harmless, and which is harmful? Tap a card, then tap where it goes.",
        bins: ["Usually harmless", "Harmful"],
        items: [
          { text: "A clearly labelled parody video", bin: 0 },
          { text: "A fake clip meant to make people believe a lie", bin: 1 },
          { text: "A film using AI effects with the actor's consent", bin: 0 },
          { text: "A fake voice used to trick someone for money", bin: 1 },
        ],
        explain: "Consent, labelling and intent separate creative uses from deception.",
      },
      quiz("What matters most when judging a synthetic video?", ["How realistic it looks and how hard it was to make", "How many views and shares it already has", "Whether it was made with consent and is labelled honestly"], 2, "Consent, honesty and intent matter more than realism."),
      done("Fake Aware", 25, "You know what deepfakes are and why they matter."),
    ]),
    lesson("spotting-them", "Spotting them", 1, 6, [
      card("No single giveaway", [
        "Odd hands, blurred edges and strange lighting can be clues, but good fakes may have none. Detection tools aren't fully reliable either.",
        "Focus on context: who posted it, can trusted sources confirm it, and does it push you to react fast?",
      ], "think"),
      chat(
        "Ask the AI for a short checklist you could use to check a surprising video or image before sharing it.",
        "The learner asks for a checklist, steps or tips to verify or fact-check a suspicious image, video or post.",
        "Give me 5 steps to check a shocking video before I share it.",
        "Ask for steps to verify before sharing.",
      ),
      quiz("What's the best habit before sharing a shocking clip?", ["Check the source and look for trusted confirmation", "Share it with a warning that it might not be true", "Look closely for glitches and share it if it seems real"], 0, "Verification beats a quick look. If you're targeted by a fake, tell a trusted adult or professional and report it."),
      done("Truth Checker", 25, "You pause and verify before you share."),
    ]),
  ],
  "ai-safety-basics": [
    lesson("what-alignment-means", "What alignment means", 0, 6, [
      card("Doing what we actually want", [
        "Alignment is the work of making AI systems behave in ways that match human goals and values. It's harder than it sounds, because what we say isn't always exactly what we mean.",
        "A system that follows an instruction too literally can produce results nobody wanted.",
      ], "think", [
        { label: "Instruction", text: "Make this report shorter." },
        { label: "Too literal", text: "It deletes the most important section to hit the word count." },
      ]),
      quiz("Which is an alignment problem?", ["A system gives different answers each time it is asked the same thing", "It meets the letter of the request but misses the real goal", "A system that is too slow to be useful for real work"], 1, "Alignment is about matching real intent, not only literal instructions."),
      chat(
        "Ask the AI to give an everyday example where following an instruction literally would lead to a bad result.",
        "The learner asks for an example or explanation of an instruction followed too literally, alignment, or misunderstanding intent.",
        "Give me an everyday example of a helper following instructions too literally.",
        "Ask for an example of 'too literal'.",
      ),
      done("Alignment Aware", 25, "You understand what alignment is aiming at."),
    ]),
    lesson("how-ai-can-be-misused", "How AI can be misused", 1, 6, [
      card("Tools can be used well or badly", [
        "Like many technologies, AI can be misused: scams, fake content, spreading false information, or invading privacy. Understanding the risks helps people and institutions prepare.",
        "Developers add safeguards and laws are being written, but none is perfect, so users matter too.",
      ], "think"),
      {
        type: "sort",
        title: "Responsible or risky? Tap a card, then tap where it goes.",
        bins: ["Responsible", "Risky"],
        items: [
          { text: "Checking a surprising claim before sharing it", bin: 0 },
          { text: "Using someone's voice without their consent", bin: 1 },
          { text: "Labelling AI-made content honestly", bin: 0 },
          { text: "Posting private info about someone else", bin: 1 },
        ],
        explain: "Honesty, consent and care are what separate good use from misuse.",
      },
      quiz("What is one thing you can do to reduce misuse?", ["Avoid AI tools completely so you never contribute to it", "Share only things that look professionally made", "Label AI content and verify before sharing"], 2, "Individual habits add up. If you encounter harmful content, report it and tell a trusted adult or authority."),
      done("Responsible User", 25, "You know the risks and your part in reducing them."),
    ]),
  ],
};

export const LIFE_MORE: Record<string, Lesson[]> = { ...LIFE, ...CREATIVE, ...EDU, ...HOW, ...SOCIETY };
