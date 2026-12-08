import type { DeepCard } from "@/lib/types";

const C = "start-a-side-business-with-ai";

export const DEEP_EVERYDAY_5: Record<string, DeepCard[]> = {
  [`${C}/shape-the-idea`]: [
    {
      type: "card",
      title: "Why AI agrees with you, and how to stop it",
      body: [
        "AI assistants are built to be helpful and pleasant, so they lean toward encouraging whatever you bring them. Ask 'Is this a good idea?' and you will usually hear yes, with a list of reasons that could fit almost any business. That answer is not based on your street, your customers or your time.",
        "You can change this with how you ask. Tell it not to give an opinion. Ask for questions one at a time, so you answer each before the next. Ask it to argue against the idea, or to list the three most likely reasons it could fail. These asks turn a cheerleader into a useful sparring partner.",
        "Keep your answers somewhere you can see them. By the end of the interview you should have a short list of things you know and a shorter list of things you need to find out from real people.",
      ],
      mood: "think",
    },
    {
      type: "card",
      title: "A small test beats a big plan",
      body: [
        "The fastest way to learn whether people will pay is to offer something real, small and soon. Ten lunches on Friday. Six cupcakes for a school event. Two mehndi bookings at a lower trial price. The test should cost little, take a few days, and end with a clear result: people ordered, or they didn't.",
        "AI can help you design the test: what to offer, how to word the message, how to collect orders and what to write down afterwards. It cannot run the test for you, and it cannot predict the result. Only real people with real money answer that.",
      ],
      example: [
        { label: "A good first test", text: "Message 15 people you know: 'Trying out weekday veg tiffins. Friday lunch, pickup 12:30, [price]. Reply by Wednesday if you'd like one.' Write down who ordered and what they said afterwards." },
      ],
    },
  ],

  [`${C}/name-look-and-price-list`]: [
    {
      type: "card",
      title: "Checking a name properly",
      body: [
        "An AI can only suggest names from patterns it has learned. It does not know which shops opened in your town last year, which social handles are taken today, or what is registered with your local business office. When it says a name 'looks available', treat that as a guess.",
        "Do your own checks in a few minutes: search the name on a maps app for your area, try it as a handle on each social app you plan to use, and look it up in your local or national business register if there is one. If a business similar to yours already uses it nearby, choose another.",
        "Also say the name out loud and imagine a customer typing it into a search box after hearing it once from a friend. Short, easy to spell and easy to remember usually beats clever.",
      ],
    },
    {
      type: "card",
      title: "Building a price from your costs",
      body: [
        "A fair price covers three things: what the item costs you to make, what your time is worth, and a little extra for the things that go wrong, like a cake that cracks or a hem you redo. Write down your costs per item first, including packaging and a share of gas, electricity or travel.",
        "Then give those numbers to the AI and ask it to show the working line by line, so you can check each step. If a number appears that you did not give it, ask where it came from. Finally, compare your price with what a few local sellers charge, which you can check yourself. You may decide to charge a bit more or less, but now you know why.",
      ],
      example: [
        { label: "Ask like this", text: "My costs for one dozen cupcakes: ingredients [amount], box [amount], gas [amount]. They take me 2 hours and I want to earn [amount] an hour. Show each step of the sum, then suggest a rounded price." },
      ],
      mood: "happy",
    },
  ],

  [`${C}/a-simple-page-people-can-find`]: [
    {
      type: "card",
      title: "Choosing where your page lives",
      body: [
        "You do not need a full website to start. Many home businesses take most of their orders through one of these: a business profile on a maps app, which helps local people find you when they search; a business profile on the messaging app your customers already use; a page on a social app; or a single-page site made with a simple site builder.",
        "Pick the one your customers already use and do it well before adding another. A tidy maps listing with correct hours and area often does more than three half-finished pages. Whatever you choose, check it on your own phone the way a stranger would see it.",
      ],
    },
    {
      type: "card",
      title: "Getting a true description from AI",
      body: [
        "If you ask an AI for a bio with no facts, it fills the gaps with phrases like 'finest ingredients', 'award-winning' or 'passionate about quality'. They sound fine and say nothing, and some of them may not be true. Customers notice, and some claims, such as organic or halal or allergy-safe, can have legal or religious meaning.",
        "So give it facts and limits: what you sell, the area, how to order, the notice needed, a price range, and 'Don't add any claims I haven't given you.' Then read every line and ask, 'Can I stand behind this?' Delete anything you cannot.",
        "Finally, ask the AI to read the page as a first-time customer and list what they would still need to ask. It is good at spotting the missing delivery line or the unclear order step.",
      ],
      example: [
        { label: "Before", text: "Welcome to our kitchen, full of passion and flavour, where every dish is crafted with love." },
        { label: "After", text: "Home-cooked veg lunches, Monday to Friday, for the Eastgate area. Order by message before 8 pm the day before. Pickup or delivery within 2 km." },
      ],
    },
  ],

  [`${C}/talking-to-customers`]: [
    {
      type: "card",
      title: "How to answer a complaint",
      body: [
        "Most complaints can be handled in three short moves: thank them for telling you and say sorry for the trouble, offer one clear fix, and say what happens next. Leave out long explanations and anything that sounds like blaming the customer, even if they made a mistake.",
        "An AI can draft this well, but only if you tell it the facts and the fix you are willing to offer: a remake, a discount, a free item or a refund. If you don't, it may promise something you cannot afford or write a vague apology that solves nothing.",
        "Read the draft aloud before you send it. If it sounds stiff or grovelling, ask for a shorter, warmer version, or just change the words yourself. Your customer is talking to you, not to a company.",
      ],
      example: [
        { label: "A reply that works", text: "I'm sorry the cake arrived with a dent; that's not how it should look. I'd like to make it right: I can take [amount] off, or bake a fresh one for Sunday. Which would you prefer?" },
      ],
    },
    {
      type: "card",
      title: "What to keep out of the chat",
      body: [
        "When you paste a customer's message into an AI, you are sharing it with the company that runs the tool. Before you paste, remove the customer's name, phone number, address and any payment details. The AI only needs the question or the problem.",
        "Some answers should never come from an AI at all. Questions about allergies, ingredients, halal or vegetarian status, or how long food keeps must be answered from your own recipes and kitchen. If you are not sure, say so honestly and let the customer decide. A careful 'I can't promise that' protects them and you.",
      ],
      mood: "think",
    },
  ],

  [`${C}/posts-that-bring-orders`]: [
    {
      type: "card",
      title: "What turns a post into an order",
      body: [
        "Look at any post that brought you a message and it probably had three things: a specific offer, a reason to act now, and an easy way to order. 'Mango cheesecake, 8 slices, this weekend only, message me by Thursday' does all three. 'Something delicious is coming!' does none.",
        "Give the AI those three things every time, plus the tone you want and any words to avoid. Ask for a few versions, pick one, then change at least a line so it sounds like you. Customers buying from a home business are often buying from a person they trust, so your voice matters more than polish.",
        "Plan posts around real moments: a festival, school exams, the start of wedding season, a new menu item. An announcement, a reminder and a last-day post for one offer usually work better than daily posts with nothing to buy.",
      ],
    },
    {
      type: "card",
      title: "Pictures: honest by default",
      body: [
        "Picture tools can make food, clothes and decorations that look better than anything a home kitchen or sewing machine produces. Posting one as if it were your work sets up a customer to be disappointed, and on some platforms it can break the rules or get reported.",
        "Use your phone's camera and good daylight for the product. AI picture tools are fine for the parts that aren't the product: a plain background, a border, a poster layout with space for your own photo and text. If you ever use an AI image to show an idea, such as a theme for a cake, say clearly that it is an idea, not your work.",
      ],
      example: [
        { label: "Fair use", text: "A cream poster background with a gold border, and your own photo of last year's sweet boxes placed on top." },
        { label: "Not fair", text: "An AI picture of a perfect five-tier cake captioned 'Book your wedding cake with us!'" },
      ],
      mood: "think",
    },
  ],

  [`${C}/money-rules-and-honesty`]: [
    {
      type: "card",
      title: "A money sheet you will keep up",
      body: [
        "The best record is the one you fill in every week. Start with five columns: date, what it was, money in, money out, and a note. Add a monthly total of money in, money out, and the difference. Keep receipts in one folder or one photo album on your phone.",
        "AI can set up the sheet, write the total formulas, and explain them in plain words. It can also help you sort items into a few categories, like ingredients, packaging and travel. What it should not see is your bank statement, card numbers or account logins. Type the amounts in yourself; it takes a few minutes and keeps your details private.",
      ],
      example: [
        { label: "One week of rows", text: "Mon: flour and butter, out [amount]. Wed: 2 cakes for Joyce, in [amount]. Fri: cake boxes, out [amount]. Note: Joyce paid by transfer." },
      ],
    },
    {
      type: "card",
      title: "Rules, tax and the official source",
      body: [
        "Selling from home can involve permits or registration, food safety training, labelling, insurance and tax on what you earn. These rules change between countries, states and cities, and they change over time. An AI may describe the rules of a different place, mix up old and new rules, or invent a detail that sounds official.",
        "Use the AI to prepare. Ask what kinds of rules usually apply to your type of business and what questions to ask. Then take those questions to the official source: your local government or food safety office, your tax office's website, or an accountant or adviser. Write down the answer, where it came from and the date.",
        "Honesty is part of this too. Post only real reviews from real customers, and make only claims you can prove, like 'eggless' or 'home-stitched'. Many places treat fake reviews and false claims about products as against the law.",
      ],
      mood: "think",
    },
  ],
};
