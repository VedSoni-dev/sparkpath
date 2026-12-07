import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { courseBySlug, isKids } from "@/content/catalog";
import { fullLesson } from "@/content/lessons/full";
import { LESSONS, lessonFor, lessonId, lessonsFor } from "@/content/lessons/index";
import { LessonPlayer } from "@/components/LessonPlayer";

export function generateStaticParams() {
  return Object.entries(LESSONS).flatMap(([course, ls]) => ls.map((l) => ({ course, lesson: l.slug })));
}

export async function generateMetadata({ params }: PageProps<"/play/[course]/[lesson]">): Promise<Metadata> {
  const { course, lesson } = await params;
  return { title: lessonFor(course, lesson)?.title ?? "Lesson" };
}

export default async function PlayPage({ params }: PageProps<"/play/[course]/[lesson]">) {
  const { course: cs, lesson: ls } = await params;
  const course = courseBySlug(cs);
  const lesson = fullLesson(cs, ls);
  if (!course || !lesson) notFound();
  const all = lessonsFor(cs);
  const next = all[all.findIndex((l) => l.slug === ls) + 1];
  return (
    <LessonPlayer
      lesson={lesson}
      id={lessonId(cs, ls)}
      courseTitle={course.title}
      courseHref={`/learn/${cs}`}
      nextHref={next ? `/play/${cs}/${next.slug}` : null}
      kids={isKids(course)}
    />
  );
}
