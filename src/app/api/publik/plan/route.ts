import { NextResponse, type NextRequest } from "next/server";
import { planFor } from "@/lib/server/publik.server";
import { gateEnabled, withPublik } from "@/lib/server/publik-session";

/** Get a plan: a fresh plans page for this person (its ticket lasts 30 minutes, so it is never stored). */
export async function GET(req: NextRequest) {
  if (!gateEnabled()) return NextResponse.json({ insideUrl: null, url: null });
  const { result, apply } = await withPublik(req.cookies, (id) => planFor(id));
  const res = NextResponse.json(result, { headers: { "cache-control": "no-store" } });
  apply(res.cookies);
  return res;
}
