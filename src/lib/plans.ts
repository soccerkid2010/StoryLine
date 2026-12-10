export type PlanId = "free" | "pro";
export type UsageKind =
  | "idea_runs"
  | "pitches"
  | "find_me"
  | "story_regens"
  | "brand_matches";

export const PRO_PRICE_USD = 10;

export const PLAN_LIMITS: Record<
  PlanId,
  Record<UsageKind, number | "unlimited">
> = {
  free: {
    idea_runs: 5,
    pitches: 3,
    find_me: 1,
    story_regens: 3,
    brand_matches: 1,
  },
  pro: {
    idea_runs: 100,
    pitches: 100,
    find_me: 10,
    story_regens: "unlimited",
    brand_matches: "unlimited",
  },
};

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
