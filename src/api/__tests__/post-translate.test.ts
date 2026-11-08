import { http, HttpResponse } from "msw/http";
import { describe, expect, it } from "vitest";

import type { ApiErrorResponse } from "@/api";

import { ApiError, postTranslate, ServerUnavailableError } from "@/api";
import { TRANSLATE_URL, TRANSLATED_CODE } from "@/tests/handlers";
import { server } from "@/tests/server";

const CODE = "int main() { return 0; }";

const respondWithError = (status: number, code: string, message: string) => {
  server.use(
    http.post(TRANSLATE_URL, () =>
      HttpResponse.json<ApiErrorResponse>(
        { error: { code, message } },
        { status },
      ),
    ),
  );
};

describe("postTranslate", () => {
  it("отправляет код в теле запроса", async () => {
    let body: unknown;
    server.use(
      http.post(TRANSLATE_URL, async ({ request }) => {
        body = await request.json();
        return HttpResponse.json({ data: TRANSLATED_CODE });
      }),
    );

    await postTranslate(CODE);

    expect(body).toEqual({ code: CODE });
  });

  it("возвращает код на C", async () => {
    await expect(postTranslate(CODE)).resolves.toEqual({
      data: TRANSLATED_CODE,
    });
  });

  it("422 → ApiError со статусом, кодом и текстом", async () => {
    respondWithError(
      422,
      "UNPROCESSABLE_ENTITY",
      "строка 1, столбец 5: ожидалось выражение",
    );

    const error = await postTranslate(CODE).catch((reason) => reason);

    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      status: 422,
      code: "UNPROCESSABLE_ENTITY",
      message: "строка 1, столбец 5: ожидалось выражение",
    });
  });

  it("500 → ApiError с кодом INTERNAL_ERROR", async () => {
    respondWithError(500, "INTERNAL_ERROR", "internal error");

    await expect(postTranslate(CODE)).rejects.toMatchObject({
      status: 500,
      code: "INTERNAL_ERROR",
    });
  });

  it("502 без JSON (прокси без бэкенда) → ServerUnavailableError", async () => {
    server.use(
      http.post(TRANSLATE_URL, () => HttpResponse.text("", { status: 502 })),
    );

    await expect(postTranslate(CODE)).rejects.toBeInstanceOf(
      ServerUnavailableError,
    );
  });

  it("сеть недоступна → ServerUnavailableError", async () => {
    server.use(http.post(TRANSLATE_URL, () => HttpResponse.error()));

    await expect(postTranslate(CODE)).rejects.toBeInstanceOf(
      ServerUnavailableError,
    );
  });
});
