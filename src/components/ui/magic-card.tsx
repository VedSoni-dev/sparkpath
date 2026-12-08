"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";

/**
 * Spotlight card (after Magic UI's Magic Card, MIT): a soft glow and a lit border follow the pointer.
 * Renders a button when given onClick, otherwise a div.
 */
export function MagicCard({
  children,
  className,
  glow = "var(--blue)",
  onClick,
  ...rest
}: {
  children: React.ReactNode;
  className?: string;
  glow?: string;
  onClick?: () => void;
} & Omit<React.HTMLAttributes<HTMLElement>, "onClick">) {
  const ref = useRef<HTMLElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const props = {
    ...rest,
    className: cn("ui-magic-card", className),
    onPointerMove: move,
    style: { "--glow": glow, ...rest.style } as React.CSSProperties,
  };
  return onClick ? (
    <button ref={ref as React.RefObject<HTMLButtonElement>} type="button" onClick={onClick} {...props}>
      {children}
    </button>
  ) : (
    <div ref={ref as React.RefObject<HTMLDivElement>} {...props}>
      {children}
    </div>
  );
}
