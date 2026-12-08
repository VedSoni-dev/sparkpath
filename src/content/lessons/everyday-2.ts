import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, picture, cel, lesson } from "./_helpers";

export const EVERYDAY_2: Record<string, Lesson[]> = {
  "make-content-that-sounds-like-you": [
    lesson("find-what-you-want-to-post-about", "Find what you want to post about", 0, 10, [
      card(
        "Start with what you already talk about",
        [
          "The best thing to post about is the thing friends already ask you about: your cakes, your balcony tomatoes, how you hem trousers so they hang right. You know it well, so you will not run out of things to say.",
          "An AI assistant is useful here as an interviewer. Tell it what you love and who you hope will see your posts, and ask it to question you until three clear themes come out. It suggests; you decide which ones feel like you.",
        ],
        "wave",
        [
          { label: "Too vague", text: "\"I want to post about food.\"" },
          { label: "Clear", text: "\"Weeknight Gujarati dinners for busy families, the shortcuts my mother taught me, and what I cook from the market each Saturday.\"" },
        ],
      ),
      chat(
        "Tell the AI what you love or sell and who you'd like to reach. Ask it to interview you with a few questions, one at a time, and then suggest three themes you could post about every week.",
        "The learner names a real hobby, skill or small business (cooking, gardening, sewing, a shop, parenting or similar) and asks the AI to ask them questions or suggest a few post themes. Lenient: a short message is fine if it names the topic.",
        "I bake cakes at home and sell a few to neighbours. I'd like to post on Instagram and WhatsApp status. Ask me 5 questions, one at a time, then suggest 3 themes I could post about every week.",
        "Say what you do, where you'd post, and ask for questions one at a time.",
      ),
      sort(
        "Could you post about this for months?",
        ["A theme you could keep going", "Too vague, or not really you"],
        [
          ["Quick dinners from what's in the fridge on a Thursday", 0],
          ["Lifestyle and inspiration", 1],
          ["Before-and-after alterations, shown with the customer's permission", 0],
          ["Whatever is trending this week, even if you don't care about it", 1],
          ["What's flowering, failing and growing on my balcony each month", 0],
          ["Luxury travel, though you rarely travel", 1],
        ],
        "A good theme is specific, comes from your real life, and gives you something new to show every week.",
      ),
      makeover(
        "This prompt gets a generic list. Rewrite it so the AI suggests themes that fit you.",
        "Give me content ideas.",
        "Here are some content ideas: 1. Share a motivational quote. 2. Post a behind-the-scenes photo. 3. Ask your followers a question. 4. Share a tip. 5. Celebrate a milestone.",
        "The rewrite names what the learner does or loves (for example a home bakery, a tailoring business, a garden, family cooking), who they want to reach, and where they'll post. It asks for a small number of themes or asks the AI to ask questions first. It does not need to be long.",
        "Add three things: what you do, who it's for, and which app you'll post on.",
      ),
      quiz(
        "Wanjiru runs a small tailoring business from home. The AI suggests five post themes. Which one should she drop first?",
        [
          "Fashion week news from big cities, which she doesn't follow",
          "How she alters a school uniform so it lasts another year",
          "Choosing fabric at the market and what she looks for",
        ],
        0,
        "Themes she doesn't live or care about are hard to keep up and won't sound like her.",
      ),
      cel("Theme Finder", 25, "You know what you want to talk about."),
    ]),

    lesson("a-month-of-post-ideas-in-one-sitting", "A month of post ideas in one sitting", 1, 12, [
      card(
        "Plan once, post all month",
        [
          "Deciding what to post every morning is tiring. It is easier to sit down once, with a cup of tea, and plan the month: your three themes, how often you'll post, and a short idea for each day you post.",
          "Give the AI your themes, how many posts a week you can manage, and what you have to work with (photos, time, a phone). Then check every idea against one question: could I really make this, this month?",
        ],
        "think",
      ),
      compare(
        "Asking for a month of ideas",
        [
          "Vague ask",
          "Give me 30 post ideas for my bakery.",
          "1. Share your story! 2. Post a mouth-watering photo! 3. Run a giveaway! 4. Motivational Monday quote! 5. Ask followers their favourite cake! ... (25 more)",
        ],
        [
          "Planned ask",
          "I bake at home and post on Instagram 3 times a week. My themes: cakes I'm selling this week, simple baking tips, and my family's Eid and birthday traditions. Plan 12 posts for next month as a table: date, theme, idea, what photo I need. Nothing I'd have to buy.",
          "Week 1, Mon: Cakes this week, the lemon drizzle with a cut slice, photo by the window. Wed: Tip, why my sponge doesn't sink, photo of the oven door closed. Fri: Family, my aunt's semolina cake recipe card, photo of the handwritten card. ...",
        ],
        "The planned ask gives the AI your themes, how often you post and what you can make, so the ideas are ones you could do next week.",
      ),
      chat(
        "Give the AI your two or three themes and how many times a week you can post. Ask for a month of ideas as a simple table, with the photo or video you'd need for each.",
        "The learner gives at least two themes or topics and how often they want to post (or a number of posts), and asks for a plan, list or table of post ideas. Lenient about wording.",
        "My themes are: balcony vegetables, cheap gardening fixes, and cooking what I grow. I can post twice a week on Facebook. Give me 8 ideas for next month as a table: date, theme, idea, photo I need.",
        "Themes, how often, and ask for a table with a photo column.",
      ),
      sort(
        "Keep the idea or cut it?",
        ["Keep it", "Cut it"],
        [
          ["A photo of this week's chillies with one tip on watering", 0],
          ["A 'giveaway' of a prize you don't have", 1],
          ["Your grandmother's recipe, with your own memory of it", 0],
          ["A post praising a product you've never used", 1],
          ["Answering a question a neighbour asked you last week", 0],
          ["A daily video, when you can only manage two a week", 1],
        ],
        "Keep ideas that are true and that you can really make. Cut anything that needs props, money or time you don't have, or that isn't honest.",
      ),
      quiz(
        "Carmen can post three times a week at most. The AI hands her a plan with a post every single day. What is the best move?",
        [
          "Ask it to cut the plan to three a week and keep the strongest ideas",
          "Keep the daily plan, since posting more often always grows a page",
          "Post daily for the first week, then quietly stop when it gets busy",
        ],
        0,
        "A plan you can keep beats a bigger one you'll abandon. Tell the AI your real limit.",
      ),
      cel("Month Planner", 30, "A whole month of ideas, made in one sitting."),
    ]),

    lesson("captions-in-your-own-voice", "Captions in your own voice", 2, 12, [
      card(
        "AI writes like everyone. You write like you.",
        [
          "Ask an AI for a caption with no help and you'll often get the same cheerful voice everyone gets: lots of exclamation marks, words like 'indulge', a pile of hashtags. People can tell it isn't you.",
          "Two fixes work well. Paste three or four things you've written before (old captions, a WhatsApp message to a friend) so the AI can copy your rhythm. Then read the draft aloud and change anything you wouldn't say.",
        ],
        "think",
        [
          { label: "Sounds like AI", text: "\"Indulge in our heavenly lemon cake! Perfect for every occasion! Order now! #cake #baking #yum #love\"" },
          { label: "Sounds like you", text: "\"Lemon drizzle again this week, because three of you asked. Still warm at 4. Message me by Thursday if you want one for the weekend.\"" },
        ],
      ),
      makeover(
        "Rewrite this prompt so the caption sounds like a real person who bakes, not an advert.",
        "Write an Instagram caption for my lemon cake.",
        "Treat yourself to a slice of sunshine! Our zesty lemon cake is bursting with flavour and made with love. Perfect for any occasion! Order now! #lemoncake #baking #homemade #yum #foodie #instafood",
        "The rewrite gives real details (what the cake is, something true about it or why it's posted now), shows or describes how the learner talks (pasted sample of their own writing or a description such as 'plain, warm, no exclamation marks'), and sets at least one limit, such as length, number of hashtags, or words to avoid. Bonus if it says how people order.",
        "Paste a line you've written before, add one true detail, and say what to leave out.",
      ),
      chat(
        "Paste two or three short things you've written yourself (a caption, a text to a friend). Then ask the AI for a caption for one real post, in that same voice, and ask it to list any words it added that you didn't use.",
        "The learner includes some of their own writing or clearly describes how they talk, names one specific post (what the photo or video shows), and asks for a caption. Lenient: one sample line is enough.",
        "Here's how I write: 'Okra's finally doing something. Took its time.' and 'Hot day, watered twice, still sulking.' Write a caption for a photo of my first three tomatoes, same style, under 40 words.",
        "One or two lines of your own writing teach the AI more than any description.",
      ),
      quiz(
        "The AI gives Halima a caption for her chicken biryani post. It's fine, but it says 'a symphony of spices'. What should she do?",
        [
          "Change that line to what she'd say herself, like 'my mother's spice mix'",
          "Leave it in, since fancy words make a post look more professional",
          "Ask the AI for three more versions and post the one with most emojis",
        ],
        0,
        "Your followers know how you talk. Swap the phrases that aren't yours for words you would really use.",
      ),
      cel("Own Voice", 30, "Your captions sound like you again."),
    ]),

    lesson("better-photos-and-simple-graphics", "Better photos and simple graphics", 3, 13, [
      card(
        "Your real photos are the point",
        [
          "If people are buying your cake or your blouse, they need to see the real one. Use AI to coach your photos (light, angle, tidy background) and to make simple graphics like a price list or an 'orders open' banner, not to invent pictures of your work.",
          "If you post a picture AI made, say so in the caption, and use the app's AI label if it has one. Keep children's faces, school names and your home address out of every photo.",
        ],
        "think",
      ),
      sort(
        "Real photo, AI graphic, or don't post it?",
        ["Use your real photo", "AI graphic is fine (say so)", "Don't post it"],
        [
          ["The birthday cake you're selling this week", 0],
          ["A plain lemon-pattern background for your price list", 1],
          ["An AI picture of a 'happy customer' holding your cake", 2],
          ["The blouse you just finished for a customer, with her okay", 0],
          ["A simple banner that says 'Eid orders open'", 1],
          ["Your son in his uniform, with the school badge showing", 2],
        ],
        "Show your real work in real photos. AI is fine for decoration, labelled. Fake people and anything that identifies a child or your home stay off your page.",
      ),
      chat(
        "Describe one photo you've taken of your work: what's in it, where the light comes from, what's in the background. Ask the AI for three specific fixes you could make with your phone and its photo editor.",
        "The learner describes a real photo of their product, garden, cooking, sewing or similar (at least what's in it and one detail like light or background) and asks for ways to improve it. Lenient.",
        "It's a photo of my samosas on a steel plate on the kitchen counter, taken at night under the ceiling light. The kettle and a sponge are behind them. How can I make the next one better with just my phone?",
        "Say what's in the photo, where the light is, and what's behind it.",
      ),
      picture(
        "Make a simple background graphic you could put words on, like a price list or an 'orders open' post. Describe the style, colours and leave space for text. Keep people out of it.",
        "Try: 'flat simple background, small lemons and leaves around the border, cream colour, empty space in the middle for text'.",
        ["background", "border", "banner", "pattern", "space", "frame", "flat", "simple"],
      ),
      quiz(
        "Lakshmi used an AI image tool to make a bright illustration of tomatoes for her gardening page's monthly tips post. What should she do when she posts it?",
        [
          "Say in the caption it's AI-made, and use the app's AI label if offered",
          "Post it without a note, since everyone knows tips posts use stock art",
          "Say it's her own drawing, since she typed the description for the tool",
        ],
        0,
        "Being open about AI-made images keeps your followers' trust, and some apps ask for it.",
      ),
      cel("Photo Coach", 30, "Real photos, simple graphics, honest labels."),
    ]),

    lesson("short-videos-without-the-fear", "Short videos without the fear", 4, 12, [
      card(
        "Thirty seconds, four shots, your hands",
        [
          "A short video doesn't need you to dance or even show your face. Many good ones are just hands: kneading dough, pinning a hem, pulling a carrot. A simple shape works: a first line that says what's coming, two or three shots that show it, and one line that tells people what to do next.",
          "AI is good at turning your idea into a script and a shot list that fits in 30 seconds. You film it on your phone, in your kitchen, in your voice.",
        ],
        "cheer",
      ),
      compare(
        "Asking for a video script",
        [
          "Vague ask",
          "Write a script for a video about my garden.",
          "Welcome back to my channel! Today we're going on an amazing journey through my beautiful garden. Gardening is so rewarding, and I want to share my passion with all of you. First, let's talk about soil...",
        ],
        [
          "Clear ask",
          "Write a 30-second script for a YouTube Short: how I save seeds from one tomato. I won't show my face, just my hands. Give 4 shots, what I film in each, and the words I say, under 70 words in total. Plain and friendly.",
          "Shot 1 (hands holding a split tomato): 'One tomato, a year of plants. Here's how.' Shot 2 (spoon scooping seeds into a jar): 'Scoop the seeds into water.' Shot 3 (jar on the windowsill): 'Leave it three days.' Shot 4 (seeds drying on a paper towel): 'Rinse, dry, save. Questions? Ask below.'",
        ],
        "The clear ask sets the length, the number of shots, what you're willing to film and how you sound, so you get something you can shoot this afternoon.",
      ),
      makeover(
        "Rewrite this prompt so you get a short script you could actually film tomorrow.",
        "Make me a viral video script.",
        "POV: you discover the secret everyone's talking about! Hook: 'Stop scrolling!' Then reveal your amazing product with trending music. End with 'Follow for more!' Use a popular sound and fast cuts.",
        "The rewrite names the topic (one real thing the learner does or makes), a length around 15 to 60 seconds, the platform or format, and how they'll film it (hands only, face, voice-over, number of shots). It asks for the spoken words or a shot list. It does not need to ask for anything to go viral.",
        "Say what you'll show, how long, how you'll film it, and ask for shots plus the words.",
      ),
      quiz(
        "Bernadette is nervous about being on camera but wants to start posting sewing videos. Which first video is the best idea?",
        [
          "A 30-second clip of her hands sewing a button, with a short voice-over",
          "A 10-minute talk to camera telling her whole sewing story, start to end",
          "An AI presenter who looks like a real person, reading out her script",
        ],
        0,
        "Start small and in your own voice. Hands-only clips are easy to film and very common.",
      ),
      cel("Thirty-Second Star", 30, "You have a script you can film today."),
    ]),

    lesson("grow-without-faking-it", "Grow without faking it", 5, 12, [
      card(
        "Real followers come from real conversations",
        [
          "Pages grow slowly and honestly: posting on a rhythm you can keep, replying to comments, sharing in local groups that allow it, and asking happy customers to tell others in their own words.",
          "Buying followers or likes, posting reviews nobody wrote, or using apps that comment on strangers' posts for you all break the major apps' rules and can get a page limited or removed. They also bring numbers, not customers.",
        ],
        "think",
      ),
      sort(
        "Honest growth, or faking it?",
        ["Honest growth", "Faking it"],
        [
          ["Asking a happy customer if she'd leave a review in her own words", 0],
          ["Getting the AI to write five glowing 'customer' reviews", 1],
          ["Replying yourself to every comment this week", 0],
          ["Paying a service for a thousand followers", 1],
          ["Using AI to draft a reply you read and change before sending", 0],
          ["An app that leaves 'Love this!' on hundreds of strangers' posts", 1],
        ],
        "Help from AI is fine when a real person, you, is behind every word. Anything that pretends to be people who aren't there is faking it.",
      ),
      chat(
        "Paste a real comment or question someone left on your post (leave out their name). Ask the AI for a short, warm reply in your voice, and tell it not to promise anything you haven't said.",
        "The learner includes a comment or question from a follower or customer (a made-up but realistic one is fine) and asks for a reply, with at least one instruction about tone, length or not overpromising. No real names or phone numbers needed.",
        "Someone commented: 'Do you deliver to the east side? How much is the chocolate cake?' I only do pickup, and the price is on my price list. Write a short, friendly reply in my plain style. Don't promise delivery.",
        "Paste the comment, say the true answer, and ask for it short and in your voice.",
      ),
      quiz(
        "Fatou gets a message: 'Your page broke our rules. Verify your account at this link within 24 hours or it will be deleted.' What should she do?",
        [
          "Not click the link, and check the app's own settings or help pages",
          "Click quickly but only type her password, not her bank details",
          "Forward it to friends to ask if they have had the same message",
        ],
        0,
        "Fake 'your account will be deleted' messages are a common scam. Real warnings show up inside the app, so check there, and never type your password from a link.",
      ),
      cel("Honest Grower", 35, "Your page grows on real conversations."),
    ]),
  ],
};
