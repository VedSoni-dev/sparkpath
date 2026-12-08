import type { LessonExtra } from "@/lib/types";

const C = "start-a-side-business-with-ai";

export const EXTRAS_EVERYDAY_5: Record<string, LessonExtra> = {
  [`${C}/shape-the-idea`]: {
    hook: "Friends love your cooking. Will strangers pay for it every week? A few good questions now can save you months of guessing.",
    goals: [
      "Ask an AI to interview you about your idea instead of judging it",
      "Separate questions AI can help with from ones only real customers can answer",
      "Plan one small, cheap test with real people before you spend money",
    ],
    examples: [
      {
        type: "example",
        title: "Weekday lunch tiffins",
        context: "A home kitchen near offices",
        setup: "Sunita cooks for her family and wonders if the office workers near her building would buy lunch from her.",
        steps: [
          "She asks the AI: 'Interview me about a lunch tiffin service, one question at a time. Don't give an opinion yet.'",
          "It asks how many lunches she could cook before 11 am, how she would deliver, and what happens when she is ill.",
          "Her answers show delivery is the hard part, not the cooking.",
          "She decides to test with pickup only: she offers ten lunches on Friday to people she knows from her building.",
        ],
        takeaway: "Questions find the weak spot. A small real test answers it.",
      },
      {
        type: "example",
        title: "Tutoring after school",
        context: "A retired teacher",
        setup: "Patrice taught maths for years and thinks parents nearby might want help for children before exams.",
        steps: [
          "He asks the AI for the questions a careful friend would ask before he starts charging.",
          "One question stops him: 'Which age group and which exams, exactly?' He had not decided.",
          "He picks one group, students in their last two years of school, and writes a short message to three parents he knows.",
          "Two reply asking about times. That is more useful than any prediction.",
        ],
        takeaway: "Narrow the idea until you can ask a real person a real question.",
      },
      {
        type: "example",
        title: "When the AI just cheers",
        context: "When it goes wrong",
        setup: "Farzana asks, 'Is a mehndi business a good idea?' and gets three paragraphs of encouragement.",
        steps: [
          "She notices the reply says nothing about her town, her prices or her time.",
          "She asks again: 'Ask me the hardest questions about this idea, one at a time.'",
          "This time it asks how many bookings she would get outside wedding season.",
          "She checks with two friends who run beauty services, and they confirm winter is busy and summer is quiet in their area.",
        ],
        takeaway: "Praise is not evidence. Ask for hard questions, then check the answers with people.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which ask is most likely to help you shape a home cake business?",
        options: [
          "Ask me eight questions, one at a time, about who would buy my cakes and how often",
          "Tell me honestly if a home cake business is a good idea in a city like mine",
          "Give me the average monthly profit of a home bakery so I know what to expect",
        ],
        answer: 0,
        explain: "Questions draw out what you know and what you need to find out. A verdict or an average would be a guess about people the AI has never met.",
      },
      {
        type: "chat",
        goal: "Ask the AI to help you plan one small test of your idea this week, using only people you already know and very little money.",
        check: "The learner names their business idea and asks for a small, low-cost test or first step with real people, such as a trial order, a short message to friends or a sample day.",
        placeholder: "I want to sell homemade pickles. Help me plan one small test this week with people I already know, spending as little as possible.",
        hint: "Say the idea and ask for a test you could do by Sunday.",
      },
    ],
    recap: [
      "An AI tends to praise ideas, so ask it to question you instead.",
      "AI can help with lists, plans and questions; real people answer whether they will pay.",
      "Narrow the idea to one product and one kind of customer before you test it.",
      "A small test with people you know beats any prediction.",
    ],
    vocab: [
      { term: "Test order", def: "A small first batch offered to real people to see if they will pay, before you invest more." },
      { term: "Customer", def: "The person who actually pays you. Friends who praise your food are not customers until they order." },
      { term: "Weak spot", def: "The part of a plan most likely to fail, such as delivery, time or a quiet season." },
    ],
    tryIt: "Ask an AI to interview you about your idea, one question at a time, then message three people you know with a real offer.",
  },

  [`${C}/name-look-and-price-list`]: {
    hook: "A name you love might already belong to a bakery two streets away. And a price the AI suggests might not cover your flour.",
    goals: [
      "Brainstorm names with AI and check them yourself before you use one",
      "Build prices from your own costs and time, with AI doing the arithmetic",
      "Lay out a clear one-page menu or price list",
    ],
    examples: [
      {
        type: "example",
        title: "Pricing a birthday cake",
        context: "A home bakery",
        setup: "Gloria has been charging friends for cakes and suspects she is losing money.",
        steps: [
          "She writes down what one 1 kg cake costs her: ingredients, the box, the board and a share of the gas.",
          "She tells the AI those numbers and that a cake takes her about three hours, and asks it to show the working.",
          "The total shows she has been earning very little per hour once her time is counted.",
          "She sets a new price herself, rounds it to a neat number, and keeps the friends' price for this month only.",
        ],
        takeaway: "Your costs and your time are the base of a price. The AI does the maths; you make the call.",
      },
      {
        type: "example",
        title: "Naming a tailoring service",
        context: "Stitching from a spare room",
        setup: "Bernadette wants a name for her alterations and blouse-stitching service.",
        steps: [
          "She asks the AI for twenty names that are short, easy to say aloud and hint at sewing.",
          "She likes three. The AI cannot tell her whether they are taken.",
          "She searches each on a maps app and on the social app she plans to use. One is already a shop in her city.",
          "She picks one of the other two and checks that the handle is free before telling anyone.",
        ],
        takeaway: "AI widens the list. Your own search decides which names are actually available.",
      },
      {
        type: "example",
        title: "A price that came from nowhere",
        context: "When it goes wrong",
        setup: "Meena asks, 'What should I charge for a handmade fabric tote bag?' and the AI gives a confident range.",
        steps: [
          "She nearly uses the top of the range, then wonders where it came from.",
          "She asks the AI for its source. It says it cannot point to one and that prices vary.",
          "She adds up her fabric, lining, thread and two hours of work instead, and looks at what three local craft sellers charge.",
          "Her price ends up between the AI's guess and the local prices, and it covers her time.",
        ],
        takeaway: "A price range with no source is a guess. Your costs and real local prices are the facts.",
      },
    ],
    practice: [
      {
        type: "sort",
        title: "Where does this part of the price list come from?",
        bins: ["You provide it", "AI can help with it"],
        items: [
          { text: "What a kilo of flour and a cake box cost you", bin: 0 },
          { text: "How long a blouse takes you to stitch", bin: 0 },
          { text: "Adding up costs and time into a price per item", bin: 1 },
          { text: "Laying the menu out neatly with sections", bin: 1 },
          { text: "What you want to earn for an hour of your time", bin: 0 },
          { text: "Short, clear descriptions for each item", bin: 1 },
        ],
        explain: "The numbers are yours. Arithmetic, layout and wording are where the AI saves you time.",
      },
      {
        type: "quiz",
        question: "Your AI-made menu lists 'Mango cheesecake' at a price you never gave it. What happened?",
        options: [
          "It invented a price that sounded right; replace it with one built from your costs",
          "It found the usual local price online, so it is a safe starting point to keep",
          "It worked the price out from your other items, so it is probably close enough",
        ],
        answer: 0,
        explain: "When a number appears that you didn't supply, assume the AI made it up. Every price on your menu should come from your own costs.",
      },
    ],
    recap: [
      "Ask AI for many name ideas, then search maps, social apps and local registers yourself.",
      "The AI does not know your costs, so give them to it and ask it to show its working.",
      "Count your time as a cost, not only ingredients or fabric.",
      "Any price you didn't supply is a guess until you check it.",
    ],
    vocab: [
      { term: "Cost per item", def: "Everything one item costs you to make: materials, packaging, a share of gas or electricity, and delivery." },
      { term: "Handle", def: "Your account name on a social app, such as @sundayrotis. Check it is free before you settle on a name." },
      { term: "Price list", def: "A simple list of what you sell, the size or quantity, and the price, so customers don't have to ask." },
    ],
    tryIt: "Write down what your best-selling item costs you and how long it takes, then ask an AI to work out a price with you.",
  },

  [`${C}/a-simple-page-people-can-find`]: {
    hook: "Someone hears about your cakes from a neighbour and searches for you. What do they find, and can they order in a minute?",
    goals: [
      "Choose one simple place online where customers can find you",
      "Give the AI the facts it needs to write a short, true description",
      "Keep your home address and family details off the public page",
    ],
    examples: [
      {
        type: "example",
        title: "A maps listing for a cleaning service",
        context: "A cleaning business",
        setup: "Lucía cleans homes in two neighbourhoods and wants people to find her when they search.",
        steps: [
          "She sets up a free business profile on a maps app, listing a service area instead of her home address.",
          "She gives the AI her facts: the areas, weekday hours, that she brings her own supplies, and how to book.",
          "The AI's draft adds 'eco-friendly products'. She doesn't use special products, so she deletes it.",
          "She adds two real photos of kitchens she cleaned, with the owners' permission.",
        ],
        takeaway: "Give facts, delete anything you didn't say, and share an area rather than an address.",
      },
      {
        type: "example",
        title: "A messaging-app business profile",
        context: "A tiffin service on WhatsApp",
        setup: "Sunita takes all her orders by message and wants her profile to answer the usual questions.",
        steps: [
          "She asks the AI for a two-line description: veg lunches, weekdays, order by 8 pm the day before.",
          "She adds her weekly menu as a catalogue item with prices she worked out herself.",
          "She asks the AI: 'Read this like a new customer. What would you still need to ask?'",
          "It points out she never says whether she delivers. She adds 'Pickup or delivery within 2 km'.",
        ],
        takeaway: "Ask the AI to read your page as a stranger would. It is good at spotting the missing question.",
      },
      {
        type: "example",
        title: "Too much information",
        context: "When it goes wrong",
        setup: "Ngozi's first post for her small-chops catering included her full street address so people could collect.",
        steps: [
          "A friend warns her that strangers now know exactly where she and her children live.",
          "She edits the page to show only her area and 'pickup address sent after you order'.",
          "She asks the AI to rewrite her order instructions so the pickup step is clear without the address.",
        ],
        takeaway: "Your exact address goes only to confirmed customers, one at a time.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "Which description gives a new customer what they need?",
        options: [
          "Home-baked cakes for the Riverside area. Order 3 days ahead by message. From [price].",
          "Delicious handmade cakes baked with love, passion and the finest ingredients for you.",
          "Welcome! We bake every kind of cake for every occasion. Ask us anything about them.",
        ],
        answer: 0,
        explain: "Only the first says what, where, how to order, how much notice and roughly what it costs.",
      },
      {
        type: "makeover",
        task: "Rewrite this ask so the AI checks your page like a customer would.",
        weak: "Is my page good?",
        weakReply: "Your page looks great! It's friendly and inviting. Good luck with your business!",
        check: "The rewrite pastes or describes the page text and asks the AI to read it as a new customer and list what is missing or unclear, such as area, price, notice or how to order.",
        hint: "Ask it to play a first-time customer and list their unanswered questions.",
      },
    ],
    recap: [
      "One clear page is enough to start: a maps listing, a messaging profile, a social page or a one-page site.",
      "Every page needs what you sell, the area, how to order, notice needed and a rough price.",
      "Give the AI facts and delete any claim you didn't make.",
      "Share your area publicly and your exact address only after an order.",
    ],
    vocab: [
      { term: "Service area", def: "The neighbourhoods or distance you cover, shown instead of your home address." },
      { term: "Listing", def: "Your business's entry on a maps app, directory or marketplace." },
      { term: "Lead time", def: "How much notice you need before an order is ready, such as three days for a cake." },
    ],
    tryIt: "Ask an AI to read your page or profile as a first-time customer and list every question they would still have.",
  },

  [`${C}/talking-to-customers`]: {
    hook: "It's 10 pm and a customer is upset about a late order. A calm, kind reply can keep them. A rushed one can lose them.",
    goals: [
      "Keep a small set of reply templates for the questions you get most",
      "Ask AI for a warm reply to a complaint, with the fix you can offer",
      "Take names and numbers out of messages before you paste them into AI",
    ],
    examples: [
      {
        type: "example",
        title: "The same five questions",
        context: "A home bakery inbox",
        setup: "Gloria notices she types the same answers every week: price, notice, delivery, eggless options, payment.",
        steps: [
          "She asks the AI to draft a short, friendly reply for each of the five, using her real prices and rules.",
          "She reads them aloud and changes words she would never say, like 'kindly revert'.",
          "She saves them as quick replies on her phone.",
          "Now she pastes one and adds a personal line, such as the child's age for a birthday cake.",
        ],
        takeaway: "Templates save time. Your edits keep them sounding like you.",
      },
      {
        type: "example",
        title: "A late delivery",
        context: "A tiffin service",
        setup: "A regular customer messages that lunch came 40 minutes late and cold.",
        steps: [
          "Sunita removes his name and number, then pastes the message into the AI.",
          "She adds what happened (her delivery helper was stuck in traffic) and what she can offer: tomorrow's lunch free.",
          "She asks for a short reply that says sorry first, offers the free lunch, and doesn't blame anyone.",
          "She sends it after changing one line, and he orders again the next week.",
        ],
        takeaway: "Sorry, one clear fix, no excuses. Tell the AI the fix; it cannot invent one you can afford.",
      },
      {
        type: "example",
        title: "An allergy question",
        context: "When it goes wrong",
        setup: "A parent asks Carmen if her cupcakes are safe for a child with a peanut allergy.",
        steps: [
          "The AI's draft says, 'Yes, our cupcakes are completely peanut-free!'",
          "Carmen remembers she makes peanut butter cookies in the same kitchen.",
          "She writes her own answer: the cupcakes have no peanuts, but her kitchen uses them, so she cannot promise there are no traces.",
          "The parent thanks her for being clear and decides to order a different treat elsewhere.",
        ],
        takeaway: "Allergy and ingredient answers come from your kitchen, never from an AI guess.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "A customer is unhappy that her mehndi faded quickly. Which ask gets the most useful reply?",
        options: [
          "She's upset the mehndi faded fast. I can offer a free touch-up this week. Write a warm, short reply.",
          "Write a reply explaining that mehndi always fades and it's because she washed her hands too soon.",
          "Reply to an unhappy customer about mehndi. Make it very professional and apologise a great deal.",
        ],
        answer: 0,
        explain: "It gives the facts, a fix you can offer and the tone. The others either blame her or leave the AI to guess what to say.",
      },
      {
        type: "sort",
        title: "Fine to paste into an AI, or take it out first?",
        bins: ["Fine to include", "Take it out first"],
        items: [
          { text: "What the customer asked about", bin: 0 },
          { text: "The customer's phone number", bin: 1 },
          { text: "The fix or refund you can offer", bin: 0 },
          { text: "The customer's home address", bin: 1 },
          { text: "The tone you want: warm and short", bin: 0 },
          { text: "A screenshot of their bank transfer", bin: 1 },
        ],
        explain: "The AI needs the question, your facts and your tone. It never needs who the customer is or their payment details.",
      },
    ],
    recap: [
      "Draft replies for your most common questions once, then edit them into your own voice.",
      "For complaints: say sorry, offer one clear fix, and skip the blame.",
      "Tell the AI what you can offer. It cannot know what you can afford.",
      "Remove names, numbers and addresses before pasting a message into AI.",
    ],
    vocab: [
      { term: "Quick reply", def: "A saved message on your phone you can send with a tap, then personalise." },
      { term: "Template", def: "A ready reply with gaps, like [date] or [price], that you fill in each time." },
      { term: "Cross-contact", def: "When an allergen gets into food by sharing a kitchen, tools or surfaces, even if it isn't in the recipe." },
    ],
    tryIt: "Pick the question you answer most often and ask an AI for three versions of a reply. Keep the one that sounds most like you.",
  },

  [`${C}/posts-that-bring-orders`]: {
    hook: "Lots of likes, no orders? Most posts forget to say what to buy, by when, and how. That's an easy fix.",
    goals: [
      "Write posts that state the offer, the deadline and how to order",
      "Use real photos of your work and AI only for words and plain backgrounds",
      "Plan a week of posts around a real offer or season",
    ],
    examples: [
      {
        type: "example",
        title: "Festival sweet boxes",
        context: "Diwali orders",
        setup: "Rukhsana makes sweet boxes every Diwali for neighbours and wants to take orders from a wider group.",
        steps: [
          "She tells the AI the offer: boxes of 12 mixed sweets, order by the 25th, pickup on the 28th, order by message.",
          "She asks for three captions: an announcement, a reminder three days before, and a 'last day' post.",
          "She swaps the AI's 'exquisite' for 'fresh' and adds her own line about her mother's recipe.",
          "Each post goes up with a real photo of last year's boxes.",
        ],
        takeaway: "Give the AI the offer and the dates. Then make the words yours.",
      },
      {
        type: "example",
        title: "A week of tutoring posts",
        context: "A local parents' group",
        setup: "Patrice wants to tell parents in a community group about exam-season tutoring without sounding pushy.",
        steps: [
          "He asks the AI for three short posts: one useful study tip, one about the times he has free, one answering a common question.",
          "He checks the study tip is something he would teach himself.",
          "He reads the group's rules first; it allows business posts only on Fridays.",
          "He posts once on Friday with the free times and how to message him.",
        ],
        takeaway: "Helpful posts plus one clear offer, posted where and when the group allows.",
      },
      {
        type: "example",
        title: "A picture that wasn't her cake",
        context: "When it goes wrong",
        setup: "Joy asks a picture tool for 'a beautiful three-tier wedding cake' and nearly posts it as an example of her work.",
        steps: [
          "She looks closely: the cake has decorations she has never made and cannot make yet.",
          "She realises a customer could order exactly that and be disappointed.",
          "She uses a real photo of her own two-tier cake instead, and uses the AI picture tool only for a plain 'Now booking weddings' poster background.",
        ],
        takeaway: "Customers order what they see. Show only what you made.",
      },
    ],
    practice: [
      {
        type: "chat",
        goal: "Ask the AI for a 'last day to order' post for a real offer. Include the item, the deadline and how to order, and ask it to keep your tone.",
        check: "The learner gives a specific item or offer, a deadline, and how customers order, and asks for a short post or caption.",
        placeholder: "Write a short 'last day to order' post: Christmas fruit cakes, order by message before 6 pm today, pickup on the 23rd. Warm, plain, no hype.",
        hint: "Item, deadline, how to order, tone.",
      },
      {
        type: "quiz",
        question: "You want an image for your Eid order post. What should you use?",
        options: [
          "A real photo of your own maamoul, perhaps on a plain AI-made background",
          "An AI picture of perfect maamoul, since it looks better than your photos",
          "A photo of maamoul from a famous bakery's page, with credit in the caption",
        ],
        answer: 0,
        explain: "Customers expect to get what they see. Your own photo is honest, and a plain background or border is a fair use of AI.",
      },
    ],
    recap: [
      "Every order post says what, by when, and how to order.",
      "Use real photos of your work. AI can make plain backgrounds and posters.",
      "Give the AI the facts and dates, then edit the words into your voice.",
      "Check a group's rules before posting an offer there.",
    ],
    vocab: [
      { term: "Offer", def: "The specific thing a customer can order now: the item, the size and the price." },
      { term: "Call to action", def: "The line that tells people what to do next, such as 'Message me by Monday to order'." },
      { term: "Cut-off", def: "The last day or time you take orders for a batch." },
    ],
    tryIt: "Pick one real offer for the next two weeks and ask an AI for an announcement, a reminder and a last-day post.",
  },

  [`${C}/money-rules-and-honesty`]: {
    hook: "Are you making money or just staying busy? And do you know what your town requires before you sell? Both are worth finding out early.",
    goals: [
      "Set up a plain money-in, money-out sheet with AI help",
      "Use AI to prepare questions, and get rule and tax answers from official sources",
      "Ask real customers for honest reviews and keep every claim true",
    ],
    examples: [
      {
        type: "example",
        title: "Where did the money go?",
        context: "A crafts stall",
        setup: "Meena sells bags and cushion covers at a monthly market and feels busy but never better off.",
        steps: [
          "She asks the AI to make a sheet with columns for date, item, money in, money out and note, plus a total for each month.",
          "She types in her own receipts from the last two months, without any card or account numbers.",
          "The totals show the stall fee and fabric take most of what she earns at the quieter markets.",
          "She decides to try only the two busiest markets next season.",
        ],
        takeaway: "A plain sheet answers 'Am I making money?' faster than guessing.",
      },
      {
        type: "example",
        title: "Selling food from home",
        context: "Checking the rules",
        setup: "Hye-jin wants to sell kimchi to neighbours and isn't sure if she needs a permit.",
        steps: [
          "She asks the AI what kinds of rules usually apply to selling food made at home, and what to ask about.",
          "It lists possible topics: registration or permits, labelling, food safety training, and limits on what can be sold.",
          "She finds her city's official food business page and calls the number on it with those questions.",
          "The office tells her what applies to her. She writes it down with the date and the name of the person she spoke to.",
        ],
        takeaway: "The AI helps you know what to ask. The official office tells you what is true where you live.",
      },
      {
        type: "example",
        title: "Fake reviews",
        context: "When it goes wrong",
        setup: "A new cleaning business owner is tempted to ask an AI for a dozen glowing reviews to post.",
        steps: [
          "She remembers that review sites and many countries treat fake reviews as dishonest, and some treat them as illegal.",
          "Instead she asks the AI for a short, friendly message asking real customers for feedback.",
          "She sends it to her five regular clients. Three reply with real reviews, one with a fair suggestion.",
        ],
        takeaway: "Real reviews from real customers build trust. Invented ones put your business at risk.",
      },
    ],
    practice: [
      {
        type: "quiz",
        question: "You want to know if you must pay tax on your tutoring income. What is the best plan?",
        options: [
          "Ask the AI what to ask, then check the tax office's site or ask an accountant",
          "Ask the AI, and follow its answer if it describes your country's rules in detail",
          "Wait until the business is bigger, since tax rules rarely apply to small side jobs",
        ],
        answer: 0,
        explain: "Tax rules depend on where you live and change over time. A detailed AI answer can still be wrong; the official source or a professional decides.",
      },
      {
        type: "makeover",
        task: "Rewrite this ask so the AI helps you build a money sheet without seeing private details.",
        weak: "Here's my bank statement, account 1234-5678. Tell me if my business is making money.",
        weakReply: "Looking at your statement, you received several payments and made purchases at a grocery store. It's hard to tell which are business-related.",
        check: "The rewrite does not include account numbers or a bank statement. It asks the AI to set up a simple sheet with columns such as date, item, money in and money out, and monthly totals, which the learner will fill in.",
        hint: "Ask for the empty sheet, not an analysis of your bank account.",
      },
    ],
    recap: [
      "Track money in, money out and monthly totals in one plain sheet.",
      "Type your own numbers in; never paste account numbers or statements into AI.",
      "AI is not a lawyer or accountant. Confirm permits, food safety and tax with the official local source.",
      "Ask real customers for reviews and make only claims that are true.",
    ],
    vocab: [
      { term: "Profit", def: "What is left after you subtract everything you spent from everything you were paid." },
      { term: "Permit", def: "Official permission some places require before you sell certain things, such as food made at home." },
      { term: "Official source", def: "The government office, regulator or its website that sets the rule, not a blog or an AI summary." },
    ],
    tryIt: "Ask an AI for a list of questions about selling from home in your area, then find the official office that can answer them.",
  },
};
