import { NextResponse, type NextRequest } from "next/server";
import { ensureUser } from "@/lib/server/publik.server";
import { gateEnabled, withPublik } from "@/lib/server/publik-session";

export async function GET(req: NextRequest) {
  if (!gateEnabled()) return NextResponse.json({ state: "claimed" });
  const { result, apply } = await withPublik(req.cookies, (id) => ensureUser(id));
  const res = NextResponse.json({ state: result.state }, { headers: { "cache-control": "no-store" } });
  apply(res.cookies);
  return res;
}
