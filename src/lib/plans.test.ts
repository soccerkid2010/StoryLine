import { describe, expect, it } from "vitest";
import {
  canConsume,
  getEffectivePlan,
  getFeatures,
  getLimit,
  hasFeature,
  isWithinHistoryWindow,
  PRO_PRICE_USD,
  remaining,
} from "./plans";

describe("plans", () => {
  it("prices Pro at $19/mo", () => {
    expect(PRO_PRICE_USD).toBe(19);
  });

  it("enforces free limits and zeros brand matches", () => {
    expect(getLimit("free", "idea_runs")).toBe(5);
    expect(getLimit("free", "brand_matches")).toBe(0);
    expect(canConsume("free", "idea_runs", 5)).toBe(false);
    expect(canConsume("free", "brand_matches", 0)).toBe(false);
    expect(remaining("free", "idea_runs", 3)).toBe(2);
  });

  it("allows pro unlimited story regens and brand matches", () => {
    expect(getLimit("pro", "story_regens")).toBe("unlimited");
    expect(canConsume("pro", "story_regens", 999)).toBe(true);
    expect(canConsume("pro", "brand_matches", 0)).toBe(true);
  });

  it("gates Pro features for free vs pro", () => {
    expect(hasFeature("free", "brandSuggestions")).toBe(false);
    expect(hasFeature("free", "pitchTracker")).toBe(false);
    expect(hasFeature("free", "mediaKit")).toBe(false);
    expect(hasFeature("free", "fullRateCalculator")).toBe(false);
    expect(hasFeature("free", "prioritySupport")).toBe(false);
    expect(hasFeature("pro", "brandSuggestions")).toBe(true);
    expect(hasFeature("pro", "pitchTracker")).toBe(true);
    expect(hasFeature("pro", "mediaKit")).toBe(true);
    expect(hasFeature("pro", "fullRateCalculator")).toBe(true);
    expect(hasFeature("pro", "prioritySupport")).toBe(true);
    expect(getFeatures("free").rateCalculator).toBe("basic");
    expect(getFeatures("pro").rateCalculator).toBe("full");
    expect(getFeatures("free").historyDays).toBe(30);
    expect(getFeatures("pro").historyDays).toBeNull();
  });

  it("treats active referral/comp pro_until as effective Pro", () => {
    const now = new Date("2026-03-01T00:00:00Z");
    expect(
      getEffectivePlan({
        plan: "free",
        planSource: "referral",
        proUntil: "2026-04-01T00:00:00Z",
        now,
      }),
    ).toBe("pro");
    expect(
      getEffectivePlan({
        plan: "free",
        planSource: "referral",
        proUntil: "2026-02-01T00:00:00Z",
        now,
      }),
    ).toBe("free");
    expect(getEffectivePlan({ plan: "pro", now })).toBe("pro");
  });

  it("limits Free history to last 30 days", () => {
    const now = new Date("2026-03-15T12:00:00Z");
    expect(isWithinHistoryWindow("2026-03-01T00:00:00Z", "free", now)).toBe(true);
    expect(isWithinHistoryWindow("2026-02-01T00:00:00Z", "free", now)).toBe(false);
    expect(isWithinHistoryWindow("2026-02-01T00:00:00Z", "pro", now)).toBe(true);
  });
});
