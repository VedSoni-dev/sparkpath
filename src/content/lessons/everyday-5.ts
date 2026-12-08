import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, picture, cel, lesson } from "./_helpers";

export const EVERYDAY_5: Record<string, Lesson[]> = {
  "start-a-side-business-with-ai": [
    lesson("shape-the-idea", "Shape the idea", 0, 10, [
      card(
        "Let the AI ask you questions",
        [
          "Ask an AI assistant whether your idea is good and it will usually say yes. That feels nice and tells you nothing.",
          "A better use: ask it to interview you. Good questions about who will buy, how often, and how many hours you have will show the weak spots before you spend any money.",
        ],
        "wave",
        [
          { label: "Weak", text: "Is a home tiffin service a good idea?" },
          { label: "Strong", text: "I want to cook weekday lunch tiffins for office workers near me. Ask me ten questions, one at a time, that would show whether this can work. Don't tell me it's a good idea." },
        ],
      ),
      compare(
        "Asking for a verdict or asking for questions",
        [
          "Asking for a verdict",
          "Is a mehndi business a good idea?",
          "Absolutely! Mehndi is very popular for weddings and festivals, and many people have built successful businesses. With your creativity and passion, you could do very well!",
        ],
        [
          "Asking to be interviewed",
          "I do mehndi for friends and want to start charging. Before any advice, ask me questions one at a time about customers, time, travel and supplies. Then tell me the three biggest open questions.",
          "Happy to. First question: who has asked you for mehndi in the last few months, and for what occasions? (Later, after your answers: your three biggest open questions are how many bookings a month you can count on outside wedding season, how far you will travel, and whether friends will pay a full price.)",
        ],
        "The first answer is cheerful and empty. The second turns the AI into a patient interviewer and leaves you with questions only real customers can answer.",
      ),
      sort(
        "Who can answer this question?",
        ["AI can help you think it through", "Only you or real customers can answer"],
        [
          ["What equipment would I need to cook 20 lunches a day?", 0],
          ["Will the parents at my child's school pay for weekend baking classes?", 1],
          ["What questions should I ask neighbours before I start?", 0],
          ["How many hours a week can I give this without burning out?", 1],
          ["What could go wrong in my first month, and how would I handle it?", 0],
          ["Would my regular tailoring customers pay more for a two-day turnaround?", 1],
        ],
        "AI is good at lists, plans and questions. Whether people will pay, and how much time you have, come from you and from asking real people.",
      ),
      chat(
        "Describe your side-business idea in two or three sentences. Ask the AI to interview you with questions, one at a time, before it gives any opinion.",
        "The learner describes a home business idea (what they would make or do, and roughly for whom) and asks the AI to ask questions first instead of giving an opinion or verdict.",
        "I'm thinking of baking birthday cakes to order from home for families in my area. Before you give any advice, ask me questions one at a time to test whether this can work.",
        "Say what you would sell and who for, then ask for questions, not praise.",
      ),
      quiz(
        "You describe your cleaning business idea and the AI replies that it 'has huge potential'. What is that reply worth?",
        [
          "Very little: it is being polite, so test the idea by asking five real people if they would book",
          "Quite a lot, since it has read about thousands of small businesses and can spot the winners",
          "Some, if you ask it for a percentage chance of success so you have a number to plan with",
        ],
        0,
        "An AI has no idea who lives near you or what they will pay; any percentage would be invented. Real people answering a real offer is the test.",
      ),
      cel("Idea Tester", 25, "Your idea faced real questions before you spent any money."),
    ]),

    lesson("name-look-and-price-list", "Name, look and price list", 1, 12, [
      card(
        "AI brainstorms names. You check them.",
        [
          "An AI assistant can give you thirty name ideas in a minute. It cannot tell you whether a name is already used by a shop two streets away.",
          "Before you fall for a name, search it yourself: on maps, on the social apps you'll use, and in your local business register if your area has one.",
        ],
        "think",
      ),
      card(
        "Your prices come from your costs",
        [
          "The AI does not know what your flour, fabric, gas, boxes or hours cost. If you ask it what to charge, it will guess, and the guess can sound very sure.",
          "Give it your numbers and let it do the arithmetic and the layout. You decide the final price.",
        ],
        "happy",
        [
          { label: "Weak", text: "What should I charge for a chocolate cake?" },
          { label: "Strong", text: "For one 1 kg chocolate cake I spend [ingredients] on ingredients, [box] on the box and about 3 hours. I want to earn [amount] an hour. Show me the working and a price." },
        ],
      ),
      makeover(
        "Rewrite this ask so the AI builds a price list from your own costs and time, instead of guessing what others charge.",
        "What should I charge for tailoring?",
        "Most tailors charge between $15 and $40 for alterations, and custom blouses usually cost around $60 to $100 depending on your area.",
        "The rewrite gives the learner's own costs or time for at least one item (real numbers or placeholders are fine), says what they want to earn per hour or per item, and asks the AI to show its working instead of quoting market prices.",
        "List one or two items, what each costs you and how long it takes, then ask it to show the maths.",
      ),
      picture(
        "Sketch a first logo idea for your business. Name the business, one or two colours and one simple shape or object.",
        "For example: a simple round logo for 'Sunday Rotis', warm orange and cream, a rolling pin drawn with one line.",
        ["logo"],
      ),
      quiz(
        "The AI suggests the name 'Sweet Crumbs' for your home bakery and says it looks available. What is the right next step?",
        [
          "Search maps, social apps and the business register for it yourself",
          "Use it, since the AI checked it against all the names it knows",
          "Ask again in a new chat to double-check that it is still free",
        ],
        0,
        "An AI cannot see today's shops, accounts or registrations. A few minutes of your own searching can save you a rename later.",
      ),
      cel("Named and Priced", 30, "You have a name you checked and prices built on your own costs."),
    ]),

    lesson("a-simple-page-people-can-find", "A simple page people can find", 2, 10, [
      card(
        "What a customer needs in ten seconds",
        [
          "Your page can be a business profile on a maps app, a messaging app's business profile, a social page or a one-page site. On each, a new customer wants the same few facts.",
          "What you sell, the area you cover, how to order, how much notice you need, and a rough price. Everything else is extra.",
        ],
        "wave",
      ),
      sort(
        "On the public page, or shared privately after an order?",
        ["On the public page", "Share privately after an order"],
        [
          ["The neighbourhood or area you deliver to", 0],
          ["Your full home address and flat number for pickup", 1],
          ["How many days' notice you need for a cake", 0],
          ["Your menu with prices", 0],
          ["The gate code for your building", 1],
          ["Your children's names and their school", 1],
        ],
        "Strangers need to know if you serve their area. Only a confirmed customer needs your exact address, and your family's details never go on a business page.",
      ),
      makeover(
        "Rewrite this ask so the AI writes a short, true description for your business page.",
        "Write a bio for my business page.",
        "Welcome to Grace's Kitchen! We are passionate about creating delicious food with love and only the finest ingredients. Our award-winning dishes will delight your taste buds. Contact us today!",
        "The rewrite gives the AI concrete facts about the business: what is sold, the area served, how to order, and notice needed or price range. It asks for something short and plain, or tells the AI not to add claims the learner did not give.",
        "Hand it the facts: what, where, how to order, how much notice. Ask it to add nothing you didn't say.",
      ),
      quiz(
        "Your AI-written page says 'award-winning' and 'made with organic flour'. You have never entered a contest and you use ordinary flour. What do you do?",
        [
          "Delete both lines, since every claim on the page has to be true",
          "Keep 'organic', since people like it, and only cut the award line",
          "Leave both in, since customers expect a bit of sales language",
        ],
        0,
        "Customers order on the strength of your words. A false claim can lose you their trust, and some claims, like organic, can have legal meaning where you live.",
      ),
      cel("Easy to Find", 25, "A stranger can now see what you sell and how to order."),
    ]),

    lesson("talking-to-customers", "Talking to customers", 3, 12, [
      card(
        "Kind, clear and still you",
        [
          "Most messages are the same few questions: price, dates, delivery, changes. Ask the AI to draft one reply for each, then edit them until they sound like you, and keep them on your phone.",
          "Before pasting a real message into an AI, take out the customer's name, phone number and address. The AI only needs what was asked.",
        ],
        "happy",
      ),
      compare(
        "Replying to a complaint",
        [
          "Vague ask",
          "Reply to this angry customer: 'The blouse is too tight, I can't wear it to the wedding on Saturday.'",
          "I'm so sorry you feel this way. Please note that we followed the measurements provided. We are not responsible for changes in fit after delivery. Let us know if there's anything else.",
        ],
        [
          "Ask with the facts",
          "A customer says the blouse I stitched is too tight and she needs it for a wedding on Saturday. I can let it out by Thursday for free. Write a short, warm reply: say sorry, offer that fix and a time to bring it in. No blame.",
          "I'm so sorry it's tight, and I know Saturday is close. Please bring it in tomorrow and I'll let it out and have it ready by Thursday, at no charge. Does 5 pm suit you?",
        ],
        "The vague ask got a defensive reply. With the facts and the fix you can offer, the AI drafts something warm and specific that you can send after a quick read.",
      ),
      chat(
        "Write a made-up customer question or complaint (no real names or numbers). Tell the AI what you can offer and the tone you want, and ask it for a short reply.",
        "The learner gives a customer message or situation, says what they can offer or what the facts are (such as a fix, a date, a price, a refund), and asks for a reply with a stated tone such as warm, short or polite.",
        "A customer says my tiffin arrived 40 minutes late and the dal was cold. I can give tomorrow's lunch free. Write a short, warm reply that says sorry and offers that, without excuses.",
        "Give the AI the facts and your fix. It can't promise anything you didn't tell it.",
      ),
      quiz(
        "A customer asks if your birthday cake is nut-free. The AI drafts: 'Yes, our cakes are completely nut-free!' What do you do?",
        [
          "Reply from your own recipe and kitchen, and say plainly if nuts are ever used there",
          "Send it, since the AI knows which cake recipes normally have nuts in them",
          "Soften it to 'probably nut-free' so you are not making a firm promise",
        ],
        0,
        "Allergy answers must come from your real ingredients and kitchen. The AI cannot know either, and a wrong 'yes' can make someone seriously ill.",
      ),
      cel("Kind Replies", 30, "You can answer questions and complaints warmly, with facts you checked."),
    ]),

    lesson("posts-that-bring-orders", "Posts that bring orders", 4, 12, [
      card(
        "Posts that get orders answer three things",
        [
          "What is on offer, by when, and how to order. A post that only says 'made with love' gets likes, not messages.",
          "Use a real photo of your own work. AI can help with words and a plain background or poster, never a picture that pretends to be your product.",
        ],
        "cheer",
        [
          { label: "Weak", text: "Fresh cakes made with love! DM for orders!" },
          { label: "Strong", text: "Christmas fruit cakes, 1 kg, a few slots left. Order on WhatsApp by 18 December, pickup 23 or 24 December." },
        ],
      ),
      compare(
        "Asking for a post",
        [
          "Vague ask",
          "Write an Instagram post for my cakes.",
          "Indulge in pure bliss! Our heavenly cakes are crafted with passion and the finest ingredients. Treat yourself today! #cake #yummy #foodie #love #bakery",
        ],
        [
          "Ask with the offer",
          "Write a short Instagram caption for my Eid order. Offer: trays of 24 date maamoul. Order by WhatsApp by Monday, pickup Wednesday or Thursday. Friendly, no hype words, two hashtags at most.",
          "Eid trays are open! 24 date maamoul, baked fresh the day before pickup. Message me on WhatsApp by Monday to book yours; pickup Wednesday or Thursday. #eid #maamoul",
        ],
        "The vague ask produced hype with no offer. The specific one gives a customer everything they need to order.",
      ),
      picture(
        "Make a plain background for a 'Now taking orders' poster for a festival or season. Leave out any food or product, since your real photo will go on top.",
        "For example: a soft cream poster background with a thin gold border and small diya lamps in the corners, empty space in the middle.",
        ["poster", "background", "flyer", "border"],
      ),
      chat(
        "Ask the AI for three post ideas for the coming week. Give it one real offer, a deadline and how people order, and ask for captions in your own tone.",
        "The learner names something they sell or an offer, gives a deadline or date, says how customers order, and asks for post ideas or captions.",
        "I make weekday veg tiffins. This week: a new paneer meal on Wednesday. Orders by WhatsApp the evening before. Give me three short post ideas, friendly and plain.",
        "Offer, deadline, how to order. Then ask for three.",
      ),
      quiz(
        "Which of these posts is most likely to bring in orders?",
        [
          "Diwali sweet boxes of 12. Order on WhatsApp by the 25th, pickup on the 28th.",
          "Our sweets are made with love and tradition. Happy festive season to all of you!",
          "Something sweet is coming this Diwali! Stay tuned for a very special surprise!",
        ],
        0,
        "Only the first one tells a customer what they can buy, by when, and how. The others ask for likes, not orders.",
      ),
      cel("Order Getter", 30, "Your posts now tell people what to buy and how."),
    ]),

    lesson("money-rules-and-honesty", "Money, rules and honesty", 5, 12, [
      card(
        "Money: one plain sheet",
        [
          "A sheet with five columns is enough to start: date, what, money in, money out, note. Ask the AI to set it up and add monthly totals.",
          "Type your own numbers in. Never paste a bank statement with account numbers into an AI chat.",
        ],
        "happy",
      ),
      card(
        "Rules: AI points the way, the official source decides",
        [
          "Permits for selling food from home, food safety training, and tax on side income all differ by country, state and even city. An AI can sound sure and still be wrong or out of date.",
          "Use it to list the questions to ask. Get the answers from your local government or food safety office, your tax office, or an accountant.",
        ],
        "think",
      ),
      sort(
        "AI can help, or check with the official source?",
        ["AI can help you draft or organise", "Check with the official source or a professional"],
        [
          ["Setting up columns for a money-in, money-out sheet", 0],
          ["Whether you need a permit to sell food from home in your town", 1],
          ["Turning a month of receipts you typed in into totals", 0],
          ["How much tax you owe on your side income", 1],
          ["A list of questions to ask the council's food safety office", 0],
          ["Whether your home kitchen needs an inspection", 1],
        ],
        "AI organises and drafts. Rules and tax depend on where you live, so the people who set them have the final word.",
      ),
      makeover(
        "Rewrite this ask so the AI helps you get honest reviews from real customers.",
        "Write 10 five-star reviews for my tailoring shop.",
        "1. 'Best tailor in town! My dress fit perfectly.' 5 stars, Sarah K. 2. 'Fast, friendly and affordable. Highly recommend!' 5 stars, James P. 3. ...",
        "The rewrite asks the AI to help collect real feedback, for example a short polite message asking past customers for a review or a few questions to ask them, and does not ask the AI to write reviews.",
        "Ask for a friendly message you can send to real customers after an order.",
      ),
      quiz(
        "The AI tells you: 'In your state you don't need a licence to sell home-baked goods.' What should you do?",
        [
          "Treat it as a lead, and confirm it on the official local government or food safety site",
          "Rely on it, since it named your state and sounded sure, so it must have looked it up",
          "Ask it for the section number of the law, and rely on the answer if it gives one",
        ],
        0,
        "AI can be out of date or just mistaken about local rules, and it can make up a section number too. The official source is the one to trust.",
      ),
      cel("Honest Trader", 30, "You track your money, check the rules and keep your claims true."),
    ]),
  ],
};
