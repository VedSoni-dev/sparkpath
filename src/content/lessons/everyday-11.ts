import type { Lesson } from "@/lib/types";
import { card, quiz, chat, makeover, sort, compare, cel, lesson } from "./_helpers";

export const EVERYDAY_11: Record<string, Lesson[]> = {
  "write-your-life-story": [
    lesson("get-the-memories-flowing", "Get the memories flowing", 0, 10, [
      card(
        "Let the AI ask the questions",
        [
          "The hardest part of a life story is the blank page. So don't start with a page. Ask an AI assistant to interview you, one question at a time, about one part of your life: the family farm, your first job, the house you grew up in.",
          "You answer in your own words, as short or as long as you like. The AI's job is to ask the next good question. Your job is to remember.",
        ],
        "wave",
        [
          { label: "Hard to start", text: "\"Write my life story.\"" },
          { label: "Easy to start", text: "\"Interview me about my first job, at the bakery on the corner, in about 1961. Ask one question at a time and wait for my answer.\"" },
        ],
      ),
      card(
        "Your memories, your facts",
        [
          "An AI assistant is built to fill gaps. If you don't say what colour the kitchen was, it may decide for you. So tell it plainly: do not add any detail I haven't given you. If something is missing, ask me.",
          "Some questions will touch sad or private things. You can skip any question, and you never have to explain why. A good line to use is: \"Let's leave that one and move on.\"",
        ],
        "think",
      ),
      makeover(
        "Rewrite this so the AI helps you remember, instead of writing for you.",
        "Write the story of my childhood on a farm.",
        "I was born on a sprawling farm where golden wheat swayed in the breeze. Every morning, Mother baked fresh bread while Father tended the cattle. Those were simpler, happier times...",
        "The rewrite asks the AI to interview or ask questions (ideally one at a time), names a time or topic from the learner's life, and tells the AI not to invent details. Lenient: two of the three is enough.",
        "Ask for questions, not a story. Name the place or time, and say: don't add anything I haven't told you.",
      ),
      quiz(
        "You mention your father drove you to your first job. The AI replies: \"He must have been so proud that day.\" What's best?",
        [
          "Let it stand, since most fathers would have felt proud that day",
          "Tell it to keep to what you said, and add his real words if you recall them",
          "Ask the AI to soften the line so it sounds less certain about him",
        ],
        1,
        "The AI guessed at a feeling you never described. Your story should hold what you remember, not what sounds nice.",
      ),
      chat(
        "Start your first memory session. Pick one time or place from your life and ask the AI to interview you about it, one question at a time. Tell it not to add any details you haven't given it.",
        "The learner asks the AI to ask them questions or interview them, and names a time, place, person or event from their own life. Lenient: any real topic counts, and the no-invention rule is a bonus.",
        "Please interview me about growing up on my family's farm in the 1950s. Ask me one question at a time, and don't add anything I haven't told you.",
        "Pick one place or time. Ask for one question at a time.",
      ),
      cel("Memories Flowing", 30, "You got your first memories out of your head and onto the page."),
    ]),

    lesson("tell-it-out-loud", "Tell it out loud", 1, 10, [
      card(
        "Talking is easier than typing",
        [
          "Most people tell a story better than they write one. Your phone can turn speech into text: the microphone button on the keyboard types what you say, and a voice recorder app keeps the sound itself. Speak the way you'd tell it to a grandchild on the porch.",
          "Then paste the text into an AI assistant and ask it to tidy things up. Keep the voice recording too. Your grandkids may treasure hearing you tell it.",
        ],
        "wave",
      ),
      card(
        "Tidy, don't rewrite",
        [
          "Speech-to-text makes mistakes, especially with names, places and old words. Ask the AI to fix punctuation and add paragraph breaks, and nothing more. Ask it to put [?] next to any word it isn't sure of, instead of guessing.",
          "Then read it through, or have the phone read it back to you. Fix each [?] yourself. Your sayings and the way you put things are the best part, so they stay.",
        ],
        "think",
        [
          { label: "What you said", text: "\"we was poor as church mice but mam always found a bit of sugar for sunday\"" },
          { label: "Tidied, still yours", text: "\"We was poor as church mice, but Mam always found a bit of sugar for Sunday.\"" },
        ],
      ),
      compare(
        "Cleaning up a spoken memory",
        [
          "Make it better",
          "Make this sound better: me and Albert walked to the mill every day in winter and the snow come up past our knees and he'd sing the whole way",
          "Each winter morning, my dear friend Albert and I braved the knee-deep snow on our long walk to the bustling mill, his cheerful voice ringing through the frosty air.",
        ],
        [
          "Keep my words",
          "Fix only the punctuation and capital letters. Keep my exact words and the way I say things. Put [?] by anything unclear: me and Albert walked to the mill every day in winter and the snow come up past our knees and he'd sing the whole way",
          "Me and Albert walked to the mill every day in winter, and the snow come up past our knees, and he'd sing the whole way.",
        ],
        "The first version added 'dear friend', 'bustling' and 'cheerful' and lost the way you talk. The second still sounds like you.",
      ),
      makeover(
        "This transcript needs tidying. Rewrite the request so the AI keeps it in your own voice.",
        "Clean this up: my first job was at woolworths i think it was 1958 or 59 the manager mr pennick was strict but fair",
        "My career began in 1958 at Woolworths, where I worked under the guidance of a demanding yet fair-minded manager, Mr. Pennick, who shaped my work ethic.",
        "The request asks the AI to keep the learner's own words or voice, limits it to small fixes like punctuation, capitals or paragraphs, and asks it to mark unclear or uncertain parts instead of guessing. Lenient: two of the three is enough.",
        "Say: fix punctuation only, keep my words, and don't settle the date for me.",
      ),
      quiz(
        "The transcript says \"my brother Lionel\" but your brother was called Lyall. What does that tell you?",
        [
          "The AI must have looked up your family and found an error",
          "Names in a transcript need checking, because speech-to-text mishears them",
          "You should spell his name out in every session from now on to be safe",
        ],
        1,
        "Speech-to-text often mishears names and places, so read those parts closely every time.",
      ),
      cel("Told in Your Voice", 30, "Your story is on the page, and it still sounds like you."),
    ]),

    lesson("shape-it-into-chapters", "Shape it into chapters", 2, 10, [
      card(
        "Chapters by time, place or theme",
        [
          "A pile of memories becomes a book once it has chapters. You can group them by time (childhood, the war years, the sixties), by place (the farm, the flat above the shop) or by theme (work, love, raising children).",
          "Give the AI your memory list and ask it for two or three different ways to group it. Then choose the one that feels like your life. You know which years were a turning point; the AI doesn't.",
        ],
        "wave",
      ),
      card(
        "Gaps are questions, not blanks to fill",
        [
          "When you put memories in order, holes show up. Ask the AI to list the gaps as questions for you, not to fill them. \"What happened between leaving school and the wedding?\" is useful. A made-up paragraph is not.",
          "If you're unsure of a date, write \"around 1962\" and check later with a brother, a cousin, an old letter or a certificate in the drawer.",
        ],
        "think",
      ),
      sort(
        "Which chapter does each memory belong in?",
        ["Growing up on the farm", "Moving to the city", "Raising our family"],
        [
          ["Learning to milk the cows before school", 0],
          ["The first night in a rented room, hearing traffic", 1],
          ["Finding work at the shoe factory", 1],
          ["Our eldest's first day at school", 2],
          ["Walking two miles to the village dance", 0],
        ],
        "There's no single right answer for your own book. Grouping by time and place makes the story easy for your family to follow.",
      ),
      quiz(
        "You said you married \"the summer after I turned twenty.\" The AI's outline says \"Chapter 4: Our 1965 wedding.\" What do you do?",
        [
          "Keep 1965 in the outline, since the AI probably worked it out from the other dates",
          "Change it back to your words, and check the year on a certificate or with family",
          "Remove the wedding from the outline until somebody can confirm the year",
        ],
        1,
        "The AI turned your words into a year you never gave. Keep what you said, and confirm dates from a real record.",
      ),
      chat(
        "Paste in a few of your memories (or describe five or six of them in a line each). Ask the AI to suggest chapters with simple working titles, using only what you gave it, and to list any gaps as questions for you.",
        "The learner shares at least three memories or life events and asks the AI to group, order or organize them into chapters. Lenient: a request to list gaps or not invent is a bonus.",
        "Here are some memories: the farm, leaving for the city at 18, the shoe factory, meeting Ron at a dance, our first flat, the children. Suggest chapters using only these, and list the gaps as questions.",
        "One line per memory is plenty. Ask for chapters and a list of questions.",
      ),
      cel("Chapters Shaped", 30, "Your memories now have an order and a shape."),
    ]),

    lesson("old-photos-and-the-stories-behind-them", "Old photos and the stories behind them", 3, 10, [
      card(
        "A photo with no caption is a puzzle later",
        [
          "Shoeboxes of old photos are full of faces nobody alive can name. A good caption fixes that. It says who is in it, where it was, roughly when, and one thing that happened that day.",
          "Take a photo of each print with your phone's camera, in good daylight and straight on. Then tell the AI what you know, and let it help you write the caption.",
        ],
        "wave",
        [
          { label: "Thin caption", text: "\"Beach, 1960s.\"" },
          { label: "Useful caption", text: "\"Me (left) and my sister Peggy at Whitley Bay, around 1963. Dad bought us ice cream and Peggy dropped hers in the sand.\"" },
        ],
      ),
      card(
        "What the AI can and can't tell from a photo",
        [
          "An AI assistant can describe what it sees: clothes, a car, a shop sign, the style of a house. That can jog your memory or give you a question to ask a cousin.",
          "But it doesn't know your family. Any guess about who someone is, where it was or the year is only a guess. Write those as questions, and ask the relatives who might know. Photos of living people, especially children, stay in the family unless they say yes.",
        ],
        "think",
      ),
      compare(
        "Captioning a wedding photo",
        [
          "Let the AI guess",
          "Write a caption for this photo.",
          "A joyful couple celebrates their wedding day in the 1950s, surrounded by beaming family members outside a charming countryside church.",
        ],
        [
          "Give it the facts",
          "This is my parents' wedding, St Anne's church, I think 1948. The man on the right is Uncle Fergus. I don't know the woman in the hat. Write a short caption using only these facts, and put a question where something's unknown.",
          "My parents' wedding at St Anne's church, around 1948 (year to check). Uncle Fergus stands on the right. Woman in the hat: who is she? Ask Aunt Mary.",
        ],
        "The first caption sounded nice and said nothing true. The second keeps your facts, flags the year and turns the unknown face into a question.",
      ),
      quiz(
        "The AI says your photo \"looks like the early 1950s, based on the car.\" How should you use that?",
        [
          "Write \"early 1950s\" in the caption, since cars are a reliable way to date photos",
          "Treat it as a clue, and check it against what you or the family remember",
          "Ignore it completely, since the AI has no way to know anything about old cars",
        ],
        1,
        "A car can hint at a date, but people drove old cars for years. Use the clue, and confirm with family or the back of the print.",
      ),
      makeover(
        "Rewrite this request so the caption tells the truth about your photo.",
        "Caption this photo of some people at a party.",
        "Friends and family gather for a festive Christmas celebration, raising glasses to good times and lasting memories in a cozy 1970s living room.",
        "The request gives at least one real fact from the learner (who is in it, where, or roughly when) and asks the AI to use only those facts, or to mark or ask about anything unknown. Lenient: one real fact plus either instruction is enough.",
        "Say who's in it and roughly when, then: use only these facts, and ask me about the rest.",
      ),
      cel("Faces Named", 30, "Your photos now carry their stories with them."),
    ]),

    lesson("share-it-with-the-family", "Share it with the family", 4, 10, [
      card(
        "Your story has other people in it",
        [
          "Your life story includes your brothers, your children, old friends and neighbours. Some of what happened to them is theirs to tell. Before you share a hard memory about someone who's living, like an illness, a divorce or a falling-out, ask them, or leave out their name.",
          "Some memories may be painful for you too. You decide what goes in. A sad chapter can be short and gentle, or kept for a private letter to one person.",
        ],
        "think",
      ),
      card(
        "Share it the safe way",
        [
          "Keep it in the family: a printed booklet, a family email, a private shared album, or reading a chapter aloud on a video call. A public post can reach strangers.",
          "Your full date of birth, your mother's maiden name, your first pet and your first school are common answers to bank security questions. They can live in the family copy, but take them out of anything public.",
        ],
        "wave",
      ),
      sort(
        "Share it, ask first, or keep it out?",
        ["Share with the family", "Ask the person first", "Keep it out"],
        [
          ["How you met at the dance hall", 0],
          ["Your sister's divorce and why it happened", 1],
          ["A cousin's long illness in the eighties", 1],
          ["Your bank details for the family history fund", 2],
          ["The day the cow got into the kitchen", 0],
          ["Your birth date and mother's maiden name in a public post", 2],
        ],
        "Your own happy stories are yours to share. Other people's hard moments are theirs. Account details never go in.",
      ),
      quiz(
        "Your chapter mentions your brother's time out of work, which he's never talked about. He's alive. What's the kind choice?",
        [
          "Share it with the family, because it happened and it's part of your own story",
          "Show him the part first, and let him choose how it's told or if it stays",
          "Ask the AI to rewrite the part with softer words so nobody gets upset",
        ],
        1,
        "It's his hard time to tell. Asking first keeps the story true and keeps the peace.",
      ),
      chat(
        "Plan how you'll share your story. Tell the AI who it's for (children, grandkids, a cousin abroad) and how they like to receive things. Ask it to suggest a way to share, and to draft a short note inviting them to add corrections and their own memories.",
        "The learner names at least one person or group the story is for and asks for help planning how to share it or for a note to send with it. Lenient: any format idea counts.",
        "I want to share my first chapter with my two children and four grandkids. Two live abroad. Some like paper, some only read on their phones. Help me plan it, and draft a short note asking for corrections.",
        "Say who it's for, where they live, and whether they like paper or phones.",
      ),
      cel("Story Shared", 30, "Your story is ready to reach the people it's for."),
    ]),
  ],
};
