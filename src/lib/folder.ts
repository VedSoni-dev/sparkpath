/** The course project folder: each lesson's finished piece, kept in this browser so the capstone can build on it. */
export type FolderPiece = { lesson: string; title: string; text: string; feeds?: number; at: number };

const key = (course: string) => `sparkpath:folder:${course}`;

export function readFolder(course: string): FolderPiece[] {
  try {
    const raw = localStorage.getItem(key(course));
    const list = raw ? (JSON.parse(raw) as FolderPiece[]) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

export function savePiece(course: string, piece: FolderPiece) {
  try {
    const list = readFolder(course).filter((p) => p.lesson !== piece.lesson);
    localStorage.setItem(key(course), JSON.stringify([...list, piece]));
    window.dispatchEvent(new Event("sparkpath:folder"));
  } catch {}
}

/** The course slug from a /play/<course>/<lesson> path. */
export const courseFromPath = () => (typeof location === "undefined" ? "" : location.pathname.split("/")[2] ?? "");

/** The whole folder as one markdown document. */
export const folderText = (courseTitle: string, list: FolderPiece[]) =>
  [`# ${courseTitle}: my project folder`, ...list.map((p) => `## ${p.title}\n\n${p.text.trim()}`)].join("\n\n") + "\n";
