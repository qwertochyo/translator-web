import { useState } from "react";

import { INITIAL_CURSOR_POSITION } from "@/constants";
import { useTranslate } from "@/hooks/use-translate";

export const useApp = () => {
  const [code, setCode] = useState("");
  const [cursor, setCursor] = useState(INITIAL_CURSOR_POSITION);
  const translateMutation = useTranslate();

  const isEmpty = code.trim().length === 0;

  const handleTranslate = () => {
    if (isEmpty || translateMutation.isPending) {
      return;
    }

    translateMutation.mutate(code);
  };

  return {
    state: { code, cursor, output: translateMutation.data?.output },
    mutations: { translate: translateMutation },
    functions: {
      handleCodeChange: setCode,
      handleCursorChange: setCursor,
      handleTranslate,
    },
  };
};
