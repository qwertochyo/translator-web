import { describe, expect, it } from "vitest";

import { formatBytes } from "@/utils/format-bytes";

const NBSP = "\u00A0";

describe("formatBytes", () => {
  it.each([
    [0, `0${NBSP}Б`],
    [1023, `1023${NBSP}Б`],
    [1024, `1${NBSP}КБ`],
    [65536, `64${NBSP}КБ`],
    [73011, `71,3${NBSP}КБ`],
  ])("%i байт → %s", (bytes, expected) => {
    expect(formatBytes(bytes)).toBe(expected);
  });
});
