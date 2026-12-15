"use client";

import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { AccentChip, AccentDot, ProgressBar } from "@/components/ui/accents";
import { useDemo } from "@/components/demo/demo-provider";
import { PLAN_LIMITS, PRO_PRICE_USD, usageLabel, type UsageKind } from "@/lib/plans";

const KINDS: UsageKind[] = ["idea_runs", "pitches", "find_me", "story_regens", "brand_matches"];

export function BillingView() {
  const { ready, state, setState, reset } = useDemo();
  if (!ready) return <p className="text-ink-muted">Loading…</p>;

  return (
    <>
      <PageHeader
        eyebrow="Account"
        title="Plan, usage,"
        accent="billing"
        description="Demo toggles plan locally. Stripe wires up when keys exist."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <section className="slab-3d slab-float space-y-3 p-5">
          <div className="flex flex-wrap items-center gap-2">
            <p className="flex items-center gap-2 font-label text-[11px] text-accent">
              <AccentDot />
              Current plan
            </p>
            <AccentChip>{state.profile.plan}</AccentChip>
          </div>
          <h2 className="text-2xl font-semibold capitalize">
            {state.profile.plan}
            {state.profile.plan === "pro" ? (
              <span className="ml-2 text-base font-normal text-ink-muted">${PRO_PRICE_USD}/mo</span>
            ) : null}
          </h2>
          <Button
            onClick={() =>
              setState((prev) => ({
                ...prev,
                profile: {
                  ...prev.profile,
                  plan: prev.profile.plan === "free" ? "pro" : "free",
                },
              }))
            }
          >
            {state.profile.plan === "free" ? "Upgrade to Pro (demo)" : "Downgrade to Free (demo)"}
          </Button>
        </section>
        <section className="slab-3d slab-float p-5">
          <p className="flex items-center gap-2 font-label text-[11px] text-accent">
            <AccentDot />
            Usage this period
          </p>
          <ul className="mt-3 space-y-3 text-sm">
            {KINDS.map((k) => {
              const limit = PLAN_LIMITS[state.profile.plan][k];
              const used = state.usage[k] ?? 0;
              return (
                <li key={k} className="space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <span>{usageLabel(k)}</span>
                    <span className="font-mono text-xs text-primary">
                      {used} / {limit === "unlimited" ? "∞" : limit}
                    </span>
                  </div>
                  <ProgressBar value={used} max={limit} />
                </li>
              );
            })}
          </ul>
        </section>
        <section className="slab-3d slab-float space-y-3 p-5 md:col-span-2">
          <h2 className="text-lg font-semibold">Delete my data</h2>
          <p className="text-sm text-ink-muted">Resets demo localStorage for this persona.</p>
          <Button
            variant="danger"
            onClick={() => {
              if (confirm("Delete demo data and reset?")) reset();
            }}
          >
            Delete my data
          </Button>
        </section>
      </div>
    </>
  );
}
