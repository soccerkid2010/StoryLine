export type MetricEventName =
  | "signup"
  | "idea_generated"
  | "pitch_generated"
  | "session"
  | "pro_started"
  | "pro_canceled"
  | "waitlist_joined"
  | "referral_converted";

export type MetricEvent = {
  id: string;
  userId?: string | null;
  name: MetricEventName;
  props?: Record<string, unknown>;
  createdAt: string;
};

export type MetricsSnapshot = {
  signups: number;
  activationRate: number;
  retention7d: number | null;
  retention30d: number | null;
  mrr: number;
  churn: number | null;
  waitlistCount: number;
  referralsConverted: number;
  weeklySignups: { weekStart: string; count: number }[];
};

const PRO_PRICE = 19;

function dayDiff(a: Date, b: Date) {
  return Math.floor((b.getTime() - a.getTime()) / 86400000);
}

export function computeActivationRate(events: MetricEvent[]): number {
  const signups = events.filter((e) => e.name === "signup" && e.userId);
  if (!signups.length) return 0;
  const activated = new Set<string>();
  for (const e of events) {
    if (
      e.userId &&
      (e.name === "idea_generated" || e.name === "pitch_generated")
    ) {
      activated.add(e.userId);
    }
  }
  const activatedSignups = signups.filter((s) => s.userId && activated.has(s.userId));
  return activatedSignups.length / signups.length;
}

export function computeRetention(
  events: MetricEvent[],
  window: { startDay: number; endDay: number },
  now = new Date(),
): number | null {
  const signups = events.filter((e) => e.name === "signup" && e.userId);
  const eligible = signups.filter((s) => {
    const age = dayDiff(new Date(s.createdAt), now);
    return age >= window.startDay;
  });
  if (!eligible.length) return null;

  let retained = 0;
  for (const s of eligible) {
    const signupDay = new Date(s.createdAt);
    const hasSession = events.some((e) => {
      if (e.name !== "session" || e.userId !== s.userId) return false;
      const d = dayDiff(signupDay, new Date(e.createdAt));
      return d >= window.startDay && d <= window.endDay;
    });
    if (hasSession) retained += 1;
  }
  return retained / eligible.length;
}

/** Active paid Pro × $19 — exclude comped and referral free months. */
export function computeMrr(activePaidProCount: number): number {
  return Math.max(0, activePaidProCount) * PRO_PRICE;
}

export function computeChurn(input: {
  canceledThisMonth: number;
  activeAtMonthStart: number;
}): number | null {
  if (input.activeAtMonthStart <= 0) return null;
  return input.canceledThisMonth / input.activeAtMonthStart;
}

export function weeklySignupTable(
  events: MetricEvent[],
  weeks = 8,
  now = new Date(),
): { weekStart: string; count: number }[] {
  const rows: { weekStart: string; count: number }[] = [];
  for (let i = weeks - 1; i >= 0; i--) {
    const end = new Date(now);
    end.setUTCDate(end.getUTCDate() - i * 7);
    const start = new Date(end);
    start.setUTCDate(start.getUTCDate() - 6);
    start.setUTCHours(0, 0, 0, 0);
    const endExclusive = new Date(start);
    endExclusive.setUTCDate(endExclusive.getUTCDate() + 7);
    const count = events.filter((e) => {
      if (e.name !== "signup") return false;
      const t = new Date(e.createdAt).getTime();
      return t >= start.getTime() && t < endExclusive.getTime();
    }).length;
    rows.push({ weekStart: start.toISOString().slice(0, 10), count });
  }
  return rows;
}

export function buildMetricsSnapshot(input: {
  events: MetricEvent[];
  waitlistCount: number;
  activePaidProCount: number;
  canceledThisMonth: number;
  activeAtMonthStart: number;
  now?: Date;
}): MetricsSnapshot {
  const now = input.now;
  return {
    signups: input.events.filter((e) => e.name === "signup").length,
    activationRate: computeActivationRate(input.events),
    retention7d: now
      ? computeRetention(input.events, { startDay: 7, endDay: 13 }, now)
      : null,
    retention30d: now
      ? computeRetention(input.events, { startDay: 30, endDay: 59 }, now)
      : null,
    mrr: computeMrr(input.activePaidProCount),
    churn: computeChurn({
      canceledThisMonth: input.canceledThisMonth,
      activeAtMonthStart: input.activeAtMonthStart,
    }),
    waitlistCount: input.waitlistCount,
    referralsConverted: input.events.filter((e) => e.name === "referral_converted")
      .length,
    weeklySignups: now ? weeklySignupTable(input.events, 8, now) : [],
  };
}
