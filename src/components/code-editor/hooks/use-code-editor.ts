import type { OnMount } from "@monaco-editor/react";

import { useLayoutEffect, useRef } from "react";

import type { CursorPosition } from "@/constants";

interface UseCodeEditorParams {
  onCursorChange?: (position: CursorPosition) => void;
  onSubmit?: () => void;
}

export const useCodeEditor = ({
  onCursorChange,
  onSubmit,
}: UseCodeEditorParams) => {
  const callbacksRef = useRef({ onCursorChange, onSubmit });

  useLayoutEffect(() => {
    callbacksRef.current = { onCursorChange, onSubmit };
  });

  const handleMount: OnMount = (editor, monaco) => {
    editor.onDidChangeCursorPosition(({ position }) => {
      callbacksRef.current.onCursorChange?.({
        line: position.lineNumber,
        column: position.column,
      });
    });
    editor.addAction({
      id: "translator.submit",
      label: "Транслировать",
      keybindings: [
        monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter,
        monaco.KeyMod.WinCtrl | monaco.KeyCode.Enter,
      ],
      run: () => callbacksRef.current.onSubmit?.(),
    });
  };

  return {
    functions: { handleMount },
  };
};
