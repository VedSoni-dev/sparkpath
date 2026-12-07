"use client";

import { makeStore } from "@/lib/store";
import { templateById, type Files, type TemplateId } from "./templates";

/** Game Studio projects live in this browser (localStorage). */
export type Project = { id: string; name: string; template: TemplateId; files: Files; updated: number };
export const projectStore = makeStore<{ projects: Project[]; current: string }>("sparkpath:studio", { projects: [], current: "" });

/** Set by a lesson's build step just before it opens the studio. */
export type Mission = { title: string; goal: string; prompts: string[]; checklist: string[]; template: TemplateId; lesson?: string; done?: boolean[] };
export const missionStore = makeStore<{ mission: Mission | null }>("sparkpath:studio-mission", { mission: null });

const MAX_PROJECTS = 30;
const newId = () => Math.random().toString(36).slice(2, 10);

export function createProject(template: TemplateId, name?: string): Project {
  const t = templateById(template) ?? templateById("blank")!;
  const p: Project = { id: newId(), name: name ?? `My ${t.name.replace(/ \(AI\)$/, "").replace(/^The /, "")}`, template: t.id, files: { ...t.files }, updated: Date.now() };
  projectStore.set((s) => ({ projects: [p, ...s.projects].slice(0, MAX_PROJECTS), current: p.id }));
  return p;
}

export function saveProject(id: string, patch: Partial<Omit<Project, "id">>) {
  projectStore.set((s) => ({ ...s, projects: s.projects.map((p) => (p.id === id ? { ...p, ...patch, updated: Date.now() } : p)) }));
}

export function deleteProject(id: string) {
  projectStore.set((s) => {
    const projects = s.projects.filter((p) => p.id !== id);
    return { projects, current: s.current === id ? (projects[0]?.id ?? "") : s.current };
  });
}

export const openProject = (id: string) => projectStore.set((s) => ({ ...s, current: id }));
