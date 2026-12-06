import { chat, errorResponse, isLive, MODELS, rateLimited } from "@/lib/server/publik";
import { GRADER_SYSTEM } from "@/lib/server/safety";
import { demoGrade } from "@/lib/server/demo";

type Body = { kind?: "chat" | "makeover"; goal?: string; check?: string; attempt?: string; kids?: boolean };

export async function POST(req: Request) {
  if (rateLimited(req, 30)) return Response.json({ error: "slow", message: "Try again in a minute." }, { status: 429 });
  const b = (await req.json().catch(() => ({}))) as Body;
  const kind = b.kind === "makeover" ? "makeover" : "chat";
  const attempt = (b.attempt ?? "").slice(0, 1500);
  const kids = b.kids !== false;
  if (!attempt.trim()) return Response.json({ pass: false, feedback: "Type something first!" });

  if (!(await isLive())) return Response.json({ ...demoGrade(attempt, kind, kids), demo: true });
  try {
    const out = await chat(
      MODELS.grader,
      [
        { role: "system", content: GRADER_SYSTEM },
        {
          role: "user",
          content: `Audience: ${kids ? "a child aged 8-10" : "an adult beginner"}\nTask given: ${b.goal ?? ""}\nPass if: ${b.check ?? ""}\nLearner wrote:\n"""${attempt}"""`,
        },
      ],
      200,
    );
    const json = out.match(/\{[\s\S]*\}/)?.[0];
    const parsed = json ? (JSON.parse(json) as { pass?: boolean; feedback?: string }) : null;
    if (!parsed || typeof parsed.pass !== "boolean") return Response.json(demoGrade(attempt, kind, kids));
    return Response.json({ pass: parsed.pass, feedback: String(parsed.feedback ?? "").slice(0, 300) });
  } catch (e) {
    return errorResponse(e);
  }
}
