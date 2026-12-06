import { chat, errorResponse, image, isLive, MODELS, rateLimited } from "@/lib/server/publik";
import { blockedWords, redactPII } from "@/lib/server/safety";

type Body = { prompt?: string; kids?: boolean };

const KIDS_STYLE = ", as a friendly, colourful children's book illustration, wholesome, no text";

export async function POST(req: Request) {
  if (rateLimited(req, 8)) return Response.json({ error: "slow", message: "The picture maker needs a short break. Try again in a minute." }, { status: 429 });
  const b = (await req.json().catch(() => ({}))) as Body;
  const kids = b.kids !== false;
  const prompt = redactPII((b.prompt ?? "").slice(0, 400)).text.trim();
  if (!prompt) return Response.json({ error: "bad", message: "Tell the picture maker what to draw!" }, { status: 400 });

  if (kids && blockedWords(prompt).length)
    return Response.json({ error: "unsafe", message: "Let's pick something friendlier to draw. How about an animal on an adventure?" }, { status: 400 });

  if (!(await isLive())) return Response.json({ demo: true });
  try {
    if (kids) {
      const verdict = await chat(
        MODELS.kids,
        [
          { role: "system", content: "You check picture requests for a children's app. Reply with one word: SAFE or UNSAFE. UNSAFE means violent, scary, sexual, about real people, hateful, or otherwise not okay for ages 5-12." },
          { role: "user", content: prompt },
        ],
        5,
      );
      if (!/^\s*SAFE/i.test(verdict))
        return Response.json({ error: "unsafe", message: "Let's pick something friendlier to draw. How about an animal on an adventure?" }, { status: 400 });
    }
    const src = await image(kids ? prompt + KIDS_STYLE : prompt);
    return Response.json({ src });
  } catch (e) {
    return errorResponse(e);
  }
}
