# Launch checklist

Sparkpath measured against the [Front-End Checklist](https://github.com/thedaviddias/Front-End-Checklist) (Critical and High items), December 2026. Many items are handled by Next.js itself (UTF-8, doctype, viewport, minified and split bundles, compression, HTTP/2, CDN, font loading via `next/font`).

## Done

| Area | Item | Where |
|---|---|---|
| Brand | Favicon (16/32/48 ICO), SVG icon, Apple touch icon, PWA icons incl. maskable | `scripts/make-icons.mjs` builds them all from one SVG |
| Brand | Web app manifest, theme colour | `src/app/manifest.ts`, `src/app/layout.tsx` |
| SEO | Share card (Open Graph + X) on every page | `src/app/opengraph-image.png`, `OG_IMAGE` in `src/lib/site.ts` |
| SEO | Unique title and description per public page; canonical URLs | page `metadata` exports |
| SEO | robots.txt (members-only pages and APIs disallowed) | `src/app/robots.ts` |
| SEO | XML sitemap: home, catalog, studio, labs, all 108 course pages | `src/app/sitemap.ts` |
| SEO | Structured data: Organization + WebSite (home), Course (each course) | `src/components/JsonLd.tsx` |
| HTML | Custom 404, error page that shows no stack trace, global error page | `src/app/not-found.tsx`, `error.tsx`, `global-error.tsx` |
| HTML | `lang="en"`, semantic landmarks, breadcrumb nav on course pages | layout, course page |
| Accessibility | Skip link, visible focus rings, reduced-motion support, 44px touch targets, ARIA live chat log | `globals.css`, `layout.tsx` |
| Security | HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, CSP (frame-ancestors, base-uri, object-src), no `X-Powered-By` | `next.config.ts` |
| Security | Session cookies httpOnly, Secure, SameSite=Lax; secrets server-only | `src/lib/server/publik-session.ts` |
| Security | `npm audit --omit=dev`: 0 vulnerabilities (zod pinned via `overrides`) | `package.json` |
| Privacy | Privacy policy and terms, linked in the footer; no trackers, so no cookie banner | `/privacy`, `/terms` |
| Company | About page, copyright line, contact route | `/about`, footer |
| Content | Checks: `validate-content`, `check-extras`, `check-deep`, `check-quizzes`, `check-copy` | `scripts/` |

## Not applicable

- Subresource Integrity: no third-party scripts from CDNs except publik's sign-in embed, which publik versions.
- Video captions and posters: the site has no video.
- Google Consent Mode: no Google tags.

## Still to do (needs the owner)

- [ ] Add a support email and the operating person or company to `/privacy`, `/terms` and `/about` (contact is GitHub issues for now), and have a lawyer read both pages, especially the children's section (COPPA in the US, GDPR-K in the EU).
- [ ] Custom domain: set `NEXT_PUBLIC_SITE_URL` in Vercel when it moves off `sparkpath-flax.vercel.app`.
- [ ] Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- [ ] Error monitoring in production (Vercel Observability or Sentry).
- [ ] A full content security policy with script nonces, once publik documents its embed origins.
- [ ] Run Lighthouse / WebPageTest on the live site, and a screen-reader pass (VoiceOver, NVDA).
- [ ] Test on real phones and in Safari, Firefox and Chrome.
- [ ] End-to-end tests for the key flows (sign in, play a lesson, open Game Studio from a lesson).
