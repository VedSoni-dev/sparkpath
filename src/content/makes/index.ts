import type { Piece } from "@/lib/types";
import { MAKES_B1 } from "./b1";
import { MAKES_B2 } from "./b2";
import { MAKES_B3 } from "./b3";
import { MAKES_B4 } from "./b4";
import { MAKES_B5 } from "./b5";
import { MAKES_B6 } from "./b6";
import { MAKES_B7 } from "./b7";
import { MAKES_B8 } from "./b8";
import { MAKES_B9 } from "./b9";

/** Each lesson's piece, keyed course/lesson. */
export const MAKES: Record<string, Piece> = { ...MAKES_B1, ...MAKES_B2, ...MAKES_B3, ...MAKES_B4, ...MAKES_B5, ...MAKES_B6, ...MAKES_B7, ...MAKES_B8, ...MAKES_B9 };
