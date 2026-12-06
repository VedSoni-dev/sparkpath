"use client";

import Link from "next/link";
import { BANDS, COURSES, courseBySlug } from "@/content/catalog";
import { lessonId, lessonsFor } from "@/content/lessons/index";
import { useProgress } from "@/lib/progress";
import { parentStore } from "@/lib/store";
import type { Band } from "@/lib/types";

/** Kids' world map: each course is an island that lights up once you finish a lesson in it. */
export function Islands({ band }: { band: Band }) {
  const p = useProgress();
  const ps = parentStore.use();
  const b = BANDS.find((x) => x.id === band)!;
  if (ps.band !== "all" && ps.band !== band) return <p className="sub">Hidden by a parent setting.</p>;
  return (
    <div className="islands">
      {COURSES.filter((c) => c.band === band).map((c) => {
        const lessons = lessonsFor(c.slug);
        const done = lessons.filter((l) => p.done[lessonId(c.slug, l.slug)]).length;
        return (
          <Link key={c.slug} href={`/learn/${c.slug}`} className={`island${done ? " lit" : ""}`} style={{ ["--c" as string]: b.color }}>
            <span>
              {c.title}
              <small>{lessons.length ? (done ? `${done} of ${lessons.length} done` : `${lessons.length} to play`) : "Coming soon"}</small>
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/** "Pick up where you left off" for people who did the For You quiz. */
export function ContinuePath() {
  const p = useProgress();
  if (!p.profile) return null;
  const next = p.profile.path
    .map((s) => courseBySlug(s))
    .flatMap((c) => (c ? lessonsFor(c.slug).map((l) => ({ c, l })) : []))
    .find(({ c, l }) => !p.done[lessonId(c.slug, l.slug)]);
  return (
    <section className="band" style={{ background: "var(--blue-l)" }}>
      <div className="wrap row" style={{ justifyContent: "space-between" }}>
        <div>
          <span className="sub">Your path: {p.profile.role}</span>
          <h2 style={{ marginTop: 4 }}>{next ? `Up next: ${next.l.title}` : "You finished every ready lesson on your path!"}</h2>
          {next && <p className="sub" style={{ marginTop: 6 }}>{next.c.title} · about {next.l.minutes} minutes</p>}
        </div>
        {next ? (
          <Link className="btn go" href={`/play/${next.c.slug}/${next.l.slug}`}>
            Keep going
          </Link>
        ) : (
          <Link className="btn" href="/learn">
            Explore more
          </Link>
        )}
      </div>
    </section>
  );
}
