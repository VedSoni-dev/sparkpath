import { agentTurn, errorResponse, isLive, MODELS, rateLimited, type AgentMsg, type ToolDef } from "@/lib/server/publik";
import { KIDS_SYSTEM } from "@/lib/server/safety";

/**
 * Game Studio's coding agent. Like /api/agent, the tools (read, write and edit files, run the game) run in the
 * browser on the learner's own project; this route only relays one model turn. Bigger budget than the labs:
 * the agent writes whole game files.
 */
export const maxDuration = 300;

type Body = { system?: string; messages?: AgentMsg[]; tools?: ToolDef[]; kids?: boolean };

const RULES = `You are the coding agent inside Sparkpath Game Studio, a browser IDE where learners build HTML5 canvas games.
The project is plain HTML, CSS and JavaScript with no build step and no npm packages. index.html loads style.css and game.js
(and any other files it links). There is no server: everything runs in a sandboxed iframe.
How you work:
- Before editing, read the files you will change. Prefer edit_file for small changes; use write_file for new files or rewrites.
- After changes, call run_game and read the console. If there are errors, fix them before you finish.
- Make the smallest change that does what the learner asked. Keep the existing style, variable names and comments.
- Keep tunable numbers and colours at the top as constants with a // @tweak comment, e.g. const SPEED = 4; // @tweak 1..10
  or const COLOR = "#ff0066"; // @tweak color. The studio turns them into sliders.
- In-game AI is available as: const text = await sparkpath.ai(prompt, { system, json }). It returns a string. Always
  validate AI output (JSON.parse in try/catch, check every field) and keep a fallback.
- Never add external scripts, trackers or network calls (fetch, WebSocket) to other sites. Use only built-in browser APIs.
- Learners are directors, not programmers. They describe the experience they want ("the jump feels floaty") and judge by
  playing. Turn vague feel words into concrete design choices, and say which choice you made.
- If a request is ambiguous in a way that matters for the feel, make a sensible choice and offer one alternative, rather
  than asking a long list of questions.
- Finish with 2 to 4 short sentences in plain words, with no code, variable names or file names: what changed in how the
  game plays or looks, why, and what to try in the preview to judge it (e.g. "Tap jump for a short hop; hold for a full one").
  Mention any new sliders by what they control.
- Keep everything friendly and appropriate for school.`;

export async function POST(req: Request) {
  if (rateLimited(req, 30)) return Response.json({ error: "slow", message: "Slow down a little and try again in a minute." }, { status: 429 });
  const body = (await req.json().catch(() => ({}))) as Body;
  if (!(await isLive())) return Response.json({ demo: true });

  const tools = (body.tools ?? []).slice(0, 16);
  const history = (body.messages ?? []).slice(-60).map((m) => {
    if (m.role === "tool") return { ...m, content: String(m.content).slice(0, 40000) };
    if (m.role === "user") return { ...m, content: String(m.content).slice(0, 4000) };
    return m;
  });
  const system = [body.kids ? KIDS_SYSTEM : "", RULES, (body.system ?? "").slice(0, 6000)].filter(Boolean).join("\n\n");
  try {
    const out = await agentTurn(MODELS.code, [{ role: "system", content: system }, ...history], tools, 12000, 240_000);
    return Response.json(out);
  } catch (e) {
    return errorResponse(e);
  }
}
