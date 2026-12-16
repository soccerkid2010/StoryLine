import type { MetricEvent, MetricEventName } from "@/lib/metrics";

const KEY = "storyline.demo.events";
const WAITLIST_KEY = "storyline.demo.waitlist";

export type WaitlistEntry = {
  id: string;
  email: string;
  userType: "creator" | "athlete" | null;
  source: string;
  referralCode?: string;
  createdAt: string;
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function listDemoEvents(): MetricEvent[] {
  return readJson<MetricEvent[]>(KEY, seedEvents());
}

export function trackDemoEvent(
  name: MetricEventName,
  props?: { userId?: string | null; props?: Record<string, unknown> },
) {
  const events = listDemoEvents();
  const next: MetricEvent = {
    id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    userId: props?.userId ?? null,
    name,
    props: props?.props,
    createdAt: new Date().toISOString(),
  };
  writeJson(KEY, [next, ...events].slice(0, 500));
  return next;
}

export function listWaitlist(): WaitlistEntry[] {
  return readJson<WaitlistEntry[]>(WAITLIST_KEY, []);
}

export function joinWaitlist(input: {
  email: string;
  userType: "creator" | "athlete" | null;
  source?: string;
  referralCode?: string;
}): { ok: true; entry: WaitlistEntry } | { ok: false; error: string } {
  const email = input.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Enter a valid email." };
  }
  const existing = listWaitlist();
  if (existing.some((e) => e.email === email)) {
    return { ok: false, error: "You're already on the waitlist." };
  }
  const entry: WaitlistEntry = {
    id: `wl-${Date.now()}`,
    email,
    userType: input.userType,
    source: input.source ?? "waitlist",
    referralCode: input.referralCode,
    createdAt: new Date().toISOString(),
  };
  writeJson(WAITLIST_KEY, [entry, ...existing]);
  trackDemoEvent("waitlist_joined", { props: { email, userType: input.userType } });
  return { ok: true, entry };
}

function seedEvents(): MetricEvent[] {
  return [
    { id: "s1", userId: "demo-maya", name: "signup", createdAt: "2026-01-10T12:00:00Z" },
    { id: "s2", userId: "demo-jordan", name: "signup", createdAt: "2026-01-12T12:00:00Z" },
    {
      id: "s3",
      userId: "demo-maya",
      name: "idea_generated",
      createdAt: "2026-01-11T12:00:00Z",
    },
    { id: "s4", userId: "demo-maya", name: "session", createdAt: "2026-01-18T12:00:00Z" },
    {
      id: "s5",
      userId: "demo-maya",
      name: "pitch_generated",
      createdAt: "2026-01-12T15:00:00Z",
    },
    { id: "s6", userId: "demo-maya", name: "pro_started", createdAt: "2026-01-20T12:00:00Z" },
    {
      id: "s7",
      userId: "demo-maya",
      name: "referral_converted",
      createdAt: "2026-02-01T12:00:00Z",
    },
    { id: "s8", name: "waitlist_joined", createdAt: "2026-01-05T12:00:00Z" },
  ];
}
