/** The public address and the facts every page, feed and share card agrees on. */
export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://sparkpath-flax.vercel.app").replace(/\/$/, ""),
  name: "Sparkpath",
  tagline: "Learn to use AI by using it",
  description:
    "Hands-on lessons on using AI well: prompting, research, school, work, coding agents and games. For high school, college and early-career people, with a kids mode.",
  repo: "https://github.com/VedSoni-dev/sparkpath",
  ink: "#13242e",
};

/** The share card (src/app/opengraph-image.png). Pages that set their own openGraph must list it again. */
export const OG_IMAGE = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "Sparkpath: learn to use AI by using it." };
