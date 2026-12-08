"use client";

import { useSyncExternalStore } from "react";
import { reloaders } from "./local";

/**
 * Keeps a signed-in person's progress, parent settings, class and lesson drafts on their publik account
 * (via /api/sync), so they follow the person to any device. Each save is a paid upload on publik
 * (about 1.3 cents), so saves are rare: 45 s after the last change, at most once every 10 minutes,
 * plus one when the tab is hidden if there's something new.
 */
const PROGRESS = "sparkpath:v1";
const SYNCED = [PROGRESS, "sparkpath:parents", "sparkpath:class", "sparkpath:drafts", "sparkpath:seats"] as const;
const META = "sparkpath:sync";
const QUIET_MS = 45_000;
const MIN_GAP_MS = 10 * 60_000;
const HIDE_GAP_MS = 2 * 60_000;

type Data = Partial<Record<(typeof SYNCED)[number], unknown>>;
type Snapshot = { v: 1; savedAt: number; data: Data };
type Meta = { lastPush: number; dirty: string[] };

export type SyncState =
  | { phase: "off" }
  | { phase: "syncing" }
  | { phase: "synced"; at: number }
  | { phase: "waiting"; at: number | null }
  | { phase: "paused"; message: string };

let state: SyncState = { phase: "off" };
const subs = new Set<() => void>();
const set = (s: SyncState) => {
  state = s;
  subs.forEach((f) => f());
};
export const useSync = () =>
  useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => state,
    () => state,
  );

const readJSON = <T,>(k: string): T | null => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : null;
  } catch {
    return null;
  }
};
const writeJSON = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};
const meta = (): Meta => ({ lastPush: 0, dirty: [], ...readJSON<Meta>(META) });
const saveMeta = (m: Meta) => writeJSON(META, m);

function localData(): Data {
  const d: Data = {};
  for (const k of SYNCED) {
    const v = readJSON(k);
    if (v != null) d[k] = v;
  }
  return d;
}

type Sc = { first: number; total: number };
type Prog = { xp: number; streak: { count: number; last: string }; done: Record<string, string>; badges: string[]; profile: unknown; started?: Record<string, string>; scores?: Record<string, Sc> };
const rate = (s: Sc) => (s.total ? s.first / s.total : 1);
function mergeProgress(a: Partial<Prog> | undefined, b: Partial<Prog> | undefined): Prog | undefined {
  if (!a) return b as Prog | undefined;
  if (!b) return a as Prog;
  const done = { ...(b.done ?? {}) };
  for (const [id, day] of Object.entries(a.done ?? {})) if (!done[id] || day < done[id]) done[id] = day;
  const sa = a.streak ?? { count: 0, last: "" };
  const sb = b.streak ?? { count: 0, last: "" };
  return {
    xp: Math.max(a.xp ?? 0, b.xp ?? 0),
    streak: sa.last === sb.last ? (sa.count >= sb.count ? sa : sb) : sa.last > sb.last ? sa : sb,
    done,
    badges: [...new Set([...(b.badges ?? []), ...(a.badges ?? [])])],
    profile: a.profile ?? b.profile ?? null,
    started: earliest(a.started, b.started),
    scores: best(a.scores, b.scores),
  };
}
function earliest(a: Record<string, string> = {}, b: Record<string, string> = {}) {
  const out = { ...b };
  for (const [k, v] of Object.entries(a)) if (!out[k] || v < out[k]) out[k] = v;
  return out;
}
function best(a: Record<string, Sc> = {}, b: Record<string, Sc> = {}) {
  const out = { ...b };
  for (const [k, v] of Object.entries(a)) if (!out[k] || rate(v) > rate(out[k])) out[k] = v;
  return out;
}
function mergeDrafts(a: { list?: unknown[] } | undefined, b: { list?: unknown[] } | undefined) {
  if (!a || !b) return a ?? b;
  const seen = new Set<string>();
  const list = [...(a.list ?? []), ...(b.list ?? [])].filter((x) => {
    const k = JSON.stringify(x);
    return seen.has(k) ? false : (seen.add(k), true);
  });
  return { ...b, ...a, list };
}
/** Local changes not yet saved win; otherwise the account's copy wins. Progress is always combined. */
export function merge(local: Data, remote: Data, dirty: string[]): Data {
  const out: Data = { ...remote };
  for (const k of SYNCED) {
    if (k === PROGRESS) out[k] = mergeProgress(local[k] as Partial<Prog>, remote[k] as Partial<Prog>);
    else if (k === "sparkpath:drafts") out[k] = mergeDrafts(local[k] as { list?: unknown[] }, remote[k] as { list?: unknown[] });
    else if (local[k] !== undefined && (dirty.includes(k) || remote[k] === undefined)) out[k] = local[k];
  }
  return out;
}

let timer: ReturnType<typeof setTimeout> | null = null;
let active = false;
let pushing: Promise<boolean> | null = null;

function schedule() {
  if (timer) clearTimeout(timer);
  timer = null;
  const m = meta();
  if (!active || !m.dirty.length) return;
  const wait = Math.max(QUIET_MS, m.lastPush + MIN_GAP_MS - Date.now());
  set({ phase: "waiting", at: m.lastPush || null });
  timer = setTimeout(() => void push(), wait);
}

async function push(keepalive = false): Promise<boolean> {
  if (pushing) return pushing;
  pushing = (async () => {
    const m = meta();
    if (!m.dirty.length) return true;
    if (!active) return false;
    set({ phase: "syncing" });
    const snap: Snapshot = { v: 1, savedAt: Date.now(), data: localData() };
    const res = await fetch("/api/sync", { method: "PUT", credentials: "same-origin", keepalive, body: JSON.stringify(snap) }).catch(() => null);
    const body = (await res?.json().catch(() => null)) as { message?: string; error?: string } | null;
    if (res?.ok) {
      saveMeta({ lastPush: Date.now(), dirty: [] });
      set({ phase: "synced", at: Date.now() });
      return true;
    }
    if (res?.status === 401) {
      active = false;
      set({ phase: "off" });
      return false;
    }
    // Try again later; a 402 means the publik account has no credit for storage.
    saveMeta({ ...m, lastPush: Date.now() });
    set({ phase: "paused", message: res?.status === 402 ? "Saving paused: your publik account is out of credit." : (body?.message ?? "Couldn't reach publik. Will try again.") });
    schedule();
    return false;
  })();
  try {
    return await pushing;
  } finally {
    pushing = null;
  }
}

function onChange(e: Event) {
  const key = (e as CustomEvent<string>).detail;
  if (!(SYNCED as readonly string[]).includes(key)) return;
  const m = meta();
  if (!m.dirty.includes(key)) saveMeta({ ...m, dirty: [...m.dirty, key] });
  schedule();
}
function onHide() {
  const m = meta();
  if (document.visibilityState === "hidden" && active && m.dirty.length && Date.now() - m.lastPush > HIDE_GAP_MS) void push(true);
}

/** Start syncing for a signed-in person: pull the account's copy, combine it with this device, save if needed. */
export async function startSync() {
  if (active) return;
  active = true;
  window.addEventListener("sp:changed", onChange);
  document.addEventListener("visibilitychange", onHide);
  set({ phase: "syncing" });
  const res = await fetch("/api/sync", { credentials: "same-origin", cache: "no-store" }).catch(() => null);
  if (!active) return;
  if (!res?.ok) {
    if (res?.status === 401) return stopSync();
    const b = (await res?.json().catch(() => null)) as { message?: string } | null;
    set({ phase: "paused", message: res?.status === 402 ? "Saving paused: your publik account is out of credit." : (b?.message ?? "Couldn't reach publik. Your progress is safe on this device.") });
    return;
  }
  const { snapshot } = ((await res.json().catch(() => null)) ?? {}) as { snapshot?: Snapshot | null };
  const local = localData();
  const m = meta();
  if (snapshot?.data) {
    const merged = merge(local, snapshot.data, m.dirty);
    for (const k of SYNCED) {
      if (merged[k] === undefined) continue;
      if (JSON.stringify(merged[k]) !== JSON.stringify(local[k])) {
        writeJSON(k, merged[k]);
        reloaders.get(k)?.();
      }
    }
    const differs = SYNCED.filter((k) => JSON.stringify(merged[k]) !== JSON.stringify(snapshot.data[k]));
    saveMeta({ lastPush: Math.max(m.lastPush, 0), dirty: differs });
  } else {
    saveMeta({ ...m, dirty: SYNCED.filter((k) => local[k] !== undefined) });
  }
  if (meta().dirty.length) schedule();
  else set({ phase: "synced", at: snapshot?.savedAt ?? Date.now() });
}

export function stopSync() {
  active = false;
  if (timer) clearTimeout(timer);
  timer = null;
  window.removeEventListener("sp:changed", onChange);
  document.removeEventListener("visibilitychange", onHide);
  set({ phase: "off" });
}

/** Save now (the menu's Sync now, and before signing out). */
export const syncNow = () => push();

/** After sign-out: clear this device's copy if it's safely saved on the account, so the next person starts fresh. */
export function forgetDevice(saved: boolean) {
  stopSync();
  if (!saved) return;
  for (const k of [...SYNCED, META]) {
    try {
      localStorage.removeItem(k);
    } catch {}
    reloaders.get(k)?.();
  }
}
