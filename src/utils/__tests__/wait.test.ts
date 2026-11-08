import { afterEach, describe, expect, it, vi } from "vitest";

import { wait } from "@/utils/wait";

describe("wait", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("завершается ровно через заданное время", async () => {
    vi.useFakeTimers();
    const onDone = vi.fn();

    wait(1000).then(onDone);

    await vi.advanceTimersByTimeAsync(999);
    expect(onDone).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(1);
    expect(onDone).toHaveBeenCalledOnce();
  });
});
