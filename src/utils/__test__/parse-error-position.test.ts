import { describe, expect, it } from "vitest";

import { parseErrorPosition } from "@/utils/parse-error-position";

describe("parseErrorPosition", () => {
  it("достаёт строку, столбец и текст ошибки", () => {
    const message =
      "строка 8, столбец 16: ожидалось выражение (обнаружено: ';')";

    expect(parseErrorPosition(message)).toEqual({
      line: 8,
      byteColumn: 16,
      text: "ожидалось выражение (обнаружено: ';')",
    });
  });

  it("возвращает null, если позиции нет", () => {
    expect(parseErrorPosition("internal error")).toBeNull();
  });

  it("ищет позицию только в начале сообщения", () => {
    expect(
      parseErrorPosition("ошибка: строка 8, столбец 16: что-то не так"),
    ).toBeNull();
  });
});
