import { afterEach, describe, expect, it, vi } from "vitest";
import { safeGetItem, safeSetItem } from "./safe-storage";

describe("safeStorage", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("falls back to memory when localStorage throws", () => {
    vi.stubGlobal("window", {
      localStorage: {
        getItem() {
          throw new Error("blocked");
        },
        setItem() {
          throw new Error("blocked");
        },
      },
    });

    expect(() => safeSetItem("storyline.test", "ok")).not.toThrow();
    expect(safeGetItem("storyline.test")).toBe("ok");
  });
});
