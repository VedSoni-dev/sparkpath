"use client";

import Link from "next/link";
import type { Course } from "@/lib/types";
import { courseColor } from "@/content/catalog";
import { lessonId, lessonsFor } from "@/content/lessons/index";
import { useProgress } from "@/lib/progress";

/** Course tile with a mastery meter: one square per unit (empty, ready, done). */
export function CourseCard({ course }: { course: Course }) {
  const p = useProgress();
  const lessons = lessonsFor(course.slug);
  const done = lessons.filter((l) => p.done[lessonId(course.slug, l.slug)]).length;
  return (
    <Link href={`/learn/${course.slug}`} className={`ccard${lessons.length ? "" : " soon"}`} style={{ ["--c" as string]: courseColor(course) }}>
      <span className="row" style={{ gap: 6 }}>
        <span className="tag" style={{ ["--c" as string]: courseColor(course) }}>{course.level}</span>
        <span className="sub" style={{ fontSize: 12 }}>{course.widget}</span>
      </span>
      <h3>{course.title}</h3>
      <span className="sub">
        {course.units.length} units{lessons.length ? (done ? ` · ${done} of ${lessons.length} done` : ` · ${lessons.length} lessons`) : " · coming soon"}
      </span>
      <span className="meter" aria-hidden>
        {course.units.map((u, i) => {
          const l = lessons.find((x) => x.unit === i);
          return <i key={u} className={l ? (p.done[lessonId(course.slug, l.slug)] ? "done" : "ready") : ""} />;
        })}
      </span>
    </Link>
  );
}
