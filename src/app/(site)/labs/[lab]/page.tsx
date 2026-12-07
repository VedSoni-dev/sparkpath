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
    <main>
      <section className="band phead" style={{ paddingBlock: 24 }}>
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/labs">Labs</Link>›<span>{lab.name}</span></nav>
          <h1 style={{ marginTop: 8 }}>{lab.name}</h1>
          <p className="lead" style={{ marginTop: 6 }}>{lab.what}</p>
        </div>
      </section>
      <section className="band" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <LabShell lab={lab.id} />
        </div>
      </section>
    </main>
  );
}
