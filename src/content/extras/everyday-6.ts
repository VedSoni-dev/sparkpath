import type { LessonExtra } from "@/lib/types";

export const EXTRAS_EVERYDAY_6: Record<string, LessonExtra> = {
  "messages-that-land/notes-to-school-and-work": {
    hook: "You have two minutes before the school run and a note to send. What does the teacher actually need to read?",
    goals: [
      "Give an AI the facts and one clear ask so the note comes back short",
      "Keep names, schools and health details out of the chat",
      "Cut lines the AI added that you never said",
    ],
    examples: [
      {
        type: "example",
        title: "A missed field trip form",
        context: "School: a primary school class",
        setup: "Rukhsana forgot to send back the field trip form, and the trip is Thursday.",
        steps: [
          "She types: 'Short note to [teacher]. I forgot the zoo trip form. Can [my son] still go Thursday? I can send it tomorrow or sign at drop-off. Friendly, under 60 words.'",
          "The draft is four lines: the apology, the question, two ways to fix it, a thank-you.",
          "She swaps in the teacher's name and her son's first name herself.",
          "She deletes 'I sincerely apologise for any inconvenience' and writes 'Sorry about this!' instead.",
        ],
        takeaway: "A short apology and two easy fixes make it simple for the teacher to say yes.",
      },
      {
        type: "example",
        title: "Asking to leave early for a hospital appointment",
        context: "Work: a part-time job at a pharmacy counter",
        setup: "Wendell needs to leave at 2 on Friday for his own appointment and doesn't want to share why.",
        steps: [
          "He asks: 'Email to [manager] asking to leave at 2pm Friday for a medical appointment. Don't give details. Offer to come in at 8 instead of 9. Polite and brief.'",
          "The draft says 'a medical appointment' and nothing more, and offers the early start.",
          "He checks the AI didn't add a diagnosis or a guess, then sends it.",
        ],
        takeaway: "You choose how much to share. Tell the AI to keep private things private.",
      },
      {
        type: "example",
        title: "The note that grew a worry",
        context: "When it goes wrong",
        setup: "Graciela asks for a note saying her daughter will miss two days for a family wedding.",
        steps: [
          "The draft adds: 'We understand this may affect her progress, which we know has been a concern.'",
          "Graciela never said her daughter's progress was a concern, and it isn't.",
          "She deletes the line and asks the AI to 'only use facts I gave you'.",
          "The new draft is three sentences and says nothing she didn't say.",
        ],
        takeaway: "Read every sentence as if the teacher will quote it back to you. Remove anything that isn't true.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which prompt will give you the most useful note to your child's teacher?",
        options: [
          "Write a polite, professional email to my son's teacher explaining his absence this week",
          "Note to [teacher]: [my son] was off Tue-Wed with a cold. What homework did he miss? Friendly, short",
          "Write an email to Mrs Kowalski at Elm Street School about Jamie Rivera in Class 3B being ill",
        ],
        answer: 1,
        explain: "It has the days, the ask and a length, and uses placeholders. The third gives the AI names and a school it doesn't need.",
      },
      {
        type: "makeover",
        task: "You need to ask your supervisor to move your one-to-one meeting. Rewrite this prompt.",
        weak: "Email my supervisor to move our meeting.",
        weakReply: "Dear Supervisor, I hope you are doing well. I wanted to reach out regarding our upcoming meeting. Would it be possible to reschedule at a time that is convenient for you? Please let me know your availability at your earliest convenience.",
        check: "The rewrite names when the meeting is now, offers one or two new times, gives a brief reason or says none is needed, and asks for a short, plain tone.",
        hint: "Give the current time, two new times you can do, and ask for three sentences.",
      },
    ],
    recap: [
      "A good note says what happened, what you need, and thanks the reader.",
      "Give the AI facts and one ask; add names and private details yourself.",
      "Set a length and a tone so the draft doesn't grow stiff filler.",
      "Delete anything the AI added that you didn't say.",
    ],
    vocab: [
      { term: "Placeholder", def: "A stand-in like [my child] that you replace with the real name after the AI has written the draft." },
      { term: "The ask", def: "The one thing you want the reader to do, said plainly." },
      { term: "Filler", def: "Polite words that add length but no meaning, like 'at your earliest convenience'." },
    ],
    tryIt: "Think of one note you've put off sending. Write the facts and the ask in two lines, then let an AI tidy it.",
  },

  "messages-that-land/hard-conversations": {
    hook: "The talk with your neighbour has been on your mind for weeks. What if you could practise it first, with no one listening?",
    goals: [
      "Plan what you want, your first line and your fallback before a hard talk",
      "Use AI to play the other person so you can rehearse",
      "Keep the words you use on the day your own",
      "Send rights and legal questions to an official source",
    ],
    examples: [
      {
        type: "example",
        title: "The barking dog",
        context: "Home: a neighbour across the fence",
        setup: "Bernadette's neighbour's dog barks every evening, and she's afraid of starting a feud.",
        steps: [
          "She asks the AI to help her list what she wants: quiet after 10, and to stay on friendly terms.",
          "She asks it to play the neighbour, who says, 'He only barks because of the foxes.'",
          "She practises answering three times until her reply feels like hers: 'I get it. Could he come inside by 10?'",
          "On the day, she says it from memory, not from a phone screen.",
        ],
        takeaway: "Practise until the words feel natural, then leave the script at home.",
      },
      {
        type: "example",
        title: "Telling a brother about care for Dad",
        context: "Family: siblings sharing care",
        setup: "Hyun-joo has done all of her father's appointments this year and needs her brother to take some.",
        steps: [
          "She writes her goal: he takes two appointments a month.",
          "She asks the AI for ways he might react: guilt, 'I'm too busy', or anger.",
          "For each, she writes one calm reply in her own words, then asks the AI to play him so she can try them.",
          "She keeps a short list in her pocket: goal, opening line, two replies.",
        ],
        takeaway: "AI helps you guess the reactions. You decide what you'll settle for.",
      },
      {
        type: "example",
        title: "The confident rule that wasn't",
        context: "When it goes wrong",
        setup: "Nkechi plans to tell her landlord the broken boiler must be fixed 'within 24 hours by law', because an AI said so.",
        steps: [
          "Before the call, she looks for her local housing authority's official page on repairs.",
          "The rule there is different from what the AI said, and depends on the kind of repair.",
          "She changes her plan to quote the official page and keeps a link to it.",
          "She also notes a tenant advice line in case the landlord refuses.",
        ],
        takeaway: "AI can help you plan the talk, but rules and rights come from an official source.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which use of AI best prepares you for a hard talk with a relative?",
        options: [
          "Have it write the full speech so you can read it aloud word for word on the day",
          "Have it play your relative so you can practise your opening and your replies",
          "Have it send the message for you so the hard part happens without you there",
        ],
        answer: 1,
        explain: "Rehearsing builds confidence while keeping the words yours. A read-out script sounds stiff, and you should choose when and how to send anything.",
      },
      {
        type: "chat",
        goal: "Ask the AI to help you plan a hard talk: what you want, an opening line in plain words, and two likely reactions with how you might answer.",
        check: "The learner describes a real-seeming situation and asks for a plan with at least two of: their goal, an opening line, likely reactions or replies.",
        placeholder: "I need to ask my cousin to pay back the money she borrowed in the spring. I want to stay close. Help me plan what I want, an opening line, and two ways she might react.",
        hint: "Give the situation, what you want, and ask for an opening line and two reactions.",
      },
    ],
    recap: [
      "Before a hard talk, know what you want, your first line and your fallback.",
      "Ask the AI to play the other person and push back, then practise out loud.",
      "Use your own words on the day; a read-out script sounds stiff.",
      "Check rights, rules and legal points with an official source or advice service.",
    ],
    vocab: [
      { term: "Role-play", def: "Asking the AI to act as the other person so you can practise what you'll say." },
      { term: "Bottom line", def: "The least you will accept, decided before the talk starts." },
      { term: "Opening line", def: "The first sentence you say, which sets the tone for the rest." },
    ],
    tryIt: "Pick one talk you've been avoiding and write three lines: what you want, your first sentence, and what you'll do if it goes badly.",
  },

  "messages-that-land/thank-yous-toasts-and-speeches": {
    hook: "You have three minutes and a room full of people. Which story about the person will they still remember tomorrow?",
    goals: [
      "Give an AI real memories and a time limit so a speech comes back specific",
      "Choose what to keep and cut for the room you're speaking to",
      "Check every fact in a draft, especially in a memorial speech",
    ],
    examples: [
      {
        type: "example",
        title: "A toast at a niece's wedding",
        context: "Family: a wedding reception",
        setup: "Lupe has two minutes for a toast and is nervous about speaking.",
        steps: [
          "She gives the AI one story: her niece learned to ride a bike in Lupe's driveway and refused to quit for three hours.",
          "She asks for a toast under 250 words, warm and a little funny, ending with a glass raised to the couple.",
          "She cuts a line about 'two souls' and puts in the groom's name and how they met, which she knows.",
          "She reads it aloud twice with a timer: 1 minute 50.",
        ],
        takeaway: "One real story and a timer turn a generic toast into one the family remembers.",
      },
      {
        type: "example",
        title: "A retirement send-off at the office",
        context: "Work: a coworker retiring after many years",
        setup: "Farida is asked to say a few words for Joan, who ran the front office.",
        steps: [
          "She collects two short stories from coworkers, including how Joan kept a drawer of spare umbrellas for everyone.",
          "She asks the AI for a 2-minute speech using only those stories, with a thank-you to Joan's family.",
          "She removes a joke the AI wrote about Joan 'finally getting some rest', which Joan would dislike.",
        ],
        takeaway: "Ask people for small details. A spare-umbrella drawer says more than 'dedicated'.",
      },
      {
        type: "example",
        title: "The invented memory",
        context: "When it goes wrong",
        setup: "Celeste uses AI to help with words for her grandfather's memorial and gives only his name and job.",
        steps: [
          "The draft says he 'never missed a Sunday fishing trip with his grandchildren.' He didn't fish.",
          "Celeste realises the AI filled the gaps because she gave it so little.",
          "She writes down three real memories and asks again, saying 'use only these, invent nothing'.",
          "She reads the new draft to her mother, who adds one more detail and corrects a date.",
        ],
        takeaway: "With few details, AI invents. Give it real memories and have family check the facts.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "A toast at a family reunion: keep it or cut it?",
        bins: ["Keep it", "Cut it"],
        items: [
          { text: "The story of the year the barbecue caught fire and Uncle Ray saved the burgers", bin: 0 },
          { text: "A long list of everyone's names and where they live", bin: 1 },
          { text: "A line remembering Grandma, who started the reunions", bin: 0 },
          { text: "A dig at the cousin who didn't come last year", bin: 1 },
          { text: "A clear ending: 'To the next fifty years of this'", bin: 0 },
        ],
      },
      {
        type: "makeover",
        task: "You want to thank a neighbour who fed your cat for a week. Rewrite this prompt so the card sounds like a real thank-you.",
        weak: "Write a thank-you card for my neighbour.",
        weakReply: "Dear Neighbour, Thank you so much for your kindness and generosity. Your thoughtfulness means the world to us. We are so lucky to have such a wonderful neighbour. With heartfelt thanks.",
        check: "The rewrite says what the neighbour did (with at least one specific detail), the length or number of sentences, and the tone, and asks the AI to keep it plain.",
        hint: "Say what they did, one small detail, and ask for three plain sentences.",
      },
    ],
    recap: [
      "Specific details make thank-yous and toasts memorable; general praise does not.",
      "Give the AI real memories, a time or word limit, and the tone you want.",
      "Tell it to invent nothing, then check every fact yourself.",
      "Read it aloud with a timer and cut anything that could embarrass someone.",
    ],
    vocab: [
      { term: "Toast", def: "A short speech that ends with everyone raising a glass to someone." },
      { term: "Eulogy", def: "A speech at a funeral or memorial about the person who died." },
      { term: "Invented detail", def: "Something the AI wrote that sounds real but never happened." },
    ],
    tryIt: "Think of someone you owe a thank-you. Write down one specific thing they did, then ask an AI for three plain sentences around it.",
  },

  "messages-that-land/still-sounding-like-you": {
    hook: "Your friends would know in a second if a message wasn't from you. So why do AI drafts sound like nobody?",
    goals: [
      "Give an AI two or three samples of your own writing to match",
      "Spot and cut stiff phrases people rarely say out loud",
      "Keep a short list of your own habits and words you never use",
    ],
    examples: [
      {
        type: "example",
        title: "Customer messages for a home bakery",
        context: "Small business: a home bakery",
        setup: "Sunita takes cake orders on WhatsApp and wants faster replies that still sound like her.",
        steps: [
          "She pastes three replies she sent last month, each short and ending 'Thanks! S.'",
          "She asks: 'Match how I write. Draft a reply saying the birthday cake is ready Saturday after 10.'",
          "The draft is two lines and ends 'Thanks! S.'",
          "She saves the samples in a note so she can paste them again next time.",
        ],
        takeaway: "Samples do what descriptions can't. Keep a few handy.",
      },
      {
        type: "example",
        title: "A PTA update that lost its stiffness",
        context: "School: a volunteer parent group",
        setup: "Rosalind's draft update to other parents opens 'I am thrilled to announce the commencement of our spring fundraiser.'",
        steps: [
          "She reads it aloud and winces: she would never say that at the school gate.",
          "She cuts it to 'Spring fundraiser starts Monday. Here's how to help.'",
          "She tells the AI: 'Never use thrilled, commence or kindly. Short sentences only.'",
          "The next draft needs only one small fix.",
        ],
        takeaway: "Reading aloud catches stiff phrases. A 'never use' list stops them coming back.",
      },
      {
        type: "example",
        title: "When the AI made her too cheerful",
        context: "When it goes wrong",
        setup: "Yolanda asks for a 'warm, upbeat' message telling her book club she's stepping down as host.",
        steps: [
          "The draft is full of exclamation marks and 'So excited for this new chapter!!'",
          "She's not excited. She's tired, and a little sad to leave.",
          "She rewrites the prompt: 'Calm and kind. I'm sad to step back but it's the right time.' and pastes an old message to the group.",
          "The new draft sounds like her and the club replies with kind words.",
        ],
        takeaway: "Tell the AI how you feel, not just the mood you want. 'Upbeat' can override the truth.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "What helps an AI write most like you?",
        options: [
          "Describing your style in detail: warm, a bit funny, casual but still polite",
          "Pasting two or three short messages you sent, and listing words you never use",
          "Asking for three versions in different tones and picking the closest one",
        ],
        answer: 1,
        explain: "Real samples show sentence length, greetings and sign-offs, which a description leaves out. Picking from versions still starts from a stranger's voice.",
      },
      {
        type: "sort",
        title: "Keep or swap?",
        bins: ["Keep, it sounds like a person", "Swap for plainer words"],
        items: [
          { text: "Please find attached the menu", bin: 1 },
          { text: "Menu's attached", bin: 0 },
          { text: "At your earliest convenience", bin: 1 },
          { text: "When you get a minute", bin: 0 },
          { text: "We kindly request that you RSVP", bin: 1 },
        ],
      },
    ],
    recap: [
      "Show your voice with two or three real messages instead of describing it.",
      "Read drafts aloud and cut anything you'd never say to the person's face.",
      "Keep a 'never use' list and paste it with your samples.",
      "Tell the AI how you feel so the tone stays honest.",
    ],
    vocab: [
      { term: "Voice", def: "How your writing sounds: sentence length, greetings, sign-offs, favourite words." },
      { term: "Writing sample", def: "A real message you wrote, pasted in so the AI can copy its style." },
      { term: "Stiff phrase", def: "Formal wording people rarely say aloud, like 'do not hesitate to contact me'." },
    ],
    tryIt: "Find three messages you sent this week that sound like you, and save them in a note called 'My voice'.",
  },

  "messages-that-land/writing-to-family-in-another-language": {
    hook: "Your aunt reads only her own language, and you want her to hear your news from you. How do you make sure it says what you mean?",
    goals: [
      "Write plain, idiom-free sentences before you translate",
      "Tell the AI who the reader is and which respect form to use",
      "Check with a back-translation, and a bilingual person for important messages",
    ],
    examples: [
      {
        type: "example",
        title: "New baby news to grandparents",
        context: "Family: grandparents abroad",
        setup: "Farah wants to tell her husband's parents in Turkey that the baby has arrived.",
        steps: [
          "She writes plain English: 'Our son was born on Tuesday. He and I are both well. We will send photos tonight.'",
          "She asks the AI to translate it into Turkish for her parents-in-law, in a respectful, warm tone.",
          "She asks for a back-translation into English, and it matches.",
          "Her husband reads the Turkish before she sends it and changes one word to how his family says it.",
        ],
        takeaway: "Plain sentences plus a family member's quick read give the best result.",
      },
      {
        type: "example",
        title: "Condolences to a cousin",
        context: "Grief: a death in the family",
        setup: "Teodoro's cousin in the Philippines lost her mother, and he writes in English more easily than Tagalog.",
        steps: [
          "He writes what he wants to say in short sentences, without phrases like 'passed on to a better place'.",
          "He asks the AI for a Tagalog version and a note on what is respectful to say in a condolence message.",
          "He sends the draft to his aunt, who speaks both, and she softens one line.",
          "He sends it with a voice note in English saying he's thinking of them.",
        ],
        takeaway: "For grief, use AI for a first draft and a person for the final check.",
      },
      {
        type: "example",
        title: "The joke that didn't translate",
        context: "When it goes wrong",
        setup: "Marisol translates 'You're pulling my leg!' to reply to an uncle's message in Portuguese.",
        steps: [
          "Her uncle replies, confused, asking about her leg.",
          "She realises the idiom was translated word for word.",
          "She rewrites it plainly, 'You're joking!', and asks the AI to translate that instead.",
          "Now she asks for a back-translation every time she uses a phrase that isn't literal.",
        ],
        takeaway: "Idioms rarely survive translation. Say what you mean in plain words first.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You're writing to your elderly father-in-law in a language with a respectful form of 'you'. What should you tell the AI?",
        options: [
          "Just the message, since translation tools pick the right form by themselves",
          "Who he is to you, that he's older, and to use the respectful form throughout",
          "To keep it casual and friendly, so the message feels warm instead of formal",
        ],
        answer: 1,
        explain: "The AI can't tell who the reader is unless you say. Getting the respect form wrong can read as rude.",
      },
      {
        type: "makeover",
        task: "You want to tell your cousins abroad about a family reunion. Rewrite this prompt so the translation is clear and you can check it.",
        weak: "Translate: Hey guys, we're throwing a big bash for the whole clan in July, so save the date and don't bail on us!",
        weakReply: "[A word-for-word translation where 'throwing a bash', 'clan', 'save the date' and 'bail on us' may come out confusing or odd.]",
        check: "The rewrite uses plain sentences without idioms, gives the key facts (what, when, where), names the language and who will read it, and asks for a back-translation into English.",
        hint: "Swap the slang for plain words, add the date and place, name the language, and ask for it back in English.",
      },
    ],
    recap: [
      "Write short, plain sentences with no idioms before you translate.",
      "Tell the AI the language, who the reader is and which respect form to use.",
      "Ask for a back-translation into English to check the meaning.",
      "For grief, health, money or formal invitations, have a bilingual person read it first.",
    ],
    vocab: [
      { term: "Back-translation", def: "Translating the result back into your language to check the meaning stayed the same." },
      { term: "Idiom", def: "A phrase whose meaning isn't in its words, like 'over the moon'." },
      { term: "Respect form", def: "The polite way of addressing someone, such as an elder, that many languages build into their grammar." },
    ],
    tryIt: "Write a three-sentence message to a relative in plain English, have it translated, and ask a bilingual friend or family member to read it.",
  },
};
