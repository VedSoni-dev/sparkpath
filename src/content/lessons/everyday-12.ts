import type { Lesson } from "@/lib/types";
import { card, quiz, chat, makeover, sort, compare, cel, lesson } from "./_helpers";

export const EVERYDAY_12: Record<string, Lesson[]> = {
  "independent-living-with-ai": [
    lesson("read-anything-letters-labels-menus", "Read anything: letters, labels, menus", 0, 10, [
      card(
        "Your phone's camera can read for you",
        [
          "Small print on a letter, a tin or a menu does not have to beat you. Take a clear photo with your phone's camera and ask an AI assistant to read it back in large print, or out loud if your phone can speak its replies.",
          "A good photo makes all the difference. Lay the page flat, use daylight or a bright lamp, and fit the whole page in the picture. If one part is blurry, take another photo of just that part.",
        ],
        "wave",
        [
          { label: "Vague", text: "\"What is this?\"" },
          { label: "Useful", text: "\"Read this letter to me in short sentences. Who is it from, what do they want me to do, and by what date?\"" },
        ],
      ),
      card(
        "Cover the private numbers first",
        [
          "Before you take the photo, put a sticky note or your thumb over reference numbers, account numbers, your date of birth and your signature. The AI does not need them to explain what a letter means.",
          "Then check the important bits against the paper yourself. If the AI says the reply date is the 14th, find the 14th on the page. It can misread a smudged number, just as tired eyes can.",
        ],
        "think",
      ),
      compare(
        "A letter from the pension office",
        [
          "Everything at once",
          "[photo of the whole letter, reference number showing] what does this mean",
          "This letter is from the pension service regarding your entitlement. It references your account and discusses changes to payment arrangements, as well as your options going forward and further information.",
        ],
        [
          "Covered and specific",
          "I've covered my reference number. Read this letter to me in short, plain sentences. Tell me: who sent it, what has changed, what I need to do, and by what date. Say if any part of the photo was hard to read.",
          "Sent by: the pension office. What changed: the day your payment arrives moves from Monday to Thursday. What to do: nothing, unless your bank details are wrong. Date: from next month. The bottom line of the photo is blurry, so check the phone number there yourself.",
        ],
        "The second ask kept the numbers private and got four clear answers, plus a warning about the part it could not read.",
      ),
      sort(
        "Fine to photograph, or cover it first?",
        ["Fine to photograph", "Cover it first"],
        [
          ["The ingredients list on a packet of biscuits", 0],
          ["The reference number at the top of a tax letter", 1],
          ["The menu at the café where you're having lunch", 0],
          ["Your signature at the bottom of a form", 1],
          ["The paragraph that explains a change to your rent", 0],
          ["Your date of birth printed on a letter", 1],
        ],
        "The AI needs the words that explain things, not the numbers that identify you.",
      ),
      quiz(
        "The AI reads your water bill and says the payment is due on the 18th. What's the sensible next step?",
        [
          "Find the date on the paper bill and check that it really says the 18th",
          "Write the 18th on the calendar, since the AI read it straight from the bill",
          "Ask the AI a second time, and if it says the 18th again, you can trust it",
        ],
        0,
        "The paper is the source. A quick look at the date yourself catches a misread number.",
      ),
      chat(
        "Pick something real with small print: a letter, a label, a leaflet or a menu. Cover any private numbers. Tell the AI what it is, and ask it to read it back in short, plain sentences and tell you what, if anything, you need to do.",
        "The learner describes or shares a letter, label, menu or leaflet and asks the AI to read it, explain it in plain words, or say what they need to do. Lenient on wording.",
        "This is a letter from my energy company. I've covered my account number. Read it to me in short sentences and tell me if I need to do anything, and by when...",
        "Say what it is first, then ask: 'What do I need to do, and by when?'",
      ),
      cel("Clear Reader", 30, "Small print doesn't stop you any more."),
    ]),

    lesson("medicines-and-appointments-straight", "Medicines and appointments straight", 1, 11, [
      card(
        "A reading helper, not your pharmacist",
        [
          "An AI assistant can read the tiny leaflet in a medicine box in large print. It can explain words like 'twice daily with food' in plain English, and help you write questions before you see the doctor.",
          "It never decides your medicines. Doses, times, skipping a tablet or adding something new are questions for your pharmacist or doctor, every time, even when the AI sounds sure.",
        ],
        "wave",
      ),
      card(
        "Your medicines list stays with you",
        [
          "You don't need to type your full list of medicines into a chat. Ask the AI for a blank sheet with clear boxes, print it in large type, and fill it in yourself by hand.",
          "For general questions, leave out your name and other details. 'What does take on an empty stomach mean?' gets the same useful answer without anything personal in it.",
        ],
        "think",
        [
          { label: "Shares too much", text: "\"Here are all my medicines and doses, my name and my doctor's surgery. Make my chart.\"" },
          { label: "Keeps it private", text: "\"Make me a blank weekly medicines chart in large print with columns for the name, what it's for, how much and when. Leave the boxes empty.\"" },
        ],
      ),
      sort(
        "Ask the AI, or ask your pharmacist or doctor?",
        ["The AI can help", "Ask your pharmacist or doctor"],
        [
          ["Explain what 'take on an empty stomach' means", 0],
          ["Whether to skip tonight's tablet because you feel dizzy", 1],
          ["A blank large-print chart for the week's medicines", 0],
          ["Whether a cold remedy is safe with your heart tablets", 1],
          ["A short list of questions for Tuesday's appointment", 0],
          ["Whether to take a missed dose late or wait for the next one", 1],
        ],
        "The AI helps you read, plan and prepare. Anything that could change what goes in your body goes to a real person.",
      ),
      quiz(
        "While making your chart, the AI suggests moving your evening tablet to the morning to keep things simpler. What do you do?",
        [
          "Move it to the morning, since one time of day is easier to remember",
          "Keep taking it as prescribed, and ask your pharmacist about the idea",
          "Ask the AI to double-check that a morning dose is fine for that tablet",
        ],
        1,
        "Some tablets are timed on purpose. Only your pharmacist or doctor can say whether a change is safe for you.",
      ),
      makeover(
        "Rewrite this so the AI helps you get the most from a short appointment.",
        "What should I ask my doctor?",
        "Great question! It's always good to be prepared. You might ask about your general health, any medications you're on, lifestyle changes like diet and exercise, and whether you need any tests.",
        "The rewrite says what the appointment is about (a symptom, a check-up or a test result, in general words), mentions something that has changed or worries the learner, and asks for a short list of questions or a large-print note to take along. No full name or medicine list needed.",
        "Say what the visit is for, what's changed lately, and ask for five questions in large print.",
      ),
      chat(
        "Think of a real appointment coming up, or one you'd like to book. Tell the AI in general words what it's for and what has changed lately. Ask for a short list of questions to take with you, in large print, with space to write the answers.",
        "The learner names a type of appointment or health topic in general words and asks for questions, a checklist or a note to take along. Lenient: any appointment or health worry counts.",
        "I'm seeing the doctor next week about my knee. It's been stiff in the mornings for a month. Give me five short questions to ask, in large print, with space to write answers...",
        "General words are enough: 'my knee', 'my blood pressure check', 'my eye test'.",
      ),
      cel("Well Prepared", 30, "You go in with questions and come out with answers."),
    ]),

    lesson("getting-around-and-travel", "Getting around and travel", 2, 10, [
      card(
        "Tell it what makes a trip hard for you",
        [
          "An AI assistant plans a better journey when it knows your real needs. Say roughly where you're starting from (the area, not your address), where you're going, when you need to be there, and what is hard for you: stairs, long walks, standing, or changing buses.",
          "Then ask for a plan with spare time built in and a backup if a bus doesn't come. A plan with ten minutes to spare is much calmer than one that only works if everything runs on time.",
        ],
        "wave",
      ),
      card(
        "Times and fares: check the official source",
        [
          "AI can be out of date on bus times, train times, fares and routes. Use its plan to know what to look for, then check the times on the transport company's own website, its phone line, or the timetable at the stop.",
          "You can also photograph a timetable at the stop and ask the AI to read it back in large print, or pick out the buses after ten o'clock on a Saturday. Small columns of numbers are where both eyes and AI slip, so check the line it picked.",
        ],
        "think",
      ),
      compare(
        "Getting to a hospital appointment",
        [
          "Just the destination",
          "How do I get to the hospital?",
          "You can reach the hospital by car, taxi, bus or train. Many hospitals have parking available. Check the hospital's website for directions and visiting hours.",
        ],
        [
          "Needs and timing",
          "I need to get from the town centre to the hospital's eye clinic for 10:30 on a Thursday. I don't drive, and long walks and stairs are hard for me. Give me bus options with time to spare, and a backup if the bus is late. Tell me what to check on the bus company's site.",
          "Option 1: a bus from the town centre that stops near the hospital's main entrance; aim for one that arrives by 10:00. Option 2: a taxi from the rank, as a backup. Check: the current Thursday times on the bus company's website, and which entrance is nearest the eye clinic (ask the hospital when you confirm the appointment).",
        ],
        "Saying when, what's hard for you and that you want a backup turned a vague answer into a plan, with clear things to check.",
      ),
      quiz(
        "The AI says the number 7 bus runs every 15 minutes on Sundays. You're planning to visit family on Sunday. What do you do?",
        [
          "Trust it, because bus routes tend to stay the same for years at a time",
          "Check the Sunday times on the bus company's website or at the stop",
          "Ask the AI where it got that from, and go if it names the company",
        ],
        1,
        "Sunday timetables are often different and change over time. The company's own timetable is the one to trust.",
      ),
      chat(
        "Plan a real trip: a regular journey (to the shops, the doctor, a friend's) or a visit to family further away. Tell the AI the area you start from, where you're going, when you need to arrive, and what is hard for you. Ask for a plan with spare time and a backup.",
        "The learner names a destination or kind of trip and gives at least one real need (a time to arrive, no driving, difficulty with walking, stairs or luggage) and asks for a plan, options or a backup.",
        "I want to visit my daughter two towns away on Saturday, arriving around lunchtime. I don't drive and I find stations with lots of stairs hard. Give me options with time to spare and a backup...",
        "Start, destination, arrival time, and the one thing that makes travel hard.",
      ),
      cel("Trip Planner", 30, "You plan journeys that fit you, and check the times."),
    ]),

    lesson("learn-something-new-at-any-age", "Learn something new at any age", 3, 10, [
      card(
        "A tutor that never tires of questions",
        [
          "An AI assistant will explain the same thing five ways and never sigh. Tell it what you want to learn, what you already know, and how you like to learn: one step at a time, with everyday examples, and with a pause for you to try before it moves on.",
          "It's good for a language before a trip, the names of birds in your garden, the history of your town, or finally understanding what your grandkids mean by a 'server'.",
        ],
        "wave",
        [
          { label: "Vague", text: "\"Teach me Italian.\"" },
          { label: "Useful", text: "\"I'm visiting family in Italy in spring and know no Italian. Teach me five useful phrases a day, slowly, with how to say them, then quiz me.\"" },
        ],
      ),
      card(
        "Small goals, and check what matters",
        [
          "A small, regular goal is easier to keep than a big one. Fifteen minutes on three mornings a week fits around the rest of life. Ask the AI to start each session with a short quiz on last time, so it sticks.",
          "AI can state a wrong date or fact with confidence. For things that matter, like whether a wild plant is safe to eat or a fact you'll tell the family, check a second trusted source, such as a library book or a museum's own website.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI teaches you in a way that suits you.",
        "Teach me about birds.",
        "Birds are warm-blooded animals with feathers, beaks and wings. They are found on every continent and belong to the class Aves. Scientists think they are closely related to dinosaurs.",
        "The rewrite says what about the topic the learner wants (for example, birds in their garden or a specific skill), what they already know or their starting level, and how they want to be taught (small steps, examples, a quiz, a pause to practise, or a time limit).",
        "Say what part you want, what you already know, and how: small steps and a quiz.",
      ),
      quiz(
        "The AI explains how to send a photo by email, but you get lost at the third step. What's the best thing to do?",
        [
          "Start again with a new topic, since this one seems too fiddly to learn",
          "Ask the AI to repeat the whole explanation word for word from the top",
          "Tell it the step where you got lost and ask for just that part, slower",
        ],
        2,
        "Naming the exact step tells the AI where to go slower. You don't need to hear the parts you already understood.",
      ),
      chat(
        "Pick one thing you'd like to learn. Tell the AI what it is, what you already know, why you want to learn it, and how you like to be taught. Ask for your first short lesson, with a little quiz at the end.",
        "The learner names a topic or skill and gives at least one detail about their level, reason, or preferred way of learning, and asks for a lesson, a plan or a quiz.",
        "I'd like to learn the names of the birds that visit my garden. I know robins and blackbirds, that's all. Teach me three a day with what to look for, then quiz me...",
        "What, why, what you already know, and 'one step at a time, please'.",
      ),
      cel("Still Learning", 30, "You've started something new, at your own pace."),
    ]),

    lesson("check-before-you-click-or-pay", "Check before you click or pay", 4, 12, [
      card(
        "One routine, every time",
        [
          "Use the same four steps whenever a message asks you to click, pay, or share a code. Stop: anything urgent is a reason to slow down. Look: who is it from, and what exactly does it want you to do?",
          "Ask: copy the words into an AI assistant, with your details removed, and ask it to list the warning signs and what it can't tell. Call: check with a number you already trust, like the one on the back of your bank card or on a paper bill.",
        ],
        "wave",
      ),
      card(
        "The AI is a second pair of eyes",
        [
          "An AI can spot pressure, odd wording and links that don't match the company. It cannot see where a link really goes, and it can't phone the company for you, so 'this looks fine' is never the last word.",
          "The call step is what keeps you safe. A real bank or company will be glad you checked. Hang up, wait a minute, and ring the number you found yourself, not one in the message.",
        ],
        "think",
      ),
      compare(
        "A text about a parcel",
        [
          "Asking for a yes or no",
          "Is this a scam? 'Your parcel is held. Pay the redelivery fee within 24 hours here: [link]'",
          "This message could be a scam, but it could also be genuine. Delivery companies do sometimes charge fees. If you are expecting a parcel, it may be real.",
        ],
        [
          "Asking for the check",
          "I got this text. It has no name or numbers of mine in it. List every warning sign, tell me what you can't check from here, and how I could check on a parcel without using the link: 'Your parcel is held. Pay the redelivery fee within 24 hours here: [link]'",
          "Warning signs: it doesn't say which company or which parcel; it sets a 24-hour deadline; it asks for payment through a link. I can't check where the link goes or whether you have a parcel on the way. To check: use the tracking details from the shop where you ordered, on the courier's website that you type in yourself.",
        ],
        "A yes or no answer gave nothing to act on. Asking for the signs, the limits and a safe way to check gave a clear next step.",
      ),
      sort(
        "Go ahead, or stop and check first?",
        ["Fine to go ahead", "Stop and check first"],
        [
          ["Ordering groceries in the shop's app you set up with family last year", 0],
          ["A text from 'your bank' asking you to confirm a payment through a link", 1],
          ["A caller who says your grandchild is in trouble and needs money today", 1],
          ["Looking up the library's opening hours on a site you typed in yourself", 0],
          ["An email asking you to pay a fine with gift cards", 1],
          ["A pop-up saying your computer has a virus, with a number to ring", 1],
        ],
        "Urgency, payment by link or gift card, and a number given to you by the message are all reasons to stop and call someone you trust.",
      ),
      quiz(
        "You paste a message into the AI and it says, 'This looks like a genuine message from your energy company.' The message asks you to update your card details through a link. What now?",
        [
          "Use the link, because the AI checked the message and said it looks genuine",
          "Leave the link alone and ring the number printed on a paper energy bill",
          "Reply to the message and ask the company to confirm that it is really them",
        ],
        1,
        "The AI can't see where a link goes. Checking with a number you already trust is the step that protects you.",
      ),
      chat(
        "Practise the routine on a real message you've had, or one you make up. Remove your name and any numbers. Paste the words into the AI and ask it to list the warning signs, say what it can't check, and suggest how you could check safely without using anything in the message.",
        "The learner shares the text of a message, email or call (real or made up) and asks the AI to find warning signs, say what it can't check, or suggest a safe way to check. Lenient on wording.",
        "I got this email: 'Your account will be closed today unless you verify your details here.' List the warning signs, what you can't check, and how I can check safely...",
        "Ask for three things: the warning signs, what it can't check, and a safe way to check.",
      ),
      cel("Stop and Check", 35, "You have a routine, and you use it every time."),
    ]),
  ],
};
