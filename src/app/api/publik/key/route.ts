import { NextResponse, type NextRequest } from "next/server";
import { KEY_COOKIE, KEY_SHAPE, setOwnKey } from "@/lib/server/publik-session";
import { rateLimited } from "@/lib/server/publik";

const BASE = process.env.PUBLIK_API_BASE_URL || "https://publikhq.com/api/v1";
const headers = { "cache-control": "no-store" };

/** Use your own publik API key: checks it with publik, then keeps it in a sealed httpOnly cookie. Never echoes it. */
export async function POST(req: NextRequest) {
  if (rateLimited(req, 10)) return NextResponse.json({ error: "Too many tries. Wait a minute." }, { status: 429, headers });
  const body = (await req.json().catch(() => null)) as { key?: unknown } | null;
  const key = typeof body?.key === "string" ? body.key.trim() : "";
  if (!KEY_SHAPE.test(key)) return NextResponse.json({ error: "That doesn't look like a publik API key. It starts with pk_." }, { status: 400, headers });
  const check = await fetch(`${BASE}/wallet`, { headers: { authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(10_000) }).catch(() => null);
  if (!check) return NextResponse.json({ error: "publik is not reachable. Try again in a moment." }, { status: 502, headers });
  if (check.status === 401 || check.status === 403) return NextResponse.json({ error: "publik didn't accept that key. Check it and try again." }, { status: 400, headers });
  const res = NextResponse.json({ ok: true }, { headers });
  setOwnKey(res.cookies, key);
  return res;
}

/** Forget the pasted key on this browser. */
export async function DELETE() {
  const res = NextResponse.json({ ok: true }, { headers });
  res.cookies.delete(KEY_COOKIE);
  return res;
}
