import { NextResponse, type NextRequest } from "next/server";
import { ensureUser, trackActive } from "@/lib/server/publik.server";
import { gateEnabled, ownKey, signedIn, withPublik } from "@/lib/server/publik-session";

/**
 * Sign in with publik. Anyone can look around (home, catalog, course pages, labs list).
 * Using Sparkpath (lessons, labs, progress, teacher and parent tools) needs a publik account:
 * those pages send a signed-out person to /signin, which shows publik's sign-in over the page.
 * Signed-in people are counted (app_opened, then active_session) on every page.
 */
const MEMBERS_ONLY = /^\/(play|create|teach|me|parents|join)(\/|$)|^\/labs\/[^/]+/;

/**
 * Shared key: while the server has its own PUBLIK_API_KEY, that key powers every AI call, so lessons,
 * labs and Game Studio open without signing in (meant for a limited time; remove the variable to end it).
 * Signing in still syncs progress and is needed for classes. The AI routes keep their per-IP rate limit.
 */
const SHARED_KEY = !!process.env.PUBLIK_API_KEY;

export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  // Someone who pasted their own publik API key on /signin is let in too; their key pays for their AI.
  const gated = MEMBERS_ONLY.test(path) && !SHARED_KEY && !ownKey(req.cookies);
  if (!gateEnabled()) {
    if (gated && process.env.NODE_ENV === "production") return new NextResponse("Sign in with publik is not configured on this server.", { status: 503 });
    return NextResponse.next(); // local development without publik credentials
  }
  // A signed-out visitor browsing a public page costs no publik call.
  if (!gated && !signedIn(req.cookies)) return NextResponse.next();

  const { result: state, apply } = await withPublik(req.cookies, async (userId) => {
    const s = await ensureUser(userId);
    if (s.state === "claimed") await trackActive(userId);
    return s;
  });
  let res: NextResponse;
  if (state.state === "claimed" || !gated) res = NextResponse.next();
  else {
    const to = new URL("/signin", req.url);
    to.searchParams.set("next", path + req.nextUrl.search);
    res = NextResponse.redirect(to);
    res.headers.set("cache-control", "no-store");
  }
  apply(res.cookies);
  return res;
}

export const config = {
  // Every page; not the APIs (they check the person's key themselves), Next.js assets or public files.
  matcher: ["/((?!api/|_next/|favicon.ico|.*\\.[a-zA-Z0-9]+$).*)"],
};
