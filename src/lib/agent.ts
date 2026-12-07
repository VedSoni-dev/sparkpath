"use client";

/**
 * Browser-side agent loop shared by every lab. Tools run here, on pretend data.
 * Live mode: /api/agent relays each turn to publik with the tool list.
 * Demo mode (no key, or {demo:true}): a scripted planner calls the same tools,
 * so learners see the same tool calls, approvals and results either way.
 */

export type ToolSpec = {
  name: string;
  description: string;
  parameters: Record<string, unknown>;
  run: (args: Record<string, unknown>) => unknown | Promise<unknown>;
  /** Writes that should wait for the learner's OK. */
  needsApproval?: boolean;
  /** Shown in the timeline, e.g. "Calendar" for MCP servers. */
  server?: string;
};

export type AgentEvent =
  | { kind: "user"; text: string }
  | { kind: "assistant"; text: string }
  | { kind: "call"; name: string; args: Record<string, unknown>; server?: string }
  | { kind: "result"; name: string; result: unknown }
  | { kind: "denied"; name: string }
  | { kind: "error"; text: string; planUrl?: string };

type ToolCallT = { id: string; type: "function"; function: { name: string; arguments: string } };

type Msg =
  | { role: "user"; content: string }
  | { role: "assistant"; content: string | null; tool_calls?: ToolCallT[] }
  | { role: "tool"; tool_call_id: string; content: string };

/** A scripted planner: gets the learner's words and a `call` helper, returns the final reply. */
export type DemoPlanner = (text: string, call: (name: string, args?: Record<string, unknown>) => Promise<unknown>) => Promise<string>;

export type Approver = (name: string, args: Record<string, unknown>) => Promise<boolean>;

export const params = (props: Record<string, { type: string; description?: string; items?: unknown; enum?: string[] }>, required: string[] = Object.keys(props)) => ({
  type: "object",
  properties: props,
  required,
});

export class Agent {
  private history: Msg[] = [];
  constructor(
    private opts: {
      system: () => string;
      tools: () => ToolSpec[];
      demo: DemoPlanner;
      onEvent: (e: AgentEvent) => void;
      approve: Approver;
      kids?: boolean;
      /** Relay route; Game Studio uses /api/studio. */
      endpoint?: string;
      maxTurns?: number;
      /** Max characters of one tool result sent back to the model. */
      resultLimit?: number;
      /** Pause before each tool runs, so learners can follow along. */
      stepDelay?: number;
    },
  ) {}

  private stopped = false;

  reset() {
    this.history = [];
  }

  /** Ends the current run after the step in progress. */
  stop() {
    this.stopped = true;
  }

  private async exec(name: string, args: Record<string, unknown>): Promise<{ ok: boolean; result: unknown }> {
    const tool = this.opts.tools().find((t) => t.name === name);
    this.opts.onEvent({ kind: "call", name, args, server: tool?.server });
    if (!tool) {
      const result = { error: `No tool called ${name} is connected.` };
      this.opts.onEvent({ kind: "result", name, result });
      return { ok: false, result };
    }
    if (tool.needsApproval && !(await this.opts.approve(name, args))) {
      this.opts.onEvent({ kind: "denied", name });
      return { ok: false, result: { error: "The user denied this action." } };
    }
    await wait(this.opts.stepDelay ?? 350);
    try {
      const result = await tool.run(args);
      this.opts.onEvent({ kind: "result", name, result });
      return { ok: true, result };
    } catch (e) {
      const result = { error: e instanceof Error ? e.message : String(e) };
      this.opts.onEvent({ kind: "result", name, result });
      return { ok: false, result };
    }
  }

  async send(text: string): Promise<void> {
    this.stopped = false;
    this.opts.onEvent({ kind: "user", text });
    this.history.push({ role: "user", content: text });
    const tools = this.opts.tools();
    const defs = tools.map((t) => ({ type: "function" as const, function: { name: t.name, description: t.description, parameters: t.parameters } }));

    for (let turn = 0; turn < (this.opts.maxTurns ?? 8); turn++) {
      if (this.stopped) {
        this.history.push({ role: "user", content: "(The learner pressed Stop. Wait for their next message.)" });
        this.opts.onEvent({ kind: "assistant", text: "Stopped. Tell me what to do next." });
        return;
      }
      let data: { demo?: boolean; content?: string | null; tool_calls?: ToolCallT[]; error?: string; message?: string; planUrl?: string };
      try {
        const res = await fetch(this.opts.endpoint ?? "/api/agent", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ system: this.opts.system(), messages: this.history, tools: defs, kids: this.opts.kids }),
        });
        data = await res.json();
      } catch {
        data = { demo: true };
      }
      if (data.demo) {
        const reply = await this.opts.demo(text, async (name, args = {}) => (await this.exec(name, args)).result);
        this.history.push({ role: "assistant", content: reply });
        this.opts.onEvent({ kind: "assistant", text: reply });
        return;
      }
      if (data.error) {
        this.history.pop();
        this.opts.onEvent({ kind: "error", text: data.message || "Something went wrong.", planUrl: data.error === "plan" ? (data.planUrl ?? "") : undefined });
        return;
      }
      const calls = data.tool_calls ?? [];
      this.history.push({ role: "assistant", content: data.content ?? null, tool_calls: calls.length ? calls : undefined });
      if (!calls.length) {
        this.opts.onEvent({ kind: "assistant", text: data.content || "Done." });
        return;
      }
      if (data.content) this.opts.onEvent({ kind: "assistant", text: data.content });
      for (const c of calls) {
        let args: Record<string, unknown> = {};
        try {
          args = JSON.parse(c.function.arguments || "{}");
        } catch {}
        const { result } = await this.exec(c.function.name, args);
        this.history.push({ role: "tool", tool_call_id: c.id, content: JSON.stringify(result).slice(0, this.opts.resultLimit ?? 12000) });
      }
    }
    this.opts.onEvent({ kind: "assistant", text: "I stopped after several steps. Try a more specific request." });
  }
}

export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Line diff (LCS) for the Code Lab's review panel. */
export function lineDiff(a: string, b: string): { t: " " | "+" | "-"; s: string }[] {
  const x = a.split("\n"), y = b.split("\n");
  const n = x.length, m = y.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = x[i] === y[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: { t: " " | "+" | "-"; s: string }[] = [];
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (x[i] === y[j]) { out.push({ t: " ", s: x[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) out.push({ t: "-", s: x[i++] });
    else out.push({ t: "+", s: y[j++] });
  }
  while (i < n) out.push({ t: "-", s: x[i++] });
  while (j < m) out.push({ t: "+", s: y[j++] });
  return out;
}
