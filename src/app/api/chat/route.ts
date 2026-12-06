import { chat, errorResponse, isLive, MODELS, rateLimited, type ChatMsg } from "@/lib/server/publik";
import { ADULT_SYSTEM, KIDS_SYSTEM, redactPII } from "@/lib/server/safety";
import { demoReply } from "@/lib/server/demo";

type Body = { messages?: { role: string; content: string }[]; kids?: boolean };

export async function POST(req: Request) {
  if (rateLimited(req)) return Response.json({ error: "slow", message: "Whoa, slow down a little! Try again in a minute." }, { status: 429 });
  const body = (await req.json().catch(() => ({}))) as Body;
  const kids = body.kids !== false;
  const raw = (body.messages ?? [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-12)
    .map((m) => ({ role: m.role as "user" | "assistant", content: m.content.slice(0, 1500) }));
  if (!raw.length || raw[raw.length - 1].role !== "user") return Response.json({ error: "bad", message: "Say something first!" }, { status: 400 });

  let redacted = false;
  const messages: ChatMsg[] = raw.map((m) => {
    if (!kids || m.role !== "user") return m;
    const r = redactPII(m.content);
    redacted ||= r.redacted;
    return { ...m, content: r.text };
  });
  const last = messages[messages.length - 1].content;

  if (!(await isLive())) return Response.json({ reply: demoReply(last, kids), redacted, demo: true });
  try {
    const reply = await chat(kids ? MODELS.kids : MODELS.chat, [{ role: "system", content: kids ? KIDS_SYSTEM : ADULT_SYSTEM }, ...messages], kids ? 300 : 600);
    return Response.json({ reply, redacted });
  } catch (e) {
    return errorResponse(e);
  }
}
