/**
 * Turns a Game Studio project (a few text files) into one HTML document for the sandboxed preview iframe.
 * Linked CSS and JS files are inlined; each script keeps its own name and line numbers through sourceURL,
 * so console errors point at "game.js line 42". A small bootstrap script reports console output and errors
 * to the studio and provides `sparkpath.ai()`, which asks the studio page to call the AI.
 */
import type { Files } from "./templates";

const BOOT_STUDIO = `(function () {
  var send = function (m) { m.__studio = 1; parent.postMessage(m, "*"); };
  var fmt = function (v) {
    if (typeof v === "string") return v;
    if (v instanceof Error) return v.name + ": " + v.message;
    try { return JSON.stringify(v); } catch (e) { return String(v); }
  };
  ["log", "info", "warn", "error"].forEach(function (k) {
    var orig = console[k];
    console[k] = function () {
      var a = Array.prototype.slice.call(arguments);
      try { send({ type: "console", level: k, text: a.map(fmt).join(" ").slice(0, 2000) }); } catch (e) {}
      orig.apply(console, a);
    };
  });
  var offsets = __OFFSETS__;
  addEventListener("error", function (e) {
    var file = e.filename ? String(e.filename).split("/").pop() : "";
    var line = e.lineno ? e.lineno - (offsets[file] || 0) : 0;
    var where = file ? " (" + file + (line > 0 ? " line " + line : "") + ")" : "";
    send({ type: "console", level: "error", text: (e.message || "Error") + where });
  });
  addEventListener("unhandledrejection", function (e) {
    var r = e.reason;
    send({ type: "console", level: "error", text: "Uncaught (in promise) " + (r && r.message ? r.message : String(r)) });
  });
  // The preview is sandboxed, so real localStorage is blocked. This stand-in keeps the game's saves in the studio.
  var saved = __SAVED__;
  var shim = {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(saved, k) ? saved[k] : null; },
    setItem: function (k, v) { saved[String(k)] = String(v); send({ type: "save", data: saved }); },
    removeItem: function (k) { delete saved[k]; send({ type: "save", data: saved }); },
    clear: function () { saved = {}; send({ type: "save", data: saved }); },
    key: function (i) { return Object.keys(saved)[i] || null; },
  };
  Object.defineProperty(shim, "length", { get: function () { return Object.keys(saved).length; } });
  try { Object.defineProperty(window, "localStorage", { value: shim, configurable: true }); } catch (e) {}
  var n = 0, waiting = {};
  addEventListener("message", function (e) {
    var d = e.data;
    if (!d || !d.__studio || d.type !== "ai-result" || !waiting[d.id]) return;
    var w = waiting[d.id]; delete waiting[d.id];
    if (d.error) w.reject(new Error(d.error)); else w.resolve(d.text);
  });
  window.sparkpath = {
    ai: function (prompt, opts) {
      opts = opts || {};
      return new Promise(function (resolve, reject) {
        var id = ++n;
        waiting[id] = { resolve: resolve, reject: reject };
        send({ type: "ai", id: id, prompt: String(prompt), system: opts.system ? String(opts.system) : "", json: !!opts.json });
      });
    },
  };
  addEventListener("keydown", function (e) {
    var t = e.target, tag = t && t.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable)) return;
    if ([" ","ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].indexOf(e.key) >= 0) e.preventDefault();
  }, { passive: false });
  send({ type: "ready" });
})();`;

const BOOT_EXPORT = `window.sparkpath = { ai: function () { return Promise.reject(new Error("In-game AI only works inside Sparkpath Game Studio.")); } };`;

const scriptSafe = (s: string) => s.replace(/<\/script/gi, "<\\/script");
const styleSafe = (s: string) => s.replace(/<\/style/gi, "<\\/style");
const clean = (name: string) => name.replace(/^\.?\//, "");

export function bundle(files: Files, mode: "studio" | "export" = "studio", saved: Record<string, string> = {}): string {
  let html = files["index.html"] ?? "<!doctype html><html><head></head><body></body></html>";
  html = html.replace(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/gi, (tag, href: string) => {
    const f = clean(href);
    return /stylesheet/i.test(tag) && files[f] !== undefined ? `<style>/* ${f} */\n${styleSafe(files[f])}</style>` : tag;
  });
  html = html.replace(/<script\b([^>]*)\bsrc=["']([^"']+)["']([^>]*)>\s*<\/script>/gi, (tag, a: string, src: string, b: string) => {
    const f = clean(src);
    if (files[f] === undefined) return tag;
    const attrs = `${a} ${b}`.replace(/\s+/g, " ").trim();
    return `<script${attrs ? " " + attrs : ""}>${scriptSafe(files[f])}\n//# sourceURL=${f}</script>`;
  });
  const boot = `<script>${mode === "studio" ? BOOT_STUDIO.replace("__SAVED__", () => scriptSafe(JSON.stringify(saved))) : BOOT_EXPORT}</script>`;
  const out = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (h) => `${h}${boot}`) : boot + html;
  // Browsers number lines of an inline script from the top of the page, so tell the bootstrap where each file starts.
  const offsets: Record<string, number> = {};
  for (const m of out.matchAll(/<script\b[^>]*>/gi)) {
    const end = out.indexOf("</script>", m.index);
    const tail = /\/\/# sourceURL=([^\n<]+)\s*$/.exec(out.slice(m.index, end));
    if (tail) offsets[tail[1].trim()] = out.slice(0, m.index).split("\n").length - 1;
  }
  return out.replace("__OFFSETS__", () => JSON.stringify(offsets));
}

/* ---------- Tweak knobs: `const NAME = 4; // @tweak 1..10` and `const C = "#ff0066"; // @tweak color` ---------- */

export type Tweak =
  | { file: string; line: number; name: string; kind: "number"; value: number; min: number; max: number; step: number }
  | { file: string; line: number; name: string; kind: "color"; value: string };

const NUM = /^(\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*)(-?\d+(?:\.\d+)?)(\s*;?\s*\/\/\s*@tweak\s+(-?\d+(?:\.\d+)?)\s*\.\.\s*(-?\d+(?:\.\d+)?).*)$/;
const COL = /^(\s*(?:const|let|var)\s+([A-Za-z_$][\w$]*)\s*=\s*)(["'])(#[0-9a-fA-F]{3,8})\3(\s*;?\s*\/\/\s*@tweak\s+colou?r.*)$/;

export function findTweaks(files: Files): Tweak[] {
  const out: Tweak[] = [];
  for (const [file, text] of Object.entries(files)) {
    if (!file.endsWith(".js")) continue;
    text.split("\n").forEach((ln, line) => {
      const n = NUM.exec(ln);
      if (n) {
        const min = Number(n[5]), max = Number(n[6]);
        const decimals = [n[3], n[5], n[6]].some((x) => x.includes("."));
        out.push({ file, line, name: n[2], kind: "number", value: Number(n[3]), min: Math.min(min, max), max: Math.max(min, max), step: decimals ? (Math.abs(max - min) <= 2 ? 0.05 : 0.1) : 1 });
        return;
      }
      const c = COL.exec(ln);
      if (c) out.push({ file, line, name: c[2], kind: "color", value: c[4] });
    });
  }
  return out;
}

/** The file's new text with one tweak set to `value`. */
export function applyTweak(text: string, t: Tweak, value: number | string): string {
  const lines = text.split("\n");
  const ln = lines[t.line] ?? "";
  if (t.kind === "number") {
    const m = NUM.exec(ln);
    if (m) lines[t.line] = `${m[1]}${Number(Number(value).toFixed(3))}${m[4]}`;
  } else {
    const m = COL.exec(ln);
    if (m) lines[t.line] = `${m[1]}${m[3]}${value}${m[3]}${m[5]}`;
  }
  return lines.join("\n");
}
