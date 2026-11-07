import { loader } from "@monaco-editor/react";
import * as monaco from "monaco-editor";
import EditorWorker from "monaco-editor/editor/editor.worker?worker";

export const MonacoTheme = {
  DARK: "translator-dark",
  LIGHT: "translator-light",
} as const;
export type MonacoTheme = (typeof MonacoTheme)[keyof typeof MonacoTheme];

export const EDITOR_FONT_FAMILY = "'JetBrains Mono Variable', monospace";

self.MonacoEnvironment = {
  getWorker: () => new EditorWorker(),
};

monaco.editor.defineTheme(MonacoTheme.DARK, {
  base: "vs-dark",
  inherit: true,
  rules: [
    { token: "keyword", foreground: "c4b5fd" },
    { token: "keyword.directive.include", foreground: "f9a8d4" },
    { token: "number", foreground: "fdba74" },
    { token: "string", foreground: "86efac" },
    { token: "comment", foreground: "7f7f88", fontStyle: "italic" },
  ],
  colors: {
    "editor.background": "#0f0f12",
    "editor.foreground": "#e4e4e7",
    "editorLineNumber.foreground": "#7f7f88",
    "editorLineNumber.activeForeground": "#e4e4e7",
    "editor.lineHighlightBackground": "#ffffff0a",
    "editor.lineHighlightBorder": "#00000000",
    "editorCursor.foreground": "#38bdf8",
    "editor.selectionBackground": "#38bdf833",
    "editorError.foreground": "#f87171",
  },
});

monaco.editor.defineTheme(MonacoTheme.LIGHT, {
  base: "vs",
  inherit: true,
  rules: [
    { token: "keyword", foreground: "6d28d9" },
    { token: "keyword.directive.include", foreground: "be185d" },
    { token: "number", foreground: "c2410c" },
    { token: "string", foreground: "15803d" },
    { token: "comment", foreground: "71717a", fontStyle: "italic" },
  ],
  colors: {
    "editor.background": "#fafafa",
    "editor.foreground": "#27272a",
    "editorLineNumber.foreground": "#71717a",
    "editorLineNumber.activeForeground": "#18181b",
    "editor.lineHighlightBackground": "#09090b0a",
    "editor.lineHighlightBorder": "#00000000",
    "editorCursor.foreground": "#0284c7",
    "editor.selectionBackground": "#0284c726",
    "editorError.foreground": "#dc2626",
  },
});

document.fonts
  .load(`13px ${EDITOR_FONT_FAMILY}`)
  .then(() => monaco.editor.remeasureFonts());

loader.config({ monaco });
