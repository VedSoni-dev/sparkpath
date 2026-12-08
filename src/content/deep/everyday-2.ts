import type { DeepCard } from "@/lib/types";

const C = "make-content-that-sounds-like-you";

export const DEEP_EVERYDAY_2: Record<string, DeepCard[]> = {
  [`${C}/find-what-you-want-to-post-about`]: [
    {
      type: "card",
      title: "How to let the AI interview you",
      body: [
        "Asking 'what should I post about?' gets a list that would fit anyone. Asking the AI to interview you works better, because the good material is already in your head. Try: 'Ask me one question at a time about my cooking, wait for my answer, and after six questions suggest three themes.' Answer honestly and briefly, the way you'd talk to a friend.",
        "Good interview questions pull out specifics: what people thank you for, what you could explain without notes, what you do every week anyway, and what you never get tired of. If the AI asks something vague, like 'what is your passion?', ask it to make the question more concrete.",
        "When the themes come back, test each one. Could you name five posts for it right now? Do you have photos of it on your phone already? Would you still enjoy it in six months? A theme that fails two of these is probably someone else's.",
      ],
    },
    {
      type: "card",
      title: "Who you're talking to, and where",
      body: [
        "A page for neighbours who buy your cakes sounds different from a page for beginners learning to sew. Picture one real person you'd like to reach, such as the mother in your building who always asks for birthday cakes, and tell the AI about her. It helps the suggestions land closer.",
        "The app matters too. WhatsApp status reaches people who already have your number, so it suits orders and updates for people you know. Instagram, Facebook and YouTube Shorts can reach strangers who share your interest. Many people start where their customers already are and add one more app later.",
        "Before you settle on a theme, decide what stays private. If your page is about parenting, you might choose never to show your children's faces or name their school. Writing that rule down now saves a hard decision later, and you can tell the AI to follow it in every idea.",
      ],
      mood: "think",
    },
  ],

  [`${C}/a-month-of-post-ideas-in-one-sitting`]: [
    {
      type: "card",
      title: "What a good month plan looks like",
      body: [
        "A useful plan fits on one screen. Each row has a date, the theme, a one-line idea, and what you need to make it (a photo of the cake cut open, a short clip of watering). If a row needs something you don't have, you'll see it before the day arrives.",
        "Rotate your themes so the page doesn't feel like one long advert. A home bakery might go: this week's cakes, a baking tip, a family memory, then repeat. People follow pages that give them something, not only pages that sell to them.",
        "Leave a little room. Real life brings a power cut, a sick child or a sudden big order. Many people plan three posts a week and keep one or two easy spare ideas, like an old favourite photo with a new line, for the weeks that go wrong.",
      ],
      example: [
        { label: "One row of a plan", text: "Wed 12th | Baking tips | Why I weigh flour instead of using cups | Photo: kitchen scale with flour bowl, daylight" },
      ],
    },
    {
      type: "card",
      title: "Checking the AI's ideas before you commit",
      body: [
        "AI ideas often assume things about you: that you have a studio, a big budget, or time for a video every day. Read each idea and ask whether it fits your kitchen, your phone and your week. Replace the ones that don't by telling the AI exactly why.",
        "Watch for ideas that aren't honest. Suggestions like 'run a giveaway' when you have no prize, 'share a customer testimonial' when you have none yet, or 'review this popular product' when you've never used it can damage trust quickly. Cut them, or change them into something true.",
        "Dates and holidays are worth a second look too. If the AI places a post on a festival or a school holiday, check the date yourself in a calendar. AI tools can get dates wrong, especially for festivals that move each year.",
      ],
      mood: "think",
    },
  ],

  [`${C}/captions-in-your-own-voice`]: [
    {
      type: "card",
      title: "Teaching the AI how you sound",
      body: [
        "Describing your voice is hard; showing it is easy. Paste three or four short pieces you wrote yourself, such as old captions, a message to a friend, or a note to a customer. Then ask: 'Write the caption the way these are written. Same length of sentences, same kind of words.'",
        "If you have no old captions, describe how you talk in plain terms: 'short sentences, a bit dry, no exclamation marks, I say \"lovely\" a lot, I never use hashtags in the middle of sentences.' Lists of things to avoid help as much as lists of things to include.",
        "Many assistants let you save instructions or a style note so you don't paste it every time. If yours does, save your voice sample there. Check it now and then: your voice changes, and an old sample can make new captions sound stiff.",
      ],
    },
    {
      type: "card",
      title: "The read-aloud check",
      body: [
        "Before you post, read the caption aloud as if you were saying it to a customer at your door. Anywhere you stumble or feel silly, change the words. Common giveaways are 'indulge', 'treat yourself', 'made with love' and strings of exclamation marks.",
        "Then check the facts. AI drafts sometimes add details you never gave: a discount, a delivery area, 'organic', 'award-winning', or an opening time. Anything about price, ingredients, allergens or delivery must come from you, so delete any claim you didn't make.",
        "Last, check that the caption tells people what to do next, if anything: 'Message me by Thursday', 'Recipe in the comments', 'Pickup only, Saturday morning'. One clear next step is enough. Hashtags are optional; a few that describe the post are plenty.",
      ],
      example: [
        { label: "Before", text: "\"Treat yourself this weekend with our award-winning brownies! Free delivery!\"" },
        { label: "After", text: "\"Brownies this Saturday. Gooey middle, as usual. Pickup only. Message me by Friday.\"" },
      ],
      mood: "think",
    },
  ],

  [`${C}/better-photos-and-simple-graphics`]: [
    {
      type: "card",
      title: "Getting useful photo advice from AI",
      body: [
        "An AI assistant can't fix a photo it can't see, but it can coach you well if you describe the picture: what's in it, where the light comes from, what's behind it, and what bothers you about it. Some assistants also accept an uploaded photo; if yours does, you can ask about the actual picture.",
        "The common fixes are simple. Shoot near a window in daytime, turn off the yellow ceiling light, clear the background, get close, and try the angle people would see when eating or wearing the thing. Your phone's own editor can then straighten, crop and brighten a little.",
        "Stop editing before the picture stops being true. Brightening a dark photo is fine; changing the colour of a cake, smoothing out a crooked seam or adding food that wasn't on the plate misleads the people who will buy it.",
      ],
    },
    {
      type: "card",
      title: "AI graphics, labels and what stays out of the frame",
      body: [
        "AI image tools are handy for decoration: a background for a price list, a border for an announcement, a pattern for a festival greeting. Type your real words and prices on top yourself, because image tools often misspell text inside pictures.",
        "When you post something AI made, say so in the caption, for example 'background made with AI'. Some apps also have an AI label or ask you to mark realistic AI images when you upload. Rules differ by app and change over time, so check the current setting in the app you use.",
        "Before posting any photo, look at the edges. Faces of children, school badges, house numbers, car number plates and letters on the counter can all identify you or your family. Crop them out or retake the photo.",
      ],
      mood: "think",
    },
  ],

  [`${C}/short-videos-without-the-fear`]: [
    {
      type: "card",
      title: "A 30-second shape that works",
      body: [
        "Most short how-to videos follow a simple shape. The first line says what's coming ('The button trick my grandmother taught me'). Two or three shots show it, close up. The last line says what to do next ('Try it and tell me', 'Full recipe in the caption'). That's the whole video.",
        "Ask the AI for exactly that: the length, the number of shots, what is in each shot, and the words you'll say, kept under a word limit. Around 60 to 80 spoken words fits roughly 30 seconds at a relaxed pace, but time yourself, since everyone talks at a different speed.",
        "Hands, food, fabric and plants make good subjects because they move and show detail. You don't need a face, music or special effects. Steady the phone against a jar or a stack of books, and film in daylight.",
      ],
      example: [
        { label: "Shot list", text: "1. Hands holding a loose button. 2. Needle going through with doubled thread. 3. Thread wrapped under the button. 4. Finished button, tugged firmly." },
      ],
    },
    {
      type: "card",
      title: "Your voice, not an AI presenter",
      body: [
        "Some tools offer AI voices or realistic AI presenters who read your script. They can look polished, but followers come for you, and a fake face or voice can feel like a trick once people notice. If you do use an AI voice or presenter, say so clearly.",
        "Recording your own voice separately often helps nerves. Film the shots silently, then read the script into your phone in a quiet room and add it in the editor. Do several takes and keep the one that sounds most like you talking to a friend.",
        "Your first videos will feel awkward, and that's normal. Post one, then look at what people comment on. Ask the AI to help plan the next one around the question they asked, not around a trend you saw.",
      ],
      mood: "cheer",
    },
  ],

  [`${C}/grow-without-faking-it`]: [
    {
      type: "card",
      title: "What honest growth looks like week to week",
      body: [
        "Most small pages grow through a few steady habits: posting on the rhythm you planned, replying to comments within a day or two, sharing posts in local groups where the rules allow it, and asking pleased customers to tell friends. None of it is fast, and all of it builds trust.",
        "AI can help with each habit. It can draft replies, suggest a polite message asking for reviews, or turn a customer's question into next week's post. The rule is that you read every word, fix the facts, and send it yourself.",
        "Numbers matter less than people. A page with modest followers who order, comment and share can do more for a home business than a big page of strangers. Watch which posts bring messages or orders, and make more like those.",
      ],
    },
    {
      type: "card",
      title: "Fake engagement and the scams around it",
      body: [
        "Buying followers, likes or views, joining groups that swap likes automatically, posting reviews nobody wrote, or using apps that comment for you all count as fake engagement. Major apps' rules prohibit it, and pages caught doing it can be limited or removed.",
        "Scammers know small pages want to grow. Watch for messages promising followers for a fee, fake 'brand partnership' offers that ask you to pay first, and warnings that your account will be deleted unless you click a link. Real warnings appear inside the app's own settings or support pages.",
        "If you're unsure, don't click and don't pay. Open the app directly and check your account status there, and never type your password into a page you reached from a message. If you have already clicked, change your password from the app and ask someone you trust to help.",
      ],
      mood: "think",
    },
  ],
};
