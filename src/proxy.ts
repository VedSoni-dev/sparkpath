import { NextResponse, type NextRequest } from "next/server";
import { ensureUser, gatePage, trackActive } from "@/lib/server/publik.server";
import { gateEnabled, withPublik } from "@/lib/server/publik-session";

/**
 * Sign in with publik: runs before every page. A person who has not signed in with publik gets the
 * gate page (Sign in with publik, or "publik is not reachable" with Retry) and no other way past it.
 */
export async function proxy(req: NextRequest) {
  if (!gateEnabled()) {
    if (process.env.NODE_ENV === "production") return new NextResponse("Sign in with publik is not configured on this server.", { status: 503 });
    return NextResponse.next(); // local development without publik credentials
  }
  const { result: state, apply } = await withPublik(req.cookies, async (userId) => {
    const s = await ensureUser(userId);
    if (s.state === "claimed") await trackActive(userId);
    return s;
  });
  if (state.state === "claimed") {
    const res = NextResponse.next();
    apply(res.cookies);
    return res;
  }
  const res = new NextResponse(gatePage(state, "/api/publik/status", req.nextUrl.pathname + req.nextUrl.search), {
    status: 200,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" },
  });
  apply(res.cookies);
  return res;
}

export const config = {
  // Every page; not the APIs (they check the person's key themselves), Next.js assets or public files.
  matcher: ["/((?!api/|_next/|favicon.ico|.*\\.[a-zA-Z0-9]+$).*)"],
};
