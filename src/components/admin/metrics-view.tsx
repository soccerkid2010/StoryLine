"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { AccentDot } from "@/components/ui/accents";
import { useDemo } from "@/components/demo/demo-provider";
import { DEMO_NOW } from "@/lib/demo/clock";
import { buildMetricsSnapshot } from "@/lib/metrics";
import {
  listDemoEvents,
  listWaitlist,
  subscribeDemoEvents,
} from "@/lib/demo/events";
import { Providers } from "@/components/providers";

function MetricsInner() {
  const { ready, state } = useDemo();
  const events = useSyncExternalStore(
    subscribeDemoEvents,
    listDemoEvents,
    listDemoEvents,
  );
  const waitlist = useSyncExternalStore(
    subscribeDemoEvents,
    listWaitlist,
    listWaitlist,
  );

  const snap = useMemo(
    () =>
      buildMetricsSnapshot({
        events,
        waitlistCount: Math.max(waitlist.length, 1),
        activePaidProCount: 4,
        canceledThisMonth: 1,
        activeAtMonthStart: 5,
        now: DEMO_NOW,
      }),
    [events, waitlist.length],
  );

  if (!ready) return <p className="mt-8 text-ink-muted">Loading…</p>;
  if (!state.profile.isAdmin) {
    return (
      <div className="mt-16 text-center">
        <h1 className="text-2xl font-semibold">Not found</h1>
        <p className="mt-2 text-ink-muted">Admin metrics require an admin profile.</p>
        <p className="mt-2 text-sm text-ink-muted">
          In demo, switch to Demo Creator (admin) from the app banner, then reopen this page.
        </p>
        <Link href="/dashboard" className="mt-4 inline-block text-primary">
          ← Dashboard
        </Link>
      </div>
    );
  }

  const cards = [
    { label: "Signups", value: String(snap.signups) },
    { label: "Activation", value: `${Math.round(snap.activationRate * 100)}%` },
    {
      label: "7-day retention",
      value: snap.retention7d == null ? "—" : `${Math.round(snap.retention7d * 100)}%`,
    },
    {
      label: "30-day retention",
      value: snap.retention30d == null ? "—" : `${Math.round(snap.retention30d * 100)}%`,
    },
    { label: "MRR", value: `$${snap.mrr}` },
    {
      label: "Churn",
      value: snap.churn == null ? "—" : `${Math.round(snap.churn * 100)}%`,
    },
    { label: "Waitlist", value: String(snap.waitlistCount) },
    { label: "Referrals converted", value: String(snap.referralsConverted) },
  ];

  return (
    <div className="mt-6 space-y-8">
      <div>
        <p className="flex items-center gap-2 font-label text-[11px] text-accent">
          <AccentDot />
          Admin only
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Product metrics</h1>
        <p className="mt-2 text-ink-muted">
          Demo snapshot from local events. Live mode queries `events` with the service role.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <article key={c.label} className="slab-3d slab-float p-5">
            <p className="font-label text-[11px] text-accent">{c.label}</p>
            <p className="mt-2 text-3xl font-semibold text-primary">{c.value}</p>
          </article>
        ))}
      </div>
      <section className="slab-3d slab-float p-5">
        <h2 className="text-lg font-semibold">Weekly signups</h2>
        <table className="mt-4 w-full text-left text-sm">
          <thead>
            <tr className="text-ink-muted">
              <th className="pb-2 font-medium">Week starting</th>
              <th className="pb-2 font-medium">Signups</th>
            </tr>
          </thead>
          <tbody>
            {snap.weeklySignups.map((row) => (
              <tr key={row.weekStart} className="border-t border-border">
                <td className="py-2 font-mono text-xs">{row.weekStart}</td>
                <td className="py-2 text-primary">{row.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export function AdminMetricsGate() {
  return (
    <Providers>
      <MetricsInner />
    </Providers>
  );
}
