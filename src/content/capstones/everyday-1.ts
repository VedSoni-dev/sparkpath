import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_1: Record<string, Capstone> = {
  "ai-on-your-phone": {
    name: "a one-page phone AI cheat sheet",
    kind: "project",
    hook: "Leave with one page you can save on your phone or stick on the fridge: your go-to asks, by voice, camera and translation, and your own privacy rules.",
    goals: [
      "Collect the asks you really use, worded so they work the first time",
      "Write a check for camera answers and translations before you act on them",
      "Set privacy rules and settings you chose on purpose",
    ],
    brief: [
      "You'll make a single page in your own words: how you know your app is the real one, a few asks you'll say out loud, camera questions for things around your home, a translation request for someone you write to, and your privacy rules.",
      "Good asks are short and specific: what you need, one or two details, and what kind of answer you want. Each camera or translation ask comes with the check you'll do before trusting it.",
      "Keep it private and safe: no real account numbers, passwords, addresses or children's details anywhere on the page. Use [placeholders] instead.",
    ],
    bar: [
      { label: "Weak ask", text: "\"Translate this.\"" },
      { label: "Strong ask", text: "\"Translate into Vietnamese for my husband's aunt, in her eighties. Warm and respectful. Then translate it back into English so I can check.\"" },
    ],
    stages: [
      {
        title: "Setup and first asks",
        goal: "Write how you checked your app is the real one, and three everyday asks with one real detail each.",
        why: "This is the top of the page: the safety check you can pass on to a friend, and the asks that get you using it every week.",
        prompts: [
          "I use my AI assistant app for [parts of my week]. Help me write three short everyday asks, each with one real detail, that I can copy onto a cheat sheet.",
          "Write one line I can share with a friend on how to tell the real assistant app from a look-alike in the app store.",
        ],
        checklist: [
          "The safety line mentions the developer name or the company's own link",
          "Each ask is something I really do",
          "I tried at least one ask and it worked",
        ],
        placeholder: "Real app: check the developer name, or use the link on the company's site.\n1. ...",
      },
      {
        title: "Out-loud asks",
        goal: "Add two or three requests you'll say in voice mode, and the steering words you'll use.",
        why: "Voice is handy when your hands are busy. Having the words ready means you won't freeze when you press the microphone.",
        prompts: [
          "Here are things I do with busy hands: [cooking, laundry, walking]. Write two requests I can say out loud, need first and then details, plus four short steering phrases.",
        ],
        checklist: [
          "Each request starts with what I need",
          "I have steering phrases like 'shorter' and 'next step'",
          "I said one of them out loud and it worked",
        ],
      },
      {
        title: "Camera questions",
        goal: "Add camera asks for two or three things in your home, each with what you'll cover and how you'll check the answer.",
        why: "Bills, labels and plants come up again and again. A ready question with a check built in saves time and catches misreads.",
        prompts: [
          "For these things I might photograph, [bill, care label, plant, sign], write one question to go with the photo and one check I'll do before acting.",
          "Rewrite this camera ask so the assistant reads back what it sees first: [paste].",
        ],
        checklist: [
          "Each ask says what I want to know",
          "Each has a check: read-back, compare with paper, or ask a person",
          "Bill and letter asks say to cover account numbers first",
        ],
      },
      {
        title: "Translation phrases",
        goal: "Add a reusable translation request for someone you really write to or speak with, plus when you'd get an interpreter instead.",
        why: "Family abroad, a neighbour or a customer: a ready request with the person and tone means your messages sound right, and the back-translation lets you check.",
        prompts: [
          "Write a reusable request for translating messages to [who] in [language], in a [tone] tone, that always asks for a back-translation.",
          "List a few situations where I should ask for a professional interpreter or official translation instead of using my phone.",
        ],
        checklist: [
          "It names the language, the person and the tone",
          "It asks for a back-translation",
          "I listed when to ask for an interpreter or official version",
        ],
      },
      {
        title: "My privacy rules",
        goal: "Finish with your never-share list, your placeholder habit, and where your app's history and delete settings are.",
        why: "This part protects you and your family every time you open the app. Short rules in your own words are the ones you'll follow.",
        prompts: [
          "Turn these notes into five short privacy rules I can follow on my phone: [my notes]. Keep each under fifteen words.",
          "Read my whole cheat sheet: [paste]. Point out anything private I should remove or replace with a placeholder.",
        ],
        checklist: [
          "Passwords, codes, card and ID numbers are on my never-share list",
          "I wrote where history and delete are in my own app",
          "The whole page has no real numbers, passwords or addresses",
        ],
      },
    ],
    rubric: [
      "Every ask on the page is something I really use, with a real detail.",
      "Camera and translation asks each come with a check I'll do.",
      "My privacy rules are short enough to follow in a hurry.",
      "The page holds no passwords, account numbers, addresses or children's details.",
    ],
    recap: [
      "Get the real app from the company's own link, and check the developer name.",
      "Ask with what you need, a detail or two, and the kind of answer you want, then check it.",
      "Keep passwords, codes and account numbers out, and use placeholders for the rest.",
    ],
    tryIt: "Save the page as a favourite on your phone and use one ask from each section this week.",
    badge: "Phone Confident",
  },
};
