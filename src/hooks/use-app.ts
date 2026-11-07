import type { editor } from "monaco-editor";

import { useMemo, useRef, useState } from "react";

import { HttpStatus, INITIAL_CURSOR_POSITION, OutputStatus } from "@/constants";
import { useTranslate } from "@/hooks/use-translate";
import { ApiError, ServerUnavailableError } from "@/api";
import { parseErrorPosition } from "@/utils/parse-error-position";
import { byteColumnToCharColumn } from "@/utils/byte-column-to-char-column";

const getErrorStatus = (error: Error): OutputStatus => {
  if (error instanceof ServerUnavailableError) {
    return OutputStatus.OFFLINE;
  }

  if (
    error instanceof ApiError &&
    error.status === HttpStatus.UNPROCESSABLE_ENTITY
  ) {
    return OutputStatus.SYNTAX_ERROR;
  }

  return OutputStatus.SERVER_ERROR;
};

export const useApp = () => {
  const [code, setCode] = useState("");
  const [cursor, setCursor] = useState(INITIAL_CURSOR_POSITION);
  const translateMutation = useTranslate();

  const isEmpty = code.trim().length === 0;

  const error = translateMutation.error;

  const outputStatus: OutputStatus = translateMutation.isPending
    ? OutputStatus.LOADING
    : translateMutation.isSuccess
      ? OutputStatus.SUCCESS
      : error
        ? getErrorStatus(error)
        : OutputStatus.IDLE;

  const errorMessage = error?.message;
  const errorDetails =
    error instanceof ApiError ? `${error.status} · ${error.code}` : undefined;

  const errorPosition = useMemo(
    () =>
      outputStatus === OutputStatus.SYNTAX_ERROR && errorMessage
        ? parseErrorPosition(errorMessage)
        : null,
    [outputStatus, errorMessage],
  );

  const translatedCode = translateMutation.variables;
  const errorMarker = useMemo(() => {
    if (!errorPosition || translatedCode === undefined) {
      return null;
    }

    const lineText = translatedCode.split("\n")[errorPosition.line - 1] ?? "";

    return {
      line: errorPosition.line,
      column: byteColumnToCharColumn(lineText, errorPosition.byteColumn),
      message: errorPosition.text,
    };
  }, [errorPosition, translatedCode]);

  const sourceEditorRef = useRef<editor.IStandaloneCodeEditor | null>(null);

  const handleSourceEditorMount = (
    editorInstance: editor.IStandaloneCodeEditor,
  ) => {
    sourceEditorRef.current = editorInstance;
  };

  const handleGoToError = () => {
    const editorInstance = sourceEditorRef.current;
    if (!editorInstance || !errorMarker) {
      return;
    }

    editorInstance.revealLineInCenter(errorMarker.line);
    editorInstance.setPosition({
      lineNumber: errorMarker.line,
      column: errorMarker.column,
    });
    editorInstance.focus();
  };

  const handleTranslate = () => {
    if (isEmpty || translateMutation.isPending) {
      return;
    }

    translateMutation.mutate(code);
  };

  return {
    state: {
      code,
      cursor,
      outputStatus,
      errorMessage,
      errorDetails,
      errorPosition,
      errorMarker,
      output: translateMutation.data?.output,
      durationMs: translateMutation.data?.durationMs,
    },
    mutations: { translate: translateMutation },
    functions: {
      handleCodeChange: setCode,
      handleCursorChange: setCursor,
      handleTranslate,
      handleSourceEditorMount,
      handleGoToError,
    },
  };
};
