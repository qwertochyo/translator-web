import type { editor } from "monaco-editor";

import { useMemo, useRef, useState } from "react";

import {
  HttpStatus,
  INITIAL_CURSOR_POSITION,
  MAX_BODY_BYTES,
  MOBILE_MEDIA_QUERY,
  MobileTab,
  OutputStatus,
} from "@/constants";
import { useTranslate } from "@/hooks/use-translate";
import { useDisclosure } from "@/hooks/use-disclosure";
import { useMediaQuery } from "@/hooks/use-media-query";
import { ApiError, ServerUnavailableError } from "@/api";
import { parseErrorPosition } from "@/utils/parse-error-position";
import { byteColumnToCharColumn } from "@/utils/byte-column-to-char-column";
import { getBodySize } from "@/utils/get-body-size";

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
  const help = useDisclosure();
  const isMobile = useMediaQuery(MOBILE_MEDIA_QUERY);
  const [mobileTab, setMobileTab] = useState<MobileTab>(MobileTab.SOURCE);

  const isEmpty = code.trim().length === 0;

  const requestSize = isEmpty ? 0 : getBodySize(code);
  const isTooLarge = requestSize > MAX_BODY_BYTES;

  const error = translateMutation.error;

  const outputStatus: OutputStatus = isTooLarge
    ? OutputStatus.TOO_LARGE
    : translateMutation.isPending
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

    setMobileTab(MobileTab.SOURCE);
    requestAnimationFrame(() => {
      editorInstance.layout();
      editorInstance.revealLineInCenter(errorMarker.line);
      editorInstance.setPosition({
        lineNumber: errorMarker.line,
        column: errorMarker.column,
      });
      editorInstance.focus();
    });
  };

  const handleTranslate = () => {
    if (isEmpty || translateMutation.isPending || isTooLarge) {
      return;
    }

    translateMutation.mutate(code);
    setMobileTab(MobileTab.OUTPUT);
  };

  return {
    state: {
      isMobile,
      mobileTab,
      code,
      cursor,
      outputStatus,
      requestSize,
      isTooLarge,
      errorMessage,
      errorDetails,
      errorPosition,
      errorMarker,
      output:
        outputStatus === OutputStatus.SUCCESS
          ? translateMutation.data?.output
          : undefined,
      durationMs: translateMutation.data?.durationMs,
    },
    mutations: { translate: translateMutation },
    functions: {
      handleCodeChange: setCode,
      handleCursorChange: setCursor,
      handleMobileTabChange: setMobileTab,
      handleTranslate,
      handleSourceEditorMount,
      handleGoToError,
    },
    features: { help },
  };
};
