import { useState } from "react";

import { useTranslate } from "@/hooks/use-translate";

export const useApp = () => {
  const [code, setCode] = useState("");
  const translateMutation = useTranslate();

  const isEmpty = code.trim().length === 0;

  const handleTranslate = () => {
    if (isEmpty || translateMutation.isPending) {
      return;
    }

    translateMutation.mutate(code);
  };

  return {
    state: { code, output: translateMutation.data?.output },
    mutations: { translate: translateMutation },
    functions: { handleCodeChange: setCode, handleTranslate },
  };
};
