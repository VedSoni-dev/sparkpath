import "server-only";
import { DEEP } from "../deep/index";
import { EXTRAS } from "../extras/index";
import { lessonFor, withExtra } from "./index";

/** The full lesson with its deep dives and school-style extras. Server only: these are large and stay out of browser bundles. */
export const fullLesson = (course: string, lesson: string) => {
  const l = lessonFor(course, lesson);
  const id = `${course}/${lesson}`;
  return l && withExtra(l, EXTRAS[id], DEEP[id]);
};
