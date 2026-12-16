"use client";

import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { AccentChip, AccentDot, ProgressBar } from "@/components/ui/accents";
import { useDemo } from "@/components/demo/demo-provider";
import { NilNotice } from "@/components/nil-notice";
import { effectivePlanFromProfile } from "@/lib/demo/access";
import { getLimit, remaining, usageLabel, type UsageKind } from "@/lib/plans";
import { calculateRate, formatRateRange } from "@/lib/rates";

export function DashboardView() {
  const { ready, state } = useDemo();
  if (!ready) return <p className="text-ink-muted">Loading…</p>;
  const plan = effectivePlanFromProfile(state.profile);

  const followUps = state.pitches.filter((p) => p.status === "sent" && p.followUpAt);
  const nba = !state.storyConfirmed
    ? { title: "Confirm your story", href: "/story", cta: "Review story" }
    : state.profile.followers < 1000
      ? { title: "Post 3× this week — lock consistency", href: "/ideas", cta: "Generate ideas" }
      : followUps[0]
        ? { title: `Follow up with ${followUps[0].brand}`, href: "/deals", cta: "Open pipeline" }
        : { title: "Generate this week's ideas", href: "/ideas", cta: "Grow" };

  const counts = state.pitches.reduce(
    (a, p) => {
      a[p.status] = (a[p.status] ?? 0) + 1;
      return a;
    },
    {} as Record<string, number>,
  );
  const rate = calculateRate({
    followers: state.profile.followers,
    engagementRate: state.profile.engagementRate,
    deliverable: state.profile.platform === "tiktok" ? "tiktok_video" : "ig_reel",
    isAthlete: state.profile.userType === "athlete",
  });
  const kinds: UsageKind[] = ["idea_runs", "pitches", "find_me", "story_regens", "brand_matches"];

  return (
    <>
      <PageHeader
        eyebrow="Home"
        title={`Hey, ${state.profile.fullName.split(" ")[0]}.`}
        accent="Here's your next move."
        description="Story snapshot, usage, pipeline, and ideas — one place."
      />
      {state.profile.userType === "athlete" ? (
        <div className="mb-6">
          <NilNotice isMinor={state.profile.isMinor} />
        </div>
      ) : null}
      <section className="slab-3d slab-pop mb-6 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <p className="flex items-center gap-2 font-label text-[11px] text-accent">
            <AccentDot />
            Next best action
          </p>
          <AccentChip>{plan}</AccentChip>
        </div>
        <h2 className="mt-2 text-2xl font-semibold">{nba.title}</h2>
        <div className="mt-4">
          <Link href={nba.href}>
            <Button>{nba.cta}</Button>
          </Link>
        </div>
      </section>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="slab-3d slab-float p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="flex items-center gap-2 font-label text-[11px] text-accent">
              <AccentDot />
              Story
            </p>
            <span
              className={
                state.storyConfirmed
                  ? "accent-tag"
                  : "rounded bg-primary-soft px-1.5 py-0.5 text-[10px] font-semibold text-primary"
              }
            >
              {state.storyConfirmed ? "Confirmed" : "Draft"}
            </span>
          </div>
          <p className="mt-2 text-lg font-medium leading-snug">{state.story.oneLiner}</p>
          <p className="mt-2 text-sm text-ink-muted">{state.story.confidence} confidence</p>
          <Link href="/story" className="mt-3 inline-block text-sm font-medium text-primary hover:text-primary-hover">
            Edit story →
          </Link>
        </section>
        <section className="slab-3d slab-float p-5">
          <p className="flex items-center gap-2 font-label text-[11px] text-accent">
            <AccentDot />
            Usage · {plan}
          </p>
          <ul className="mt-3 space-y-3 text-sm">
            {kinds.map((k) => {
              const used = state.usage[k] ?? 0;
              const left = remaining(plan, k, used);
              const limit = getLimit(plan, k);
              return (
                <li key={k} className="space-y-1.5">
                  <div className="flex justify-between gap-2">
                    <span className="text-ink-muted">{usageLabel(k)}</span>
                    <span className="font-mono text-xs text-primary">
                      {used} used · {left === "unlimited" ? "∞" : left} left
                    </span>
                  </div>
                  <ProgressBar value={used} max={limit} />
                </li>
              );
            })}
          </ul>
        </section>
        <section className="slab-3d slab-float p-5">
          <p className="flex items-center gap-2 font-label text-[11px] text-accent">
            <AccentDot />
            Pipeline
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            {(["draft", "sent", "replied", "negotiating", "deal", "declined"] as const).map((s) => (
              <div key={s} className="rounded-lg border border-border/80 bg-canvas px-3 py-2">
                <p className="font-mono text-[10px] uppercase text-accent">{s}</p>
                <p className="text-lg font-semibold text-ink">{counts[s] ?? 0}</p>
              </div>
            ))}
          </div>
          <Link href="/deals" className="mt-3 inline-block text-sm font-medium text-primary hover:text-primary-hover">
            Open deals →
          </Link>
        </section>
        <section className="slab-3d slab-float p-5">
          <p className="flex items-center gap-2 font-label text-[11px] text-accent">
            <AccentDot />
            Latest ideas
          </p>
          <ul className="mt-3 space-y-2">
            {state.ideas.slice(0, 3).map((idea) => (
              <li key={idea.id} className="text-sm">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-primary align-middle" aria-hidden />
                <span className="font-medium">{idea.title}</span>
                <span className="text-ink-muted"> — {idea.hook}</span>
              </li>
            ))}
          </ul>
          <Link href="/ideas" className="mt-3 inline-block text-sm font-medium text-primary hover:text-primary-hover">
            Grow →
          </Link>
        </section>
        <section className="slab-3d slab-float p-5 md:col-span-2">
          <div className="flex flex-wrap items-center gap-2">
            <p className="flex items-center gap-2 font-label text-[11px] text-accent">
              <AccentDot />
              Media kit
            </p>
            <AccentChip>/{state.profile.handle}</AccentChip>
          </div>
          <p className="mt-2 text-lg font-medium">/kit/{state.profile.handle}</p>
          <p className="mt-1 text-sm text-ink-muted">
            Sample rate ({rate.tier}): {formatRateRange(rate)}
          </p>
          <Link href="/media-kit" className="mt-3 inline-block">
            <Button variant="outline" size="sm">
              Open media kit
            </Button>
          </Link>
        </section>
      </div>
    </>
  );
}
