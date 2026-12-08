import type { Lesson } from "@/lib/types";
import { card, quiz, chat, makeover, sort, compare, cel, lesson } from "./_helpers";

export const EVERYDAY_1: Record<string, Lesson[]> = {
  "ai-on-your-phone": [
    lesson("get-set-up-in-five-minutes", "Get set up in five minutes", 0, 8, [
      card(
        "Get the real app, not a copy",
        [
          "Install the assistant from your phone's own store: the App Store on an iPhone, Google Play on Android. Look-alike apps copy the name, the colours and the logo, then ask for money or personal details.",
          "Before you tap Install, read the developer name under the app's title. It should be the company that makes the assistant. The safest route is the download link on that company's own website.",
        ],
        "wave",
      ),
      card(
        "Sign in and find four things",
        [
          "Sign in with an email or account you already use. Then find four things on the main screen: the box where you type, the microphone, the camera or plus button for photos, and Settings, usually under your name or picture.",
          "Your first question can be about anything from your week. Say what you need and add one detail about your situation, and the answer will fit you instead of everyone.",
        ],
        "happy",
        [
          { label: "Vague first question", text: "\"Dishwasher help.\"" },
          { label: "Useful first question", text: "\"My dishwasher leaves a white film on glasses. Give me three things to try, easiest first.\"" },
        ],
      ),
      sort(
        "Real app or look-alike?",
        ["Looks right", "Stop and check"],
        [
          ["The developer name matches the company that makes the assistant", 0],
          ["It asks for a weekly payment before you have asked a single question", 1],
          ["You reached it from the link on the company's own website", 0],
          ["The name is the assistant's name plus extras, like 'Chat AI Pro Assistant Plus'", 1],
          ["It asks for your bank login to 'verify your identity'", 1],
          ["It lets you sign in with an email account you already use", 0],
        ],
        "Real assistant apps come from a developer you can name and never need your bank login to answer a question.",
      ),
      chat(
        "Ask the assistant your first real question: something from your own week. Say what it is for and what kind of answer you want.",
        "The learner asks about a real everyday task and gives at least one detail about their situation or the answer they want (such as length, format, or who it is for).",
        "My dishwasher leaves a white film on glasses. I have a basic model and hard water. Give me 3 things to try, easiest first.",
        "Pick something small and real: a recipe, a stain, a note to write. Add one detail only you know.",
      ),
      quiz(
        "You search the store and see three assistant apps with nearly the same logo. What is the safest way to pick?",
        [
          "Pick the one with the most reviews, since fake apps rarely collect many of them",
          "Go to the company's own website and follow its link to the app store",
          "Pick the top search result, since the store checks those apps more carefully",
        ],
        1,
        "Reviews can be faked and top results can be paid ads; the company's own link takes you to the real app.",
      ),
      cel("All Set Up", 25, "The real app is on your phone and it has answered a real question."),
    ]),

    lesson("talk-instead-of-type", "Talk instead of type", 1, 8, [
      card(
        "Two ways to talk to it",
        [
          "The microphone in the typing box turns your speech into written words. You can read them and fix a mistake before you send. This is handy for long questions.",
          "Many assistant apps also have a voice conversation mode, where it talks back and you reply out loud, back and forth. It suits moments when your hands are busy: cooking, folding laundry, sorting the mail.",
        ],
        "wave",
      ),
      card(
        "Talk the way you'd brief a helpful neighbour",
        [
          "You don't need special words. Say what you need first, then the details. Rambling is fine; the assistant can sort it out.",
          "You are in charge of the pace. Say \"shorter\", \"slower\", \"just the next step\" or \"say that again\" whenever you like, and you can interrupt it mid-answer.",
        ],
        "happy",
        [
          { label: "Said out loud, too thin", text: "\"Dinner ideas.\"" },
          { label: "Said out loud, useful", text: "\"I've got chicken thighs, rice and half a bag of spinach. Dinner for four in forty minutes, nothing spicy for the kids.\"" },
        ],
      ),
      compare(
        "The same request, said two ways",
        [
          "Thin",
          "Um, birthday message for my sister.",
          "Happy birthday! Wishing you a wonderful day filled with love, laughter and joy. Here's to another amazing year!",
        ],
        [
          "With details",
          "Write a short birthday text for my sister Rosalind. She's turning 50, she just ran her first 5K, and we tease each other a lot. Warm but funny, two sentences.",
          "Fifty and you're out here running 5Ks while I get winded finding the remote. Happy birthday, Roz, you make getting older look like a sport.",
        ],
        "The second one sounds like a person because it was given a person: an age, a real event and how the two of them talk.",
      ),
      makeover(
        "Rewrite this spoken request so the assistant can help in one go.",
        "Help with my bake sale.",
        "Here are some tips for a successful bake sale: 1. Pick a good location. 2. Bake a variety of treats. 3. Price items fairly. 4. Advertise ahead of time. 5. Have change ready.",
        "The rewrite names the event (such as a school bake sale), gives at least one concrete detail (date, how many items, time available, budget, or who it is for), and says what kind of answer is wanted (a list, a message, a plan or a sign).",
        "Say what you are making, for whom, by when, and what you want back: a shopping list, a sign, a message to other parents.",
      ),
      quiz(
        "You're cooking with voice mode on, and the assistant starts a long answer you can't follow. What's the best next move?",
        [
          "Start a fresh chat and ask the same question again more slowly",
          "Switch to typing, since spoken answers are less accurate than typed ones",
          "Interrupt and say: \"Stop. Just the next step, then wait for me.\"",
        ],
        2,
        "You can steer it mid-answer; asking for one step at a time fits how you are cooking.",
      ),
      cel("Voice On", 25, "You can ask out loud and steer the answer as it comes."),
    ]),

    lesson("point-your-camera-and-ask", "Point your camera and ask", 2, 9, [
      card(
        "A photo plus a question",
        [
          "The camera helps most when the thing is hard to describe in words: spots on a plant, symbols on a care label, a sign in a car park, a bill full of codes.",
          "A photo alone gets a general description. A photo plus what you want to know gets an answer. Say why you are asking, as you would to a friend standing next to you.",
        ],
        "think",
        [
          { label: "Photo alone", text: "[photo of a bill] \"What is this?\"" },
          { label: "Photo and a question", text: "[photo of a bill] \"Why is this month higher than last month? List each charge in plain words.\"" },
        ],
      ),
      card(
        "Check what it read",
        [
          "It can misread small print, glare or a blurry corner, and it will still sound sure. Ask it to read back the key numbers and dates, then compare them with the paper yourself.",
          "Some photos call for a person as well. Never eat a wild plant or mushroom because of an app's answer. Check medicines with a pharmacist. Cover account numbers and addresses before you take the picture.",
        ],
        "oops",
      ),
      makeover(
        "Rewrite this question to go with a photo of a confusing electricity bill.",
        "What is this?",
        "This appears to be a utility bill from an electricity provider. It shows charges for the billing period, your usage and payment information.",
        "The rewrite says what the learner wants to know (such as why the amount went up, what a charge means, or when it is due), asks the assistant to quote the numbers or words it reads, and mentions covering the account number or personal details before taking the photo.",
        "Say what puzzles you, ask it to read back the numbers it used, and cover your account number first.",
      ),
      sort(
        "Camera question: AI is enough, or check with a person too?",
        ["Asking the AI is enough", "Check with a person too"],
        [
          ["What do these laundry symbols on my sweater mean?", 0],
          ["Is this mushroom from the garden safe to eat?", 1],
          ["What is this houseplant, and why are its leaves going yellow?", 0],
          ["Can I take this cold medicine with my blood pressure pills?", 1],
          ["This letter says my account closes today unless I pay. Is it real?", 1],
          ["What does this error light on the dishwasher panel usually mean?", 0],
        ],
        "Food safety, medicines and urgent money demands go to a pharmacist, a doctor or the company on a number you already know.",
      ),
      quiz(
        "You photographed your water bill and the assistant says the amount due is 86.40. What should you do before paying?",
        [
          "Look at the paper bill and match the amount and due date yourself",
          "Ask the assistant if it's sure, and pay once it says yes",
          "Take a sharper photo and pay if the second reading matches",
        ],
        0,
        "The paper is the source; the assistant's reading is a helper you check against it.",
      ),
      cel("Camera Ready", 25, "You ask with a photo and a purpose, and you check what it read."),
    ]),

    lesson("translate-on-the-spot", "Translate on the spot", 3, 9, [
      card(
        "Three ways to translate",
        [
          "Type or paste words and ask for them in another language. Point the camera at a menu, sign or note. Or use voice so two people can talk, each in their own language, with the phone in the middle.",
          "Tell it both languages, who you are talking to and how formal to be. A message to an older aunt and a text to a plumber need different wording, even when they mean the same thing.",
        ],
        "wave",
      ),
      card(
        "Check that it went both ways",
        [
          "Ask for a back-translation: the translated text turned back into your language. If the meaning has drifted, fix it before you send. Short, plain sentences translate better than long ones.",
          "Names, dates, times and prices can change in translation. Write numbers down and show them. For medical, legal or official matters, ask for a professional interpreter or the official translated form.",
        ],
        "think",
      ),
      compare(
        "Writing to a relative in another language",
        [
          "Bare",
          "Translate to Vietnamese: we arrive Saturday, can't wait to see you.",
          "[A short Vietnamese sentence in plain, neutral wording, with no greeting and no sign of who it is for.]",
        ],
        [
          "With who and how",
          "Translate into Vietnamese for my husband's aunt, who is in her eighties. Warm and respectful, the way a niece would write: 'We arrive Saturday afternoon. We can't wait to see you.' Then translate it back into English.",
          "[A Vietnamese message with a respectful greeting suited to an older aunt, then the two sentences.] Back-translation: 'Dear Aunt, we will arrive on Saturday afternoon. We are so looking forward to seeing you.'",
        ],
        "Saying who the message is for changes the wording, and the back-translation lets you check it without reading the language.",
      ),
      chat(
        "Ask the assistant to help you say something to a person who speaks another language. Name the language, who it is for and the tone, and ask for a back-translation.",
        "The learner names the target language, says who the message is for or the setting, and asks for a back-translation or a check in their own language.",
        "Translate into Portuguese for my neighbour's mother, who is visiting. Friendly and simple: 'Welcome! Come for coffee Sunday at 3.' Then translate it back into English.",
        "Pick someone real you would like to write to: a relative, a neighbour, a customer.",
      ),
      quiz(
        "You used voice translation to talk with a plumber who speaks Polish, and he quoted a price. What's the smartest next step?",
        [
          "Trust it, because numbers translate more reliably than ordinary words",
          "Ask him to write the price down, and check it matches what you heard",
          "Ask the app to repeat the price louder so you both hear it clearly",
        ],
        1,
        "Numbers can be misheard or mistranslated; a written figure you both see removes the doubt.",
      ),
      cel("Bridge Builder", 25, "You can be understood in another language and check it yourself."),
    ]),

    lesson("what-to-keep-private", "What to keep private", 4, 10, [
      card(
        "What you type can be kept",
        [
          "Chats are usually saved to your account so you can scroll back. Some apps may also use chats to improve their AI unless you switch that off. Settings differ by app.",
          "Open Settings and look for words like data controls, chat history, memory or improve the model. Choose what you are comfortable with, and know where the delete button is.",
        ],
        "think",
      ),
      card(
        "Your never-share list",
        [
          "Never type or photograph passwords, one-time codes, bank or card numbers, or ID numbers. Leave out your child's full name with their school, your home address, and other people's private details.",
          "You can still get help without them. Cover the account number before a photo, write [child's name] instead of the real one, and describe the problem rather than the person.",
        ],
        "oops",
        [
          { label: "Shares too much", text: "\"My son Daniel Mensah, Room 12 at Riverside Elementary, needs...\"" },
          { label: "Same help, nothing private", text: "\"My son, who is in third grade, needs...\"" },
        ],
      ),
      sort(
        "Share it, or keep it out?",
        ["Fine to share", "Leave it out or cover it"],
        [
          ["The words on a confusing bill, with the account number covered", 0],
          ["The six-digit code your bank just texted you", 1],
          ["Your child's full name, school and class, for a party invite", 1],
          ["Your home bakery's price list and opening hours", 0],
          ["A photo of your passport to check the expiry date", 1],
          ["A description of the dishwasher noise and its model name", 0],
        ],
        "Help with the problem rarely needs the identifying details; leave out what could be used to get into your accounts or find your family.",
      ),
      makeover(
        "Rewrite this request so you still get the absence note but share nothing private.",
        "Write an email to my son's teacher. He's Daniel Mensah, born 4 March 2017, in Ms. Patel's class at Riverside Elementary. We live at 14 Elm Street. He'll miss Friday for a hospital check on his asthma.",
        "Dear Ms. Patel, I'm writing to let you know that Daniel Mensah (born 4 March 2017) of 14 Elm Street will be absent on Friday for a hospital appointment regarding his asthma...",
        "The rewrite still asks for a short absence note but leaves out or replaces with placeholders the child's full name, birth date, home address and health details, for example using [child's name] or 'a medical appointment'.",
        "Use [child's name] and 'a medical appointment'. You can fill in the real name after you copy it into your email.",
      ),
      quiz(
        "You want help understanding a letter from your bank. What's the safest way to ask?",
        [
          "Photograph it as it is, then delete the chat once you have your answer",
          "Cover the account number and your address, then photograph the letter",
          "Type out the whole letter, since typed text is kept less than photos",
        ],
        1,
        "Covering identifiers first means they never leave your phone; deleting later is a second line, not the first.",
      ),
      cel("Privacy Pro", 30, "You know what stays off the screen and where your settings live."),
    ]),
  ],
};
