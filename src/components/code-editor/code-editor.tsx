import type { editor } from "monaco-editor";

import { Editor } from "@monaco-editor/react";

import type { CursorPosition, EditorMarker } from "@/constants";

import { EDITOR_FONT_FAMILY, MonacoTheme } from "@/lib/monaco";

import { useCodeEditor } from "./hooks/use-code-editor";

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

const READ_ONLY_EDITOR_OPTIONS: editor.IStandaloneEditorConstructionOptions = {
  ...EDITOR_OPTIONS,
  readOnly: true,
  domReadOnly: true,
  renderLineHighlight: "none",
};

interface CodeEditorProps {
  language: string;
  value: string;
  readOnly?: boolean;
  marker?: EditorMarker | null;
  onChange?: (value: string) => void;
  onCursorChange?: (position: CursorPosition) => void;
  onSubmit?: () => void;
  onEditorMount?: (editor: editor.IStandaloneCodeEditor) => void;
}

export const CodeEditor = ({
  language,
  value,
  readOnly = false,
  marker,
  onChange,
  onCursorChange,
  onSubmit,
  onEditorMount,
}: CodeEditorProps) => {
  const { functions } = useCodeEditor({
    marker,
    onCursorChange,
    onSubmit,
    onEditorMount,
  });

  return (
    <Editor
      language={language}
      theme={MonacoTheme.DARK}
      value={value}
      onChange={(nextValue) => onChange?.(nextValue ?? "")}
      options={readOnly ? READ_ONLY_EDITOR_OPTIONS : EDITOR_OPTIONS}
      onMount={functions.handleMount}
    />
  );
};
