import type { LessonExtra } from "@/lib/types";

export const EXTRAS_EVERYDAY_12: Record<string, LessonExtra> = {
  "independent-living-with-ai/read-anything-letters-labels-menus": {
    hook: "A letter with tiny print, a tin with no reading glasses nearby, a menu in a dim restaurant. What if your phone could read them to you?",
    goals: [
      "Take a clear photo and ask the AI to read it back in plain words",
      "Cover reference numbers, signatures and dates of birth before sharing",
      "Check dates and amounts against the paper yourself",
    ],
    examples: [
      {
        type: "example",
        title: "The council tax letter",
        context: "At home: a letter in small print",
        setup: "Wilfred gets a two-page letter about his council tax. The print is small and the wording is heavy going.",
        steps: [
          "He lays it flat by the window and covers the reference number with a sticky note.",
          "He photographs each page and asks: 'Read this in short sentences. What has changed, and do I need to do anything?'",
          "The AI says the yearly amount has gone up and the monthly payments change from April, but there is nothing to send back.",
          "He finds the new monthly figure on the paper and checks it matches before writing it in his notebook.",
        ],
        takeaway: "Short sentences and one clear question turn a heavy letter into a quick answer. The paper confirms the figure.",
      },
      {
        type: "example",
        title: "Choosing lunch in a dim café",
        context: "Eating out with a friend",
        setup: "Rosalind can't make out the menu on a chalkboard behind the counter, and the light is low.",
        steps: [
          "She photographs the board and asks the AI to read out the lunch dishes and their prices in a list.",
          "She asks it to mark any dish that mentions nuts, because her friend avoids them.",
          "The AI lists six dishes and marks one salad that mentions walnuts.",
          "Her friend still asks the person at the counter, because a menu board doesn't list everything in a dish.",
        ],
        takeaway: "The AI reads the board for you. For allergies, the kitchen is the one to ask.",
      },
      {
        type: "example",
        title: "A misread date",
        context: "When it goes wrong",
        setup: "Desmond asked the AI to read a hospital letter. It said his appointment was on the 3rd.",
        steps: [
          "The photo was taken at an angle, and the date was in a smudged corner.",
          "Before writing it down, he looks at the letter with his magnifier. It says the 8th, not the 3rd.",
          "He takes a closer, flatter photo of just that corner, and the AI now reads the 8th.",
          "He writes the 8th on his calendar, copied from the paper.",
        ],
        takeaway: "Smudged numbers fool AI too. Check dates and amounts on the paper before you act on them.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Good photo, or take it again?",
        bins: ["Good enough to use", "Take it again"],
        items: [
          { text: "The page is flat, in daylight, with all four corners showing", bin: 0 },
          { text: "Half the page is in shadow from your hand", bin: 1 },
          { text: "The bottom of the letter is cut off", bin: 1 },
          { text: "A close-up of one paragraph, sharp and well lit", bin: 0 },
          { text: "The page is curled and the print near the fold is blurry", bin: 1 },
        ],
      },
      {
        type: "quiz",
        question: "Which question gets the most useful answer about a letter you've photographed?",
        options: [
          "Can you read this letter to me and summarise it?",
          "Who sent this, what do I need to do, and by when?",
          "Is this letter important, or can I safely ignore it?",
        ],
        answer: 1,
        explain: "Asking for the sender, the action and the date gets you the three things you need to decide what to do.",
      },
    ],
    recap: [
      "Lay the page flat, use good light, and get the whole page in the photo.",
      "Cover reference numbers, signatures and your date of birth first.",
      "Ask: who sent it, what do I need to do, and by when?",
      "Check dates and amounts on the paper before you act.",
    ],
    vocab: [
      { term: "Large print", def: "Text shown in a bigger size so it's easier to read. You can ask the AI to reply in short lines you can enlarge." },
      { term: "Read aloud", def: "When a phone or app speaks text out loud. Many phones can do this; ask a family member to help switch it on." },
      { term: "Reference number", def: "The number a company or office uses to find your file. Keep it private when sharing a letter." },
    ],
    tryIt: "Find one letter or label you've been putting off. Cover the numbers, take a photo, and ask: 'What do I need to do, and by when?'",
  },

  "independent-living-with-ai/medicines-and-appointments-straight": {
    hook: "A leaflet folded twenty times, a new tablet with new rules, and five minutes with the doctor. Can an AI help you keep it all straight?",
    goals: [
      "Use the AI to read leaflets and explain medicine words in plain English",
      "Make a blank medicines sheet and fill it in yourself, off the chat",
      "Prepare questions for an appointment, and leave dose decisions to your pharmacist or doctor",
    ],
    examples: [
      {
        type: "example",
        title: "The leaflet in the box",
        context: "A new prescription",
        setup: "Gwendolyn has a new tablet. The leaflet inside is long and the print is tiny.",
        steps: [
          "She photographs the section headed 'How to take' and asks the AI to read it in large print, in short sentences.",
          "It explains that 'take with or after food' means with a meal or just after one, not on an empty stomach.",
          "She notices the leaflet mentions a side effect she's had before, and writes it down as a question.",
          "She rings her pharmacist with that question instead of asking the AI what to do.",
        ],
        takeaway: "The AI makes the leaflet readable. Questions about your own body go to the pharmacist.",
      },
      {
        type: "example",
        title: "A sheet for the kitchen drawer",
        context: "Getting organised at home",
        setup: "Kwame takes four medicines at different times and wants one clear page to keep track.",
        steps: [
          "He asks the AI for a blank weekly sheet in large print with columns for name, what it's for, how much and when.",
          "He prints it and fills it in by hand, copying each line from the labels on his boxes.",
          "He takes it to his pharmacy and asks them to look it over.",
          "The pharmacist spots that one tablet should be taken in the morning, not with dinner, and he corrects it.",
        ],
        takeaway: "The AI made the layout. The labels and the pharmacist made it right, and his list never went into a chat.",
      },
      {
        type: "example",
        title: "Five minutes with the doctor",
        context: "Before an appointment",
        setup: "Yvette has a short appointment about her sleep and always forgets what she meant to ask.",
        steps: [
          "She tells the AI in general words: trouble sleeping for two months, waking at four, tired in the afternoon.",
          "She asks for five short questions, in large print, with space to write the answers.",
          "She crosses out one question that doesn't fit her, and adds one about her afternoon nap.",
          "In the appointment she reads from the sheet and writes the doctor's answers underneath.",
        ],
        takeaway: "A short list of your own questions helps you use a short appointment well.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You missed this morning's tablet and it's now lunchtime. What should you do?",
        options: [
          "Ask the AI whether to take it now or wait until tomorrow morning",
          "Check the leaflet's missed-dose section, and ring your pharmacist if unsure",
          "Take two tomorrow morning so the week's total stays the same",
        ],
        answer: 1,
        explain: "The leaflet usually covers missed doses, and the pharmacist can answer for your exact medicine.",
      },
      {
        type: "makeover",
        task: "Rewrite this so you get a medicines sheet without sharing your list.",
        weak: "Here's everything I take: [full list of medicines, doses and times, with my name]. Make me a chart.",
        weakReply: "Here is your chart, with your name at the top and each medicine, dose and time filled in from your message.",
        check: "The rewrite asks for a blank or empty chart or sheet (no medicine names or doses typed in), and mentions at least one layout need such as large print, columns, days of the week or times of day.",
        hint: "Ask for the empty boxes in large print, then fill them in by hand.",
      },
    ],
    recap: [
      "The AI can read leaflets and explain medicine words in plain English.",
      "Make a blank sheet with the AI and fill it in yourself from the labels.",
      "Doses, times, missed tablets and mixing medicines go to your pharmacist or doctor.",
      "Take a short list of your own questions to every appointment.",
    ],
    vocab: [
      { term: "Patient leaflet", def: "The folded paper inside a medicine box that explains how to take it and what to watch for." },
      { term: "Dose", def: "How much of a medicine you take at one time." },
      { term: "Repeat prescription", def: "A prescription for a medicine you take regularly, which you can reorder without a new appointment each time." },
    ],
    tryIt: "Ask the AI for a blank large-print medicines sheet. Print it and fill it in by hand from your boxes, then show it to your pharmacist.",
  },

  "independent-living-with-ai/getting-around-and-travel": {
    hook: "Two buses, a station with too many stairs, and a train that may be late. Could you plan the trip so it fits you?",
    goals: [
      "Tell the AI where, when and what makes travel hard for you",
      "Ask for spare time and a backup in every plan",
      "Check times and fares with the transport company before you go",
    ],
    examples: [
      {
        type: "example",
        title: "The Tuesday trip to the market",
        context: "A regular local journey",
        setup: "Ambrose wants to go to the town market on Tuesdays without driving, and his knees don't like hills.",
        steps: [
          "He tells the AI the area he lives in, the market, and that he wants to avoid hills and long walks.",
          "It suggests a bus from the main road and says to check the route on the bus company's site.",
          "He checks the company's website with his neighbour and finds the times for Tuesdays.",
          "He writes the times and the stop name on a card for his wallet.",
        ],
        takeaway: "The AI points you to a route. The company's own timetable gives you the times you can trust.",
      },
      {
        type: "example",
        title: "Visiting family by train",
        context: "A longer trip with luggage",
        setup: "Margarethe is visiting her son three hours away and has a suitcase. Changing trains worries her.",
        steps: [
          "She asks the AI for routes with as few changes as possible, and what to ask the rail company about help with luggage.",
          "It suggests asking whether the stations offer booked help, and whether the change station has lifts.",
          "She phones the rail company, who tell her about the help available on her route.",
          "She asks the AI for a short packing list and a note of what to do if her train is late.",
        ],
        takeaway: "Asking the AI what to ask is as useful as asking for the route.",
      },
      {
        type: "example",
        title: "The timetable photo",
        context: "At the bus stop",
        setup: "Hamish is at an unfamiliar stop and the timetable is in small print behind scratched plastic.",
        steps: [
          "He photographs it and asks the AI for buses to the hospital after 1pm on weekdays, in large print.",
          "It lists three times. One looks odd: 1:05 and then 1:10.",
          "He zooms in on the photo himself and sees the second one is 2:10.",
          "He goes with the 1:05 and keeps the 2:10 as his backup.",
        ],
        takeaway: "Columns of small numbers are easy to misread. Check the line the AI picked.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Trust the AI, or check with the company?",
        bins: ["Fine from the AI", "Check with the company"],
        items: [
          { text: "Ideas for what to pack for a weekend away", bin: 0 },
          { text: "The time of the last bus home on a Sunday", bin: 1 },
          { text: "Questions to ask about help at the station", bin: 0 },
          { text: "Today's fare for a return train ticket", bin: 1 },
          { text: "Whether a station has a working lift", bin: 1 },
        ],
      },
      {
        type: "chat",
        goal: "Ask the AI for a backup plan for a trip you make often: what to do if the bus doesn't come, if you feel unwell, or if your phone battery dies.",
        check: "The learner names a trip or kind of journey and asks for a backup, a plan B, or what to do if something goes wrong.",
        placeholder: "I take the bus to my friend's on Wednesdays. What should my backup be if the bus doesn't come, or if my phone runs out of battery...",
        hint: "Name the trip, then ask: 'What if...?'",
      },
    ],
    recap: [
      "Give the area you start from, not your address.",
      "Say when you need to arrive and what makes travel hard for you.",
      "Ask for spare time and a backup in every plan.",
      "Check times, fares and station help with the transport company.",
    ],
    vocab: [
      { term: "Step-free", def: "A route or station you can use without stairs, using lifts or ramps instead." },
      { term: "Live times", def: "Up-to-date arrival times shown by many transport companies on their website, app or at the stop." },
      { term: "Backup plan", def: "What you'll do if the first plan doesn't work, like a later bus or a taxi number." },
    ],
    tryIt: "Pick one trip you make often. Ask the AI for a plan with spare time and a backup, then check the times on the company's own site.",
  },

  "independent-living-with-ai/learn-something-new-at-any-age": {
    hook: "Always meant to learn Spanish, the names of the stars, or how the grandkids' game works? A patient tutor is now in your pocket.",
    goals: [
      "Tell the AI what you want to learn, what you know and how you like to be taught",
      "Set a small, regular goal and use quizzes to make it stick",
      "Check facts that matter in a second trusted source",
    ],
    examples: [
      {
        type: "example",
        title: "Phrases before a trip",
        context: "Learning a language",
        setup: "Florence is visiting her grandson in Portugal in the spring and knows no Portuguese.",
        steps: [
          "She tells the AI: total beginner, travelling in spring, wants to greet people and order food.",
          "She asks for five phrases a day, with how to say them written the way they sound.",
          "Each morning she asks for a quick quiz on yesterday's phrases before the new ones.",
          "She asks her grandson to check her pronunciation on their weekly video call.",
        ],
        takeaway: "Small daily pieces with a quiz build up. A real speaker checks the sounds.",
      },
      {
        type: "example",
        title: "Understanding the grandkids' game",
        context: "Keeping up with family",
        setup: "Clement's granddaughter talks nonstop about a building game, and he'd like to follow along.",
        steps: [
          "He asks the AI to explain the game to someone who has never played a video game, in short steps.",
          "He asks what words she might use, like 'survival mode', and what they mean.",
          "He asks for three questions he could ask her that show real interest.",
          "On the next call, he asks one, and she spends ten minutes showing him her castle.",
        ],
        takeaway: "Learning a little about what they love gives you better conversations, and the expert is your grandchild.",
      },
      {
        type: "example",
        title: "The wild garlic mix-up",
        context: "When it goes wrong",
        setup: "Ottilie asked the AI how to spot wild garlic on her walks. It described the leaves and the smell.",
        steps: [
          "She found leaves that looked right and nearly picked them.",
          "She remembered the lesson: anything you'll eat gets a second check.",
          "Her library's plant guide warned that some poisonous plants have similar leaves.",
          "She decided to join a local foraging walk with an expert before picking anything.",
        ],
        takeaway: "For anything you'll eat or rely on, the AI starts the learning; a trusted source or expert finishes it.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which learning goal is most likely to last more than a few weeks?",
        options: [
          "Become fluent in French by the end of this year",
          "Fifteen minutes of French, three mornings a week",
          "Learn French whenever there's a spare afternoon",
        ],
        answer: 1,
        explain: "A small goal on fixed days is easy to keep, and you can grow it later.",
      },
      {
        type: "makeover",
        task: "Rewrite this so the AI checks what you've learned instead of just telling you more.",
        weak: "Tell me more about the stars.",
        weakReply: "The night sky contains thousands of visible stars, grouped into constellations. The brightest star in the night sky is Sirius. Stars are giant balls of hot gas, and their colour shows their temperature.",
        check: "The rewrite asks the AI to quiz, test or question the learner, or to have the learner explain something back, on a topic they have been learning.",
        hint: "Ask: 'Quiz me on what we covered last time, one question at a time.'",
      },
    ],
    recap: [
      "Tell the AI what you want, what you know, and how you like to learn.",
      "Ask for one step at a time, with a pause to try it yourself.",
      "Keep a small, regular goal and start each session with a quick quiz.",
      "Check facts that matter in a second trusted source.",
    ],
    vocab: [
      { term: "Tutor mode", def: "Asking the AI to teach in small steps and quiz you, instead of giving a long answer." },
      { term: "Teach-back", def: "Explaining what you learned in your own words, to check you understood it." },
      { term: "Second source", def: "Another trusted place, like a library book or official website, used to check a fact." },
    ],
    tryIt: "Pick one thing you've always wanted to learn and ask the AI for a five-minute first lesson with a quiz at the end.",
  },

  "independent-living-with-ai/check-before-you-click-or-pay": {
    hook: "A text says your parcel is stuck. An email says your account is locked. Before you tap anything, do you have a routine?",
    goals: [
      "Use the same four steps every time: stop, look, ask, call",
      "Ask the AI for warning signs and what it can't check, not a yes or no",
      "Check with a number you already trust before you click or pay",
    ],
    examples: [
      {
        type: "example",
        title: "The locked account email",
        context: "An email on a quiet morning",
        setup: "Bernard gets an email saying his online shopping account is locked and he must log in through a link today.",
        steps: [
          "Stop: he notices the 'today' and puts the kettle on instead of clicking.",
          "Look: the sender's address is a jumble of letters, not the shop's name.",
          "Ask: he pastes the words, without his name, into the AI, which points out the deadline and the odd sender.",
          "Call: he opens the shop's app he already uses. His account is fine and there's no message there.",
        ],
        takeaway: "Going to the account through your own app, not the link, answers the question for certain.",
      },
      {
        type: "example",
        title: "The phone call from 'the bank'",
        context: "A call that feels official",
        setup: "A caller tells Esperanza her card has been used abroad and asks her to read out the code just sent to her phone.",
        steps: [
          "Stop: she remembers that a real bank won't ask her to read out a code like that.",
          "She says she'll call back and hangs up.",
          "She waits a few minutes, or uses a different phone, so the line is clear.",
          "Call: she rings the number on the back of her card. The bank says the call was not from them.",
        ],
        takeaway: "Hang up and call the number on your card. A real bank won't mind you checking.",
      },
      {
        type: "example",
        title: "When the AI said 'looks fine'",
        context: "When it goes wrong",
        setup: "Lionel pasted a text about a tax refund into the AI. It said the message looked like it could be genuine.",
        steps: [
          "The message asked for his bank details through a link to claim the refund.",
          "He almost tapped it, then remembered: the AI can't see where a link goes.",
          "He typed the tax office's official website into his browser himself and searched for refunds.",
          "The site had a page warning about fake refund texts that look just like his. He deleted the message.",
        ],
        takeaway: "The AI is a second pair of eyes, not the final word. The official source decides.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A caller says they're from your bank and gives you a number to ring back to check. What do you do?",
        options: [
          "Ring the number they gave, since calling back is the safe thing to do",
          "Ring the number on the back of your card, from a different phone if you can",
          "Ask the caller a security question that only the real bank would know",
        ],
        answer: 1,
        explain: "A number given by the caller could lead straight back to them. Use one you found yourself.",
      },
      {
        type: "sort",
        title: "Warning sign, or normal?",
        bins: ["Warning sign", "Normal"],
        items: [
          { text: "You must act within the hour or lose your money", bin: 0 },
          { text: "Pay with gift cards or a money transfer app", bin: 0 },
          { text: "A receipt for something you really did order", bin: 1 },
          { text: "Read out the code we just sent to your phone", bin: 0 },
          { text: "Keep this between us, don't tell your family", bin: 0 },
          { text: "A reminder from your surgery about a booked appointment", bin: 1 },
        ],
      },
    ],
    recap: [
      "Stop: anything urgent is a reason to slow down.",
      "Look: who sent it, and what does it want you to do?",
      "Ask: get the AI to list warning signs and what it can't check.",
      "Call: use a number you already trust, never one in the message.",
      "Never share a one-time code, and never pay with gift cards.",
    ],
    vocab: [
      { term: "One-time code", def: "A short number texted to you to prove it's really you. Never read it out or type it in for anyone who contacted you." },
      { term: "Trusted number", def: "A phone number you found yourself, like the one on the back of your bank card or on a paper bill." },
      { term: "Link", def: "Words or an address in a message that open a website when tapped. It can lead somewhere different from what it says." },
    ],
    tryIt: "Write down your bank's number from the back of your card and your energy company's number from a paper bill, and keep them by the phone.",
  },
};
