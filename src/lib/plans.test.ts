import { describe, expect, it } from "vitest";
import { canConsume, getLimit, remaining } from "./plans";

describe("plans", () => {
  it("enforces free limits", () => {
    expect(getLimit("free", "idea_runs")).toBe(5);
    expect(canConsume("free", "idea_runs", 5)).toBe(false);
    expect(remaining("free", "idea_runs", 3)).toBe(2);
  });

  it("allows pro unlimited story regens", () => {
    expect(getLimit("pro", "story_regens")).toBe("unlimited");
    expect(canConsume("pro", "story_regens", 999)).toBe(true);
  });
});
