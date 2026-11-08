import { describe, expect, it } from "vitest";

import { getBodySize } from "@/utils/get-body-size";

describe("getBodySize", () => {
  it("считает и обёртку JSON", () => {
    // {"code":""} — 11 байт
    expect(getBodySize("")).toBe(11);
  });

  it.each([
    ["a", 12],
    ["я", 13],
    ["\n", 13],
    ['"', 13],
  ])("%j → %i байт", (code, expected) => {
    expect(getBodySize(code)).toBe(expected);
  });
});
