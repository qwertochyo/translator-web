import { useState } from "react";

import { HttpStatus, INITIAL_CURSOR_POSITION, OutputStatus } from "@/constants";
import { useTranslate } from "@/hooks/use-translate";
import { ApiError, ServerUnavailableError } from "@/api";
import { parseErrorPosition } from "@/utils/parse-error-position";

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

  const outputStatus: OutputStatus = translateMutation.isPending
    ? OutputStatus.LOADING
    : translateMutation.isSuccess
      ? OutputStatus.SUCCESS
      : translateMutation.error
        ? getErrorStatus(translateMutation.error)
        : OutputStatus.IDLE;

  const errorMessage = translateMutation.error?.message;
  const errorPosition =
    outputStatus === OutputStatus.SYNTAX_ERROR && errorMessage
      ? parseErrorPosition(errorMessage)
      : null;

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
      errorPosition,
      output: translateMutation.data?.output,
      durationMs: translateMutation.data?.durationMs,
    },
    mutations: { translate: translateMutation },
    functions: {
      handleCodeChange: setCode,
      handleCursorChange: setCursor,
      handleTranslate,
    },
  };
};
