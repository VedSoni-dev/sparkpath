"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, Square } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { ShineBorder } from "./shine-border";

/**
 * Auto-growing prompt box (after 21st.dev's AI Input / "AI input with loading" by Kokonut UI).
 * Enter sends, Shift+Enter adds a line. While busy the ring glows and the button turns into Stop
 * when `onStop` is given. Styles adapt through CSS variables, so it works on light pages and the dark studio.
 */
export function ChatInput({
  value,
  onChange,
  onSubmit,
  onStop,
  busy = false,
  glow = true,
  disabled = false,
  placeholder,
  label,
  maxLength,
  minRows = 1,
  maxHeight = 180,
  id,
  className,
  children,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  onStop?: () => void;
  busy?: boolean;
  /** Animated ring while busy. Turn off when the surrounding panel already glows. */
  glow?: boolean;
  disabled?: boolean;
  placeholder?: string;
  label: string;
  maxLength?: number;
  minRows?: number;
  maxHeight?: number;
  id?: string;
  className?: string;
  /** Extra controls shown in the input's bottom row (left side). */
  children?: React.ReactNode;
}) {
  const ta = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = ta.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
  }, [value, maxHeight]);

  const canSend = !busy && !disabled && value.trim().length > 0;
  return (
    <form
      className={cn("ui-chat-input", busy && glow && "is-busy", className)}
      onSubmit={(e) => {
        e.preventDefault();
        if (canSend) onSubmit();
      }}
    >
      {busy && glow && <ShineBorder width={2} duration={5} />}
      <textarea
        ref={ta}
        id={id}
        rows={minRows}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-label={label}
        disabled={disabled}
        autoComplete="off"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            if (canSend) onSubmit();
          }
        }}
      />
      <div className="ui-chat-input-row">
        <div className="ui-chat-input-extra">{children}</div>
        {busy && onStop ? (
          <button type="button" className="ui-send stop" onClick={onStop} aria-label="Stop">
            <Square size={14} fill="currentColor" />
          </button>
        ) : (
          <motion.button
            type="submit"
            className="ui-send"
            disabled={!canSend}
            aria-label="Send"
            whileTap={canSend ? { scale: 0.88 } : undefined}
            animate={{ scale: canSend ? 1 : 0.94 }}
          >
            <ArrowUp size={18} strokeWidth={2.6} />
          </motion.button>
        )}
      </div>
    </form>
  );
}

type Role = "me" | "bot";

/** One chat bubble with an avatar, popping in with a spring. */
export function ChatBubble({ role, avatar, children, className }: { role: Role; avatar?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={cn("ui-bubble-row", role, className)}
      initial={{ opacity: 0, y: 10, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 30 }}
    >
      {role === "bot" && avatar && <span className="ui-avatar">{avatar}</span>}
      <div className={cn("ui-bubble", role)}>{children}</div>
    </motion.div>
  );
}

/** Suggestion chips that slide in and out together. */
export function Suggestions({ items, onPick, className }: { items: string[]; onPick: (s: string) => void; className?: string }) {
  return (
    <div className={cn("ui-suggest", className)}>
      <AnimatePresence initial={false}>
        {items.map((s, i) => (
          <motion.button
            key={s}
            type="button"
            layout
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05 } }}
            exit={{ opacity: 0, scale: 0.95 }}
            onClick={() => onPick(s)}
          >
            {s}
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
