"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { AccentChip, AccentDot, ProgressBar } from "@/components/ui/accents";
import { Textarea } from "@/components/ui/input";
import { useDemo } from "@/components/demo/demo-provider";
import { effectivePlanFromProfile, profileHasFeature } from "@/lib/demo/access";
import {
  getLimit,
  PLAN_FEATURES,
  PRO_PRICE_USD,
  usageLabel,
  type UsageKind,
} from "@/lib/plans";
import { buildReferralLink } from "@/lib/referrals";
import { safeGetItem, safeSetItem } from "@/lib/demo/safe-storage";

const KINDS: UsageKind[] = ["idea_runs", "pitches", "find_me", "story_regens", "brand_matches"];

export function BillingView() {
  const { ready, state, setState, reset } = useDemo();
  const [supportNote, setSupportNote] = useState("");
  const [supportSaved, setSupportSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const plan = ready ? effectivePlanFromProfile(state.profile) : "free";
  const features = PLAN_FEATURES[plan];
  const referralCode = state.profile.referralCode ?? state.profile.handle;
  // Stable SSR/client string — avoid window.origin hydration mismatch on 127.0.0.1 vs localhost.
  const referralLink = useMemo(
    () => buildReferralLink("http://localhost:3000", referralCode),
    [referralCode],
  );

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
            <AccentChip>{plan}</AccentChip>
            {state.profile.planSource ? (
              <span className="accent-tag">{state.profile.planSource}</span>
            ) : null}
          </div>
          <h2 className="text-2xl font-semibold capitalize">
            {plan}
            {plan === "pro" ? (
              <span className="ml-2 text-base font-normal text-ink-muted">
                ${PRO_PRICE_USD}/mo
              </span>
            ) : null}
          </h2>
          {state.profile.proUntil ? (
            <p className="text-sm text-ink-muted">
              Comp / referral Pro through {new Date(state.profile.proUntil).toLocaleDateString()}
            </p>
          ) : null}
          <ul className="space-y-1 text-sm text-ink-muted">
            <li>Rate calculator: {features.rateCalculator}</li>
            <li>
              History: {features.historyDays == null ? "Full" : `Last ${features.historyDays} days`}
            </li>
            <li>
              Brand suggestions / tracker / media kit:{" "}
              {features.brandSuggestions ? "Included" : "Pro"}
            </li>
          </ul>
          <Button
            onClick={() =>
              setState((prev) => ({
                ...prev,
                profile: {
                  ...prev.profile,
                  plan: prev.profile.plan === "free" ? "pro" : "free",
                  planSource: prev.profile.plan === "free" ? "stripe" : null,
                },
              }))
            }
          >
            {state.profile.plan === "free"
              ? `Upgrade to Pro (demo · $${PRO_PRICE_USD}/mo)`
              : "Downgrade to Free (demo)"}
          </Button>
        </section>

        <section className="slab-3d slab-float p-5">
          <p className="flex items-center gap-2 font-label text-[11px] text-accent">
            <AccentDot />
            Usage this period
          </p>
          <ul className="mt-3 space-y-3 text-sm">
            {KINDS.map((k) => {
              const limit = getLimit(plan, k);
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

        <section className="slab-3d slab-float space-y-3 p-5">
          <p className="flex items-center gap-2 font-label text-[11px] text-accent">
            <AccentDot />
            Referrals
          </p>
          <p className="text-sm text-ink-muted">
            Share your link. When a friend starts paid Pro, you get a free Pro month (idempotent —
            retries never double-reward).
          </p>
          <p className="break-all rounded-xl bg-canvas px-3 py-2 font-mono text-xs text-primary">
            {referralLink}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={async () => {
              await navigator.clipboard.writeText(referralLink);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1500);
            }}
          >
            {copied ? "Copied" : "Copy link"}
          </Button>
        </section>

        <section className="slab-3d slab-float space-y-3 p-5">
          <p className="flex items-center gap-2 font-label text-[11px] text-accent">
            <AccentDot />
            Priority support
          </p>
          {profileHasFeature(state.profile, "prioritySupport") ? (
            <>
              <p className="text-sm text-ink-muted">
                Record a support request (never auto-emailed). Contact: support@storyline.example
              </p>
              <Textarea
                value={supportNote}
                onChange={(e) => setSupportNote(e.target.value)}
                placeholder="What do you need help with?"
              />
              <Button
                size="sm"
                onClick={() => {
                  if (!supportNote.trim()) return;
                  const existing = safeGetItem("storyline.demo.support");
                  const list = existing ? JSON.parse(existing) : [];
                  list.unshift({
                    id: `sup-${Date.now()}`,
                    userId: state.profile.id,
                    note: supportNote.trim(),
                    createdAt: new Date().toISOString(),
                  });
                  safeSetItem(
                    "storyline.demo.support",
                    JSON.stringify(list.slice(0, 20)),
                  );
                  setSupportNote("");
                  setSupportSaved(true);
                }}
              >
                Save request
              </Button>
              {supportSaved ? (
                <p className="text-sm text-primary">Request saved for the support queue.</p>
              ) : null}
            </>
          ) : (
            <p className="text-sm text-ink-muted">
              Priority support is included with Pro (${PRO_PRICE_USD}/mo).
            </p>
          )}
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
