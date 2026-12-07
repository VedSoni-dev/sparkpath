"use client";

import { useEffect, useRef } from "react";
import { basicSetup } from "codemirror";
import { Annotation, EditorState, type Extension } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { indentWithTab } from "@codemirror/commands";
import { javascript } from "@codemirror/lang-javascript";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { oneDark } from "@codemirror/theme-one-dark";

const external = Annotation.define<boolean>();

const lang = (path: string): Extension[] =>
  path.endsWith(".js") ? [javascript()] : path.endsWith(".html") ? [html()] : path.endsWith(".css") ? [css()] : [];

const theme = EditorView.theme({
  "&": { height: "100%", fontSize: "13.5px" },
  ".cm-scroller": { fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", lineHeight: "1.55" },
  ".cm-content": { paddingBottom: "40vh" },
});

/**
 * A real code editor (CodeMirror 6): syntax highlighting, line numbers, bracket matching, search, multi-cursor.
 * Keeps a separate undo history per file. Changes from outside (the agent, the Tweak panel) are applied as edits,
 * so Ctrl+Z can undo them too.
 */
export default function CodeEditor({ path, value, onChange, readOnly }: { path: string; value: string; onChange: (v: string) => void; readOnly?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const view = useRef<EditorView | null>(null);
  const states = useRef(new Map<string, EditorState>());
  const current = useRef(path);
  const change = useRef(onChange);
  useEffect(() => {
    change.current = onChange;
  });

  const make = (p: string, doc: string) =>
    EditorState.create({
      doc,
      extensions: [
        basicSetup,
        keymap.of([indentWithTab]),
        oneDark,
        theme,
        ...lang(p),
        EditorState.readOnly.of(!!readOnly),
        EditorView.updateListener.of((u) => {
          if (u.docChanged && !u.transactions.some((t) => t.annotation(external))) change.current(u.state.doc.toString());
        }),
      ],
    });

  useEffect(() => {
    if (!host.current) return;
    const v = new EditorView({ state: make(path, value), parent: host.current });
    view.current = v;
    current.current = path;
    const map = states.current;
    return () => {
      map.set(current.current, v.state);
      v.destroy();
      view.current = null;
    };
    // The editor is created once; file switches and outside edits are handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const v = view.current;
    if (!v) return;
    if (current.current !== path) {
      states.current.set(current.current, v.state);
      const saved = states.current.get(path);
      v.setState(saved && saved.doc.toString() === value ? saved : make(path, value));
      current.current = path;
      return;
    }
    const doc = v.state.doc.toString();
    if (doc !== value) v.dispatch({ changes: { from: 0, to: doc.length, insert: value }, annotations: external.of(true) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, value]);

  return <div ref={host} className="studio-editor" aria-label={`Code editor: ${path}`} />;
}
