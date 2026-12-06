import type { Metadata } from "next";
import { TeacherDashboard } from "@/components/TeacherDashboard";

export const metadata: Metadata = { title: "Teachers" };

export default function TeachPage() {
  return (
    <main>
      <section className="band phead">
        <div className="wrap">
          <h1>Teacher dashboard</h1>
          <p className="lead" style={{ marginTop: 8 }}>Set up a class, assign courses and follow progress. Every lesson works on a school Chromebook with nothing to install.</p>
        </div>
      </section>
      <section className="band"><div className="wrap"><TeacherDashboard /></div></section>
    </main>
  );
}
