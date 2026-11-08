import { http, HttpResponse } from "msw/http";

import type { HealthResponse, TranslateResponse } from "@/api";

export const TRANSLATE_URL = "/api/translate";
export const HEALTH_URL = "/api/health";

export const TRANSLATED_CODE = "int main(void) {\n  return 0;\n}\n";

export const handlers = [
  http.post(TRANSLATE_URL, () =>
    HttpResponse.json<TranslateResponse>({ data: TRANSLATED_CODE }),
  ),
  http.get(HEALTH_URL, () =>
    HttpResponse.json<HealthResponse>({ status: "healthy" }),
  ),
];
