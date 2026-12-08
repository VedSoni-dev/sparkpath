import type { Lesson } from "@/lib/types";
import { card, quiz, sort, compare, makeover, chat, cel, lesson } from "./_helpers";

export const EVERYDAY_6: Record<string, Lesson[]> = {
  "messages-that-land": [
    lesson("notes-to-school-and-work", "Notes to school and work", 0, 9, [
      card(
        "Clear and kind fits in five lines",
        [
          "A good note to a teacher or a boss says what happened, what you need, and by when. Then it says thank you. Most of the worry people feel about these notes comes from trying to sound formal, which makes them longer and less clear.",
          "An AI assistant is good at turning your rushed facts into a calm, short note. Give it the facts and the ask, and leave out names and private details: write [my child] or [my manager] and fill them in yourself before you send.",
        ],
        "wave",
        [
          { label: "Weak", text: "Write an email to the teacher about my son missing school." },
          {
            label: "Strong",
            text: "Write a short, friendly email to [teacher]. [My child] was home sick Tuesday and Wednesday. I'd like to know what homework he missed and if the spelling test can be taken later. Under 100 words, no fancy words.",
          },
        ],
      ),
      compare(
        "The same school note, asked two ways",
        [
          "Vague ask",
          "Write an email to my daughter's teacher saying she was sick.",
          "Dear Teacher, I hope this message finds you well. I am writing to inform you that my daughter was unwell and unable to attend school. Please do not hesitate to contact me should you require any further information. I sincerely appreciate your understanding and support in this matter. Warm regards.",
        ],
        [
          "Facts and an ask",
          "Write a short email to [teacher]. [My daughter] was home with a cold Monday. She's back today. Could she get the reading sheet she missed? Friendly, plain, under 80 words. Sign it [my name].",
          "Hi [teacher], [my daughter] was home with a cold on Monday and is back today. Could you send home the reading sheet she missed? Happy to help her catch up this week. Thank you, [my name]",
        ],
        "The vague ask got stiff filler and no request. The second one gave the day, the ask and a word limit, so the note is short and the teacher knows what to do.",
      ),
      makeover(
        "You work weekends at a bakery and need your manager to approve a shift swap. Rewrite this prompt so the email is clear and kind.",
        "Write an email to my boss asking for Saturday off.",
        "Dear Sir or Madam, I am writing to formally request a leave of absence on Saturday. I understand this may cause inconvenience and I deeply apologize. I am committed to my role and value the opportunity to work with your esteemed team. Thank you for your consideration.",
        "The rewrite says what is needed (Saturday off or a swap), names a fix such as a coworker who agreed to cover or another day offered, asks for a plain, friendly tone, sets a length limit, and uses placeholders instead of real names.",
        "Say what you need, how you've covered it, the tone you want, and a word limit.",
      ),
      sort(
        "What goes into the AI chat?",
        ["Put it in the prompt", "Add it yourself, or leave it out"],
        [
          ["The day your child was absent and what they missed", 0],
          ["Your child's full name, class and school", 1],
          ["What you are asking the teacher to do", 0],
          ["The tone you want: friendly, short, no fancy words", 0],
          ["Details of a diagnosis from the doctor's letter", 1],
          ["Your manager's home phone number", 1],
        ],
        "The AI needs the facts and the ask to write well. Names, schools and health details add nothing to the wording, so type them into the final email yourself.",
      ),
      quiz(
        "The AI's draft to a teacher says your son 'has been struggling with focus.' You never said that. What do you do?",
        [
          "Leave it in, since it sounds caring and teachers are used to hearing that",
          "Delete the line: the AI added a claim about your child that you did not make",
          "Soften it to 'may have been struggling' so it reads as a guess, not a fact",
        ],
        1,
        "AI drafts often fill gaps with plausible details. Anything you would not say yourself comes out before you send.",
      ),
      cel("Clear Note Writer", 25, "Facts, one ask, a thank-you, and nothing extra."),
    ]),

    lesson("hard-conversations", "Hard conversations", 1, 11, [
      card(
        "Rehearse with AI, then speak for yourself",
        [
          "A hard talk with a neighbour, a relative or a landlord goes better when you know three things before you start: what you want, the first thing you will say, and what you will do if it goes badly.",
          "An AI assistant can help you plan those three things and play the other person so you can practise out loud. It should not write a speech for you to read. People can hear when words are not yours, and the talk will move off script within a minute.",
        ],
        "think",
        [
          { label: "Letting AI talk for you", text: "Write what I should say to my neighbour about his dog barking." },
          {
            label: "Planning with AI",
            text: "My neighbour's dog barks most nights from 10 to midnight. I want us to stay friendly and the barking to stop by 10. Help me plan an opening line in my own words, two points to make, and how to respond if he gets defensive.",
          },
        ],
      ),
      compare(
        "A talk with a relative about holiday hosting",
        [
          "Script for me",
          "Write what I should say to my sister-in-law about not hosting the holiday dinner this year.",
          "Dear Carol, I have given this matter a great deal of thought, and after careful consideration I have concluded that it would not be feasible for me to host this year's festivities. I trust you will understand my position and I look forward to celebrating together in whatever form we decide.",
        ],
        [
          "Plan with me",
          "I need to tell my sister-in-law I can't host the holiday dinner this year. I'm worn out and money is tight, but I don't want to sound like I'm dropping it on her. Help me plan: what I want, one opening line I could say in my own words, and two ways she might react with how I could answer.",
          "What you want: someone else hosts, and the family still gets together. Opening line idea: 'I need to talk about the holidays, and I'd like your help.' If she's hurt: say it's about energy, not about her, and offer to bring two dishes. If she says 'but you always do it': agree, and say that's why you need a year off.",
        ],
        "The script is something no one would say out loud. The plan gives her the goal, a first sentence and answers for the likely replies, and the words stay hers.",
      ),
      chat(
        "Rehearse a hard talk. Ask the AI to play the other person (a neighbour, relative or landlord). Tell it who they are, what the problem is, what you want, and ask it to push back the way they might. Then practise your first line.",
        "The learner sets up a role-play: names who the AI should play, describes the problem and what outcome they want, and asks the AI to respond realistically or push back. Lenient on wording.",
        "Please play my upstairs neighbour. Their kids run and jump until 11 most nights. I want quiet after 9:30 on school nights and to stay on good terms. Push back like a tired parent might. I'll start: 'Hi, have you got a minute?'",
        "Say who to play, what's wrong, what you want, and ask it to be realistic, not easy.",
      ),
      sort(
        "Before the talk: whose job is it?",
        ["AI can help with this", "This stays with you"],
        [
          ["Listing ways the other person might react", 0],
          ["Deciding what you will settle for", 1],
          ["Playing your landlord so you can practise", 0],
          ["Choosing the words you say on the day", 1],
          ["Turning your notes into three short points", 0],
          ["Checking your rights as a tenant", 1],
        ],
        "AI is useful for preparing and practising. Your bottom line and your words are yours, and rights questions go to an official source or an advice service, not a chatbot.",
      ),
      quiz(
        "Your landlord is holding back part of your deposit. The AI says, 'In most places, landlords must return deposits within 14 days.' What is your best next step?",
        [
          "Quote the 14 days in your talk, since it gives you a firm rule to stand on",
          "Check the rule for your area with an official housing or tenant advice source",
          "Ask the AI again in a new chat and use the number if both answers agree",
        ],
        1,
        "Deposit rules differ by place and the AI may state a confident but wrong figure. Check with an official or advice source before you rely on it.",
      ),
      cel("Calm Planner", 30, "You plan the talk. You say it in your own words."),
    ]),

    lesson("thank-yous-toasts-and-speeches", "Thank-yous, toasts and speeches", 2, 11, [
      card(
        "One true story beats ten nice words",
        [
          "Thank-yous, toasts and speeches land when they are specific. 'You're so kind' is forgettable. 'You drove my mother to every hospital appointment in March' is what people remember.",
          "An AI assistant can give a speech a shape and keep it short, but it does not know your stories. If you don't give it real details, it fills the space with general praise, and sometimes with details that are not true. Your job is to bring the memories and check every fact.",
        ],
        "happy",
      ),
      makeover(
        "Your niece is getting married and you've been asked to give a short toast. Rewrite this prompt so the AI has what it needs.",
        "Write a wedding toast for my niece.",
        "Ladies and gentlemen, what a joy it is to be here today to celebrate the beautiful union of two souls. Love is a journey, and today marks the start of a wonderful adventure. May your days be filled with laughter and your hearts with love. Please raise your glasses!",
        "The rewrite says who the speaker is to the couple, includes at least one real memory or detail about the niece or the couple, gives a length (for example under two minutes or a word count), names the tone, and asks the AI to use only the details given and not invent any.",
        "Give your relationship, one real story, a time limit, the tone, and 'don't make up any details'.",
      ),
      compare(
        "A thank-you card for a child's teacher at the end of the year",
        [
          "Generic",
          "Write a thank-you card for my son's teacher.",
          "Dear Teacher, thank you for all your hard work and dedication this year. You have made a real difference in my son's life. We are so grateful for everything you do. With heartfelt thanks.",
        ],
        [
          "With one real detail",
          "Help me write a 3-sentence thank-you card for [teacher]. My son used to hate reading. In March she let him pick books about trucks, and now he reads at bedtime without being asked. Warm, plain, no big words.",
          "Dear [teacher], thank you for this year. When you let [my son] choose the truck books in March, something changed: he now reads at bedtime without being asked. We noticed, and we're grateful. [my name]",
        ],
        "The first card could go to any teacher. The second names a moment only this teacher would recognise, which is what makes a thank-you feel personal.",
      ),
      sort(
        "A retirement speech for a coworker: keep it or cut it?",
        ["Keep it", "Cut it"],
        [
          ["One short story that shows what she was like to work with", 0],
          ["An inside joke only two people in the room will get", 1],
          ["Every job title she held, in order", 1],
          ["A line thanking her family, who are in the audience", 0],
          ["A joke about her divorce", 1],
          ["A clear ending: raise a glass, or one wish for her next years", 0],
        ],
        "A good short speech has one story, a thank-you and a clear ending. Lists, private jokes and anything that could embarrass her come out.",
      ),
      quiz(
        "You asked an AI to help with a memorial speech for your aunt. The draft says she 'loved tending her rose garden.' She never gardened. Why did that happen?",
        [
          "The AI must have found another person with her name online and mixed them up",
          "AI fills gaps with details that sound right, so it invented one to make it warmer",
          "The AI misread your notes, so adding more notes will stop it from happening",
        ],
        1,
        "When it lacks details, AI writes plausible ones. Read every line of a speech and remove anything that did not happen.",
      ),
      cel("Toast Ready", 30, "Real stories, short and true, in a voice people know."),
    ]),

    lesson("still-sounding-like-you", "Still sounding like you", 3, 10, [
      card(
        "Show it your voice instead of describing it",
        [
          "Asking an AI to 'sound like me' does little, because it doesn't know how you write. Pasting two or three short messages you really sent does much more: it can copy how long your sentences are, how you greet people and how you sign off.",
          "Then edit. AI drafts come with stiff phrases people rarely say aloud. Read the draft out loud, and anything you would never say to that person's face gets cut or swapped for your words.",
        ],
        "wave",
        [
          { label: "Stiff", text: "I hope this message finds you well. I wanted to reach out regarding the upcoming bake sale." },
          { label: "Sounds like a person", text: "Hi all! Quick one about Friday's bake sale." },
        ],
      ),
      compare(
        "A message to the family reunion group chat",
        [
          "Describe your voice",
          "Write a message to my family group chat about the reunion picnic on the 14th. Make it sound like me, casual and fun.",
          "Hey fam!! Get ready for the most EPIC reunion picnic ever on the 14th!!! It's going to be legendary, so mark your calendars and bring your appetite and your best vibes! Can't wait!!!",
        ],
        [
          "Show your voice",
          "Write a message to my family group chat about the reunion picnic on the 14th, noon, at the lake park. Here are two messages I sent before so you can match how I write: 'Morning all. Sunday lunch at mine, 1pm. Bring a chair if you have one. Love, G.' and 'Reminder: Auntie's birthday Friday. Card is on the hall table, sign it before Thursday. G.'",
          "Hello all. Reunion picnic on the 14th, noon, at the lake park. Bring a chair and a dish if you can. Tell me by the 7th who's coming. Love, G.",
        ],
        "Describing a voice as 'casual and fun' got a stranger's voice. Two real samples got short, plain sentences and the 'Love, G.' sign-off this family would recognise.",
      ),
      makeover(
        "You run a small tailoring business from home and want the AI to help with customer messages that sound like you. Rewrite this prompt.",
        "Rewrite this message to a customer so it sounds friendly: Your dress is ready.",
        "Dear Valued Customer, We are delighted to inform you that your exquisite garment has been completed to the highest standards and is now ready for collection at your earliest convenience. We look forward to serving you again!",
        "The rewrite includes at least one sample of the learner's own past message to a customer (or describes specific habits like short sentences or a usual sign-off), and asks the AI to match it, keep it short, and avoid words or phrases the learner never uses.",
        "Paste one message you really sent a customer and say 'match this'. Name a few phrases to avoid.",
      ),
      sort(
        "Sounds like a person, or like a template?",
        ["Sounds like a person", "Sounds like a template"],
        [
          ["Please do not hesitate to reach out", 1],
          ["Call me if anything's unclear", 0],
          ["I am thrilled to share this exciting news", 1],
          ["Good news: we're moving in June", 0],
          ["Thank you for your understanding and patience", 1],
          ["Sorry it's late, and thanks for waiting", 0],
        ],
        "Template phrases are long, vague and too excited. Swap them for the plain words you would say to the person directly.",
      ),
      quiz(
        "You pasted three of your own texts and asked the AI to match them. The draft is close but signs off 'Cheers!' and you never say that. What's the best fix?",
        [
          "Keep it, since the AI studied your samples and must have spotted a habit you missed",
          "Change it to your usual sign-off and tell the AI you never use 'Cheers'",
          "Ask for a new draft in a more formal tone so the odd word doesn't stand out",
        ],
        1,
        "Fix the word, then tell the AI what you never say so the next draft starts closer to your voice.",
      ),
      cel("Still Me", 25, "Your samples in, the stiff phrases out."),
    ]),

    lesson("writing-to-family-in-another-language", "Writing to family in another language", 4, 11, [
      card(
        "Simple words travel best",
        [
          "Translation works best on short, plain sentences. Idioms like 'over the moon' or 'hit the road' can come out strange or rude in another language, so say what you mean directly before you ask for a translation.",
          "Many languages also have respect forms: a polite 'you' for elders, special words for older relatives, or titles that matter. Tell the AI who you are writing to and how you are related, and for anything important (a death, a health update, money, a wedding invitation to elders) ask a bilingual person to read it before you send.",
        ],
        "think",
      ),
      compare(
        "A birthday message to a grandmother abroad",
        [
          "Idioms, no context",
          "Translate into Spanish: Happy birthday Gran! You're a real gem and we're over the moon you're still going strong!",
          "A word-for-word version where 'gem' and 'over the moon' may read oddly, and the casual 'you' (tú) may be used even if your family uses the respectful form with elders.",
        ],
        [
          "Plain words and context",
          "Translate into Spanish for my grandmother. She is 84 and we use the respectful 'usted' with her. Message: Happy birthday, Grandma. We love you very much and we are very happy you are healthy. We will call you on Sunday. Then translate it back into English so I can check it.",
          "A short message in the respectful form, plus an English back-translation so you can confirm the meaning stayed the same.",
        ],
        "Plain sentences, the relationship and the respect form give the AI what it needs. The back-translation lets you spot a meaning change even if you don't read the language.",
      ),
      chat(
        "Ask the AI to translate a short message to a relative. Tell it the language, who the person is to you, the tone or respect form, and ask it to translate the result back into English so you can check it.",
        "The learner asks for a translation of a short message and gives at least two of: the target language, who the recipient is (relationship or age), the tone or respect form wanted. They also ask for a back-translation or an explanation they can check. Lenient on wording.",
        "Please translate this into Hindi for my husband's uncle. He is older, so use the respectful 'aap' form. Message: Thank you for the wedding gift. We will visit in December. Then translate it back to English for me.",
        "Name the language, who it's for, the respect form, and ask for it back in English.",
      ),
      sort(
        "Send with AI help, or check with a bilingual person first?",
        ["Fine with AI help", "Check with a person first"],
        [
          ["'We landed safely, call you tomorrow'", 0],
          ["A message of condolence after an uncle's death", 1],
          ["Explaining a parent's hospital diagnosis to relatives", 1],
          ["A quick 'happy new year' to cousins", 0],
          ["Agreeing how to split costs for the family house", 1],
          ["A photo caption: 'The kids at the beach'", 0],
        ],
        "Short, everyday messages are low risk. Grief, health and money need the right words and the right respect, so a bilingual relative or friend should read them first.",
      ),
      quiz(
        "You can't read the language you're writing in. Which check gives you the most confidence the AI translation says what you meant?",
        [
          "Ask the same AI, 'Is this translation correct?', and send it once it says yes",
          "Have it translated back into English, and for anything important, ask a bilingual person",
          "Paste it into a second translation app and send it if the two versions look alike",
        ],
        1,
        "A back-translation catches meaning changes, and a bilingual person catches tone and respect, which tools often miss.",
      ),
      cel("Bridge Builder", 30, "Plain words, the right respect, and a second pair of eyes."),
    ]),
  ],
};
