import type { LessonExtra } from "@/lib/types";
import { EXTRAS_1 } from "./part1";
import { EXTRAS_2 } from "./part2";
import { EXTRAS_3 } from "./part3";
import { EXTRAS_4 } from "./part4";
import { EXTRAS_5 } from "./part5";
import { EXTRAS_6 } from "./part6";
import { EXTRAS_7 } from "./part7";
import { EXTRAS_8 } from "./part8";
import { EXTRAS_9 } from "./part9";
import { EXTRAS_10 } from "./part10";
import { EXTRAS_11 } from "./part11";

/** School-style teaching added to each lesson, keyed by lesson ID ("course/lesson"). */
export const EXTRAS: Record<string, LessonExtra> = Object.assign({}, EXTRAS_1, EXTRAS_2, EXTRAS_3, EXTRAS_4, EXTRAS_5, EXTRAS_6, EXTRAS_7, EXTRAS_8, EXTRAS_9, EXTRAS_10, EXTRAS_11);
