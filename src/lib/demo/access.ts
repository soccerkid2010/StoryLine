import { getEffectivePlan, hasFeature, type PlanFeature, type PlanId } from "@/lib/plans";
import type { DemoProfile } from "./types";

export function effectivePlanFromProfile(profile: DemoProfile, now?: Date): PlanId {
  return getEffectivePlan({
    plan: profile.plan,
    planSource: profile.planSource,
    proUntil: profile.proUntil,
    now,
  });
}

export function profileHasFeature(profile: DemoProfile, feature: PlanFeature, now?: Date) {
  return hasFeature(effectivePlanFromProfile(profile, now), feature);
}
