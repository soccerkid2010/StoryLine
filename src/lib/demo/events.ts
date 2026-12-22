import type { MetricEvent, MetricEventName } from "@/lib/metrics";
import { safeGetItem, safeSetItem } from "@/lib/demo/safe-storage";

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

let eventsCache: MetricEvent[] | null = null;
let waitlistCache: WaitlistEntry[] | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export function subscribeDemoEvents(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = safeGetItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  safeSetItem(key, JSON.stringify(value));
}

export function listDemoEvents(): MetricEvent[] {
  if (!eventsCache) {
    eventsCache = readJson<MetricEvent[]>(KEY, seedEvents());
  }
  return eventsCache;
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
  eventsCache = [next, ...events].slice(0, 500);
  writeJson(KEY, eventsCache);
  emit();
  return next;
}

export function listWaitlist(): WaitlistEntry[] {
  if (!waitlistCache) {
    waitlistCache = readJson<WaitlistEntry[]>(WAITLIST_KEY, []);
  }
  return waitlistCache;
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
  waitlistCache = [entry, ...existing];
  writeJson(WAITLIST_KEY, waitlistCache);
  trackDemoEvent("waitlist_joined", { props: { email, userType: input.userType } });
  emit();
  return { ok: true, entry };
}

function seedEvents(): MetricEvent[] {
  // Dated relative to DEMO_NOW (2026-03-15) so weekly table + retention demos look sensible.
  return [
    { id: "s1", userId: "persona-brightline", name: "signup", createdAt: "2026-02-20T12:00:00Z" },
    { id: "s2", userId: "persona-homecourt", name: "signup", createdAt: "2026-02-22T12:00:00Z" },
    {
      id: "s3",
      userId: "persona-brightline",
      name: "idea_generated",
      createdAt: "2026-02-21T12:00:00Z",
    },
    { id: "s4", userId: "persona-brightline", name: "session", createdAt: "2026-03-01T12:00:00Z" },
    {
      id: "s5",
      userId: "persona-brightline",
      name: "pitch_generated",
      createdAt: "2026-02-22T15:00:00Z",
    },
    { id: "s6", userId: "persona-brightline", name: "pro_started", createdAt: "2026-02-25T12:00:00Z" },
    {
      id: "s7",
      userId: "persona-brightline",
      name: "referral_converted",
      createdAt: "2026-03-05T12:00:00Z",
    },
    { id: "s8", name: "waitlist_joined", createdAt: "2026-03-01T12:00:00Z" },
  ];
}
