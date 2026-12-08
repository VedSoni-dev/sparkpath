import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_5: Record<string, Capstone> = {
  "start-a-side-business-with-ai": {
    name: "a launch kit for your home business",
    kind: "project",
    hook: "Finish with everything you need to open for orders: a one-page menu and price list, a short about blurb, three launch posts and three ready customer replies.",
    goals: [
      "Turn your idea into a clear offer with prices built from your own costs",
      "Write a page blurb, launch posts and customer replies that sound like you",
      "Check your claims, your money tracking and your local rules before you launch",
    ],
    brief: [
      "You'll put together a launch kit you can use this week: a menu and price list to share as a picture or message, a blurb for your page or listing, three posts to announce your launch, and three replies for the messages that will follow.",
      "AI does the drafting, arithmetic and layout. You supply the facts: what you make, what it costs you, your area, how people order, and the fix you can offer when something goes wrong. Every price and every claim in the kit should be one you can stand behind.",
      "Keep private details out of every prompt and every page: no home address, account numbers or family details. For permits, food safety and tax, the official local source has the final word, not the AI.",
    ],
    bar: [
      { label: "Weak launch post", text: "\"Something delicious is coming soon! Stay tuned!\"" },
      { label: "Strong launch post", text: "\"Now taking orders: eggless chocolate cakes, 1 kg, [price]. Message me by Thursday for weekend pickup in [area].\"" },
    ],
    stages: [
      {
        title: "Your offer in one line",
        goal: "Write one sentence that says what you sell, to whom, in which area and how people order.",
        why: "Every other part of the kit grows from this sentence. If it's fuzzy, the menu, blurb and posts will be fuzzy too.",
        prompts: [
          "I sell [what] from home to [who] in [area], and people order by [how]. Ask me three questions that would make this sentence clearer, then help me rewrite it.",
        ],
        checklist: [
          "It names what, who, where and how to order",
          "A stranger would understand it without asking anything",
        ],
        placeholder: "I make [what] for [who] in [area]. Order by [how], [notice] ahead.",
      },
      {
        title: "Menu and price list",
        goal: "Make a one-page menu or price list with sizes or quantities, prices from your own costs, and how to order at the bottom.",
        why: "Customers order faster when they don't have to ask the price. Prices built on your costs and time mean each order is worth doing.",
        prompts: [
          "Here are my items with my costs and time: [list]. I want to earn [amount] an hour. Show the working for each and suggest rounded prices.",
          "Lay out these items and prices as a clean one-page menu with short descriptions and a 'How to order' line: [paste].",
        ],
        checklist: [
          "Every price comes from my own costs and time, not an AI guess",
          "Each item shows size or quantity",
          "It says how to order and how much notice I need",
        ],
        placeholder: "[Business name]\n[Item], [size]: [price]\n...\nHow to order: message [number or handle], [notice] ahead.",
      },
      {
        title: "About blurb",
        goal: "Write a short about blurb for your page or listing: what you sell, the area, how to order, and one true line about you.",
        why: "This is what a new customer reads first. Plain facts and one honest personal line build more trust than polished claims.",
        prompts: [
          "Write a 3 to 4 line about blurb. Facts: [what], [area], order by [how], [notice] notice, from [price]. One line about me: [your line]. Add no claims I didn't give.",
          "Read this blurb as a first-time customer and list what's missing: [paste].",
        ],
        checklist: [
          "Every claim is true and I can stand behind it",
          "It shows my area, not my home address",
          "It answers what, where and how to order",
        ],
      },
      {
        title: "Three customer replies",
        goal: "Write three reply templates: an answer to your most common question, an order confirmation, and a complaint reply.",
        why: "Once you launch, messages arrive at busy times. Ready replies in your own voice help you answer quickly and kindly, even when something goes wrong.",
        prompts: [
          "Draft three short, warm reply templates with gaps like [date]: one for '[common question]', one confirming an order, one for a complaint where I can offer [fix].",
        ],
        checklist: [
          "Each uses my real facts and sounds like me",
          "The complaint reply says sorry, offers one fix and blames no one",
          "No reply promises anything about allergies or ingredients I haven't checked",
        ],
      },
      {
        title: "Three launch posts",
        goal: "Write an announcement, a reminder and a last-day post for your launch offer, each with what, by when and how to order.",
        why: "Three posts around one offer give people time to notice and a reason to order now. Your own photos keep it honest.",
        prompts: [
          "Launch offer: [item, size, price]. Order by [how] before [deadline]. Write three short posts: announcement, reminder, last day. Friendly, plain, two hashtags at most.",
          "Suggest a plain poster background for my launch with space for my own photo and no product in it.",
        ],
        checklist: [
          "Each post says what, by when and how to order",
          "Photos will be of my own work",
          "I changed lines so each post sounds like me",
        ],
      },
      {
        title: "Money, rules and honesty check",
        goal: "Set up your money sheet and write the rules questions you will check with the official local source before your first sale.",
        why: "Tracking money shows whether the business pays. Permits, food safety and tax depend on where you live, so those answers come from the official source, not the AI.",
        prompts: [
          "Make a money sheet with columns for date, item, money in, money out and note, plus monthly totals.",
          "I'll sell [what] from home in [town or region]. List the questions I should ask my local government, food safety or tax office. Don't answer them for me.",
        ],
        checklist: [
          "No account numbers or statements went into the AI",
          "Each rules question names the office or site I'll check",
          "Every claim in my kit is true, and I'll only post real reviews",
        ],
      },
    ],
    rubric: [
      "Every price comes from my own costs and time",
      "Every claim in the menu, blurb and posts is true",
      "A stranger could order from my kit without asking a question",
      "No private details are on the page, and rules are checked with the official source",
    ],
    recap: [
      "AI drafts, calculates and lays out; you supply the costs, facts and final word.",
      "Posts and pages that say what, where, by when and how to order bring messages, not just likes.",
      "Honest claims, real reviews and official answers on rules protect you and your customers.",
    ],
    tryIt: "Send your menu and first launch post to three people you trust, ask what's unclear, and fix it before you post publicly.",
    badge: "Open for Orders",
  },
};
