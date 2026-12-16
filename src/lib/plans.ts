export type PlanId = "free" | "pro";
export type UsageKind =
  | "idea_runs"
  | "pitches"
  | "find_me"
  | "story_regens"
  | "brand_matches";

export type PlanFeature =
  | "brandSuggestions"
  | "pitchTracker"
  | "mediaKit"
  | "prioritySupport"
  | "fullRateCalculator";

export type PlanFeatures = {
  rateCalculator: "basic" | "full";
  /** Free: last N days. Pro: null = full history. */
  historyDays: number | null;
  brandSuggestions: boolean;
  pitchTracker: boolean;
  mediaKit: boolean;
  prioritySupport: boolean;
};

/** Keep in sync with supabase/migrations/0001_init.sql */
export const PRO_PRICE_USD = 19;

export const PLAN_LIMITS: Record<
  PlanId,
  Record<UsageKind, number | "unlimited">
> = {
  free: {
    idea_runs: 5,
    pitches: 3,
    find_me: 1,
    story_regens: 3,
    brand_matches: 0,
  },
  pro: {
    idea_runs: 100,
    pitches: 100,
    find_me: 10,
    story_regens: "unlimited",
    brand_matches: "unlimited",
  },
};

export const PLAN_FEATURES: Record<PlanId, PlanFeatures> = {
  free: {
    rateCalculator: "basic",
    historyDays: 30,
    brandSuggestions: false,
    pitchTracker: false,
    mediaKit: false,
    prioritySupport: false,
  },
  pro: {
    rateCalculator: "full",
    historyDays: null,
    brandSuggestions: true,
    pitchTracker: true,
    mediaKit: true,
    prioritySupport: true,
  },
};

export type EffectivePlanInput = {
  plan: PlanId;
  planSource?: "stripe" | "comp" | "referral" | null;
  proUntil?: string | null;
  now?: Date;
};

/** Resolves paid Pro or an active referral/comp free month into an effective plan. */
export function getEffectivePlan(input: EffectivePlanInput): PlanId {
  if (input.plan === "pro") return "pro";
  if (!input.proUntil) return "free";
  const until = Date.parse(input.proUntil);
  if (Number.isNaN(until)) return "free";
  const nowMs = input.now ? input.now.getTime() : Date.now();
  return until > nowMs ? "pro" : "free";
}

export function getFeatures(plan: PlanId): PlanFeatures {
  return PLAN_FEATURES[plan];
}

export function hasFeature(plan: PlanId, feature: PlanFeature): boolean {
  const features = getFeatures(plan);
  switch (feature) {
    case "brandSuggestions":
      return features.brandSuggestions;
    case "pitchTracker":
      return features.pitchTracker;
    case "mediaKit":
      return features.mediaKit;
    case "prioritySupport":
      return features.prioritySupport;
    case "fullRateCalculator":
      return features.rateCalculator === "full";
    default:
      return false;
  }
}

export function getLimit(plan: PlanId, kind: UsageKind) {
  return PLAN_LIMITS[plan][kind];
}

export function remaining(plan: PlanId, kind: UsageKind, used: number) {
  const limit = getLimit(plan, kind);
  if (limit === "unlimited") return "unlimited" as const;
  return Math.max(0, limit - used);
}

export function canConsume(plan: PlanId, kind: UsageKind, used: number) {
  const left = remaining(plan, kind, used);
  return left === "unlimited" || left > 0;
}

export function usageLabel(kind: UsageKind) {
  const map: Record<UsageKind, string> = {
    idea_runs: "Idea runs",
    pitches: "Pitches",
    find_me: "Find me online",
    story_regens: "Story regenerations",
    brand_matches: "Brand matches",
  };
  return map[kind];
}

export function upgradeCopy(feature: string) {
  return `${feature} are part of Pro, $${PRO_PRICE_USD}/mo`;
}

/** Filter history items for Free (last N days) vs Pro (all). */
export function isWithinHistoryWindow(
  createdAt: string | undefined,
  plan: PlanId,
  now?: Date,
): boolean {
  const days = getFeatures(plan).historyDays;
  if (days == null) return true;
  if (!createdAt) return true;
  const t = Date.parse(createdAt);
  if (Number.isNaN(t)) return true;
  const nowMs = now ? now.getTime() : Date.now();
  const cutoff = nowMs - days * 86400000;
  return t >= cutoff;
}
