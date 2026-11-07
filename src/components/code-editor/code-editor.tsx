import { Editor } from "@monaco-editor/react";

import "@/lib/monaco";

interface CodeEditorProps {
  language: string;
  value: string;
  onChange?: (value: string) => void;
}

export const CodeEditor = ({ language, value, onChange }: CodeEditorProps) => {
  return (
    <Editor
      language={language}
      theme="vs-dark"
      value={value}
      onChange={(nextValue) => onChange?.(nextValue ?? "")}
      options={{ automaticLayout: true, minimap: { enabled: false } }}
    />
  );
};
