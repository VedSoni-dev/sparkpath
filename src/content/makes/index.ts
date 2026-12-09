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

import { MAKES_EVERYDAY_1 } from "./everyday-1";
import { MAKES_EVERYDAY_2 } from "./everyday-2";
import { MAKES_EVERYDAY_3 } from "./everyday-3";
import { MAKES_EVERYDAY_4 } from "./everyday-4";
import { MAKES_EVERYDAY_5 } from "./everyday-5";
import { MAKES_EVERYDAY_6 } from "./everyday-6";
import { MAKES_EVERYDAY_7 } from "./everyday-7";
import { MAKES_EVERYDAY_8 } from "./everyday-8";
import { MAKES_EVERYDAY_9 } from "./everyday-9";
import { MAKES_EVERYDAY_10 } from "./everyday-10";
import { MAKES_EVERYDAY_11 } from "./everyday-11";
import { MAKES_EVERYDAY_12 } from "./everyday-12";

/** Each lesson's piece, keyed course/lesson. */
export const MAKES: Record<string, Piece> = { ...MAKES_B1, ...MAKES_B2, ...MAKES_B3, ...MAKES_B4, ...MAKES_B5, ...MAKES_B6, ...MAKES_B7, ...MAKES_B8, ...MAKES_B9, ...MAKES_EVERYDAY_1, ...MAKES_EVERYDAY_2, ...MAKES_EVERYDAY_3, ...MAKES_EVERYDAY_4, ...MAKES_EVERYDAY_5, ...MAKES_EVERYDAY_6, ...MAKES_EVERYDAY_7, ...MAKES_EVERYDAY_8, ...MAKES_EVERYDAY_9, ...MAKES_EVERYDAY_10, ...MAKES_EVERYDAY_11, ...MAKES_EVERYDAY_12 };
