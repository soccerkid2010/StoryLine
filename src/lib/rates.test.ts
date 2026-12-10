import { describe, expect, it } from "vitest";
import { calculateRate, formatRateRange } from "./rates";

describe("calculateRate", () => {
  it("returns UGC ranges under 1k", () => {
    const r = calculateRate({
      followers: 800,
      engagementRate: 5,
      deliverable: "tiktok_video",
    });
    expect(r.tier).toBe("ugc");
    expect(r.low).toBeLessThan(r.high);
  });

  it("scales with engagement", () => {
    const low = calculateRate({
      followers: 20000,
      engagementRate: 2,
      deliverable: "ig_post",
    });
    const high = calculateRate({
      followers: 20000,
      engagementRate: 8,
      deliverable: "ig_reel",
    });
    expect(high.high).toBeGreaterThan(low.high);
  });

  it("formats ranges", () => {
    const r = calculateRate({
      followers: 5000,
      engagementRate: 4,
      deliverable: "x_post",
    });
    expect(formatRateRange(r)).toMatch(/^\$\d/);
  });
});
