export const LABS = [
  { id: "studio", name: "Game Studio", tag: "Make games", what: "A real in-browser IDE: code editor, live game preview, console, sliders and a coding agent that writes, runs and fixes your game. Games can even use AI." },
  { id: "office", name: "Office Sim", tag: "AI at work", what: "Acme Co., a pretend company with an inbox, a calendar and docs. Ask the assistant to sort email, book meetings, summarise and draft replies, and watch every tool it uses." },
  { id: "mcp", name: "MCP Lab", tag: "Connectors", what: "Connect pretend Calendar, Drive, Chat and Files servers to an assistant. See the protocol messages, and approve or deny risky actions." },
  { id: "code", name: "Code Lab", tag: "Coding agents", what: "A tiny web page with a live preview and a coding agent. Ask for a change, read the diff, then accept or reject it." },
  { id: "agent", name: "Agent Builder", tag: "Agents", what: "Give an agent a goal, choose its tools and rules, and replay how it plans, acts and gets stuck, step by step." },
] as const;
export type LabId = (typeof LABS)[number]["id"];
