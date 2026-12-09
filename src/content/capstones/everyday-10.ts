import type { Capstone } from "@/lib/types";

export const CAP_EVERYDAY_10: Record<string, Capstone> = {
  "stay-close-to-the-grandkids": {
    name: "a stay-close kit for the grandkids",
    kind: "project",
    hook: "Leave with a kit you'll really use: a call checklist for by the phone, questions for each grandchild, two long-distance games, a month of little surprises and a plain guide to their world.",
    goals: [
      "Have calls that work, with questions and games ready",
      "Keep in touch between calls with small surprises",
      "Respect the parents' rules on photos, apps and gifts",
    ],
    brief: [
      "You'll put together one short kit to print or keep in a notebook by the phone. Each part comes from something you made in this course: your call checklist, conversation starters for each grandchild's interests, two games that work through a screen, a month of little surprises and a plain guide to the words and games in their world.",
      "AI helps you draft each part. Your job is the checking: the steps match your own phone, the questions are open, your stories keep their true facts, and anything involving photos, apps or gifts has been cleared with the parents.",
      "Keep it private. Use ages and nicknames instead of the children's real names, and leave out schools, addresses and photos. A kit someone else in the family could read without worry is the goal.",
    ],
    bar: [
      { label: "Weak starter", text: "\"Did you have a nice week?\"" },
      { label: "Strong starter", text: "\"Oldest, 9, building game: What's the best thing you built this week? Can you give me a tour?\"" },
    ],
    stages: [
      {
        title: "Call checklist by the phone",
        goal: "Five or six big, plain steps for your own device, plus what to do if the picture freezes or you can't hear.",
        why: "A checklist made for your phone fixes most call trouble before it starts, so the call is about the children.",
        prompts: [
          "Make a call checklist for my [device] and the [video app], in big plain steps. Past problems: [what went wrong]. Add what to do if it freezes or I can't hear.",
        ],
        checklist: [
          "It fits my own device and the family's app",
          "Light, sound, battery and Wi-Fi are all covered",
          "It is large enough to read without my glasses",
        ],
        placeholder: "1. Charge it an hour before\n2. Front room, lamp in front\n3. Phone at eye level...",
      },
      {
        title: "Starters for each grandchild",
        goal: "For each grandchild, by age or nickname: what they love, a line on what it is, and three open questions.",
        why: "Questions about what they love, asked so they can be the expert, keep a call going better than \"How was school?\"",
        prompts: [
          "For a [age]-year-old who loves [interest], give me a plain one-line explainer and three open questions, one of them a \"show me\" question.",
          "Do the same for a [age]-year-old who loves [interest]. Keep each question short.",
        ],
        checklist: [
          "Ages or nicknames only, no real names or schools",
          "Every question is open, not yes or no",
          "Each grandchild has their own set",
        ],
      },
      {
        title: "Two long-distance games",
        goal: "Two games that work over a call for the children's ages, with short rules, plus one true story ready to tell.",
        why: "A game gives a call a shape children look forward to. A true story gives them something of you that nobody else can.",
        prompts: [
          "Give me two games for a [minutes]-minute video call with children aged [ages], using [what's to hand]. Short rules and a way for the youngest to win.",
          "Shape this true story for a [age]-year-old, adding nothing I didn't say: [facts].",
        ],
        checklist: [
          "Both games work with each of us at our own end",
          "The story keeps only what really happened",
          "The rules fit on a few lines",
        ],
      },
      {
        title: "A month of little surprises",
        goal: "One small thing a week for four weeks: voice notes, post and made-up pictures, within a budget.",
        why: "Small surprises between calls keep you in their week. A plan written down is one you keep up.",
        prompts: [
          "Plan one small surprise a week for a month for a [age]-year-old who loves [interests]. Mix voice notes, post and drawings, around [budget].",
          "Write two riddles about [interest] for a [age]-year-old to send as voice notes.",
        ],
        checklist: [
          "No children's photos used without the parents' say-so",
          "Food, batteries and small parts are checked with the parents",
          "Each week's surprise is written in my diary",
        ],
      },
      {
        title: "Their world, in plain words",
        goal: "A short list of the words, games, shows and singers they mention, each explained plainly, with what to ask the parents.",
        why: "Knowing roughly what something is lets you join in. Marking what needs the parents' say keeps their trust.",
        prompts: [
          "Explain these in plain words for me, one line each, as a [age]-year-old would use them: [words, games, shows]. Mark any game or app I should ask the parents about.",
        ],
        checklist: [
          "I'll ask the grandchild what each one means to them",
          "Games and apps are marked \"ask the parents\"",
          "Nothing about their accounts or messages",
        ],
      },
    ],
    rubric: [
      "I could pick it up before any call and know what to do and what to ask.",
      "Each grandchild has questions that suit their age and what they love.",
      "My stories keep their true facts, and the AI's extras are gone.",
      "It holds no real names, schools, addresses or photos, and the parents' rules are respected.",
    ],
    recap: [
      "Tell the AI your device, the ages and the interests, then check what it gives back.",
      "Let the grandchildren be the experts, and keep your own stories true.",
      "Photos, apps, games and gifts are the parents' call, so ask first.",
    ],
    tryIt: "Print the kit, tape the checklist by the phone, and use one question and one game on your next call.",
    badge: "Close at Heart",
  },
};
