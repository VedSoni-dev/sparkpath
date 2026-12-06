import "server-only";

/**
 * publik API client (https://publikhq.com/developers).
 * OpenAI-compatible. Until the publik server module is added (it gives each
 * signed-in learner their own key), the server uses PUBLIK_API_KEY.
 * With no key the app runs in demo mode with scripted answers.
 */
const BASE = process.env.PUBLIK_API_BASE_URL || "https://publikhq.com/api/v1";
const KEY = process.env.PUBLIK_API_KEY || "";

export const MODELS = {
  kids: process.env.PUBLIK_MODEL_KIDS || "publik-fast",
  chat: process.env.PUBLIK_MODEL_CHAT || "publik-balanced",
  grader: process.env.PUBLIK_MODEL_GRADER || "publik-fast",
  image: process.env.PUBLIK_IMAGE_MODEL || "",
};

export const isLive = () => KEY.length > 0;

export type ChatMsg = { role: "system" | "user" | "assistant"; content: string };

export class PublikError extends Error {
  constructor(
    public status: number,
    message: string,
    public extra: { plan_embed_url?: string; embed_url?: string; top_up_url?: string } = {},
  ) {
    super(message);
  }
}

async function call(path: string, body: unknown): Promise<unknown> {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { authorization: `Bearer ${KEY}`, "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(60_000),
  });
  const data = (await res.json().catch(() => ({}))) as {
    error?: { message?: string; plan_embed_url?: string; embed_url?: string; top_up_url?: string };
  };
  if (!res.ok) {
    const e = data.error ?? {};
    throw new PublikError(res.status, e.message || `publik API answered ${res.status}`, {
      plan_embed_url: e.plan_embed_url,
      embed_url: e.embed_url,
      top_up_url: e.top_up_url,
    });
  }
  return data;
}

export async function chat(model: string, messages: ChatMsg[], maxTokens = 500): Promise<string> {
  const data = (await call("/chat/completions", { model, messages, max_tokens: maxTokens })) as {
    choices?: { message?: { content?: string } }[];
  };
  return data.choices?.[0]?.message?.content?.trim() ?? "";
}

export async function image(prompt: string): Promise<string> {
  const body: Record<string, unknown> = { prompt, n: 1, size: "1024x1024" };
  if (MODELS.image) body.model = MODELS.image;
  const data = (await call("/images/generations", body)) as { data?: { b64_json?: string; url?: string }[] };
  const first = data.data?.[0];
  if (first?.b64_json) return `data:image/png;base64,${first.b64_json}`;
  if (first?.url) return first.url;
  throw new PublikError(502, "The picture maker sent back no picture.");
}

/** Turns any error into a JSON response the client understands. */
export function errorResponse(e: unknown) {
  if (e instanceof PublikError) {
    if (e.status === 402)
      return Response.json(
        { error: "plan", message: e.message, planUrl: e.extra.plan_embed_url || e.extra.embed_url || e.extra.top_up_url },
        { status: 402 },
      );
    return Response.json({ error: "upstream", message: e.message }, { status: e.status >= 500 ? 502 : e.status });
  }
  return Response.json({ error: "upstream", message: "publik is not reachable. Check your connection." }, { status: 502 });
}

/** Tiny in-memory rate limit per IP. Swap for Redis before real traffic. */
const hits = new Map<string, number[]>();
export function rateLimited(req: Request, perMinute = 20): boolean {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > perMinute;
}

/** One tool-calling turn (OpenAI-style tools). The browser runs the tools and calls again. */
export type AgentMsg =
  | { role: "system" | "user"; content: string }
  | { role: "assistant"; content: string | null; tool_calls?: ToolCall[] }
  | { role: "tool"; tool_call_id: string; content: string };
export type ToolCall = { id: string; type: "function"; function: { name: string; arguments: string } };
export type ToolDef = { type: "function"; function: { name: string; description: string; parameters: Record<string, unknown> } };

export async function agentTurn(model: string, messages: AgentMsg[], tools: ToolDef[], maxTokens = 1200) {
  const data = (await call("/chat/completions", { model, messages, tools: tools.length ? tools : undefined, max_tokens: maxTokens })) as {
    choices?: { message?: { content?: string | null; tool_calls?: ToolCall[] } }[];
  };
  const m = data.choices?.[0]?.message ?? {};
  return { content: m.content ?? null, tool_calls: m.tool_calls ?? [] };
}
