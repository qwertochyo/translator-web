import type { Example } from "@/examples";

import { EXAMPLES } from "@/examples";

interface UseToolbarParams {
  code: string;
  onCodeChange: (code: string) => void;
}

export const useToolbar = ({ code, onCodeChange }: UseToolbarParams) => {
  const isEmpty = code.trim().length === 0;
  const selectedExample = EXAMPLES.find((example) => example.code === code);
  const exampleLabel =
    selectedExample?.title ?? (isEmpty ? "Выбрать пример" : "Свой код");

  const handleExampleSelect = (example: Example) => onCodeChange(example.code);
  const handleClear = () => onCodeChange("");

  return {
    state: { isEmpty, exampleLabel },
    functions: { handleExampleSelect, handleClear },
  };
};
