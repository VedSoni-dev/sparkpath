import type { LessonExtra } from "@/lib/types";

export const EXTRAS_EVERYDAY_1: Record<string, LessonExtra> = {
  "ai-on-your-phone/get-set-up-in-five-minutes": {
    hook: "Three apps, the same logo, the same name. Only one is the real assistant. Can you tell which before you tap Install?",
    goals: [
      "Install the official assistant app and spot a look-alike",
      "Sign in and find the typing box, microphone, camera button and Settings",
      "Ask a first question with one real detail so the answer fits you",
    ],
    examples: [
      {
        type: "example",
        title: "The app with the extra words",
        context: "At home, installing the app",
        setup: "Gloria searches her phone's store for an AI assistant her niece recommended. Four results look almost the same.",
        steps: [
          "She notices one is called the assistant's name plus 'Pro Chat AI Plus', with a slightly different logo.",
          "She reads the developer line under each title. Only one matches the company her niece named.",
          "To be sure, she opens the company's website in her browser and taps its download link, which opens that same listing.",
          "She installs it and skips the others.",
        ],
        takeaway: "The developer name and the company's own link matter more than the logo or the number of stars.",
      },
      {
        type: "example",
        title: "The payment screen that came too early",
        context: "When it goes wrong",
        setup: "Hye-jin installs an app from an ad on social media. Before she can type anything, it asks her to start a weekly subscription.",
        steps: [
          "She pauses: she has not even asked a question yet.",
          "She checks the developer name and does not recognise it.",
          "She closes the app without paying and deletes it from her phone.",
          "She finds the official app through the company's website and starts on its free version.",
        ],
        takeaway: "A demand for money before you have tried anything is a reason to stop and check, not to pay.",
      },
      {
        type: "example",
        title: "A first question about the shop",
        context: "Running a small tailoring business",
        setup: "Olu runs a tailoring business from home and has the real app installed. He isn't sure what to ask first.",
        steps: [
          "He starts with something from his week: customers keep forgetting their fitting appointments.",
          "He asks: 'Write a short, friendly reminder text for a fitting appointment the day before. Leave a blank for the time.'",
          "He reads the draft, changes one phrase to sound like him, and saves it in his notes.",
        ],
        takeaway: "A small, real task with one detail is the quickest way to see what the assistant can do for you.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "The app you installed asks for your bank login so it can 'verify your identity' before you chat. What do you do?",
        options: [
          "Enter it, since banking-grade checks are a sign that an app takes safety seriously",
          "Close it, delete it, and reinstall from the company's own website link",
          "Enter only the card number, which is safer than giving the full login",
        ],
        answer: 1,
        explain: "An assistant never needs your bank login to answer questions, so this is a look-alike or a scam.",
      },
      {
        type: "chat",
        goal: "Ask the assistant for help with one small job from your week. Include one detail that only you would know.",
        check: "The learner asks for help with a specific everyday task and includes at least one personal detail about the situation, such as who it is for, a quantity, a time, or a constraint.",
        placeholder: "I host my book club on Thursday for 8 people. Suggest 3 easy snacks I can make the night before, no nuts.",
        hint: "Think of something you did or will do this week: a meal, a note, a stain, a plan.",
      },
    ],
    recap: [
      "Install from the App Store or Google Play, and check the developer name before you tap Install.",
      "The link on the assistant company's own website is the safest way to the real app.",
      "A demand for payment or your bank login before you have even asked a question is a warning sign.",
      "A first question with one real detail gets an answer that fits your situation.",
    ],
    vocab: [
      { term: "Look-alike app", def: "An app that copies a well-known app's name or logo to trick people into installing it." },
      { term: "Developer", def: "The company or person who made and published an app, shown under its name in the store." },
      { term: "Settings", def: "The screen where you control how the app works, such as your history and privacy choices." },
    ],
    tryIt: "Open your assistant app now and find the microphone, the camera or plus button, and Settings without asking anyone.",
  },

  "ai-on-your-phone/talk-instead-of-type": {
    hook: "Your hands are covered in flour and you need the next step of the recipe. Could you just ask out loud?",
    goals: [
      "Choose between dictation and a voice conversation for the moment you are in",
      "Say a request with what you need first, then the details",
      "Steer a spoken answer with words like 'shorter', 'slower' and 'next step'",
    ],
    examples: [
      {
        type: "example",
        title: "Dinner with what's in the fridge",
        context: "In the kitchen",
        setup: "Teresa is unpacking groceries and wants a dinner plan without stopping to type.",
        steps: [
          "She opens voice mode and says: 'I've got salmon, potatoes and green beans. Dinner for three in thirty minutes, one oven.'",
          "The assistant starts listing every step at once, so she says: 'Just tell me what to do first.'",
          "It gives one step, and she says 'next' each time she is ready.",
          "When it suggests a sauce she doesn't have, she says so and gets a swap.",
        ],
        takeaway: "Say what you have and your limits up front, then control the pace one step at a time.",
      },
      {
        type: "example",
        title: "A long note, dictated",
        context: "Writing to the kids' school",
        setup: "Fatima needs to tell the school about a change in pick-up, and typing on her phone is slow for her.",
        steps: [
          "She taps the microphone in the typing box and talks through what she wants to say.",
          "The words appear on screen; she sees 'Mrs. Gray' came out as 'Mrs. Grey' and fixes it.",
          "She sends it and asks the assistant to turn her words into a short, polite note.",
          "She reads the note and changes one line before copying it into an email.",
        ],
        takeaway: "Dictation lets you see and fix your words before they are sent, which suits longer messages.",
      },
      {
        type: "example",
        title: "Pricing for a market stall",
        context: "Planning a home bakery stall",
        setup: "Carmen is on a walk and wants to think aloud about prices for her first weekend market.",
        steps: [
          "She asks out loud: 'I'm selling cinnamon rolls, banana bread and cookies at a local market. Help me think through prices. Ask me questions first.'",
          "The assistant asks what her ingredients cost and what similar stalls charge.",
          "She answers out loud, rough numbers and all.",
          "It reads back a short summary, and she asks it to save that as a list she can look at later.",
        ],
        takeaway: "Asking it to ask you questions first turns a ramble into something useful.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Dictation or voice conversation?",
        bins: ["Dictate and read it first", "Voice conversation"],
        items: [
          { text: "A long message to your landlord about a leak", bin: 0 },
          { text: "Step-by-step help while you knead dough", bin: 1 },
          { text: "A note to the school with a teacher's name spelled right", bin: 0 },
          { text: "Talking through ideas for a party while folding laundry", bin: 1 },
          { text: "An email to a customer about a late order", bin: 0 },
        ],
        explain: "When the exact words matter, dictate and check. When your hands are busy, a back-and-forth conversation fits.",
      },
      {
        type: "chat",
        goal: "Write the request the way you would say it out loud: what you need first, then two or three details, then the kind of answer you want.",
        check: "The learner states a need, gives at least two details about their situation, and says what form or length of answer they want.",
        placeholder: "I need a packing list for a weekend at my sister's. Two kids, it might rain, we're driving. Short list, grouped by person.",
        hint: "Need first, details next, then 'give me a short list' or 'one step at a time'.",
      },
    ],
    recap: [
      "Dictation turns your speech into text you can check; voice mode talks back and forth.",
      "Start with what you need, then the details. Ordinary speech works fine.",
      "You set the pace: interrupt, ask for shorter, or ask for one step at a time.",
      "When exact names or numbers matter, read the words on screen before you send.",
    ],
    vocab: [
      { term: "Dictation", def: "Speaking into the microphone so your words are typed out for you to check and send." },
      { term: "Voice mode", def: "A spoken back-and-forth conversation where the assistant answers out loud." },
      { term: "Follow-up", def: "A next message that adjusts the answer, like 'shorter' or 'no nuts'." },
    ],
    tryIt: "Next time you cook, ask the assistant out loud for one step at a time and say 'next' when you are ready.",
  },

  "ai-on-your-phone/point-your-camera-and-ask": {
    hook: "A bill full of codes, a plant with brown spots, a label in tiny symbols. What if you could point your phone and ask?",
    goals: [
      "Pair a photo with a clear question about what you want to know",
      "Ask the assistant to read back what it sees and check it against the original",
      "Know which camera questions also need a pharmacist, doctor or the company itself",
    ],
    examples: [
      {
        type: "example",
        title: "Yellow leaves on the windowsill",
        context: "Caring for a houseplant",
        setup: "Lakshmi's plant has yellow leaves and she does not know its name.",
        steps: [
          "She takes a clear photo in daylight, showing the whole plant and one close-up leaf.",
          "She asks: 'What plant is this, and why might the leaves be going yellow? I water it twice a week and it sits by a north window.'",
          "It names a likely plant and says overwatering is a common cause, then asks how wet the soil feels.",
          "She checks the soil, waters less, and watches for new growth.",
        ],
        takeaway: "Two clear photos plus what you already do gets a better answer than one blurry picture alone.",
      },
      {
        type: "example",
        title: "Why the bill went up",
        context: "Checking a utility bill",
        setup: "Bernadette's electricity bill is higher than last month and the page is full of codes.",
        steps: [
          "She covers the account number and her address with a sticky note before taking the photo.",
          "She asks: 'Why is this bill higher than last month? Explain each charge in plain words and quote the amounts you read.'",
          "The assistant lists the charges; one amount it quotes does not match the paper because of glare.",
          "She points out the right number, gets a corrected explanation, and calls the company about the one charge she still does not understand.",
        ],
        takeaway: "Asking it to quote the numbers lets you catch misreads before you act on them.",
      },
      {
        type: "example",
        title: "Mushrooms in the lawn",
        context: "When it goes wrong",
        setup: "After a rainy week, Joyce's grandson finds mushrooms in the garden and wants to know if they are edible.",
        steps: [
          "Joyce photographs them and the assistant suggests a common edible type, sounding sure.",
          "She remembers that look-alike mushrooms can be poisonous and that a photo cannot settle it.",
          "She tells her grandson not to touch them and pulls them up with gloves.",
          "She keeps the photo in case she wants to ask a local expert out of curiosity.",
        ],
        takeaway: "An app's guess is never enough to eat anything wild. Some questions need a person or no risk at all.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You photograph a care label and the assistant says 'machine wash at 40, tumble dry low'. The symbols are tiny. What's the sensible move?",
        options: [
          "Ask it to describe each symbol it sees, then compare that with the label",
          "Wash at 40 but skip the dryer, which covers both possible readings",
          "Accept it, since laundry symbols are standard and hard to misread",
        ],
        answer: 0,
        explain: "Making it describe each symbol shows you what it saw, so you can spot a misread before you shrink the sweater.",
      },
      {
        type: "makeover",
        task: "Rewrite this question to go with a photo of a parking sign in a town you are visiting.",
        weak: "What does this say?",
        weakReply: "The sign gives parking restrictions for this area, including times and days when parking is limited.",
        check: "The rewrite says what the learner needs to decide (such as whether they can park now, for how long, or on what day and time) and asks the assistant to quote or list the exact times and days it reads on the sign.",
        hint: "Say the day and time it is now, and ask 'Can I park here, and for how long? Quote the times you read.'",
      },
    ],
    recap: [
      "A photo plus a question gets an answer; a photo alone gets a description.",
      "Ask it to read back the numbers, dates or symbols it sees, then check against the original.",
      "Cover account numbers and addresses before you take the picture.",
      "Wild food, medicines and urgent money demands need a person or official source as well.",
    ],
    vocab: [
      { term: "Misread", def: "When the assistant reads a number, word or symbol in a photo wrongly, often from glare or blur." },
      { term: "Read back", def: "Asking the assistant to repeat exactly what it sees so you can compare it with the real thing." },
      { term: "Identifier", def: "A detail that points to you or your account, like an account number or home address." },
    ],
    tryIt: "Photograph a care label or a food label at home and ask the assistant to explain each symbol it sees.",
  },

  "ai-on-your-phone/translate-on-the-spot": {
    hook: "Your relatives write in a language you only half read, and a new customer speaks another. Could your phone help you answer well?",
    goals: [
      "Translate text, a photo or a conversation with your phone",
      "Tell the assistant who the words are for and how formal to be",
      "Check a translation with a back-translation and confirm names, dates and numbers",
    ],
    examples: [
      {
        type: "example",
        title: "A note to an older relative",
        context: "Writing to family abroad",
        setup: "Rukhsana wants to thank her husband's grandmother for a gift, in Urdu, which she speaks a little but cannot write well.",
        steps: [
          "She writes what she wants to say in English, in her own words.",
          "She asks: 'Translate into Urdu for my husband's grandmother. Respectful and warm, the way a granddaughter-in-law would write.'",
          "She asks for a back-translation and sees one sentence now sounds too formal and stiff.",
          "She asks for that sentence to be warmer, checks again, then has her husband read it before sending.",
        ],
        takeaway: "Who it is for shapes the words, and the back-translation plus one fluent reader catches what you can't.",
      },
      {
        type: "example",
        title: "A customer at the door",
        context: "Running a home bakery",
        setup: "A new customer at Mei's door speaks Spanish and wants to order a birthday cake.",
        steps: [
          "Mei opens voice translation and sets the phone between them.",
          "They take turns speaking in short sentences, each hearing the other's words in their own language.",
          "For the date and price, Mei writes them on a notepad and shows the customer, who nods.",
          "Mei sends a short written order summary in Spanish and English so both have a record.",
        ],
        takeaway: "Voice translation handles the chat; anything with a date or price gets written down too.",
      },
      {
        type: "example",
        title: "A form at the clinic",
        context: "When it goes wrong",
        setup: "Ana Lucia's mother is given a hospital form in English, and they plan to translate it with a phone photo.",
        steps: [
          "The camera translation is mostly clear, but one line about medicines reads oddly.",
          "Ana Lucia realises a mistake here could affect her mother's care.",
          "She asks the front desk whether the hospital has the form in Portuguese or an interpreter.",
          "The hospital arranges an interpreter by phone, and they fill in the form together.",
        ],
        takeaway: "For medical, legal or official papers, phone translation is a starting point; ask for an interpreter or the official version.",
      },
    ],
    practice: [
      {
        type: "chat",
        goal: "Ask for a translation of a short message for someone real. Name the language, who it is for and the tone, and ask for a back-translation.",
        check: "The learner names a target language, says who the message is for or how formal it should be, and asks for a back-translation or a check in their own language.",
        placeholder: "Translate into Tagalog for my cousin's wedding card. Warm and a little playful: 'So happy for you both!' Then translate it back into English.",
        hint: "Who is it for, how should it sound, and 'then translate it back'.",
      },
      {
        type: "sort",
        title: "Phone translation is fine, or get an interpreter or official version?",
        bins: ["Phone translation is fine", "Get an interpreter or official version"],
        items: [
          { text: "Reading a restaurant menu on a family trip", bin: 0 },
          { text: "Signing a lease written in another language", bin: 1 },
          { text: "A birthday message to a cousin abroad", bin: 0 },
          { text: "A doctor explaining how to take a new medicine", bin: 1 },
          { text: "Chatting with a neighbour about their garden", bin: 0 },
          { text: "A school form about your child's allergy plan", bin: 1 },
        ],
        explain: "Everyday conversation and messages are fine; health, legal papers and official forms need a professional or the official version.",
      },
    ],
    recap: [
      "You can translate typed text, a photo of a sign or menu, or a live voice conversation.",
      "Say who the words are for and how formal to be.",
      "Ask for a back-translation, and write down names, dates, times and prices.",
      "For medical, legal and official matters, ask for an interpreter or the official translated version.",
    ],
    vocab: [
      { term: "Back-translation", def: "Turning a translation back into your own language to check the meaning stayed the same." },
      { term: "Formality", def: "How polite or casual the wording is, which changes with who you are writing to." },
      { term: "Interpreter", def: "A trained person who translates spoken words, often available at hospitals and offices." },
    ],
    tryIt: "Write a two-line message to someone who speaks another language, translate it, and read the back-translation before you send.",
  },

  "ai-on-your-phone/what-to-keep-private": {
    hook: "The assistant is helpful, friendly and always there. So what should never go into it, and where are the settings that matter?",
    goals: [
      "Find the history, memory and data settings in your assistant app",
      "Name what never goes into a chat: passwords, codes, account and ID numbers",
      "Rewrite a request so it keeps its usefulness but loses the private details",
    ],
    examples: [
      {
        type: "example",
        title: "Ten minutes in Settings",
        context: "Checking the app's settings",
        setup: "Nkechi has used her assistant for a month and wants to know what it keeps.",
        steps: [
          "She opens Settings from her name or picture and finds a section about data and history.",
          "She reads what each switch does, including one about using chats to improve the AI, and picks what she is comfortable with.",
          "She finds where to delete a single chat and where to delete all history.",
          "She writes down where these live so she can find them again.",
        ],
        takeaway: "Settings differ by app, so look once, choose on purpose and note where the delete button is.",
      },
      {
        type: "example",
        title: "A party invite without the details",
        context: "Planning a child's birthday",
        setup: "Imelda wants help with an invitation for her daughter's seventh birthday party.",
        steps: [
          "Her first draft of the request includes her daughter's full name, her school and their home address.",
          "She rewrites it: 'Write a fun invitation for a 7th birthday party at our home on [date] at [time]. Theme: dinosaurs.'",
          "The assistant writes the invitation with blanks for the details.",
          "She fills in the name and address herself in her phone's notes before sending it to parents.",
        ],
        takeaway: "Placeholders in brackets get you the same help; you fill in the real details outside the chat.",
      },
      {
        type: "example",
        title: "The code in the text message",
        context: "When it goes wrong",
        setup: "Gloria gets a text saying her bank account is locked and asking her to reply with the code just sent to her phone.",
        steps: [
          "She starts to paste the text and the code into the assistant to ask if it's real.",
          "She stops: the code itself should never be shared, with anyone or any app.",
          "She asks the assistant only about the message wording, and it lists warning signs of a scam.",
          "She calls her bank on the number on the back of her card, and the bank confirms nothing is wrong.",
        ],
        takeaway: "AI can point out warning signs, but the answer comes from the company on a number you already trust.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You'd like the assistant to remember your bakery's prices so you don't repeat them. Which detail is fine to have it remember?",
        options: [
          "The card number your customers pay into, so it can add it to invoices",
          "Your menu, prices and opening hours, which you already post publicly",
          "Your business bank login, so it can check whether an order was paid",
        ],
        answer: 1,
        explain: "Public business information is fine; card numbers and logins should never go into a chat.",
      },
      {
        type: "makeover",
        task: "Rewrite this request so you still get help but share nothing private.",
        weak: "My mum, Grace Adeyemi, born 2 June 1951, lives at 8 Park Road. Her pension number is [number]. Write a letter to the pension office saying she changed address.",
        weakReply: "Dear Sir or Madam, I am writing on behalf of Grace Adeyemi, born 2 June 1951, pension number [number], to inform you that she has moved from 8 Park Road...",
        check: "The rewrite still asks for a change-of-address letter to a pension office but removes or replaces with placeholders the person's full name, birth date, address and pension number, for example [name] and [old address].",
        hint: "Keep the task, swap every personal detail for a [placeholder] you fill in after.",
      },
    ],
    recap: [
      "Chats are usually saved, and some apps can use them to improve their AI unless you switch that off.",
      "Never share passwords, one-time codes, bank or card numbers, or ID numbers.",
      "Use [placeholders] for names, addresses and children's details, and fill them in yourself after.",
      "For a suspicious message, AI can list warning signs; the real answer comes from the company on a number you trust.",
    ],
    vocab: [
      { term: "Chat history", def: "The saved record of your past conversations with the assistant." },
      { term: "One-time code", def: "A short number sent to your phone to confirm it's you. Never share it." },
      { term: "Placeholder", def: "A blank like [name] that stands in for a private detail you add later." },
    ],
    tryIt: "Open your assistant's Settings today and find where to see, turn off and delete your chat history.",
  },
};
