import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { LABS } from "@/content/labs";
import { LabShell } from "@/components/labs/LabShell";

export function generateStaticParams() {
  return LABS.map((l) => ({ lab: l.id }));
}

export async function generateMetadata({ params }: PageProps<"/labs/[lab]">): Promise<Metadata> {
  const { lab: id } = await params;
  const l = LABS.find((x) => x.id === id);
  return { title: l?.name ?? "Lab" };
}

export default async function LabPage({ params }: PageProps<"/labs/[lab]">) {
  const { lab: id } = await params;
  if (id === "studio") redirect("/studio");
  const lab = LABS.find((x) => x.id === id);
  if (!lab || lab.id === "studio") notFound();
  return (
    <main className="labx labx-page">
      <header className="labx-head">
        <div>
          <nav className="labx-crumbs" aria-label="Breadcrumb"><Link href="/labs">Labs</Link><span aria-hidden>/</span><span>{lab.name}</span></nav>
          <h1>{lab.name}</h1>
          <p>{lab.what}</p>
        </div>
        <span className="labx-tag"><i aria-hidden /> Sandbox · pretend data</span>
      </header>
      <div className="labx-body">
        <LabShell lab={lab.id} />
      </div>
    </main>
  );
}
