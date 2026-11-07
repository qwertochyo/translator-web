import type { Monaco, OnMount } from "@monaco-editor/react";
import type { editor } from "monaco-editor";

import { useEffect, useLayoutEffect, useRef } from "react";

import type { CursorPosition, EditorMarker } from "@/constants";

const MARKER_OWNER = "translator";

interface UseCodeEditorParams {
  marker: EditorMarker | null | undefined;
  onCursorChange?: (position: CursorPosition) => void;
  onSubmit?: () => void;
  onEditorMount?: (editor: editor.IStandaloneCodeEditor) => void;
}

const showMarker = (
  editorInstance: editor.IStandaloneCodeEditor,
  monaco: Monaco,
  decorations: editor.IEditorDecorationsCollection,
  marker: EditorMarker | null | undefined,
) => {
  const model = editorInstance.getModel();
  if (!model) {
    return;
  }

  if (!marker) {
    monaco.editor.setModelMarkers(model, MARKER_OWNER, []);
    decorations.clear();
    return;
  }

  const word = model.getWordAtPosition({
    lineNumber: marker.line,
    column: marker.column,
  });

  monaco.editor.setModelMarkers(model, MARKER_OWNER, [
    {
      severity: monaco.MarkerSeverity.Error,
      message: marker.message,
      startLineNumber: marker.line,
      startColumn: marker.column,
      endLineNumber: marker.line,
      endColumn: word ? word.endColumn : marker.column + 1,
    },
  ]);

  decorations.set([
    {
      range: new monaco.Range(marker.line, 1, marker.line, 1),
      options: {
        isWholeLine: true,
        className: "error-line",
        lineNumberClassName: "error-line-number",
      },
    },
  ]);
};

export const useCodeEditor = ({
  marker,
  onCursorChange,
  onSubmit,
  onEditorMount,
}: UseCodeEditorParams) => {
  const callbacksRef = useRef({ onCursorChange, onSubmit });
  const markerRef = useRef(marker);
  const instancesRef = useRef<{
    editor: editor.IStandaloneCodeEditor;
    monaco: Monaco;
    decorations: editor.IEditorDecorationsCollection;
  } | null>(null);

  useLayoutEffect(() => {
    callbacksRef.current = { onCursorChange, onSubmit };
    markerRef.current = marker;
  });

  useEffect(() => {
    const instances = instancesRef.current;
    if (instances) {
      showMarker(
        instances.editor,
        instances.monaco,
        instances.decorations,
        marker,
      );
    }
  }, [marker]);

  const handleMount: OnMount = (editorInstance, monaco) => {
    const decorations = editorInstance.createDecorationsCollection();
    instancesRef.current = { editor: editorInstance, monaco, decorations };
    showMarker(editorInstance, monaco, decorations, markerRef.current);

    editorInstance.onDidChangeCursorPosition(({ position }) => {
      callbacksRef.current.onCursorChange?.({
        line: position.lineNumber,
        column: position.column,
      });
    });

    editorInstance.addAction({
      id: "translator.submit",
      label: "Транслировать",
      keybindings: [
        monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter,
        monaco.KeyMod.WinCtrl | monaco.KeyCode.Enter,
      ],
      run: () => callbacksRef.current.onSubmit?.(),
    });

    onEditorMount?.(editorInstance);
  };

  return {
    functions: { handleMount },
  };
};
