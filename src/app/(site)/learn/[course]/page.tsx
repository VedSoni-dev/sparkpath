import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BANDS, COURSES, courseBySlug, subjectById } from "@/content/catalog";
import { lessonsFor } from "@/content/lessons/index";
import { CAPSTONES } from "@/content/capstones";
import { MAKES } from "@/content/makes";
import { ProjectFolder } from "@/components/ProjectFolder";
import { CourseMeter, CourseSidebar, CourseUnits } from "@/components/CourseUnits";
import { CourseCard } from "@/components/CourseCard";
import { Sparky } from "@/components/Sparky";
import { JsonLd } from "@/components/JsonLd";
import { OG_IMAGE, SITE } from "@/lib/site";

const blurb = (c: { title: string; units: string[]; level: string }) =>
  `${c.title}: ${c.units.length} hands-on lessons (${c.level}) covering ${c.units.slice(0, 3).join(", ")} and more.`;

export function generateStaticParams() {
  return COURSES.map((c) => ({ course: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[course]">): Promise<Metadata> {
  const c = courseBySlug((await params).course);
  if (!c) return { title: "Course" };
  return { title: c.title, description: blurb(c), alternates: { canonical: `/learn/${c.slug}` }, openGraph: { title: c.title, description: blurb(c), url: `/learn/${c.slug}`, images: [OG_IMAGE] } };
}

export default async function CoursePage({ params }: PageProps<"/learn/[course]">) {
  const course = courseBySlug((await params).course);
  if (!course) notFound();
  const subject = subjectById(course.subject);
  const band = course.band ? BANDS.find((b) => b.id === course.band) : null;
  const lessons = lessonsFor(course.slug);
  const cap = CAPSTONES[course.slug];
  const related = COURSES.filter((c) => c.subject === course.subject && c.slug !== course.slug && (!course.band || c.band === course.band)).slice(0, 3);
  const kids = course.subject === "kids" && course.band !== "teens";

  return (
    <main className={kids ? "kids" : ""}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: course.title,
          description: blurb(course),
          url: `${SITE.url}/learn/${course.slug}`,
          educationalLevel: course.level,
          inLanguage: "en",
          provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
          hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: `PT${lessons.length * 15}M` },
        }}
      />
      <section className="band phead">
        <div className="wrap" style={{ display: "grid", gap: 24, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", alignItems: "end" }}>
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/learn">Courses</Link>›<Link href={`/learn?s=${subject.id}`}>{subject.name}</Link>
              {band && <>›<span>{band.name} ({band.ages})</span></>}
            </nav>
            <h1 style={{ marginTop: 10 }}>{course.title}</h1>
            <p className="lead" style={{ marginTop: 8 }}>
              {course.units.length} units · hands-on with {course.widget} · {course.level}
            </p>
            {cap && (
              <p className="course-cap">
                <b>You&apos;ll finish by making {cap.name}.</b> {cap.hook}
              </p>
            )}
            <ProjectFolder course={course.slug} courseTitle={course.title} total={lessons.filter((l) => MAKES[`${course.slug}/${l.slug}`]).length} kids={kids} />
            {lessons[0] && (
              <Link className="btn white" style={{ marginTop: 14 }} href={`/play/${course.slug}/${lessons[0].slug}`}>
                Start course
              </Link>
            )}
          </div>
          <div className="row" style={{ alignItems: "flex-end", flexWrap: "nowrap", gap: 16 }}>
            <div style={{ flex: 1 }}><CourseMeter course={course} /></div>
            {kids && <Sparky mood={lessons.length ? "wave" : "think"} size={84} />}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap course">
          <CourseSidebar course={course} />
          <div>
            <CourseUnits course={course} />
            {!lessons.length && <p className="info" style={{ marginTop: 14 }}>Lessons for this course are on the way. The units show what it will cover.</p>}
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="band muted-bg">
          <div className="wrap">
            <h2 style={{ marginBottom: 14 }}>More in {subject.name}</h2>
            <div className="grid">
              {related.map((c) => <CourseCard key={c.slug} course={c} />)}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
