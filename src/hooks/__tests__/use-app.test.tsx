import type { ReactNode } from "react";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw/http";
import { describe, expect, it, vi } from "vitest";

import { MAX_BODY_BYTES, OutputStatus } from "@/constants";
import { useApp } from "@/hooks/use-app";
import { TRANSLATE_URL, TRANSLATED_CODE } from "@/tests/handlers";
import { server } from "@/tests/server";

vi.mock("@/utils/wait", () => ({ wait: () => Promise.resolve() }));

const CODE = "int main() {\n  int x = ;\n}";

const renderUseApp = () => {
  const queryClient = new QueryClient();
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  return renderHook(() => useApp(), { wrapper });
};

const translate = (result: ReturnType<typeof renderUseApp>["result"]) => {
  act(() => result.current.functions.handleCodeChange(CODE));
  act(() => result.current.functions.handleTranslate());
};

describe("useApp", () => {
  it("успешный ответ → SUCCESS и код на C", async () => {
    const { result } = renderUseApp();

    translate(result);

    await waitFor(() =>
      expect(result.current.state.outputStatus).toBe(OutputStatus.SUCCESS),
    );
    expect(result.current.state.output).toBe(TRANSLATED_CODE);
  });

  it("422 → SYNTAX_ERROR и позиция ошибки", async () => {
    server.use(
      http.post(TRANSLATE_URL, () =>
        HttpResponse.json(
          {
            error: {
              code: "UNPROCESSABLE_ENTITY",
              message: "строка 2, столбец 11: ожидалось выражение",
            },
          },
          { status: 422 },
        ),
      ),
    );
    const { result } = renderUseApp();

    translate(result);

    await waitFor(() =>
      expect(result.current.state.outputStatus).toBe(
        OutputStatus.SYNTAX_ERROR,
      ),
    );
    expect(result.current.state.errorMarker).toEqual({
      line: 2,
      column: 11,
      message: "ожидалось выражение",
    });
  });

  it("500 → SERVER_ERROR и подпись 500 · INTERNAL_ERROR", async () => {
    server.use(
      http.post(TRANSLATE_URL, () =>
        HttpResponse.json(
          { error: { code: "INTERNAL_ERROR", message: "internal error" } },
          { status: 500 },
        ),
      ),
    );
    const { result } = renderUseApp();

    translate(result);

    await waitFor(() =>
      expect(result.current.state.outputStatus).toBe(
        OutputStatus.SERVER_ERROR,
      ),
    );
    expect(result.current.state.errorDetails).toBe("500 · INTERNAL_ERROR");
  });

  it("сервер недоступен → OFFLINE", async () => {
    server.use(
      http.post(TRANSLATE_URL, () => HttpResponse.text("", { status: 502 })),
    );
    const { result } = renderUseApp();

    translate(result);

    await waitFor(() =>
      expect(result.current.state.outputStatus).toBe(OutputStatus.OFFLINE),
    );
  });

  it("код больше 64 КБ не отправляется", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const { result } = renderUseApp();

    act(() =>
      result.current.functions.handleCodeChange("x".repeat(MAX_BODY_BYTES)),
    );
    await act(async () => result.current.functions.handleTranslate());

    expect(result.current.state.outputStatus).toBe(OutputStatus.TOO_LARGE);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
