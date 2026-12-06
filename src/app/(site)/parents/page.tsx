import type { Metadata } from "next";
import { ParentControls } from "@/components/ParentControls";

export const metadata: Metadata = { title: "Parents" };

export default function ParentsPage() {
  return (
    <main>
      <section className="band phead">
        <div className="wrap">
          <h1>For parents</h1>
          <p className="lead" style={{ marginTop: 8 }}>Choose what your child can use on this device. Settings are saved in this browser.</p>
        </div>
      </section>
      <section className="band"><div className="wrap"><ParentControls /></div></section>
    </main>
  );
}
