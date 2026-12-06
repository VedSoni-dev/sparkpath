import { agentTurn, errorResponse, isLive, MODELS, rateLimited, type AgentMsg, type ToolDef } from "@/lib/server/publik";
import { KIDS_SYSTEM } from "@/lib/server/safety";

/**
 * Tool-calling relay for the labs. The lab (Office Sim, MCP Lab, Code Lab) lives in the browser:
 * it sends its system prompt, history and tool list, and runs whatever tools the model asks for.
 * Nothing here touches real email, calendars or files. With no publik key it answers {demo:true}
 * and the lab uses its scripted agent.
 */
type Body = { system?: string; messages?: AgentMsg[]; tools?: ToolDef[]; kids?: boolean };

const LAB_RULES = `You are the AI assistant inside a Sparkpath practice lab. Everything you see is pretend practice data.
Use the tools to do what the learner asks, then reply in 1 to 3 short sentences saying what you did.
Never invent tool results. If a tool needs approval and is denied, accept that and say so.`;

export async function POST(req: Request) {
  if (rateLimited(req, 40)) return Response.json({ error: "slow", message: "Slow down a little and try again in a minute." }, { status: 429 });
  const body = (await req.json().catch(() => ({}))) as Body;
  if (!(await isLive())) return Response.json({ demo: true });

  const tools = (body.tools ?? []).slice(0, 24);
  const history = (body.messages ?? []).slice(-30).map((m) => {
    if (m.role === "tool") return { ...m, content: String(m.content).slice(0, 12000) };
    if (m.role === "user") return { ...m, content: String(m.content).slice(0, 2000) };
    return m;
  });
  const system = [body.kids ? KIDS_SYSTEM : "", LAB_RULES, (body.system ?? "").slice(0, 4000)].filter(Boolean).join("\n\n");
  try {
    const out = await agentTurn(body.kids ? MODELS.kids : MODELS.chat, [{ role: "system", content: system }, ...history], tools);
    return Response.json(out);
  } catch (e) {
    return errorResponse(e);
  }
}
