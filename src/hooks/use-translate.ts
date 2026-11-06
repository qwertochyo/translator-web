import { useMutation } from "@tanstack/react-query";

import { postTranslate } from "@/api";

export interface TranslateResult {
  output: string;
  durationMs: number;
}

const translate = async (code: string): Promise<TranslateResult> => {
  const startedAt = performance.now();
  const { data } = await postTranslate(code);

  return { output: data, durationMs: performance.now() - startedAt };
};

export const useTranslate = () => {
  return useMutation({
    mutationFn: translate,
  });
};
