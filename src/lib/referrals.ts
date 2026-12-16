export type ReferralStatus = "signed_up" | "converted" | "rewarded";

export type ReferralRecord = {
  id: string;
  referrerId: string;
  referredId: string;
  code: string;
  status: ReferralStatus;
  convertedAt?: string;
  rewardedAt?: string;
  createdAt: string;
};

export type ReferralProfile = {
  id: string;
  referralCode: string;
  plan: "free" | "pro";
  planSource?: "stripe" | "comp" | "referral" | null;
  proUntil?: string | null;
};

export type RewardResult = {
  ok: boolean;
  alreadyRewarded: boolean;
  referral: ReferralRecord;
  referrer: ReferralProfile;
};

function addOneMonth(from: Date): Date {
  const d = new Date(from);
  d.setUTCMonth(d.getUTCMonth() + 1);
  return d;
}

/** Pure helper: create a signed_up referral when a friend uses ?ref=code. */
export function createSignupReferral(input: {
  referrer: ReferralProfile;
  referredId: string;
  code: string;
  now?: Date;
}): { ok: true; referral: ReferralRecord } | { ok: false; error: string } {
  if (input.referrer.id === input.referredId) {
    return { ok: false, error: "Cannot refer yourself" };
  }
  if (input.code !== input.referrer.referralCode) {
    return { ok: false, error: "Invalid referral code" };
  }
  const now = input.now ?? new Date();
  return {
    ok: true,
    referral: {
      id: `ref-${input.referredId}`,
      referrerId: input.referrer.id,
      referredId: input.referredId,
      code: input.code,
      status: "signed_up",
      createdAt: now.toISOString(),
    },
  };
}

/**
 * Idempotent reward on paid Pro conversion.
 * Webhook retries must not grant a second free month once status is rewarded.
 */
export function applyReferralConversionReward(input: {
  referral: ReferralRecord;
  referrer: ReferralProfile;
  now?: Date;
}): RewardResult {
  const now = input.now ?? new Date();
  if (input.referral.status === "rewarded") {
    return {
      ok: true,
      alreadyRewarded: true,
      referral: input.referral,
      referrer: input.referrer,
    };
  }

  const converted: ReferralRecord = {
    ...input.referral,
    status: "converted",
    convertedAt: input.referral.convertedAt ?? now.toISOString(),
  };

  const existingUntil = input.referrer.proUntil
    ? new Date(input.referrer.proUntil)
    : null;
  const base =
    existingUntil && existingUntil.getTime() > now.getTime() ? existingUntil : now;
  const nextUntil = addOneMonth(base);

  const referrer: ReferralProfile = {
    ...input.referrer,
    plan: input.referrer.plan === "pro" ? "pro" : "free",
    planSource: input.referrer.plan === "pro" ? input.referrer.planSource ?? "stripe" : "referral",
    proUntil: nextUntil.toISOString(),
  };

  const rewarded: ReferralRecord = {
    ...converted,
    status: "rewarded",
    rewardedAt: now.toISOString(),
  };

  return {
    ok: true,
    alreadyRewarded: false,
    referral: rewarded,
    referrer,
  };
}

export function buildReferralLink(appUrl: string, code: string) {
  const base = appUrl.replace(/\/$/, "");
  return `${base}/signup?ref=${encodeURIComponent(code)}`;
}

export function makeReferralCode(handle: string) {
  const clean = handle.replace(/[^a-zA-Z0-9]/g, "").slice(0, 10) || "creator";
  return `${clean.toLowerCase()}${Math.abs(hash(handle) % 9000) + 1000}`;
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}
