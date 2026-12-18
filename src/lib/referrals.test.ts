import { describe, expect, it } from "vitest";
import {
  applyReferralConversionReward,
  createSignupReferral,
} from "./referrals";

const referrer = {
  id: "user-a",
  referralCode: "brightline91",
  plan: "free" as const,
  planSource: null,
  proUntil: null,
};

describe("referrals", () => {
  it("creates a signed_up referral and blocks self-referral", () => {
    const ok = createSignupReferral({
      referrer,
      referredId: "user-b",
      code: "brightline91",
      now: new Date("2026-03-01T00:00:00Z"),
    });
    expect(ok.ok).toBe(true);
    if (ok.ok) expect(ok.referral.status).toBe("signed_up");

    const self = createSignupReferral({
      referrer,
      referredId: "user-a",
      code: "brightline91",
    });
    expect(self.ok).toBe(false);
  });

  it("grants one free Pro month and stays idempotent on retry", () => {
    const created = createSignupReferral({
      referrer,
      referredId: "user-b",
      code: "brightline91",
      now: new Date("2026-03-01T00:00:00Z"),
    });
    expect(created.ok).toBe(true);
    if (!created.ok) return;

    const first = applyReferralConversionReward({
      referral: created.referral,
      referrer,
      now: new Date("2026-03-10T00:00:00Z"),
    });
    expect(first.alreadyRewarded).toBe(false);
    expect(first.referral.status).toBe("rewarded");
    expect(first.referrer.planSource).toBe("referral");
    expect(first.referrer.proUntil).toBe("2026-04-10T00:00:00.000Z");

    const retry = applyReferralConversionReward({
      referral: first.referral,
      referrer: first.referrer,
      now: new Date("2026-03-11T00:00:00Z"),
    });
    expect(retry.alreadyRewarded).toBe(true);
    expect(retry.referrer.proUntil).toBe(first.referrer.proUntil);
  });

  it("extends an existing pro_until instead of replacing it", () => {
    const created = createSignupReferral({
      referrer: { ...referrer, proUntil: "2026-05-01T00:00:00Z" },
      referredId: "user-c",
      code: "brightline91",
      now: new Date("2026-03-01T00:00:00Z"),
    });
    if (!created.ok) throw new Error("expected ok");
    const rewarded = applyReferralConversionReward({
      referral: created.referral,
      referrer: { ...referrer, proUntil: "2026-05-01T00:00:00Z" },
      now: new Date("2026-03-10T00:00:00Z"),
    });
    expect(rewarded.referrer.proUntil).toBe("2026-06-01T00:00:00.000Z");
  });
});
