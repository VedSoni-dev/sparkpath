"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

/** Three bouncing dots (after the 21st.dev typing-indicator pattern). Announces itself to screen readers. */
export function TypingIndicator({ label = "Typing", className }: { label?: string; className?: string }) {
  const still = useReducedMotion();
  return (
    <span role="status" aria-label={label} className={cn("ui-typing", className)}>
      {[0, 1, 2].map((i) => (
        <motion.i
          key={i}
          animate={still ? undefined : { y: [0, -5, 0], opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
        />
      ))}
    </span>
  );
}

/**
 * A line of text with a band of light gliding across it (21st.dev "thinking shimmer" / motion-primitives TextShimmer).
 * Use for "Thinking..." and "Working..." states.
 */
export function TextShimmer({ children, className, duration = 1.6 }: { children: string; className?: string; duration?: number }) {
  const still = useReducedMotion();
  return (
    <motion.span
      role="status"
      className={cn("ui-shimmer", className)}
      initial={{ backgroundPosition: "100% center" }}
      animate={still ? undefined : { backgroundPosition: "0% center" }}
      transition={{ repeat: Infinity, duration, ease: "linear" }}
    >
      {children}
    </motion.span>
  );
}
