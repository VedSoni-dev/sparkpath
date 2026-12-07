import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/** Public pages are open to search. Members-only pages (they redirect to sign-in) and the APIs are not. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/play/", "/me", "/teach", "/join", "/parents", "/create", "/signin", "/labs/"] },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
