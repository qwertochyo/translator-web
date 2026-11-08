import { describe, expect, it } from "vitest";

import { formatLineCount } from "@/utils/format-line-count";

describe("formatLineCount", () => {
  it.each([
    [0, "0 строк"],
    [1, "1 строка"],
    [2, "2 строки"],
    [5, "5 строк"],
    [11, "11 строк"],
    [21, "21 строка"],
    [22, "22 строки"],
  ])("%i → %s", (count, expected) => {
    expect(formatLineCount(count)).toBe(expected);
  });
});
