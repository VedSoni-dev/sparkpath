import { NextResponse } from "next/server";
import { signOut } from "@/lib/server/publik-session";

export async function POST() {
  const res = NextResponse.json({ ok: true }, { headers: { "cache-control": "no-store" } });
  signOut(res.cookies);
  return res;
}
