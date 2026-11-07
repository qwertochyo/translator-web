import { useState } from "react";

import { INITIAL_CURSOR_POSITION, OutputStatus } from "@/constants";
import { useTranslate } from "@/hooks/use-translate";

export const useApp = () => {
  const [code, setCode] = useState("");
  const [cursor, setCursor] = useState(INITIAL_CURSOR_POSITION);
  const translateMutation = useTranslate();

  const isEmpty = code.trim().length === 0;

  const outputStatus: OutputStatus = translateMutation.isPending
    ? OutputStatus.LOADING
    : translateMutation.isSuccess
      ? OutputStatus.SUCCESS
      : translateMutation.isError
        ? OutputStatus.ERROR
        : OutputStatus.IDLE;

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
