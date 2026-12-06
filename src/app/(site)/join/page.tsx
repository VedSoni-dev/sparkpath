import type { Metadata } from "next";
import { Suspense } from "react";
import { JoinClass } from "@/components/JoinClass";

export const metadata: Metadata = { title: "Join a class" };

export default function JoinPage() {
  return (
    <main className="band">
      <div className="wrap" style={{ maxWidth: 560 }}>
        <Suspense fallback={<p>Loading…</p>}>
          <JoinClass />
        </Suspense>
      </div>
    </main>
  );
}
