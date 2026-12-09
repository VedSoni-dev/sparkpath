import type { Lesson } from "@/lib/types";
import { card, quiz, chat, makeover, sort, compare, picture, cel, lesson } from "./_helpers";

export const EVERYDAY_10: Record<string, Lesson[]> = {
  "stay-close-to-the-grandkids": [
    lesson("video-calls-that-work", "Video calls that work", 0, 10, [
      card(
        "Most call trouble has a plain cause",
        [
          "A frozen face, an echo, a voice that cuts out. These usually come from a weak Wi-Fi signal, a low battery, or the sound going to the wrong place.",
          "An AI assistant can talk you through the fix one step at a time. It helps a lot if you tell it which phone or tablet you have, which app you use, and exactly what went wrong.",
        ],
        "wave",
        [
          { label: "Hard to help", text: "\"My video call doesn't work.\"" },
          { label: "Easy to help", text: "\"On my tablet, in the family's video app, the picture freezes after a few minutes but the sound keeps going. I'm in the back bedroom.\"" },
        ],
      ),
      card(
        "Set up the call, not only the phone",
        [
          "Good calls start before anyone dials. Sit with a lamp or window in front of you, not behind. Prop the phone at eye level so they see your face, not the ceiling.",
          "Agree a time with the parents that suits the children. Small children often manage a few minutes at a time, so a short call that ends happily can beat a long one that ends in tears.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI can help you fix the call that keeps freezing.",
        "Why does my video call freeze?",
        "Video calls can freeze for many reasons, including network issues, device performance, app problems or server outages. Try checking your connection, restarting your device, or updating your app.",
        "The rewrite names the device (phone, tablet or computer, a model is a bonus), says what goes wrong and when (freezes, echo, no sound, after a few minutes), and asks for steps one at a time or in plain words.",
        "Say which device, what happens and when, and ask for one step at a time.",
      ),
      sort(
        "Before a call: what can you fix yourself, and what needs the family?",
        ["You can sort it at your end", "Agree it with the parents"],
        [
          ["Charging the phone an hour before", 0],
          ["Sitting closer to the Wi-Fi box", 0],
          ["Turning the volume up or using headphones", 0],
          ["Which day and time suits the children", 1],
          ["Which video app the family uses", 1],
          ["Whether a call can be recorded or screenshotted", 1],
        ],
        "Your end of the call is yours to tidy up. Times, apps and any recording are the parents' call, so ask them first.",
      ),
      quiz(
        "The AI's fix for an echo says to open a settings menu your phone doesn't seem to have. What is the best next step?",
        [
          "Tell the AI your phone's make and model and what you see on the screen now",
          "Try a few other menus at random until something that looks right turns up",
          "Give up on the fix and keep the calls to plain phone calls from now on",
        ],
        0,
        "Menus differ between phones and change with updates. Telling the AI exactly what is in front of you lets it correct its directions.",
      ),
      chat(
        "Write your own call checklist. Tell the AI your device, what has gone wrong on past calls (freezing, echo, can't hear well) and who you call. Ask for a short checklist in large, plain steps that you can print and tape by the phone.",
        "The learner names a device or at least one past problem with calls, and asks for a checklist or list of steps to use before or during a call. Lenient on wording.",
        "I use a tablet. The picture freezes and I sometimes can't hear the little ones. Please make me a short checklist, big plain steps, to tape by the phone before a call...",
        "Mention your device, one problem you've had, and ask for big, plain steps.",
      ),
      cel("Call Ready", 30, "You have a checklist that makes the next call easier."),
    ]),

    lesson("talk-about-what-they-love", "Talk about what they love", 1, 10, [
      card(
        "Learn just enough to ask good questions",
        [
          "Your grandchild loves dinosaurs, or a building game, or a football team you have never watched. You don't need to become an expert. You need enough to ask a question that lights them up.",
          "Ask an AI assistant for a two-minute explainer at your level, plus questions a child of that age would love to answer. Give their age and the interest, never their name or school.",
        ],
        "wave",
      ),
      card(
        "Let them be the expert",
        [
          "The best questions put the child in charge: \"Which dinosaur would win a race?\" gets more than \"Do you like dinosaurs?\" Children love teaching a grown-up something.",
          "AI can get details of games and shows wrong, especially new ones. So use what it tells you as a starting point, and let your grandchild correct you. That is half the fun for them.",
        ],
        "think",
        [
          { label: "Closed", text: "\"Did you play your game today?\"" },
          { label: "Open", text: "\"What's the best thing you've built in your game this week? Can you show me?\"" },
        ],
      ),
      compare(
        "Asking about a grandchild's favourite game",
        [
          "Too general",
          "Tell me about video games.",
          "Video games are electronic games played on consoles, computers and phones. Popular genres include action, adventure, puzzle and sports. The industry has grown a lot in recent decades.",
        ],
        [
          "Clear and personal",
          "My grandson is 9 and loves a building game where you make things out of blocks. I've never played it. Explain it in a few plain sentences, then give me five questions he'd enjoy answering on a video call.",
          "In games like this, players gather blocks and build anything: houses, castles, whole towns. Some play to survive the night, others build freely. Questions: 1. What's the biggest thing you've built? 2. Can you give me a tour? 3. What would you build for me? ...",
        ],
        "The second prompt gives the age, the interest and what you want to do with it, so the answer is short and ready to use on a call.",
      ),
      quiz(
        "Your granddaughter, 8, says the AI got her favourite pony show's main character wrong. What is the best response?",
        [
          "Show her the AI's answer so she can see that you did read up on it first",
          "Ask her to tell you the right name and what that character is like",
          "Look it up again later so you have the right facts for the next call",
        ],
        1,
        "She knows her show better than any AI, and being asked to explain it makes her the expert.",
      ),
      chat(
        "Pick one grandchild and one thing they love. Tell the AI their age (no name) and the interest, say what you already know, and ask for a short plain explainer plus five questions they would enjoy answering.",
        "The learner gives an age or rough age and a specific interest (a topic, game, sport, show or hobby), and asks for questions, conversation ideas or a simple explanation. They do not need to include a name, and ideally don't.",
        "My grandson is 6 and is mad about dinosaurs, especially the big plant-eaters. I know very little. Give me a plain explainer and five questions he'd love...",
        "Age, the interest, and ask for questions he'd love to answer.",
      ),
      cel("Good Questions", 25, "You have questions ready that put them in charge."),
    ]),

    lesson("games-and-stories-from-far-away", "Games and stories from far away", 2, 12, [
      card(
        "Plenty of games work through a screen",
        [
          "I spy, twenty questions, guess the animal noise, drawing the same thing at the same time and holding it up. These need no new app, just the call you already make.",
          "An AI assistant can suggest games that fit the child's age and what you have to hand. Tell it how old they are, how long the call is, and what's on your table.",
        ],
        "wave",
      ),
      card(
        "Your stories are worth more than invented ones",
        [
          "The day you started your first job, the year the river flooded the farm, the dog that followed you to school. Children remember true stories from someone they love.",
          "AI can help you shape a story for a six-year-old: shorter sentences, a clear beginning and end, a question to ask at the end. Check it keeps your facts. If it adds a talking cow, take it out.",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI gives you a game you could play on tonight's call.",
        "Give me a game to play with my grandkids.",
        "Here are some fun games: tag, hide and seek, board games like Monopoly, card games, and outdoor scavenger hunts!",
        "The rewrite says the games are for a video or phone call (or from far away), gives the children's age or ages, and adds at least one real detail such as call length, what's to hand, or the child's interests.",
        "Say it's a video call, how old they are, how long, and what you have nearby.",
      ),
      sort(
        "Will this work over a video call?",
        ["Works on a call", "Needs you in the same room"],
        [
          ["I spy with things in your own room", 0],
          ["Both drawing a cat, then showing it", 0],
          ["Reading the same picture book, each holding a copy", 0],
          ["A game of catch in the garden", 1],
          ["Building one tower out of the same box of blocks", 1],
          ["Guess the animal from the noise you make", 0],
        ],
        "Anything you can say, show or draw at your own end works. Anything that needs shared hands or one set of pieces waits for a visit.",
      ),
      quiz(
        "You ask the AI to turn your story about the family farm into a bedtime story. It adds a dragon who lives in the barn. What should you do?",
        [
          "Keep the dragon in, because it makes the story more fun for a young child",
          "Ask it to keep only what really happened and make the words simpler instead",
          "Throw the version away and tell the farm story from memory as you always have",
        ],
        1,
        "The real story is what makes it yours. Ask the AI to keep your facts and help with the telling.",
      ),
      chat(
        "Tell the AI one true story from your life in a few lines, like a first job, a family farm or a childhood adventure. Give the grandchild's age and ask it to shape a short version you could tell on a call, keeping every fact as you told it and ending with a question for the child.",
        "The learner gives at least one real detail from a personal or family story and asks for a version suited to a child or for telling on a call. Lenient: an age, a length, or a request to keep it true is a bonus.",
        "When I was 15 I had my first job delivering bread on a bicycle before school. Once I fell in a puddle with the whole basket. My grandchild is 7. Make it a short story I can tell...",
        "A few true details, the child's age, and ask it to keep your facts.",
      ),
      cel("Storyteller", 30, "You turned a true story into one they'll ask for again."),
    ]),

    lesson("voice-notes-photos-and-little-surprises", "Voice notes, photos and little surprises", 3, 12, [
      card(
        "Small things, often",
        [
          "Between calls, little surprises keep you in their week: a voice note with a riddle, a postcard with a drawing, a small parcel with a sticker and a note. Children who can't read yet can still play a voice note again and again.",
          "An AI assistant is good at ideas and wording: a riddle for a five-year-old, a short rhyme, a month of surprises that don't cost much. You choose what suits your family.",
        ],
        "wave",
      ),
      card(
        "The parents decide about photos of the children",
        [
          "Some families share photos freely, some keep them off the internet entirely. Ask the parents before you post, forward or put a grandchild's photo into any app, including an AI app.",
          "For cards and postcards you can make a picture instead: a dinosaur riding a bus, a cat in a gardening hat. No real faces needed, and nothing private leaves the house.",
        ],
        "think",
        [
          { label: "Ask first", text: "\"Is it all right if I put this photo of the children in the family group?\"" },
          { label: "No photo needed", text: "A made-up picture of a tortoise on a skateboard for a birthday card." },
        ],
      ),
      picture(
        "Make a picture for a postcard to a grandchild. Pick something they love and make it funny or cosy, like a dinosaur at the seaside or a rabbit reading a book. No real people or faces.",
        "One animal or thing they love, doing something silly, in a place you can name.",
      ),
      sort(
        "Fine to go ahead, or ask the parents first?",
        ["Fine to go ahead", "Ask the parents first"],
        [
          ["Sending a voice note with a riddle", 0],
          ["Posting a postcard with a drawn dinosaur", 0],
          ["Putting a grandchild's photo on your public page", 1],
          ["Uploading a grandchild's photo to an AI app to edit", 1],
          ["Sending sweets or a gift that needs batteries", 1],
          ["A made-up picture of a cat in a hat for a card", 0],
        ],
        "Your own words and made-up pictures are yours to send. Photos of the children, food and some gifts are worth a quick check with the parents.",
      ),
      quiz(
        "Which voice note is a six-year-old most likely to play again?",
        [
          "A long, warm message saying how much you miss them and the whole family",
          "A short riddle, \"What has a trunk but never packs?\", to answer next call",
          "A careful reading of all the week's news from your street and your garden",
        ],
        1,
        "Short, playful and with something to answer gives them a reason to listen again and talk about it next time.",
      ),
      chat(
        "Plan a month of little surprises. Tell the AI the grandchild's age (no name), one or two things they love, and roughly what you'd like to spend or post. Ask for four weekly ideas mixing voice notes, post and small things.",
        "The learner gives an age or rough age and at least one interest, and asks for several surprise ideas over time (a month, weeks, or a list). A budget or a ban on sharing photos is a bonus.",
        "My granddaughter is 5 and loves horses and the colour purple. I'd like one small thing a week for a month, nothing expensive, and no photos of her online...",
        "Age, one or two loves, a rough budget, and ask for one thing a week.",
      ),
      cel("Little Surprises", 30, "A month of small surprises is ready to go."),
    ]),

    lesson("keep-up-with-their-world", "Keep up with their world", 4, 10, [
      card(
        "Ask about the word, then ask the child",
        [
          "Your grandson says a new game is \"so mid\", or your granddaughter is counting down to a concert. An AI assistant can explain words, games and shows in plain language, so you are not lost.",
          "Slang and trends change fast, and an AI may be out of date. Treat its answer as a rough guide, then ask your grandchild what it means to them. Most are happy to teach you.",
        ],
        "wave",
      ),
      card(
        "Their parents set the rules",
        [
          "Families have rules about games, apps, screen time and who can message the children. If the AI says a game is suitable for eight-year-olds, the parents still decide.",
          "Ask before you buy a game, join an app to follow them, or send a friend request. Keeping their trust matters more than keeping up with every app.",
        ],
        "think",
      ),
      sort(
        "Who is the best person to ask?",
        ["An AI assistant", "Your grandchild", "The parents"],
        [
          ["What a new slang word usually means", 0],
          ["Why they love a particular singer", 1],
          ["Whether you can buy them a certain game", 2],
          ["What the rules of a sport they play are", 0],
          ["Which team in the game is their favourite", 1],
          ["Whether you may follow them on an app", 2],
        ],
        "AI is good for general facts. Your grandchild is the expert on what they like. Anything about rules, money or apps goes to the parents.",
      ),
      quiz(
        "The AI says a game your grandchild wants for their birthday is fine for their age. What should you do before buying it?",
        [
          "Check the age rating on the box or on the shop's page for that game",
          "Ask the parents whether the game is allowed in their home",
          "Ask the AI a second time to be sure it gave the right answer",
        ],
        1,
        "Even when a game is rated for their age, the parents decide what's allowed at home, so ask them first.",
      ),
      makeover(
        "Rewrite this so the AI explains a word your grandchild used, in a way you can use.",
        "What does mid mean?",
        "\"Mid\" can refer to the middle of something, as in mid-afternoon or midway. It is also a prefix used in words like midnight and midsummer.",
        "The rewrite gives context: that a child or teenager said it (an age is a bonus), how they used it or the sentence it was in, and asks what it means in that sense or how to answer it.",
        "Say who said it, roughly their age, and the sentence it was in.",
      ),
      chat(
        "Pick something from a grandchild's world that puzzles you: a word, a game, a show, a sport or a singer. Tell the AI their rough age and where it came up, and ask for a plain explanation plus one question you could ask them about it.",
        "The learner names a specific word, game, show, sport, app or trend and asks the AI to explain it. Lenient: an age or a question to ask the child is a bonus.",
        "My granddaughter is 13 and keeps saying a film was \"giving main character energy\". What does that mean, and what could I ask her about it?",
        "Name the thing, the child's rough age, and ask for a question too.",
      ),
      cel("In the Know", 25, "You can follow their world and ask them about it."),
    ]),
  ],
};
