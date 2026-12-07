"use client";

import { readProgress } from "./progress";
import { seatStore, type Seat } from "./store";

export type Roster = { name: string; assigned: string[]; members: { id: string; name: string; done: string[]; xp: number; joined: string; updated: string }[] };

/** Calls the live-class API. Throws an Error carrying the server's message. */
export async function classApi<T>(action: string, body: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch("/api/class", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action, ...body }) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error ?? "Something went wrong."), { status: res.status, data });
  return data as T;
}

export async function classInfo(code: string): Promise<{ code: string; name: string; assigned: string[] }> {
  const res = await fetch(`/api/class?code=${encodeURIComponent(code)}`, { cache: "no-store" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error ?? "Couldn't find that class.");
  return data;
}

const sent = new Map<string, string>();

async function reportSeat(seat: Seat, force: boolean) {
  const p = readProgress();
  const prefixes = seat.assigned.map((c) => `${c}/`);
  const done = Object.keys(p.done).filter((id) => prefixes.some((pre) => id.startsWith(pre))).sort();
  const sig = `${done.join(",")}|${p.xp}|${seat.assigned.join(",")}`;
  if (!force && sent.get(seat.code) === sig) return;
  try {
    const r = await classApi<{ className: string; assigned: string[] }>("report", { code: seat.code, memberId: seat.memberId, memberKey: seat.memberKey, done, xp: p.xp });
    sent.set(seat.code, sig);
    // The teacher may have renamed the class or changed its courses.
    if (r.className !== seat.className || r.assigned.join() !== seat.assigned.join())
      seatStore.set((v) => ({ seats: v.seats.map((s) => (s.code === seat.code ? { ...s, className: r.className, assigned: r.assigned } : s)) }));
  } catch (e) {
    const status = (e as { status?: number }).status;
    if (status === 404) seatStore.set((v) => ({ seats: v.seats.filter((s) => s.code !== seat.code) }));
  }
}

/** Sends this learner's progress in each joined class's courses to that class. Unchanged progress isn't re-sent. */
export async function reportClasses(force = false) {
  for (const seat of seatStore.read().seats) await reportSeat(seat, force);
}

export async function leaveClass(seat: Seat) {
  await classApi("leave", { code: seat.code, memberId: seat.memberId, memberKey: seat.memberKey }).catch(() => {});
  seatStore.set((v) => ({ seats: v.seats.filter((s) => s.code !== seat.code) }));
}
