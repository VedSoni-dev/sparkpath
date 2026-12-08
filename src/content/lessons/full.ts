import "server-only";
import { DEEP } from "../deep/index";
import { EXTRAS } from "../extras/index";
import { MAKES } from "../makes/index";
import { lessonFor } from "./index";
import { studioLesson } from "./studio";

/** The lesson as a studio class, with its reading in the toolbox. Server only: these are large and stay out of browser bundles. */
export const fullLesson = (course: string, lesson: string) => {
  const l = lessonFor(course, lesson);
  const id = `${course}/${lesson}`;
  return l && studioLesson(id, l, EXTRAS[id], DEEP[id], MAKES[id]);
};
