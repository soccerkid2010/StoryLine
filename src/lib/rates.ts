export type Deliverable =
  | "ig_post"
  | "ig_reel"
  | "ig_story"
  | "tiktok_video"
  | "yt_integration"
  | "yt_short"
  | "x_post"
  | "x_thread"
  | "appearance";

export type RateInput = {
  followers: number;
  engagementRate: number;
  nicheBenchmarkEngagement?: number;
  deliverable: Deliverable;
  isAthlete?: boolean;
  includeUsageRightsNote?: boolean;
};

export type RateResult = {
  low: number;
  high: number;
  tier: "ugc" | "nano" | "micro" | "mid";
  explanation: string;
  notes: string[];
};

const DELIVERABLE_MULT: Record<Deliverable, number> = {
  ig_post: 1,
  ig_reel: 1.25,
  ig_story: 0.35,
  tiktok_video: 1.15,
  yt_integration: 2.5,
  yt_short: 0.9,
  x_post: 0.4,
  x_thread: 0.7,
  appearance: 1.5,
};

function followerTier(followers: number) {
  if (followers < 1000) return { tier: "ugc" as const, base: 75 };
  if (followers < 10000) return { tier: "nano" as const, base: 150 };
  if (followers < 50000) return { tier: "micro" as const, base: 400 };
  return { tier: "mid" as const, base: 1200 };
}

export function calculateRate(input: RateInput): RateResult {
  const benchmark = input.nicheBenchmarkEngagement ?? 3.5;
  const { tier, base } = followerTier(input.followers);
  const engMult = Math.min(
    2.2,
    Math.max(0.7, input.engagementRate / Math.max(benchmark, 0.1)),
  );
  const delivMult = DELIVERABLE_MULT[input.deliverable];
  const mid = Math.round(base * engMult * delivMult);
  const low = Math.round(mid * 0.75);
  const high = Math.round(mid * 1.35);
  const notes: string[] = [];
  if (tier === "ugc") {
    notes.push(
      "Under 1k followers: showing UGC / starter ranges instead of pure follower pricing.",
    );
  }
  if (input.isAthlete && input.deliverable === "appearance") {
    notes.push(
      "Athlete local-market / appearance rate — confirm school NIL rules before quoting.",
    );
  }
  if (input.includeUsageRightsNote) {
    notes.push(
      "Usage rights or exclusivity typically add 20–100% — negotiate separately.",
    );
  }
  const explanation =
    tier === "ugc"
      ? `Starter/UGC range for ${input.deliverable.replaceAll("_", " ")} based on early-audience pricing.`
      : `Base $${base} (${tier}) × engagement ${engMult.toFixed(2)}× × deliverable ${delivMult}×.`;
  return { low, high, tier, explanation, notes };
}

export function formatRateRange(result: RateResult) {
  return `$${result.low.toLocaleString()}–$${result.high.toLocaleString()}`;
}
