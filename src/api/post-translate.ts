import type { TranslateRequest, TranslateResponse } from "./types";

import { request } from "./request";

export const postTranslate = (code: string) => {
  return request<TranslateResponse>("/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code } satisfies TranslateRequest),
  });
};
