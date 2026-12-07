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

export type Stop = { slug: string; label: string; x: number; y: number; lessons: number };

/** The stations on the home map, marked once you've finished a lesson in that course. */
export function RouteStops({ stops }: { stops: Stop[] }) {
  const p = useProgress();
  const started = (slug: string) => lessonsFor(slug).some((l) => p.done[lessonId(slug, l.slug)]);
  return (
    <>
      {stops.map((s, i) => (
        <Link key={s.slug} href={`/learn/${s.slug}`} className={`stn${s.y > 55 ? " up" : ""}${started(s.slug) ? " done" : ""}`} style={{ left: `${s.x}%`, top: `${s.y}%` }}>
          <i style={s.y > 55 ? { gridArea: "i" } : undefined} />
          <b style={s.y > 55 ? { gridArea: "b" } : undefined}>{s.label}</b>
          <small style={s.y > 55 ? { gridArea: "s" } : undefined}>Stop {i + 1} · {s.lessons} lessons</small>
        </Link>
      ))}
    </>
  );
}

export function RouteList({ stops }: { stops: Stop[] }) {
  const p = useProgress();
  return (
    <ol className="route-list">
      {stops.map((s) => {
        const on = lessonsFor(s.slug).some((l) => p.done[lessonId(s.slug, l.slug)]);
        return (
          <li key={s.slug}>
            <Link href={`/learn/${s.slug}`}>
              <i style={on ? { background: "var(--route)", borderColor: "var(--route)" } : undefined} />
              <b>{s.label}</b>
              <span>{s.lessons} lessons</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
