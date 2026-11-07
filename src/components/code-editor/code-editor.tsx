import type { editor } from "monaco-editor";

import { Editor } from "@monaco-editor/react";

import { EDITOR_FONT_FAMILY, MonacoTheme } from "@/lib/monaco";

const EDITOR_OPTIONS: editor.IStandaloneEditorConstructionOptions = {
  automaticLayout: true,
  fontFamily: EDITOR_FONT_FAMILY,
  fontSize: 13,
  lineHeight: 22,
  padding: { top: 12, bottom: 12 },
  minimap: { enabled: false },
  scrollBeyondLastLine: false,
  overviewRulerBorder: false,
  renderLineHighlight: "line",
  lineNumbersMinChars: 3,
};

interface CodeEditorProps {
  language: string;
  value: string;
  onChange?: (value: string) => void;
}

export const CodeEditor = ({ language, value, onChange }: CodeEditorProps) => (
  <Editor
    language={language}
    theme={MonacoTheme.DARK}
    value={value}
    onChange={(nextValue) => onChange?.(nextValue ?? "")}
    options={EDITOR_OPTIONS}
  />
);
