"use client";

import { useEffect, useState } from "react";
import { folderText, readFolder, type FolderPiece } from "@/lib/folder";

/** The pieces a learner has made in this course so far, with copy and download. Lives in this browser. */
export function ProjectFolder({ course, courseTitle, total, kids }: { course: string; courseTitle: string; total: number; kids: boolean }) {
  const [list, setList] = useState<FolderPiece[] | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const load = () => setList(readFolder(course));
    load();
    window.addEventListener("sparkpath:folder", load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener("sparkpath:folder", load);
      window.removeEventListener("storage", load);
    };
  }, [course]);
  if (!list || !total) return null;
  const text = folderText(courseTitle, list);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <details className="panel folder" style={{ padding: "12px 16px" }}>
      <summary style={{ cursor: "pointer" }}>
        <b>{kids ? "My project folder" : "Your project folder"}</b>{" "}
        <span className="sub">
          {list.length} of {total} pieces made{list.length ? "" : kids ? ". Each lesson adds one!" : ". Every lesson ends by making one."}
        </span>
      </summary>
      {list.length > 0 && (
        <>
          <ol>{list.map((p) => <li key={p.lesson}>{p.title}</li>)}</ol>
          <div className="row" style={{ gap: 8 }}>
            <button className="btn small" onClick={copy}>{copied ? "Copied" : "Copy all"}</button>
          </div>
        </>
      )}
    </details>
  );
}
