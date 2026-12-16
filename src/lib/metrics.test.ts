import { describe, expect, it } from "vitest";
import {
  buildMetricsSnapshot,
  computeActivationRate,
  computeChurn,
  computeMrr,
  computeRetention,
  type MetricEvent,
} from "./metrics";

const events: MetricEvent[] = [
  { id: "1", userId: "a", name: "signup", createdAt: "2026-01-01T00:00:00Z" },
  { id: "2", userId: "b", name: "signup", createdAt: "2026-01-01T00:00:00Z" },
  { id: "3", userId: "a", name: "idea_generated", createdAt: "2026-01-02T00:00:00Z" },
  { id: "4", userId: "a", name: "session", createdAt: "2026-01-09T00:00:00Z" },
  { id: "5", userId: "b", name: "session", createdAt: "2026-01-02T00:00:00Z" },
  { id: "6", name: "waitlist_joined", createdAt: "2026-01-03T00:00:00Z" },
  { id: "7", userId: "a", name: "referral_converted", createdAt: "2026-01-15T00:00:00Z" },
];

describe("metrics", () => {
  it("computes activation as first idea or pitch over signups", () => {
    expect(computeActivationRate(events)).toBe(0.5);
  });

  it("computes 7-day retention only for eligible cohorts", () => {
    const now = new Date("2026-01-20T00:00:00Z");
    expect(computeRetention(events, { startDay: 7, endDay: 13 }, now)).toBe(0.5);
  });

  it("computes MRR from paid Pro only at $19", () => {
    expect(computeMrr(10)).toBe(190);
    expect(computeMrr(0)).toBe(0);
  });

  it("computes churn and builds a snapshot", () => {
    expect(computeChurn({ canceledThisMonth: 2, activeAtMonthStart: 10 })).toBe(0.2);
    expect(computeChurn({ canceledThisMonth: 0, activeAtMonthStart: 0 })).toBeNull();
    const snap = buildMetricsSnapshot({
      events,
      waitlistCount: 12,
      activePaidProCount: 4,
      canceledThisMonth: 1,
      activeAtMonthStart: 5,
      now: new Date("2026-01-20T00:00:00Z"),
    });
    expect(snap.signups).toBe(2);
    expect(snap.mrr).toBe(76);
    expect(snap.waitlistCount).toBe(12);
    expect(snap.referralsConverted).toBe(1);
    expect(snap.weeklySignups.length).toBe(8);
  });
});
