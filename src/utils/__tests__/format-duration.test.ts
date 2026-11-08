import { describe, expect, it } from "vitest";

import { formatDuration } from "@/utils/format-duration";

describe("formatDuration", () => {
  it.each([
    [53.4, "53 мс"],
    [999.4, "999 мс"],
    [999.6, "1 с"],
    [1000, "1 с"],
    [1234, "1,2 с"],
  ])("%d мс → %s", (ms, expected) => {
    expect(formatDuration(ms)).toBe(expected);
  });
});
