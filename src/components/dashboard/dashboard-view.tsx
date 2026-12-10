"use client";

import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/components/demo/demo-provider";
import { NilNotice } from "@/components/nil-notice";
import { remaining, usageLabel, type UsageKind } from "@/lib/plans";
import { calculateRate, formatRateRange } from "@/lib/rates";

export function DashboardView() {
  const { ready, state } = useDemo();
  if (!ready) return <p className="text-ink-muted">Loading…</p>;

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
        <p className="font-label text-[11px] text-primary">Next best action</p>
        <h2 className="mt-2 text-2xl font-semibold">{nba.title}</h2>
        <div className="mt-4">
          <Link href={nba.href}>
            <Button>{nba.cta}</Button>
          </Link>
        </div>
      </section>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="slab-3d slab-float p-5">
          <p className="font-label text-[11px] text-ink-faint">Story</p>
          <p className="mt-2 text-lg font-medium leading-snug">{state.story.oneLiner}</p>
          <p className="mt-2 text-sm text-ink-muted">
            {state.storyConfirmed ? "Confirmed" : "Draft"} · {state.story.confidence} confidence
          </p>
          <Link href="/story" className="mt-3 inline-block text-sm text-primary">
            Edit story →
          </Link>
        </section>
        <section className="slab-3d slab-float p-5">
          <p className="font-label text-[11px] text-ink-faint">Usage · {state.profile.plan}</p>
          <ul className="mt-3 space-y-2 text-sm">
            {kinds.map((k) => {
              const used = state.usage[k] ?? 0;
              const left = remaining(state.profile.plan, k, used);
              return (
                <li key={k} className="flex justify-between gap-2">
                  <span className="text-ink-muted">{usageLabel(k)}</span>
                  <span className="font-mono text-xs">
                    {used} used · {left === "unlimited" ? "∞" : left} left
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
        <section className="slab-3d slab-float p-5">
          <p className="font-label text-[11px] text-ink-faint">Pipeline</p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm">
            {(["draft", "sent", "replied", "negotiating", "deal", "declined"] as const).map((s) => (
              <div key={s} className="rounded-lg bg-canvas px-3 py-2">
                <p className="font-mono text-xs uppercase text-ink-faint">{s}</p>
                <p className="text-lg font-semibold">{counts[s] ?? 0}</p>
              </div>
            ))}
          </div>
          <Link href="/deals" className="mt-3 inline-block text-sm text-primary">
            Open deals →
          </Link>
        </section>
        <section className="slab-3d slab-float p-5">
          <p className="font-label text-[11px] text-ink-faint">Latest ideas</p>
          <ul className="mt-3 space-y-2">
            {state.ideas.slice(0, 3).map((idea) => (
              <li key={idea.id} className="text-sm">
                <span className="font-medium">{idea.title}</span>
                <span className="text-ink-muted"> — {idea.hook}</span>
              </li>
            ))}
          </ul>
          <Link href="/ideas" className="mt-3 inline-block text-sm text-primary">
            Grow →
          </Link>
        </section>
        <section className="slab-3d slab-float p-5 md:col-span-2">
          <p className="font-label text-[11px] text-ink-faint">Media kit</p>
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
