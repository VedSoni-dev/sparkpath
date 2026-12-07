import type { MetadataRoute } from "next";
import { COURSES } from "@/content/catalog";
import { SITE } from "@/lib/site";

/** Every public page. Lessons and labs need sign-in, so their course pages stand in for them. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({ url: `${SITE.url}${path}`, changeFrequency: "weekly", priority });
  return [
    page("/", 1),
    page("/learn", 0.9),
    page("/studio", 0.8),
    page("/labs", 0.7),
    page("/start", 0.6),
    page("/about", 0.4),
    page("/privacy", 0.2),
    page("/terms", 0.2),
    ...COURSES.map((c) => page(`/learn/${c.slug}`, 0.7)),
  ];
}
