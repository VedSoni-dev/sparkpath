import type { DeepCard } from "@/lib/types";

export const DEEP_EVERYDAY_1: Record<string, DeepCard[]> = {
  "ai-on-your-phone/get-set-up-in-five-minutes": [
    {
      type: "card",
      title: "How look-alike apps catch people",
      body: [
        "Look-alike apps borrow the name of a well-known assistant and add words around it, like 'Pro', 'Chat AI' or 'Plus'. Their icons use similar colours and shapes. Some are thin wrappers that pass your questions along to another service, and some exist mainly to sell a subscription or collect personal details.",
        "The store listing has the clues. Under the app's name you'll see the developer, the company that published it. Compare that with the company that makes the assistant you want. Scroll down to see who the listing says it is from and what data the app collects. A mismatch is a good reason to stop.",
        "Star ratings and review counts are weak evidence, because reviews can be bought and new fakes appear all the time. The most reliable route is to start from the company's own website, typed into your browser or found through a search you trust, and tap its link to the store. That link opens the official listing.",
      ],
    },
    {
      type: "card",
      title: "Your first five minutes, step by step",
      body: [
        "Once the real app is installed, sign in with an email or account you already use, so you are not creating a new password to forget. If it asks to send you notifications, you can say no for now. If it asks for microphone or camera access, you can allow those when you first use voice or photos, not before.",
        "Look around before you ask anything. Find the box where you type, the microphone, the camera or plus button for adding a photo, and Settings, usually behind your name, your initials or a small picture. Knowing where these are makes the next lessons easier.",
        "For your first question, choose something real and small from this week. Say what you need and add one detail: who it is for, how long the answer should be, or what you have already tried. Read the reply and ask one follow-up, like 'shorter' or 'make it friendlier'. That one round of back-and-forth is the habit that makes it useful.",
      ],
      example: [
        { label: "A good first ask", text: "\"Write a two-line reminder text for customers picking up alterations on Saturday. Friendly, and leave a blank for the time.\"" },
      ],
    },
  ],

  "ai-on-your-phone/talk-instead-of-type": [
    {
      type: "card",
      title: "Dictation and voice mode are different tools",
      body: [
        "Dictation is the microphone in the typing box, often on your phone's keyboard. You speak, it types, and nothing is sent until you tap send. That makes it good for anything where exact words matter: a teacher's name, an address for a delivery, a number. Read it over before sending, because names and unusual words are where it slips.",
        "Voice mode is a spoken conversation. The assistant listens, answers out loud and waits for you. It suits jobs where your hands or eyes are busy, like following a recipe or talking through a plan while you tidy up. It is less suited to long lists you will need later, so ask it to also write the list in the chat.",
        "If the room is noisy or you are somewhere quiet like a waiting room, dictation is usually the calmer choice. You can switch between the two in the same chat in most apps.",
      ],
    },
    {
      type: "card",
      title: "Steering a spoken answer",
      body: [
        "Spoken answers can run long, and that is harder to follow by ear than on a screen. You don't have to wait politely. Interrupt and say what you need: 'shorter', 'just the first step', 'say that again slowly' or 'stop, I've got it'. Most voice modes let you cut in by speaking.",
        "A useful pattern for hands-busy tasks is to ask for one step at a time. Say: 'Give me one step, then wait until I say next.' This works for cooking, putting furniture together, or resetting a device.",
        "If it misheard you, say so plainly: 'No, I said fourteen, not forty.' Then ask it to repeat the key detail back. For anything with numbers, times or amounts, have it write a short summary in the chat so you can read it afterwards.",
      ],
      example: [
        { label: "Steering in action", text: "\"Stop there. Shorter, please. Just tell me the oven temperature and how long.\"" },
      ],
    },
  ],

  "ai-on-your-phone/point-your-camera-and-ask": [
    {
      type: "card",
      title: "Taking a photo the assistant can read",
      body: [
        "Most wrong answers about photos start with the photo. Use daylight or a bright room, hold the phone flat over paper so the text is straight, and avoid glare from a lamp or window. If there is small print, take one photo of the whole page and a second close-up of the part you're asking about.",
        "Before you take the picture, look at what else is in the frame. Cover account numbers, addresses and barcodes on bills and letters with a sticky note or your hand. Move other people's post, a child's homework with their name, or anything you wouldn't hand to a stranger.",
        "Then say what you want to know and why. 'I'm trying to work out why this went up' or 'I want to know if I can tumble dry this' tells the assistant which parts of the picture matter.",
      ],
    },
    {
      type: "card",
      title: "Checking what it saw",
      body: [
        "The assistant can misread a 6 as an 8, mix up two lines on a bill, or guess at a symbol it cannot see clearly, and it will still sound confident. The fix is to ask it to read back exactly what it sees: 'List each amount and date you read on this bill.' Then put the paper next to the phone and compare.",
        "For plants, it gives its best guess at the type, and a likely cause for a problem. Treat that as a starting point: try the cheapest fix and watch. For anything you might eat, like wild mushrooms or berries, a photo identification is never enough, whatever the app says.",
        "Some answers need a person even when the photo is clear. Medicine labels and dosage questions go to a pharmacist. A letter demanding payment today goes to the company, on a number from your own records, not one printed on the letter.",
      ],
      example: [
        { label: "A read-back request", text: "\"Before you explain, list the amount due, the due date and each charge exactly as you read them.\"" },
      ],
    },
  ],

  "ai-on-your-phone/translate-on-the-spot": [
    {
      type: "card",
      title: "Getting the tone right, not just the words",
      body: [
        "Many languages change their wording depending on who you are speaking to: an elder, a stranger, a close friend, a customer. A bare 'translate this' often comes out neutral or stiff. Tell the assistant who the message is for, how you are related or how you know them, and the feeling you want: warm, respectful, playful, businesslike.",
        "Write what you want to say in your own language first, in your own words. Short sentences translate better than long ones with several ideas joined together. Idioms and jokes often don't survive, so say the plain meaning instead, or ask the assistant whether the joke will make sense.",
        "If someone in the family reads the language, ask them to look before an important message goes out. They will catch the small things that make it sound like you.",
      ],
    },
    {
      type: "card",
      title: "Checking a translation you can't read",
      body: [
        "A back-translation is your best check when you can't read the result. Ask the assistant to translate its version back into your language. If the meaning has shifted, or a polite line has turned into an order, ask it to fix that part and check again.",
        "Numbers, names, dates and times deserve special care. In a voice conversation they can be misheard; in text, date formats differ between countries, so 03/04 can mean March or April. Write them out ('Saturday 5 April, 3 in the afternoon') and show them on paper when you're face to face.",
        "For a doctor's instructions, a legal paper, a lease, a school form or anything official, phone translation is a helpful first look but not the final word. Hospitals, courts and many offices can provide a professional interpreter or an official translated version. Ask for it.",
      ],
      example: [
        { label: "Asking for the check", text: "\"Now translate your version back into English, word for word, so I can see if it still means what I wrote.\"" },
      ],
    },
  ],

  "ai-on-your-phone/what-to-keep-private": [
    {
      type: "card",
      title: "What the settings usually control",
      body: [
        "Every assistant app arranges its settings differently, so look rather than assume. Common controls include: whether your chats are saved to your history, whether the app may use your chats to improve its AI, whether it keeps a memory of facts about you across chats, and how to delete one chat or all of them.",
        "Some apps offer a temporary or private chat that isn't saved to your history. Read the app's own description of what that means, because it can still be kept for a limited time for safety checks. If something matters, the safest choice is not to type it at all.",
        "Spend ten minutes once: open Settings, read each switch, set them on purpose, and note where delete lives. Check again after a big app update.",
      ],
    },
    {
      type: "card",
      title: "Getting help without giving yourself away",
      body: [
        "Most questions don't need identifying details. The assistant can explain a bill without the account number, write an absence note without your child's full name and school, and draft a letter to a pension office without your birth date. Use placeholders in brackets, like [name] or [account number], and fill them in yourself after you copy the text out.",
        "Some things never belong in a chat at all: passwords, one-time codes sent to your phone, full card or bank numbers, ID or passport numbers, and photos of those documents. No real assistant needs them to help you, and a request for them is a warning sign.",
        "Think about other people too. A screenshot of a group chat or a family photo carries other people's names and faces. Crop or blur them, or describe the situation in words instead.",
      ],
      example: [
        { label: "Before", text: "\"Explain this letter for Grace Adeyemi, pension number 4471...\"" },
        { label: "After", text: "\"Explain this pension letter in plain words. I've covered the name and number.\"" },
      ],
    },
  ],
};
