"use client";

import { makeStore } from "@/lib/store";
import { templateById, type Files, type TemplateId } from "./templates";
import type { Stage } from "@/lib/types";

/** Game Studio projects live in this browser (localStorage). */
export type Project = { id: string; name: string; template: TemplateId; files: Files; updated: number };
export const projectStore = makeStore<{ projects: Project[]; current: string }>("sparkpath:studio", { projects: [], current: "" });

/** Set by a lesson's build step just before it opens the studio. */
/** A build goal from a lesson. Staged missions (capstones) keep every stage and show the current one in goal/prompts/checklist. */
export type Mission = {
  title: string; goal: string; prompts: string[]; checklist: string[]; template: TemplateId; lesson?: string; done?: boolean[];
  stages?: Stage[]; stage?: number; finished?: boolean;
  /** Furthest stage opened so far; later stages stay locked. */
  reached?: number;
  /** The studio project a staged mission is building, so coming back opens the same game. */
  project?: string;
};

/** Moves a staged mission to stage `i`, with nothing ticked. */
export const atStage = (m: Mission, i: number): Mission => {
  const st = m.stages?.[i];
  return st ? { ...m, stage: i, reached: Math.max(i, m.reached ?? 0), goal: st.goal, prompts: st.prompts, checklist: st.checklist, done: st.checklist.map(() => false) } : m;
};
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
