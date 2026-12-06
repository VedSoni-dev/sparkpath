import type { Metadata } from "next";
import { LessonCreator } from "@/components/LessonCreator";

export const metadata: Metadata = { title: "Make a lesson" };

export default function CreatePage() {
  return (
    <main>
      <section className="band phead">
        <div className="wrap">
          <h1>Make a lesson</h1>
          <p className="lead" style={{ marginTop: 8 }}>Teachers and creators can build a lesson from cards, quizzes, live chats and sorting games, preview it, and export it.</p>
        </div>
      </section>
      <section className="band"><div className="wrap"><LessonCreator /></div></section>
    </main>
  );
}
