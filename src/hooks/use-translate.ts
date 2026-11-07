import { useMutation } from "@tanstack/react-query";

import { postTranslate } from "@/api";
import { wait } from "@/utils/wait";
import { MIN_LOADING_MS } from "@/constants";

export interface TranslateResult {
  output: string;
  durationMs: number;
}

const translate = async (code: string): Promise<TranslateResult> => {
  const startedAt = performance.now();

  try {
    const { data } = await postTranslate(code);
    return { output: data, durationMs: performance.now() - startedAt };
  } finally {
    await wait(Math.max(0, MIN_LOADING_MS - (performance.now() - startedAt)));
  }
};

export const useTranslate = () => {
  return useMutation({
    mutationFn: translate,
  });
};
