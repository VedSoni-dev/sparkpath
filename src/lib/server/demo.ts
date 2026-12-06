import "server-only";

/** Scripted answers used when no publik key is set, so every lesson still works. */
export function demoReply(text: string, kids: boolean): string {
  const t = text.toLowerCase();
  const tag = "(Practice mode: connect publik for real answers.) ";
  if (t.includes("story")) {
    return (
      tag +
      "Pip the penguin wanted to fly more than anything. Every morning he flapped and flapped, but he only slid on his tummy. One day he slid so fast down an icy hill that he zoomed into the air! For three whole seconds, Pip was flying. \"Best day ever,\" he said, landing in the snow."
    );
  }
  if (/(animal|dog|cat|sloth|panda|penguin|shark|lion|bird|fish|fastest)/.test(t)) {
    return tag + "Great animal question! Connect publik and I'll answer it for real. Fun fact while you wait: a cheetah can run as fast as a car on a highway!";
  }
  if (/(sun|moon|mars|planet|space|star|rocket|astronaut)/.test(t)) {
    return tag + "Great space question! Connect publik and I'll answer it for real. Fun fact while you wait: light from the Moon reaches us in just over one second!";
  }
  if (t.includes("email")) {
    return tag + "Subject: Kitchen tap repair\n\nHi Sam,\n\nThe kitchen tap has been dripping since Monday. Could someone fix it this week? Thanks so much!\n\nBest,\nAlex";
  }
  if (t.includes("plan")) {
    return tag + "Morning: free entry at the city farm. Lunch: picnic in the park ($15). Afternoon: the aquarium's family hour ($30). Total: about $45.";
  }
  return kids
    ? tag + "That's a great question! I'm practising right now, so ask a grown-up to help check the answer."
    : tag + "Here's where a real answer would appear. Notice how the details in your prompt would shape it.";
}

/** Simple stand-in for the AI grader: rewards effort and detail. */
export function demoGrade(attempt: string, kind: "chat" | "makeover", kids: boolean) {
  const words = attempt.trim().split(/\s+/).filter(Boolean).length;
  const need = kind === "makeover" ? 10 : 4;
  return words >= need
    ? { pass: true, feedback: kids ? "Nice job! That's a clear ask." : "Good: specific and clear. That's what makes a strong prompt." }
    : { pass: false, feedback: kids ? "Can you add a few more details?" : "Add more detail: who it's for, what you want, and the format." };
}
