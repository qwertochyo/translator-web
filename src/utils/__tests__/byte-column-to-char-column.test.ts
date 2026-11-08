import { describe, expect, it } from "vitest";

import { byteColumnToCharColumn } from "@/utils/byte-column-to-char-column";

describe("byteColumnToCharColumn", () => {
  it("не меняет столбец в строке из латиницы", () => {
    expect(byteColumnToCharColumn("int x = ;", 9)).toBe(9);
  });

  it("учитывает, что кириллица занимает 2 байта", () => {
    expect(byteColumnToCharColumn('cout << "привет" << ;', 27)).toBe(21);
  });

  it("первый столбец остаётся первым", () => {
    expect(byteColumnToCharColumn("привет", 1)).toBe(1);
  });
});
