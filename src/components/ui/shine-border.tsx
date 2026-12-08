import { cn } from "@/lib/cn";

/**
 * Animated gradient border (after Magic UI's Shine Border, MIT, as listed on 21st.dev).
 * Put it inside a `position: relative` box; it draws a ring that sweeps around the edge.
 */
export function ShineBorder({
  width = 2,
  duration = 8,
  colors = ["var(--blue)", "var(--sun)", "var(--green)"],
  className,
}: {
  width?: number;
  duration?: number;
  colors?: string[];
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn("ui-shine-border", className)}
      style={
        {
          "--shine-w": `${width}px`,
          "--shine-d": `${duration}s`,
          backgroundImage: `radial-gradient(transparent, transparent, ${colors.join(", ")}, transparent, transparent)`,
        } as React.CSSProperties
      }
    />
  );
}
