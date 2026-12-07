import "server-only";
import { EXTRAS } from "../extras/index";
import { lessonFor, withExtra } from "./index";

/** The full lesson with its school-style extras. Server only: the extras are large and stay out of browser bundles. */
export const fullLesson = (course: string, lesson: string) => {
  const l = lessonFor(course, lesson);
  return l && withExtra(l, EXTRAS[`${course}/${lesson}`]);
};
