import { NextResponse, type NextRequest } from "next/server";
import { ensureUser } from "@/lib/server/publik.server";
import { gateEnabled, withPublik } from "@/lib/server/publik-session";

/** The sign-in state for /signin: claimed, or sign_in with publik's embed URL (not a secret), or unreachable. */
export async function GET(req: NextRequest) {
  if (!gateEnabled()) return NextResponse.json({ state: "claimed" });
  const { result, apply } = await withPublik(req.cookies, (id) => ensureUser(id));
  const body =
    result.state === "sign_in" ? { state: result.state, embedUrl: result.embedUrl, claimUrl: result.claimUrl }
    : result.state === "unreachable" ? { state: result.state, message: result.message }
    : { state: result.state };
  const res = NextResponse.json(body, { headers: { "cache-control": "no-store" } });
  apply(res.cookies);
  return res;
}
