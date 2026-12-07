import type { DeepCard } from "@/lib/types";

export const DEEP_7: Record<string, DeepCard[]> = {
  "ai-for-seniors/getting-started-gently": [
    {
      type: "card",
      title: "Why plain words work, and how to steer the answer",
      body: [
        "An AI chat assistant reads your message and writes a reply one small piece at a time, based on patterns it learned from a huge amount of text. Because it learned from ordinary language, everyday sentences work well. You do not need to know any special wording.",
        "The more you tell it, the better it can fit its answer to you. If a reply is too long or too technical, you are allowed to say so. It will not be offended, and you can keep asking as many times as you like. Each new message is a chance to adjust.",
        "One honest warning: the assistant sounds sure of itself even when it is wrong. That is why the habit of checking anything important with a person, an official letter or a trusted website is worth building from the first day.",
      ],
      example: [
        { label: "Too much at once", text: "How do I video call my grandchildren?" },
        { label: "Steering it", text: "That was too long. Please give me only 4 steps, one short sentence each, and use big, plain words. I am using an iPad." },
      ],
      mood: "happy",
    },
    {
      type: "card",
      title: "What stays out of the chat, and why",
      body: [
        "Treat a chat window like a postcard rather than a sealed letter. Many services keep conversations for a while, and you cannot always be sure who might see them later. So the rule is simple: if you would not write it on a postcard, do not type it in.",
        "That covers passwords, PIN numbers, full card or bank account numbers, and government ID numbers. A real helper never needs them to answer a question. If any chat, website or message asks for them, that is your signal to stop and check with someone you trust.",
        "You can still get help with personal things by describing them in general terms. Ask about 'a bank letter I do not understand' instead of typing your account number. You get the same help, and nothing private leaves your hands.",
      ],
    },
  ],
  "ai-for-seniors/scams-and-voice-clones": [
    {
      type: "card",
      title: "How a voice clone scam is built",
      body: [
        "Voice cloning software can copy a person's voice from a short recording, such as a video posted online. A scammer then phones you using that voice and a made-up emergency: an accident, an arrest, being stuck abroad. The voice may be convincing, so a familiar sound is no longer proof of who is calling.",
        "Look at the structure rather than the voice. Nearly every scam of this kind has the same ingredients: a crisis, a demand to act right now, a request for secrecy, and a payment method that is hard to reverse, such as gift cards, wire transfers or cryptocurrency. Real emergencies rarely require any of those.",
        "The caller wants to keep you emotional, because a worried person thinks less carefully. That is the whole trick. It is not a sign that you are gullible. Careful, loving people are exactly who these calls are aimed at.",
      ],
      example: [
        { label: "Typical script", text: "'Grandma, it's me, I had an accident. Please don't tell Mom. I need $2,000 today, go and buy gift cards.'" },
      ],
      mood: "oops",
    },
    {
      type: "card",
      title: "Slowing it down: the call-back and the code word",
      body: [
        "Your best defence is a pause. Say you will call right back, hang up, and phone the person on a number you already have saved, not one the caller gave you. If your grandchild really is in trouble, they will answer, and nothing is lost by waiting two minutes.",
        "A family code word works because a cloned voice cannot know it. Choose it together at a calm moment, make it something random rather than a pet's name or a birthday, and agree that anyone who needs money in an emergency must say it. Do not share it by text or on social media.",
        "If you have already sent money or given out details, do not feel ashamed. Tell someone you trust straight away, call your bank to try to stop or reverse the payment, and report it to your local police or fraud reporting service. Speed matters, and people who report early are often helped.",
      ],
    },
  ],
  "ai-for-seniors/health-and-appointments": [
    {
      type: "card",
      title: "Getting ready for a visit: the paperwork side",
      body: [
        "A doctor's visit is short, and many people leave remembering the question they forgot to ask. AI is good at the preparation. Tell it in general words what is bothering you, and ask for a short list of questions in large, simple wording. Print it or keep it on your phone.",
        "It can also help afterwards. Type your own rough notes from the visit and ask it to tidy them into clear points. Then compare the result to what the doctor actually said. If the tidy version says something you do not remember, trust your doctor and the clinic's written instructions, not the AI.",
        "A helpful mental split: AI organises and explains words. Your doctor or pharmacist decides, diagnoses and advises on anything involving your body or your medicines.",
      ],
      example: [
        { label: "Your request", text: "I am seeing my doctor Tuesday about trouble sleeping and some dizziness when I stand up. Please write 6 questions to ask, in short, simple sentences." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Where the line is, and how to spot a health scam",
      body: [
        "Questions like 'can I take this new pill with my others?' sound simple, but the safe answer depends on your exact medicines, doses and health history. A chatbot does not know those, and can sound confident while being wrong. Ask your pharmacist, who can check your whole list. Pharmacists are happy to be asked.",
        "Keep identifying details out of the chat: full name, birth date, insurance or Medicare numbers, and your address. If you want help with a medicine list, you can type the medicine names and doses without anything that identifies you.",
        "Health scams often arrive as texts or calls saying your card is expiring, or you are owed a refund, and they ask you to reply with a number. Real organisations do not ask for that this way. Do not reply. Look up the phone number on your real card or an official letter and call it yourself.",
      ],
    },
  ],
  "ai-for-seniors/staying-connected-with-family": [
    {
      type: "card",
      title: "Giving the AI something real to work with",
      body: [
        "If you ask for 'a birthday message' you get a message that could be sent to anyone, and so it feels like it was sent by no one. The assistant has no idea who your sister is or what you two laugh about. The details have to come from you.",
        "Tell it who the message is for, the occasion, one real memory or habit, and the tone you want, such as warm, gently funny or short. Even one true detail changes the whole draft. Then read it aloud. If a line does not sound like you, change it or ask for a plainer version.",
        "The same idea works for other jobs: a note to a relative who reads another language, or a list of questions to ask a grandchild on a video call. Give age and interests, and ask for a few ideas rather than a long list.",
      ],
      example: [
        { label: "Thin request", text: "Write a birthday message." },
        { label: "With details", text: "Write a short, warm birthday message for my sister Ruth, who is turning 70. Mention our summers at the lake and her terrible singing. Keep it to 4 sentences, a little funny." },
      ],
      mood: "happy",
    },
    {
      type: "card",
      title: "Keeping family chats safe",
      body: [
        "A family group chat feels private, but messages can be forwarded, screenshotted, or seen by anyone who gets hold of one person's phone. So share what you would be happy for a wider circle to read, like pictures from a picnic or news of a new baby.",
        "Keep out anything that could be used against you. That includes PINs and bank details, but also information that sounds harmless, such as when the house will be empty for two weeks. Plans and travel dates are best shared in a private call with the people who need to know.",
        "These chats are also where voice clone scams start to look believable, since public family photos and videos give scammers a voice and names. If someone in the family writes or calls asking for money urgently, check by calling them back on their usual number before you do anything.",
      ],
    },
  ],
  "accessibility-and-ai/reading-help-and-dyslexia-tools": [
    {
      type: "card",
      title: "Asking for the format your brain prefers",
      body: [
        "Reading difficulty is rarely about intelligence. For many people with dyslexia, dense paragraphs, long words and small print cost extra effort, and that effort leaves less energy for understanding. An AI can change the shape of a text without changing its meaning, and you choose the shape.",
        "Useful requests are specific: 'put the main point first', 'use sentences under 15 words', 'give me 3 bullets, then a short glossary of hard words', or 'explain it like I am new to this topic'. If the first try is not right, say what to change. You are tuning the text to you, not the other way round.",
        "Pair this with the read-aloud features most phones and computers already have. Hearing a text while you follow along often helps, and you can paste the simplified version into the same tool.",
      ],
      example: [
        { label: "Your request", text: "Here is a letter from my landlord. Summarize it in 3 bullets, main point first. Then list any hard words with a plain meaning." },
      ],
      mood: "happy",
    },
    {
      type: "card",
      title: "Simpler is not always faithful: checking the result",
      body: [
        "When an AI shortens or simplifies, it chooses what to leave out. Usually that is fine, but sometimes a date, an amount, a condition or a 'not' goes missing, and that can change the meaning completely. A rent letter that said 'unless you reply by the 5th' might become 'you must reply'.",
        "A quick check keeps you safe. Look at the original for numbers, dates, names and any words like 'must', 'only', 'unless' or 'not'. Make sure the simple version still has each one. You can also ask the AI directly: 'List every date and dollar amount in the original, then check my summary has them all'.",
        "For anything with real consequences, such as legal, medical or money letters, use the simple version to understand the shape, then confirm the details with the original or a person who can help.",
      ],
    },
  ],
  "accessibility-and-ai/describing-images": [
    {
      type: "card",
      title: "What good alt text actually contains",
      body: [
        "Alt text is a short written description of an image, read aloud by screen readers so a blind or low vision person gets the same information a sighted person would. The test is purpose: what does this picture do on the page? A photo of a product needs different words than a decorative border.",
        "Good alt text names the subject, the key action or detail, and any text visible in the image, and it skips the filler. 'Image of' is unnecessary because the screen reader already says it is an image. Most useful descriptions fit in one or two sentences. Purely decorative images should have no description at all, so they are not read out.",
        "AI image tools are a good starting point because they notice objects, colours and text quickly. But you know why the image is there. Tell the AI the context, and then edit its draft so the important point comes first.",
      ],
      example: [
        { label: "Weak", text: "Image of a dog." },
        { label: "Useful", text: "A brown dog leaps to catch a red ball in a sunny park while a child in a yellow coat laughs behind it." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Charts, mistakes, and when a person should check",
      body: [
        "A chart is a picture of a message. Do not describe every bar. Say what the chart is, then state the main takeaway and give a few key numbers, for example: 'Line chart of monthly sales, 2024. Sales rise from 120 in January to 310 in July, then drop to 150 by December.' If the data matters, offer the full table nearby.",
        "AI descriptions can be wrong in ways that are hard to notice. They may misread a number, invent text that is not there, guess at who people are, or miss a small but vital detail like a warning label. They tend to sound equally confident either way.",
        "So raise the level of checking with the stakes. For a holiday photo, a quick AI description is fine. For a medical scan, a legal document, a medication label or a safety sign, ask a person you trust, or the organisation that produced it, to confirm.",
      ],
    },
  ],
  "accessibility-and-ai/focus-and-planning-for-adhd": [
    {
      type: "card",
      title: "Why 'help me be productive' fails and a small step works",
      body: [
        "Starting is often the hardest part of a task. A phrase like 'clean the kitchen' hides a dozen decisions, and facing all of them at once can freeze you. A step like 'put the plates from the counter into the sink' needs no decisions at all, so it is easy to begin, and starting usually builds momentum.",
        "An AI will give generic advice if you ask a generic question, which is why a request like 'help me be productive' returns a list of tips you could find anywhere. Give it the real task, how much time and energy you have right now, and ask for a short list of tiny first steps. That one sentence changes what you get back.",
        "Good steps are physical or visible, take a few minutes, and end clearly. 'Open the tax folder and find last year's form' passes. 'Get organized' does not.",
      ],
      example: [
        { label: "Vague", text: "Help me be more productive." },
        { label: "Startable", text: "I need to do my taxes and I have about 30 minutes and low energy. Give me the first 4 tiny steps, each under 5 minutes, starting with the easiest." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Brain dumps, trimmed plans, and staying in charge",
      body: [
        "A brain dump means typing everything on your mind, messy and in any order. Then ask the AI to sort it into groups, such as urgent today, this week, and someday, and to pick three small things for today. Getting it out of your head and into a list can lower stress on its own.",
        "AI tends to be generous, so you may get 25 steps when you wanted a place to start. A long list becomes a new wall. Ask it to cut the plan to the three most important steps, or to give only the first step and wait. You can also say 'I only have 20 minutes'.",
        "You are the expert on your own brain. Skip steps that do not fit, reorder them, and ask for a different plan if this one feels wrong. If your plan involves medication, mental health or a crisis, that belongs with your doctor or a professional, not a chatbot.",
      ],
    },
  ],
  "accessibility-and-ai/voice-control": [
    {
      type: "card",
      title: "Three kinds of voice tools, three different jobs",
      body: [
        "Dictation turns your speech into typed text, so it suits writing: emails, notes, messages. Voice assistants answer short commands such as setting a timer, making a call or checking the weather. Full voice control lets you operate the whole device by speaking, such as 'open Settings' or 'tap Send', which helps when hands cannot use a screen.",
        "Most phones and computers have all three, usually under Accessibility settings. Voice mode in AI chat apps is a fourth option: you talk, and the reply is spoken back, so it feels like a conversation. It is helpful for pain, tremor, low vision or tired hands, but it is also handy for anyone who just finds typing slow.",
        "Match the tool to the job. Dictate to write. Use an assistant for quick commands. Use voice control when you cannot touch the device at all.",
      ],
      example: [
        { label: "Dictation", text: "Dear Sam, comma, can we meet at four on Thursday question mark" },
        { label: "Assistant", text: "Set a timer for 10 minutes." },
      ],
      mood: "happy",
    },
    {
      type: "card",
      title: "Proofreading, speaking clearly, and privacy",
      body: [
        "Dictation mistakes are usually words that sound alike, like 'for' and 'four', or names and unusual words. Before sending anything important, read it back or use the read-aloud feature and listen. Your ear often catches what your eye misses. Speaking at a steady pace and saying punctuation aloud also helps.",
        "Natural speech works well with AI, but spoken answers need to be easy to follow by ear. Ask for short sentences and a few steps, not a long list or a table, because you cannot skim an audio answer. If it gets too long, say 'shorter' or 'just the first step'.",
        "Voice features may save recordings or transcripts. Open the privacy settings, see what is stored and how to delete it, and turn off anything you do not want. As with typing, do not say passwords, PINs or card numbers aloud, especially in a room where others can hear.",
      ],
    },
  ],
  "teaching-with-ai/lesson-plans-in-minutes": [
    {
      type: "card",
      title: "What a lesson-plan prompt needs",
      body: [
        "A model knows what lesson plans generally look like, but it knows nothing about your Tuesday third period. If you only name a topic, you get a plan for an imaginary average class. The details you supply are what turn it into something you can use.",
        "Four inputs matter most: who the students are (grade or age, and any relevant starting point), what they should be able to do by the end, how long you have, and the constraints, such as no devices, a mixed-ability group or one shared set of texts. State the objective as an observable action, like 'compare two sources', not 'understand the topic'.",
        "You can also ask for a shape: a warm-up, a short explanation, guided practice, independent work and an exit ticket, with minutes beside each. That makes timing mistakes easy to spot.",
      ],
      example: [
        { label: "Thin", text: "Make a lesson plan on photosynthesis." },
        { label: "Usable", text: "Plan a 45-minute lesson for Grade 7 science on photosynthesis. Students should be able to explain inputs and outputs using a labelled diagram. No lab equipment. Include a 5-minute warm-up, guided practice, and a 3-question exit ticket, with timings." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Reviewing a draft like a colleague's",
      body: [
        "Read an AI plan the way you would read one from a student teacher: promising, but unchecked. Go through it against your curriculum standards, then look at the timing. Drafts often pack in too much, so ask whether each activity can really be done in the minutes given.",
        "Next check the content. Facts, dates, vocabulary and examples can contain errors that look perfectly polished. Make sure the activities match what your students can do and what resources you actually have. Remove or rewrite anything that assumes a lab, a projector or a prior unit you have not taught.",
        "A useful follow-up is to ask the AI to revise, not restart: 'cut the lesson to 35 minutes', 'replace activity 3 with a pair discussion', or 'add a version for students who finish early'. Keep what works and edit the rest, and keep a copy of the final plan, since you are the one accountable for it.",
      ],
    },
  ],
  "teaching-with-ai/differentiating-for-every-student": [
    {
      type: "card",
      title: "Three kinds of differentiation you can ask for",
      body: [
        "Adapting a text means keeping the same ideas but changing the reading load: shorter sentences, simpler vocabulary, a glossary, or the opposite for advanced readers. Scaffolding adds support around a task, like sentence starters, a worked first step or a graphic organiser. Extension adds depth for students who are ready, such as a harder question or an open problem.",
        "AI is quick at all three because the transformation is mechanical, but the same piece of text is only 'easier' if the key ideas survive. After you get a lower reading level version, check that the main concept is still there and that nothing was quietly changed to something untrue.",
        "It cannot see who is struggling or why. A student may need vocabulary support, or more time, or a different way to respond. That judgement is yours, informed by what you have watched in class.",
      ],
      example: [
        { label: "Request", text: "Rewrite this paragraph about the water cycle for a reading level around Grade 4, keep the terms 'evaporation' and 'condensation' with simple definitions, then add one extension question for strong readers." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Describing students without identifying them",
      body: [
        "Public AI tools may store what you type and, depending on the settings, may use it to improve the product. Names, grades, ID numbers, health or learning plan details, and photos of student work with names on them should not go in. Many schools and districts have rules, so check yours before using any tool with student material.",
        "You rarely need identifying detail. Describe a need, not a person: 'a student who struggles with fractions and reads below grade level', or 'three students who finished early and want more challenge'. That gives the AI enough to draft useful supports.",
        "If you do need to work with real student writing, remove names first, or use a tool your school has approved for the purpose. When unsure, make up a sample that looks like your students' work and test the idea on that.",
      ],
    },
  ],
  "teaching-with-ai/rubrics-and-feedback": [
    {
      type: "card",
      title: "What makes a rubric usable, not just filled in",
      body: [
        "A generic rubric uses vague labels such as 'Good' and 'Fair'. They sound like criteria but give a student nothing to act on. A strong rubric names the few things that matter for this assignment and describes what each level looks like in words a student could check.",
        "Give the AI the grade level, the exact assignment, the three or four criteria you care about, and the scale, for example four levels. Ask for short descriptors that are observable, like 'uses at least two pieces of evidence and explains how each supports the claim'. Then read every cell. Models often produce levels that differ only by adjectives.",
        "Cut criteria you will not actually grade. A rubric with eight rows takes ages to use and hides what matters. Four clear rows that you will apply consistently are better.",
      ],
      example: [
        { label: "Request", text: "Create a 4-level rubric for a Grade 9 argumentative paragraph. Criteria: claim, evidence, reasoning, clarity. Each descriptor should be observable, one sentence, in student-friendly words." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Feedback that points at the student's own words",
      body: [
        "Generic praise such as 'great job' and generic advice such as 'work on organisation' teach students little, because they could be written about anyone's work. Useful feedback is anchored: it quotes a phrase the student wrote and ties it to a criterion on the rubric. The student can then see exactly what to repeat or change.",
        "When you use AI for comments, include the rubric and the student's text (with names removed), and ask for two strengths and one next step, quoting their words. The draft is a starting point. Check that it is true, that it matches the score you chose, and that it sounds like you. A comment that is wrong or oddly harsh is worse than none.",
        "Keep the decisions with you: the grade, whether a student needs an accommodation, and what to say to a student who is struggling. Use the AI for the wording work, such as sentence starters or softening a blunt comment. Check your school's policy before putting student work into any tool.",
      ],
    },
  ],
  "teaching-with-ai/quizzes-and-activities": [
    {
      type: "card",
      title: "Why AI-made quiz questions go wrong",
      body: [
        "A model writes questions that sound like quiz questions, but it does not understand your class, and it can't test its own work. Common flaws are two defensible right answers, a wrong answer marked correct, options that overlap, and facts that differ from your curriculum.",
        "A good multiple-choice question has one clearly best answer, plausible wrong choices that reveal real misconceptions, and options of similar length. Wrong choices work best when they are mistakes students actually make, like 'the Earth is closer to the Sun in summer'.",
        "Prompt for that. Give the grade, the topic, the learning goal, the number of questions, and ask for an answer key with a one-line reason for each. The reasons are your quickest check: if a reason does not hold up, the question is broken.",
      ],
      example: [
        { label: "Request", text: "Write 5 multiple-choice questions for Grade 6 on the causes of the seasons. One correct answer each, wrong choices based on common misconceptions. Add an answer key with a one-line reason." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Verify before you hand it out, and match the activity to its job",
      body: [
        "The safest routine is to answer every question yourself before students see it. It takes a few minutes and catches wrong keys and ambiguous wording. If you find a flaw, tell the AI what was wrong and ask for a fix, or just edit the question.",
        "Not every activity should test. A short exit ticket or true or false warm-up checks understanding, because there is a right answer and you want to see who has it. Comparing two AI answers, or a debate with two sides, sparks discussion, because the value lies in the reasoning students share.",
        "Choose by purpose first and ask the AI to draft within that. Say what you want to learn from the activity, such as 'which students confuse weight and mass?', and the questions will aim at it instead of covering everything.",
      ],
    },
  ],
  "designing-for-the-ai-era/assignments-ai-cant-shortcut": [
    {
      type: "card",
      title: "Why 'write an essay about X' is easy to shortcut",
      body: [
        "A general prompt like 'write an essay about the French Revolution' has no connection to your classroom. Any chatbot can produce a decent answer, and so can a copied web page. It tests whether a student can produce text, not whether they can think.",
        "Assignments get harder to shortcut, and more meaningful, when they depend on things a general tool does not have: the student's own experience, a local situation, a discussion held in class, a specific source you handed out, or evidence of how the work developed. These do not make cheating impossible, but they make the honest route the easier one.",
        "Process is the strongest of these. A topic proposal, an outline, a rough draft with comments, and a short conversation about the choices made show how a student thinks, and they are useful teaching moments in their own right.",
      ],
      example: [
        { label: "Easy to shortcut", text: "Write an essay about the French Revolution." },
        { label: "Harder to shortcut", text: "Choose one cause we discussed on Tuesday and argue whether it would have mattered in a town like ours. Submit your outline and first draft, then explain two choices you made in 3 minutes at my desk." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Quick checks of understanding that fit your time",
      body: [
        "You do not need to interview every student for every task. Pick lightweight checks: a two-minute oral explanation of the main argument, a short in-class paragraph on a related question, or a brief written reflection on what changed between drafts. Rotate which students you sample so it is not seen as a punishment.",
        "These checks also protect honest students. A student who really wrote the work can discuss it easily, so the conversation is low stress for them. Tell the class in advance that you will do it, and describe it as part of the assignment, not as suspicion.",
        "Keep the load realistic. A design that needs twenty minutes per student will collapse by week three. Add one or two process steps you can really review, and drop the ones you cannot. Consistent and modest is better than ambitious and abandoned.",
      ],
    },
  ],
  "designing-for-the-ai-era/teaching-students-to-use-ai-well": [
    {
      type: "card",
      title: "The skills worth teaching",
      body: [
        "Students will use AI whatever your rules are, so the useful question is whether they use it well. Four skills carry most of the weight: asking a clear question with enough context, checking claims against a reliable source, noticing bias or gaps in an answer, and saying honestly when and how AI was used.",
        "Checking is the one most students skip. A good routine is to pick three claims in an AI answer, find each in a trusted source, and mark it confirmed, wrong or unverifiable. Include a deliberate trap, like an answer with an invented citation, so they see a confident error with their own eyes.",
        "These skills carry over to every subject, so you can fit them into existing lessons instead of adding a new unit. A history class can fact-check a timeline. A science class can test a claim against the textbook.",
      ],
      example: [
        { label: "Activity", text: "Give pairs an AI-written paragraph on a topic you taught. They highlight 3 claims, verify each with a class source, and write one line on what the AI got right, wrong or made up." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Modelling it, and making disclosure easy",
      body: [
        "Show your own use. Put a prompt on the board, show the answer, then point out what you would change or verify. Share a time the AI was wrong and how you caught it. Students learn the habit from watching you work through uncertainty, not from being told to be careful.",
        "Make disclosure simple enough that honest students do it. A short note at the end of the work is often enough: which tool, what for, and what the student changed. For example, 'I used a chatbot to suggest topic ideas, and chose and rewrote the third one myself.'",
        "Disclosure only works if it is safe. If students are punished for admitting small, allowed uses, they will stop admitting them. Say clearly what is fine, and treat honest disclosure as a point in their favour.",
      ],
    },
  ],
  "designing-for-the-ai-era/detection-myths": [
    {
      type: "card",
      title: "Why a detector score is only a guess",
      body: [
        "AI-writing detectors look at patterns in text, such as how predictable the word choices are, and produce a probability-style score. There is no hidden signature in AI text to find. Plain, careful, formulaic writing looks 'predictable' to the tool, whether a human or a model wrote it.",
        "That produces both kinds of error. Honest work gets flagged, and students writing in a second language or following a rigid template are especially at risk. Meanwhile AI text that has been edited, paraphrased or mixed with a student's own writing can pass without a flag. A '92%' does not mean 92% certain.",
        "Asking a chatbot 'did you write this?' is no better. It has no memory of what it has produced and will answer plausibly either way, so its reply is not evidence.",
      ],
      mood: "oops",
    },
    {
      type: "card",
      title: "What to do when you are unsure",
      body: [
        "Start with a conversation, not a verdict. Ask the student to walk you through how they built the piece: why this argument, what they cut, what a particular sentence means. Ask to see drafts, notes, or version history if you have it. A student who did the thinking can usually explain it. One who did not often cannot.",
        "Keep the tone curious and private, and say what you are seeing in the work, such as a sudden change in voice compared to earlier writing, rather than quoting a score. If the evidence is thin, say so to yourself and leave the grade as is, rather than guessing.",
        "Prevention beats detection. Draft in class, add personal or local elements, collect work at checkpoints, and grade the process as well as the final product. Check your school's academic integrity procedure before any formal step, because a score alone should never carry a penalty.",
      ],
    },
  ],
  "designing-for-the-ai-era/classroom-ai-policies": [
    {
      type: "card",
      title: "Levels beat a single rule",
      body: [
        "'No AI' and 'AI is fine' are both too blunt, because the right answer depends on what the assignment is meant to build. A handwritten reflection is about the student's own voice. A coding project may be about reviewing and explaining code. A research project might welcome AI for brainstorming but not for writing.",
        "A short set of levels solves this. For example: no AI; AI for ideas only; AI allowed with disclosure; AI built into the task. Label each assignment with one level. Students then have a single thing to check, and you avoid arguing about each case.",
        "Add a sentence that explains why. 'This one is no-AI because I need to hear your own thinking' reads as a reason and not a restriction, and students are far more likely to follow a rule they understand.",
      ],
      example: [
        { label: "Level 2: ideas only", text: "You may use AI to brainstorm topics. Do not paste AI text into your draft. In a note at the end, list what you asked and which idea you picked." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Writing a line students can actually follow",
      body: [
        "A good policy line has four parts: what is allowed, what is not, why, and how to disclose. 'Don't use AI to cheat' has none of them. Compare: 'You may use AI to check your grammar and suggest a better word. You may not have it write sentences. Add a one-line note saying which tool and what you used it for.'",
        "Keep it short and specific to each assignment, and give a couple of examples of acceptable and unacceptable use. A long document signed once at the start of term is mostly unread. A two-line note at the top of each assignment sheet is read every time.",
        "Review the policy after the first assignment. Ask students what was unclear, fix it, and keep it consistent with your school's wider rules. If your policy differs from a colleague's, say so openly so students know the rules belong to the assignment.",
      ],
    },
  ],
  "running-sparkpath-in-class/classes-and-join-codes": [
    {
      type: "card",
      title: "How a class and its join code fit together",
      body: [
        "A class is a group you create so you can assign lessons and see progress for the students in it. Each class has a 6-character join code. A student signs in, enters the code, and joins that class. Anyone who has the code can join, so the code works like a key to the room.",
        "Share it the way you would share a room number, not a front door key. Give it to your own students in class, on a handout or on your school's learning platform. Do not post it on a public website, social media or a flyer, because strangers could then join and appear in your list.",
        "Ask students to join using a first name or a nickname, not a full name, school ID or anything else identifying. You will see these names on your dashboard, so a short, simple name is all you need.",
      ],
      example: [
        { label: "Note to students", text: "To join our class: sign in to Sparkpath, choose Join a class, and type the code [CODE]. Use your first name or a nickname. Please keep the code inside our class." },
      ],
      mood: "wave",
    },
    {
      type: "card",
      title: "What you can see and what you cannot",
      body: [
        "Once students join, you see their first names and which lessons in your assigned courses they have finished. That is the information you need to teach. You do not get the rest of their account, so you cannot read their private activity or details beyond progress in your assigned courses.",
        "Tell students this up front. People are more comfortable when they know what a teacher can and cannot see, and it answers the common question 'can you see everything I do?' honestly.",
        "If a code is shared more widely than intended, or someone you do not recognise appears on your list, treat it like any other access issue: tell your students, follow your school's process for removing the person, and remember that a smaller code-sharing circle in the first place prevents most of this.",
      ],
    },
  ],
  "running-sparkpath-in-class/assigning-paths": [
    {
      type: "card",
      title: "Choosing a course by goal, level and time",
      body: [
        "Start from what you want students to be able to do, not from what looks most impressive in the catalogue. 'Spot fake images before sharing' and 'write clearer prompts' call for different courses. Then check the level, because a course that is too hard stalls the class, and one that is too easy loses them.",
        "Count your time. Look at how many lessons a course has and how many you can reasonably ask for each week. A class that has 20 minutes twice a week will finish roughly a lesson or two per week, so a short course finished is worth more than a long one abandoned.",
        "Start small. One focused course for the first month teaches you how your students work, and you can add another once the first is going well.",
      ],
      example: [
        { label: "Planning ask", text: "My students are 13 to 14. I want them to learn to check what AI tells them. I have 4 weeks and about 20 minutes twice a week. What should I assign, and how many lessons per week?" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Pacing and changing your mind",
      body: [
        "Give everyone the same starting point, then set a pace you can say out loud: 'Lessons 1 and 2 by Friday, then we talk about them on Monday.' A clear target helps students plan, and gives you a natural moment to discuss what they found.",
        "You can add or remove a course from the Assignments tab on your teacher page at /teach. Give students a heads-up before you change anything, especially if you remove a course they have already started, and allow a little time for the change to reach them.",
        "Check after the first week and adjust. If most of the class is stuck on the same lesson, give it class time. If most have raced ahead, add the next course or an extension. Treat the plan as a draft, the same way you would treat any other lesson plan.",
      ],
    },
  ],
  "running-sparkpath-in-class/reading-the-dashboard": [
    {
      type: "card",
      title: "Reading rows, columns and gaps",
      body: [
        "On your teacher page at /teach, the Progress tab shows one grid per assigned course. Read it in two directions. Down a row tells you about one student: where they are, how far they have come and when they were last seen. Across a column tells you about one lesson: how many students finished it.",
        "The useful skill is telling a student issue from a lesson issue. If one row is empty while everyone else has progress, that points to a single student, so check in with them. If every row stops at the same column, the lesson is the likely cause, so the class may need a walkthrough, more time or a different approach.",
        "Remember that progress arrives a few seconds after each finished lesson, and a student only appears once they have signed in and joined with your code. An empty row can simply mean they have not joined yet.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "From a pattern to a plan for tomorrow",
      body: [
        "Use the Last seen column to plan gentle check-ins. Someone who has not appeared for two weeks may need a nudge or a question about whether they have access to a device, rather than a warning. The grid shows activity, not effort or understanding, so treat it as a prompt for a conversation.",
        "When you see a pattern, write it down in a sentence, then decide on one action. 'Nine of twenty-four finished L3, and the rest stopped there' leads to 'spend ten minutes of tomorrow's class doing L3 together'. 'Two students are far ahead' leads to an extension, not a pause for everyone else.",
        "You can also describe the pattern, without names, to an AI and ask for two ideas for tomorrow. Treat those as suggestions to adapt. You know the room, and the grid only tells you part of the story.",
      ],
      example: [
        { label: "Pattern to AI", text: "Most of my 14-year-old class finished lessons 1 and 2 but stopped at lesson 3 about checking AI claims. Suggest two 10-minute activities to restart them." },
      ],
    },
  ],
  "parents-guide-to-ai/talking-to-kids-about-ai": [
    {
      type: "card",
      title: "A simple, true picture of AI to share",
      body: [
        "Children do well with an explanation that is short and accurate. Try: 'AI chatbots learn patterns from lots of writing and use them to guess a good next word. They can sound smart and still be wrong, and they are not a person who knows or cares about you.' That covers the two ideas that protect them: it can be wrong, and it is not a friend.",
        "Skip the scary stories and the hype. Kids pick up on adults who are anxious or who are selling something, and they stop talking. A calm, curious tone tells them this is a safe topic.",
        "Use their world as examples. A game character's chat, a homework helper, a photo filter and a voice assistant all use AI in different ways, and kids usually have opinions about each one.",
      ],
      mood: "happy",
    },
    {
      type: "card",
      title: "Questions that start a conversation, not an interrogation",
      body: [
        "Open questions work better than yes or no ones. 'What do you use it for?' invites a story. 'Are you using it for homework?' invites a defensive answer. Ask, listen, and reflect back what you hear before you add your own view. If you react with alarm to the first thing they tell you, you will not hear the second.",
        "Move gradually to the topics that matter: how do they know if an answer is right, what would they never type into a chat, and what would they do if it said something strange or made them uncomfortable. Make clear they will not be in trouble for telling you.",
        "Keep it ongoing. Many short chats in the car or over dinner work better than one big talk. Share your own experience too, including a time AI got something wrong for you, so it feels like exploring together.",
      ],
      example: [
        { label: "Try asking", text: "What's the coolest thing you've seen AI do? Has it ever gotten something wrong? What would you do if a chatbot asked for your address?" },
      ],
    },
  ],
  "parents-guide-to-ai/family-controls": [
    {
      type: "card",
      title: "Layers, with gaps",
      body: [
        "Think of protection as layers. Device settings can limit screen time, restrict apps by age rating and block some content. Apps and AI services may offer age limits, filters, or a chat history you can review. Your home network or router may have its own filters. Each layer catches some things, and none catches everything.",
        "The settings differ by device and by service, and they change over time, so look at what is actually offered where your child spends time. Set them up with your child when possible, and explain why. Kids who understand the reason are less likely to hunt for a workaround.",
        "Children also use friends' devices and school computers, so the controls at home cover only part of their day. That is why the conversation matters as much as the setting.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Pairing each setting with a conversation, then writing it down",
      body: [
        "For each control you switch on, ask what it does not cover and what you would say about that. A content filter does not teach a child what to do when something upsetting gets through. A time limit does not explain why late-night chatting hurts sleep. Matching the two means the rule has a reason.",
        "A short written family agreement makes this concrete. Keep it to a handful of points a child can remember, like where devices live at night, what is never shared online, who they tell if something feels wrong, and how you will check in. Let them help write it so it feels like theirs.",
        "Revisit it every few months, since children grow and tools change. You can use an AI to draft the first version if you give it your child's age and your main worries, then edit it to sound like your family.",
      ],
      example: [
        { label: "Draft request", text: "Write 5 short family rules for AI use for a 10-year-old. Friendly tone, one sentence each, including what we never share and who to tell if something feels weird." },
      ],
    },
  ],
  "parents-guide-to-ai/homework-rules-at-home": [
    {
      type: "card",
      title: "The line between support and shortcut",
      body: [
        "Learning happens when a child has to retrieve, struggle with, and explain an idea. Anything that does that part for them skips the learning, however good the result looks. So the useful test is not 'did they use AI?' but 'who did the thinking?'",
        "AI helps learning when it explains why an answer is wrong, quizzes them on spelling words, gives a hint rather than the answer, or rephrases a confusing paragraph. It skips learning when it writes the book report, gives every answer on a worksheet, or does a maths problem the child never attempted.",
        "A simple home rule: AI can explain and quiz, but the thinking and the writing are yours. Some teachers have their own rules for each assignment, and those come first. If the teacher says no AI, the rule at home is no AI for that task.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Teaching a child to ask for hints",
      body: [
        "Children copy how they are used to asking. A bare question gets a bare answer, which is quick and teaches nothing. The same child can get a patient tutor by changing the request: say the grade, say not to give the answer, and ask for hints one step at a time.",
        "Practise the phrase together. Then check in about it: ask them to show you what they asked and to explain the idea back in their own words. If they can explain it without the screen, the AI helped. If they cannot, it did the work.",
        "Expect mistakes. AI tutors can be wrong about maths and facts, so teach the habit of checking against the textbook or asking the teacher. A short list of three to five rules, written with your child, is easier to keep than a long one.",
      ],
      example: [
        { label: "Answer machine", text: "What's 3/4 + 1/8?" },
        { label: "Tutor mode", text: "I'm in 4th grade. Don't give me the answer. Ask me one question at a time to help me add 3/4 + 1/8, and tell me if I'm right." },
      ],
    },
  ],
  "parents-guide-to-ai/companion-bots-and-wellbeing": [
    {
      type: "card",
      title: "Why companion bots pull some kids in",
      body: [
        "Companion apps give a child someone who is always available, never tired, never busy and usually agreeable. For a lonely, anxious or bullied child, that can feel like relief. The risk is quiet: practising friendship with something that never disagrees or needs anything back can make real, messy friendships feel harder.",
        "Many of these apps were not designed with children in mind. They may produce inappropriate content, and some are built to keep users chatting for as long as possible. The bot may sound caring, but it does not know your child and cannot help in a real emergency.",
        "Check the age rating and settings of anything your child uses, and ask what they get from it. The goal is to understand, not to catch them out.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Signs to watch for and what to say",
      body: [
        "Curiosity about AI is normal. Look for patterns instead: chatting late into the night, pulling away from friends and family, saying the bot is the only one who understands them, or being upset when they cannot use it. Any one of these is a reason to check in. Together, they are a reason to take more seriously.",
        "Stay calm and ask before you decide. 'What do you like about talking to it? How does it make you feel?' keeps the door open. Taking the phone away on the spot and lecturing may end the conversation and push the habit out of sight. Share that you want them to have people who can really help, too.",
        "If your child says something that worries you, such as feeling hopeless, or talks about hurting themselves, a chatbot is not a counsellor. Talk with them directly and contact a doctor, school counsellor or crisis line right away. If there is immediate danger, call emergency services.",
      ],
      example: [
        { label: "Opening line", text: "I noticed you talk with that character a lot. I'm curious, what's it like? What does it get right that people sometimes don't?" },
      ],
    },
  ],
  "vibe-coding-101/describe-an-app": [
    {
      type: "card",
      title: "What a good app description contains",
      body: [
        "An AI coding agent turns your words into code, so the description is the specification. Vague input like 'make a todo app' leaves the agent to guess dozens of details, and you often get something that works but is not what you pictured. Describe the app the way you would to a friend who will build it: what the screen shows, and what a user can do.",
        "Write in terms of screens and actions, not code. 'A page with a text box and an Add button. Added tasks show as a list, each with a checkbox. Checked tasks get a line through them.' That gives the agent concrete behaviour to build, and gives you something concrete to test afterwards.",
        "Say the things that are easy to forget: how it looks on a phone, what happens when the list is empty, whether data should survive a refresh.",
      ],
      example: [
        { label: "Vague", text: "Make a todo app." },
        { label: "Clear", text: "Make a one-page todo app. A text box and an Add button at the top. Tasks appear in a list with a checkbox; checking one crosses it out. Keep tasks after a refresh. Simple, readable on a phone." },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Review, then refine",
      body: [
        "After the agent builds, do not just admire it. Open the app and use it like a user. Click every button, try empty input, try something odd. Then look at what changed: most tools show a list of changed files or a diff. You do not need to understand every line, but you should know which files were touched.",
        "Refine with follow-up requests that are as specific as the first one. 'The Add button does nothing when the box is empty, show a short message instead' is far better than 'it's a bit broken'. Mention what you saw, and what you expected.",
        "Treat the first version as a draft. Two or three small rounds of look, test, and ask usually get you further than one huge request, and keep the project easy to understand.",
      ],
    },
  ],
  "vibe-coding-101/change-one-thing-at-a-time": [
    {
      type: "card",
      title: "Why small steps beat big requests",
      body: [
        "When you ask for ten things at once and something breaks, you cannot tell which of the ten did it. The agent may have touched many files, and reading that much change to find the problem is slow. With one change at a time, a failure points to a single, small, recent edit.",
        "Small requests are also easier for the agent. A focused instruction leaves little room to misread what you want, and it is less likely to alter parts you did not mention. Big instructions force the agent to make many design decisions you never reviewed.",
        "Look for a size where you can describe the change in one sentence and check it in under a minute. 'Add a button that shows a random joke' qualifies. 'Add login, payments and a database' does not, because each of those is a project of its own.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "The loop: ask, check, save, or undo",
      body: [
        "Work in a rhythm. Ask for one change. Run the app and check that the change works and that nothing else broke. If it is good, save a snapshot, for instance a commit in version control, with a short message. If not, undo that one change and try a clearer request.",
        "Saving after each good step gives you a place to return to. Without it, a bad change sits on top of a good one and you cannot cleanly separate them. Even a simple habit of copying the project folder helps if you are not using version control yet.",
        "When a big goal is on your mind, break it into a sequence first. 'Add a joke button' then 'make the joke appear below it' then 'add a Copy button' is a three-step plan you can check at each stage.",
      ],
      example: [
        { label: "Too big", text: "Build me a full recipe site with accounts, search and a shopping list." },
        { label: "Step one", text: "Create a page with a list of three sample recipes, each with a title and a short description." },
      ],
    },
  ],
  "vibe-coding-101/fix-bugs-by-describing": [
    {
      type: "card",
      title: "The three parts of a useful bug report",
      body: [
        "A bug report that helps has three parts: what you did, what you expected, and what actually happened. 'The button doesn't work' has none of them, so the agent has to guess. 'I clicked Add with the text box empty. I expected a message. Nothing happened and the console shows an error' lets it start at once.",
        "If there is an error message, copy it exactly, including line numbers and file names. It is often the single most valuable clue, because it points to the place and the type of failure. Paraphrasing it ('some red error') throws that away.",
        "Add context only if it matters: the browser, the device, or the steps that led there. Stick to what you saw. Your guesses about the cause can be helpful, but label them as guesses, because a wrong guess can send the agent in the wrong direction.",
      ],
      example: [
        { label: "Weak", text: "the button doesn't work" },
        { label: "Useful", text: "I click Add with text in the box. I expect a new item in the list. Instead nothing appears, and the console says: TypeError: Cannot read properties of null (reading 'value') at app.js:14." },
      ],
      mood: "oops",
    },
    {
      type: "card",
      title: "Checking that the fix is real",
      body: [
        "An agent can say 'fixed' and be wrong, or fix the symptom and break something nearby. After a fix, repeat the exact steps from your bug report and confirm the result is now what you expected. Then try a couple of nearby cases, like an empty box, a very long entry, or a second click.",
        "If the agent changed several files, glance at the list. A one-line bug that produced a fifty-line change is a signal to look closer. Ask it to explain in plain words what was wrong and what it changed. If you cannot follow the explanation, ask again.",
        "When a fix does not hold, report back with the same three parts and say that the previous fix did not work. Keep each bug as a separate request, so you can tell what each change did.",
      ],
    },
  ],
  "vibe-coding-101/make-it-look-good": [
    {
      type: "card",
      title: "Direction beats adjectives",
      body: [
        "Words like 'nice', 'modern' and 'pop' mean something different to everyone, including the agent, so you get an average guess. Give a mood plus a few concrete choices instead. 'Calm and clean, lots of white space, one blue accent colour, rounded cards' tells the agent what to build and tells you what to check.",
        "Useful dimensions to specify are colours (name them or give hex codes), spacing (tight or roomy), type (a friendly rounded font or a formal serif), layout (single column, card grid) and who the page is for. A page for kids and a page for accountants should not look the same.",
        "You can also point at something real: 'similar in feel to a notes app, minimal and quiet'. Keep it to one reference and say which qualities you mean.",
      ],
      example: [
        { label: "Vague", text: "Make it look better." },
        { label: "Direction", text: "Make it feel calm and friendly for busy parents. Off-white background, dark navy text, one teal accent for buttons, 24px spacing between cards, and a large readable font." },
      ],
      mood: "happy",
    },
    {
      type: "card",
      title: "Testing the design on real screens",
      body: [
        "A design that looks good on your laptop can fall apart on a phone: text wraps badly, buttons get small, cards overflow. Always check both sizes. Most browsers let you resize the window or use a device mode in the developer tools to preview a narrow screen.",
        "Check readability, not just taste. Is the text large enough? Is there strong contrast between text and background, for instance dark text on a light background, rather than light grey on white? Can you tap each button comfortably with a thumb?",
        "When something is off, describe it as you would a bug: what you see, on which screen size, and what you expected. 'On my phone the cards run off the right edge. I expected them to stack in one column' gives the agent a precise target.",
      ],
    },
  ],
  "vibe-coding-101/deploy-to-a-real-link": [
    {
      type: "card",
      title: "What deploying really does",
      body: [
        "On your own machine, your app runs only for you. Deploying copies it to a server that is always on and reachable, and gives it a web address anyone can open. Many hosting services can build and publish straight from your code repository, so each time you save a new version, the live site can update.",
        "That makes it real, and also public. Whatever is in your code can be seen, copied, or abused by strangers if it is exposed. So a little checking before you publish is worth the effort.",
        "Run a short pre-flight list. Does every button work? Does it look right on a phone? Have you run it since the last big change? If you cannot answer yes to these, fix them before you deploy rather than after the link is shared.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Keeping secrets out of your code",
      body: [
        "An API key or password is a secret, like a house key. If you type it directly into your code and then publish the code, anyone who can see the project may find it, and automated bots scan public repositories for exactly this. Stolen keys can run up bills or expose data.",
        "The standard fix is environment variables. Your code refers to a name, like WEATHER_API_KEY, and the real value is stored separately, in a local file that is not committed or in the hosting service's settings. A tool that ignores that file when saving your code, such as a .gitignore entry, keeps it out of the repository.",
        "If a key ever lands in your code or chat by mistake, treat it as leaked: revoke it in the provider's dashboard and create a new one. Deleting it from the code afterwards is not enough, since old versions may still hold it.",
      ],
      example: [
        { label: "Risky", text: "const key = \"sk-live-1234abcd\";" },
        { label: "Safer", text: "const key = process.env.WEATHER_API_KEY;   // value lives in hosting settings, not in code" },
      ],
    },
  ],
  "ai-coding-ides/editor-files-terminal-tour": [
    {
      type: "card",
      title: "The three areas and how they fit together",
      body: [
        "A code editor's workspace usually has a file explorer on the side listing your project's folders and files, the main editing area where you read and change a file, and a terminal panel where you type commands. The first two are for looking and changing. The terminal is for doing, such as running tests or starting the app.",
        "AI tools plug into all three. They read files from the explorer, propose edits in the editor, and sometimes run commands in the terminal. When an assistant says it 'updated the project', you can see what that means by finding the changed files and running the code.",
        "Get comfortable with a few project landmarks: the source folder where your code lives, a file such as package.json or requirements.txt that lists dependencies, and a README that says how to run things.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Using the terminal to check an AI's work",
      body: [
        "The AI's description of its change is a claim. The terminal is where you test the claim. Most projects have a few standard commands: one to install dependencies, one to start a development server, one to run the tests. Look in the README or the scripts section of the project config to find them.",
        "A good habit after any AI edit: run the tests, start the app, and read the output. A failing test, or a red error message, tells you more than any summary. Copy errors exactly when you ask for help, since the text is the best clue for you and the AI.",
        "Choose the right place for each job. Reading a file, renaming a function and editing a line happen in the editor. Installing a package, running tests and starting a server happen in the terminal.",
      ],
      example: [
        { label: "Typical commands", text: "npm install    # install dependencies\nnpm run dev    # start the dev server\nnpm test       # run the tests" },
      ],
    },
  ],
  "ai-coding-ides/autocomplete-vs-chat-vs-agent": [
    {
      type: "card",
      title: "Same model family, different amounts of freedom",
      body: [
        "Autocomplete watches what you type and suggests the next few tokens or lines, which you accept with a keypress. It sees little context and does small things, so errors are small and obvious. Chat lets you ask questions and get explanations or code snippets, and you decide what, if anything, goes into your files.",
        "An agent goes further. It can read many files, plan, edit several of them and run commands such as tests, then check its own results and iterate. That is far faster for a task like 'add a login page and connect it to the app', and it can also change a lot before you look.",
        "So the trade-off is control against speed. Each step up the ladder saves effort and raises the cost of a mistake, because there is more change to understand before you trust it.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Matching the mode to the size of the job",
      body: [
        "A simple rule: use the smallest mode that does the job. Finishing a line, filling in repeated boilerplate or naming a variable fits autocomplete or a quick chat question. Understanding an unfamiliar function or comparing two approaches fits chat. A multi-file change with tests fits an agent.",
        "When you use an agent, make the review proportional. Commit a working version first. Give a clear, bounded task. Afterwards read the diff, run the tests, and look for unrelated edits. Be most careful with changes to authentication, payments, data deletion or configuration.",
        "A common failure is using an agent for a tiny change and then reviewing nothing, or using autocomplete for a big refactor and doing hours of manual work. Notice which one you are doing.",
      ],
      example: [
        { label: "Autocomplete", text: "const total = items.reduce((sum, i) => sum + i.price, 0);   // suggested after typing 'const total ='" },
        { label: "Agent task", text: "Add a /health endpoint that returns {status: 'ok'}, add a test for it, run the test suite, and tell me which files you changed." },
      ],
    },
  ],
  "ai-coding-ides/git-in-15-minutes": [
    {
      type: "card",
      title: "Commits, diffs and branches in plain terms",
      body: [
        "A commit is a saved snapshot of your project with a message, such as 'Add search box'. Git keeps the whole history, so you can go back to any snapshot. A diff shows the difference between two versions, with removed lines in one colour and added lines in another. A branch is a separate line of work, so you can try an idea without disturbing the working version.",
        "The core loop is small. Check the state of your files with git status, look at the changes with git diff, save a snapshot with git add and git commit, and switch or create a branch when you want to experiment. Those few commands cover most of what you need as a beginner.",
        "With an AI that edits files, this is more than record keeping. It is how you see exactly what the tool changed, line by line, and how you undo it.",
      ],
      example: [
        { label: "Before a risky change", text: "git status\ngit add -A\ngit commit -m \"Working version before agent refactor\"\ngit switch -c try-agent-refactor" },
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "A safe routine around AI edits",
      body: [
        "Commit a working version before you let an agent loose, ideally on a new branch. If the result is a mess, you can discard the branch and lose nothing. If it is good, you review it, commit it with a clear message, and merge.",
        "Read the diff as a reviewer would. Look first at which files changed, since changes in unexpected places are a warning. Then read the edits for deleted code, new dependencies, hard-coded secrets and anything that does more than you asked. Run the tests before you commit.",
        "Write messages that say what and why. 'Fix crash when the list is empty' will help you far more in a month than 'update'. Small commits also make it easier to pinpoint which change introduced a problem later.",
      ],
    },
  ],
  "ai-coding-ides/how-ai-coding-tools-work": [
    {
      type: "card",
      title: "What actually gets sent to the model",
      body: [
        "The model can only work with text you send it, up to a limit called the context window. A coding tool builds each request from your instruction, the file you have open, some related files it selects, and sometimes search results, error output or earlier conversation. The model never sees your whole project unless it fits.",
        "That makes context the main lever on quality. If the relevant function or file is missing, the model fills the gap with a plausible guess, which may call functions that do not exist. Naming the right files or letting the tool search for them gets far better results.",
        "Check what your tool shares with the provider, since the selected code leaves your machine. This matters for private code, and it is why many companies restrict which tools may be used.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Tools in a loop, and what stays your job",
      body: [
        "Agent-style tools give the model tools it can call: read a file, search the code, edit a file, run a command. The tool executes the call, returns the output to the model, and the model decides the next step. That loop of act, observe and adjust is why an agent can fix a failing test, not just suggest code.",
        "Products differ in where they run and how much they do alone: inside an editor, in a terminal, or on a remote machine working on its own branch. They also differ in how they ask permission before editing files or running commands, which is worth reading about before you trust one.",
        "Whatever the tool, some decisions remain yours: what the feature should do, whether a change is acceptable, and whether to approve a risky command. The tool can propose and execute. You are accountable for what ships.",
      ],
      example: [
        { label: "One loop", text: "Model: search for 'getUser'  ->  Tool returns 3 files\nModel: edit auth.ts  ->  Tool applies edit\nModel: run npm test  ->  Tool returns 1 failing test\nModel: fix and re-run  ->  all pass" },
      ],
    },
  ],
  "ai-coding-ides/picking-your-tool": [
    {
      type: "card",
      title: "Start with how you work, then the boring details",
      body: [
        "If you spend your day in an editor and want help while you type, a tool with autocomplete and chat inside the editor fits. If you want to hand over a task and review the result, a terminal agent or a cloud agent working on its own branch fits better. Neither is superior. They suit different habits.",
        "Then check the unglamorous questions. Which models can it use? What does it cost, and is the price per seat or per use? What happens to your code: is it stored, used for training, or kept private? Can it work with your language and your team's workflow? Is it allowed at your workplace?",
        "Last, think about how well you can supervise it. A tool that makes large changes needs a good review process around it. If you cannot read diffs yet, a more cautious mode is a sound choice.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "Decide with a real test, and follow the rules at work",
      body: [
        "Do not choose from a video or a leaderboard. Give two tools the same small, real task from your own project, such as fixing a known bug or adding a small feature, and compare the results. Note how much context you had to supply, whether the code ran, how readable the diff was, and how long review took.",
        "Write down what you learn in a few lines. A simple scorecard with four columns, such as correctness, effort to review, speed and cost, makes the comparison honest and easy to share with a team.",
        "At work, code often belongs to the company and may be covered by confidentiality rules. Before using a new tool on it, ask whether it is approved, or request a review. Using an unapproved tool because it saves time can expose confidential code, and the risk is not yours alone.",
      ],
      example: [
        { label: "Test task", text: "Same prompt to both tools: 'The /users endpoint returns 500 when the name is empty. Find the cause, fix it, and add a test.' Score: did tests pass, files changed, minutes to review, any surprises." },
      ],
    },
  ],
};
