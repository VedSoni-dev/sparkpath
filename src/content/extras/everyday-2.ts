import type { LessonExtra } from "@/lib/types";

const C = "make-content-that-sounds-like-you";

export const EXTRAS_EVERYDAY_2: Record<string, LessonExtra> = {
  [`${C}/find-what-you-want-to-post-about`]: {
    hook: "What do friends always ask you about? That question is usually the start of a page you can keep posting on for years.",
    goals: [
      "Name two or three themes that come from your real life or work",
      "Use an AI assistant as an interviewer, not as the one who decides",
      "Drop themes that sound good but aren't really you",
    ],
    examples: [
      {
        type: "example",
        title: "A home bakery finds its three themes",
        context: "A small business from home",
        setup: "Carmen sells cakes to neighbours and wants to start an Instagram page, but every idea she has feels too big.",
        steps: [
          "She tells the AI: 'I bake at home and sell to neighbours. Ask me five questions, one at a time, to find what I should post about.'",
          "The questions make her talk about the cakes people reorder, the baking mistakes she has fixed, and her family's Eid table.",
          "The AI suggests three themes: this week's cakes, small baking fixes, and family celebrations.",
          "She keeps the first two, and changes the third to 'cakes for birthdays in our building', which feels more like her.",
        ],
        takeaway: "Let the AI ask the questions. The answers, and the final choice, are yours.",
      },
      {
        type: "example",
        title: "A balcony garden that felt too small",
        context: "A hobby at home",
        setup: "Lakshmi grows chillies, tomatoes and herbs on a city balcony and thinks nobody would care about something so small.",
        steps: [
          "She asks the AI who might like posts about a small balcony garden.",
          "It suggests people in flats with no garden, beginners, and people trying to save money on herbs.",
          "She picks 'growing food in a small space' as her main theme and 'cooking what I grow' as her second.",
        ],
        takeaway: "Small and specific is a strength. It tells the right people that the page is for them.",
      },
      {
        type: "example",
        title: "Saying no to a theme that isn't you",
        context: "When the AI gets it wrong",
        setup: "Wanjiru, a tailor, asks for themes and gets 'fashion trends', 'celebrity outfits' and 'luxury brands'.",
        steps: [
          "She notices none of these is what she does all day.",
          "She replies: 'I do alterations and school uniforms for families nearby. Try again with that in mind.'",
          "The new list has 'before-and-after alterations' and 'making clothes last longer', which she could post about every week.",
        ],
        takeaway: "If the suggestions don't match your life, say so and give the AI the detail it was missing.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which theme is the easiest to keep posting about every week?",
        options: [
          "Inspiration and good vibes for everyone",
          "Food trends from around the world",
          "What I cook for my family on weeknights",
        ],
        answer: 2,
        explain: "It's specific and comes from your own week, so there's always something new to show.",
      },
    ],
    recap: [
      "Good themes come from what you already do and talk about.",
      "Ask the AI to interview you with questions, one at a time.",
      "Name who you hope will see your posts and which app you'll use.",
      "Keep two or three themes; drop any that don't sound like you.",
    ],
    vocab: [
      { term: "Theme", def: "A topic you come back to again and again, like 'weeknight dinners' or 'alterations'." },
      { term: "Audience", def: "The people you hope will see and enjoy your posts." },
      { term: "Prompt", def: "What you type or say to the AI to ask for help." },
    ],
    tryIt: "Write down the last three things a friend or customer asked you about. Are any of them a theme?",
  },

  [`${C}/a-month-of-post-ideas-in-one-sitting`]: {
    hook: "Deciding what to post every morning wears you out. One sitting with an AI assistant can plan the whole month.",
    goals: [
      "Ask for a month of ideas built on your own themes",
      "Set a posting rhythm you can keep, and tell the AI about it",
      "Check every idea: is it true, and can I really make it?",
    ],
    examples: [
      {
        type: "example",
        title: "Twelve posts for a home bakery",
        context: "Planning on a Sunday afternoon",
        setup: "Carmen can post three times a week and wants next month planned before Eid orders start.",
        steps: [
          "She gives the AI her three themes and asks for 12 ideas as a table: date, theme, idea, photo needed.",
          "The table mixes this week's cakes, small baking tips and family traditions.",
          "She cuts one idea that needs a new cake stand she doesn't own, and asks for a replacement.",
          "She copies the table into her phone's notes app.",
        ],
        takeaway: "A table with a 'photo needed' column shows at a glance whether each idea is doable.",
      },
      {
        type: "example",
        title: "A parenting page around the school year",
        context: "Busy family weeks",
        setup: "Mei shares tips on packed lunches and calm mornings, and wants a plan that fits around school.",
        steps: [
          "She tells the AI she can post twice a week, never on Sundays, and never shows her children's faces.",
          "She asks for ideas tied to the month: back to school, a rainy week, a half-term break.",
          "She checks each idea needs only photos of food, hands or the kitchen table.",
        ],
        takeaway: "Tell the AI your rules up front, including privacy rules, so every idea already fits them.",
      },
      {
        type: "example",
        title: "Too many ideas, too little time",
        context: "When the plan is too big",
        setup: "Rukhsana asks for '30 days of content' for her blouse-stitching business and gets a post for every day.",
        steps: [
          "By day four she is behind and feels like she's failing.",
          "She asks the AI: 'I can only do two a week. Pick the eight strongest ideas from this list.'",
          "The smaller plan keeps the before-and-after posts and drops the daily quotes.",
        ],
        takeaway: "A plan you can keep beats a bigger plan you abandon. Give the AI your real limit.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which detail helps the AI most when you ask for a month of post ideas?",
        options: [
          "That you'd like the ideas to be fun, creative and different",
          "How many times a week you can post and what you can photograph",
          "That the posts should get as many likes as possible this month",
        ],
        answer: 1,
        explain: "Your rhythm and what you can make turn a generic list into ideas you'll really post.",
      },
      {
        type: "sort",
        title: "Doable this month?",
        bins: ["Doable", "Needs changing"],
        items: [
          { text: "A photo of today's dal with one tip on soaking lentils", bin: 0 },
          { text: "A trip to a famous bakery in another country", bin: 1 },
          { text: "Answering a customer's question about hemming jeans", bin: 0 },
          { text: "A new video every single day", bin: 1 },
        ],
      },
    ],
    recap: [
      "Plan the month in one sitting instead of deciding every morning.",
      "Give the AI your themes, your posting rhythm and what you can make.",
      "Ask for a table with a 'photo needed' column.",
      "Cut any idea that isn't true or that you can't really make.",
    ],
    vocab: [
      { term: "Content calendar", def: "A simple plan of what you'll post and on which day." },
      { term: "Posting rhythm", def: "How often you post, such as twice a week, kept steady." },
      { term: "Batching", def: "Doing a lot of one task in one sitting, like planning all the month's posts at once." },
    ],
    tryIt: "Ask the AI for eight post ideas for next month as a table, then cross out any you can't really make.",
  },

  [`${C}/captions-in-your-own-voice`]: {
    hook: "'Indulge in our heavenly creation!' Would you ever say that out loud? Here's how to get captions that sound like you.",
    goals: [
      "Show the AI how you write by pasting your own words",
      "Spot phrases in a draft that aren't yours and change them",
      "Keep captions short, true and clear about what to do next",
    ],
    examples: [
      {
        type: "example",
        title: "A caption for this week's cake",
        context: "Selling from home",
        setup: "Carmen wants a caption for a lemon drizzle photo, but the AI's first try is full of exclamation marks.",
        steps: [
          "She pastes three of her old captions and writes: 'Write like this. No exclamation marks, two hashtags at most.'",
          "The new draft says the cake is back because people asked, and that orders close Thursday.",
          "She reads it aloud, swaps 'delightful' for 'good', and posts it.",
        ],
        takeaway: "Your own old captions are the best instructions you can give.",
      },
      {
        type: "example",
        title: "A WhatsApp status for a family recipe",
        context: "Sharing with family and friends",
        setup: "Halima wants to share her mother's biryani on her WhatsApp status with a short line.",
        steps: [
          "She asks the AI for three short options under 15 words each.",
          "One says 'a symphony of spices', which she would never say.",
          "She keeps another option and adds 'Ammi's recipe, my mess', which only she would write.",
          "Her sister replies within the hour asking for the recipe.",
        ],
        takeaway: "Use the AI's options as a starting point, then add the line only you could write.",
      },
      {
        type: "example",
        title: "A caption that promised too much",
        context: "When the AI makes things up",
        setup: "Rukhsana asks for a caption for a blouse she stitched. The draft says 'free delivery across the city'.",
        steps: [
          "She doesn't offer free delivery, and she nearly misses the line.",
          "She asks the AI: 'Only say what I told you. Remove anything about delivery or prices.'",
          "She reads every caption for promises before posting from now on.",
        ],
        takeaway: "AI can add offers, prices or claims you never made. Check for promises before you post.",
      },
    ],
    practice: [
      {
        type: "makeover",
        task: "Rewrite this prompt so the caption sounds like someone who grows vegetables on a balcony, not a garden centre advert.",
        weak: "Write a caption for my tomato photo.",
        weakReply: "Nature's bounty is here! These vibrant, juicy tomatoes are the ultimate reward for any gardener. Grow your own today! #garden #tomatoes #harvest #organic #greenthumb",
        check: "The rewrite includes a true detail about the photo (for example first tomatoes of the year, grown on a balcony), shows or describes how the learner writes, and sets at least one limit such as length, hashtags or words to avoid.",
        hint: "Add one true detail, one line of how you write, and a length.",
      },
    ],
    recap: [
      "Paste a few things you've written so the AI can copy your rhythm.",
      "Read every draft aloud and change what you wouldn't say.",
      "Check for promises, prices or claims you never made.",
      "Short and true beats clever and long.",
    ],
    vocab: [
      { term: "Voice", def: "The way you sound in writing: your words, your rhythm, your sense of humour." },
      { term: "Caption", def: "The words that go with a photo or video in a post." },
      { term: "Call to action", def: "The line that tells people what to do next, like 'Message me by Thursday to order'." },
    ],
    tryIt: "Find three things you've written to friends this week and paste them in the next time you ask for a caption.",
  },

  [`${C}/better-photos-and-simple-graphics`]: {
    hook: "People want to see the real cake, the real blouse, the real garden. AI can coach your photos without faking them.",
    goals: [
      "Ask AI for specific fixes to light, angle and background",
      "Make a simple graphic for announcements or a price list",
      "Label AI-made images and keep private details out of every picture",
    ],
    examples: [
      {
        type: "example",
        title: "Samosas that looked grey",
        context: "Food photos at home",
        setup: "Halima's evening photos of samosas look flat and yellow under the kitchen light.",
        steps: [
          "She describes the photo to the AI: steel plate, ceiling light, kettle behind.",
          "It suggests shooting by a window in daytime, clearing the counter, and taking the photo from slightly above.",
          "She tries it the next afternoon and uses her phone's editor only to brighten it a little.",
        ],
        takeaway: "Daylight, a clear background and a better angle fix most food photos.",
      },
      {
        type: "example",
        title: "A price list graphic",
        context: "Tailoring from home",
        setup: "Wanjiru wants a neat price list for alterations to post and pin on her status.",
        steps: [
          "She asks an AI image tool for a plain background with a soft fabric pattern and space for text.",
          "She adds her own prices and opening times in her phone's editor, checking every number herself.",
          "In the caption she notes that the background was made with AI.",
        ],
        takeaway: "AI can make the decoration. Your real information goes on top, checked by you.",
      },
      {
        type: "example",
        title: "The photo with too much in it",
        context: "Keeping your family private",
        setup: "Mei takes a lovely photo of a packed lunch for her parenting page, with her daughter's school bag in the corner.",
        steps: [
          "Before posting, she zooms in and sees the school name on the bag tag.",
          "She crops it out, and checks the background for anything else, like a house number.",
          "She makes it a habit to look at the edges of every photo before posting.",
        ],
        takeaway: "Check the corners. School names, faces and house numbers hide in the background.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which of these is a fair use of an AI-made image on a small business page?",
        options: [
          "A picture of a cake you'll bake, shown as if it were already real",
          "A labelled background for your weekly price list",
          "Pictures of 'customers' wearing your clothes",
        ],
        answer: 1,
        explain: "Decoration is fine when you say so. Pictures that pretend to show your real work or real people mislead buyers.",
      },
      {
        type: "picture",
        goal: "Make a banner background for a post that says your orders are open. Describe the colours and pattern and leave room for words.",
        chips: false,
        hint: "Try: 'flat simple banner, pale green with small herbs along the border, empty space in the middle for text'.",
      },
    ],
    recap: [
      "Show your real work in real photos.",
      "Ask AI for specific fixes: light, angle, background.",
      "Use AI for decoration like backgrounds and banners, and say so.",
      "Check every photo's edges for faces, school names and addresses.",
    ],
    vocab: [
      { term: "AI-made image", def: "A picture created by an AI tool from a written description, not taken with a camera." },
      { term: "Label", def: "A note in the caption or an app setting that tells people an image was made with AI." },
      { term: "Natural light", def: "Daylight from a window or outside, usually the best light for photos of food and fabric." },
    ],
    tryIt: "Take the same photo twice, once under the ceiling light and once by a window in daytime, and compare.",
  },

  [`${C}/short-videos-without-the-fear`]: {
    hook: "You don't need to dance, or even show your face. Thirty seconds of your hands at work is a real video.",
    goals: [
      "Ask AI for a 30-second script with a shot list",
      "Plan what you'll film so it fits your phone, your kitchen and your nerves",
      "Keep your own voice instead of an AI presenter",
    ],
    examples: [
      {
        type: "example",
        title: "Saving tomato seeds",
        context: "A gardening Short",
        setup: "Lakshmi wants to try YouTube Shorts but hates the sound of her voice on video.",
        steps: [
          "She asks for a 30-second script, hands only, four shots, under 70 spoken words.",
          "She films each shot on her balcony in the morning light, one at a time.",
          "She records the words separately in a quiet room and adds them in her phone's video editor.",
          "On the third try she likes it enough to post.",
        ],
        takeaway: "Filming shot by shot and adding your voice afterwards takes most of the fear out.",
      },
      {
        type: "example",
        title: "Sewing on a button, fast",
        context: "A sewing tip for Instagram",
        setup: "Bernadette wants a short video for her mending page.",
        steps: [
          "She tells the AI she has 30 seconds, one tip, and only her hands in the frame.",
          "The script opens with 'The button trick my grandmother taught me', then three close-up shots.",
          "She changes one line to how she'd say it, and films it at the kitchen table.",
        ],
        takeaway: "One tip per video. A clear first line tells people why to keep watching.",
      },
      {
        type: "example",
        title: "The script that was too long",
        context: "When the script doesn't fit",
        setup: "Halima asks for a recipe video script and gets a full page of talking.",
        steps: [
          "She reads it aloud with a timer and it takes over two minutes.",
          "She asks: 'Cut this to 30 seconds. Four shots. Say only what's needed.'",
          "The new version fits, and she keeps the full recipe for the caption.",
        ],
        takeaway: "Read the script aloud with a timer. If it's long, ask for a cut, and move the detail to the caption.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which is the most useful thing to tell the AI when asking for a short video script?",
        options: [
          "That you'd like it to be catchy, trendy and go viral",
          "To use popular music and a famous creator's style",
          "The length, the shots you can film and how you talk",
        ],
        answer: 2,
        explain: "Length, shots and your voice give you a script you can actually film.",
      },
    ],
    recap: [
      "A short video can be just your hands and your voice.",
      "Ask for a length, a number of shots and the spoken words.",
      "Read the script aloud with a timer before you film.",
      "Film shot by shot; perfect is not the goal.",
    ],
    vocab: [
      { term: "Shot list", def: "A short list of what you'll film in each part of the video." },
      { term: "Voice-over", def: "Your voice recorded separately and played over the video." },
      { term: "Hook", def: "The first line or moment that tells people why to keep watching." },
    ],
    tryIt: "Pick one thing you do with your hands every week and ask the AI for a four-shot, 30-second script about it.",
  },

  [`${C}/grow-without-faking-it`]: {
    hook: "A thousand bought followers won't order a single cake. Real growth is slower, and it's the only kind that pays off.",
    goals: [
      "Tell honest growth from fake engagement",
      "Use AI to draft replies that you check and send yourself",
      "Spot account-scam messages and check inside the app instead",
    ],
    examples: [
      {
        type: "example",
        title: "A reply to a customer's question",
        context: "Answering comments",
        setup: "Someone asks on Carmen's post whether she delivers and how much the chocolate cake is.",
        steps: [
          "She pastes the comment to the AI with the true answer: pickup only, price on the price list.",
          "The draft offers 'delivery on request', which she never said.",
          "She removes it, adds 'Thank you for asking!', and posts the reply herself.",
        ],
        takeaway: "AI can draft the reply, but you check the facts and press send.",
      },
      {
        type: "example",
        title: "Asking for reviews the honest way",
        context: "Word of mouth",
        setup: "Wanjiru wants more reviews for her alterations business.",
        steps: [
          "She asks the AI for a short, polite message asking happy customers to leave a review in their own words.",
          "She sends it only to customers who have already said they were pleased.",
          "She doesn't offer anything in return, so the reviews stay honest.",
        ],
        takeaway: "Ask real customers to use their own words. Never let AI invent reviews.",
      },
      {
        type: "example",
        title: "The follower offer in her messages",
        context: "When something sounds too good",
        setup: "Fatou gets a message promising thousands of followers for her cooking page if she pays a small fee.",
        steps: [
          "She remembers that bought followers break the app's rules and don't buy anything.",
          "She doesn't reply, and uses the app's report or block option.",
          "She spends that time replying to the comments she already has.",
        ],
        takeaway: "Offers of fast followers are against the rules, and often a scam too. Report and move on.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which of these is fine to do with AI's help?",
        options: [
          "Draft a reply to a comment, then edit it and post it yourself",
          "Write reviews from imaginary customers to get the page started",
          "Run an app that comments on strangers' posts in your name",
        ],
        answer: 0,
        explain: "AI drafting is fine when you check it and send it. Pretend people and automatic comments are fake engagement.",
      },
    ],
    recap: [
      "Bought followers and fake reviews break the major apps' rules and bring no customers.",
      "Reply to people yourself; AI can draft, you check and send.",
      "Ask happy customers for reviews in their own words.",
      "Messages saying your account will be deleted unless you click a link are usually scams.",
    ],
    vocab: [
      { term: "Engagement", def: "How people respond to posts: likes, comments, shares and saves." },
      { term: "Fake engagement", def: "Likes, followers, comments or reviews from bought accounts, bots or invented people." },
      { term: "Phishing", def: "A message pretending to be from a company to trick you into giving a password or paying." },
    ],
    tryIt: "Spend ten minutes replying to every comment on your last three posts, in your own words.",
  },
};
