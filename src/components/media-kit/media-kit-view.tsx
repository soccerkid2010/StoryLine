"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { UpgradeCard } from "@/components/ui/upgrade-card";
import { AccentChip, AccentDot } from "@/components/ui/accents";
import { useDemo } from "@/components/demo/demo-provider";
import { NilNotice } from "@/components/nil-notice";
import { profileHasFeature } from "@/lib/demo/access";
import { calculateRate, formatRateRange, type Deliverable } from "@/lib/rates";
import { demoAiDelayMs } from "@/lib/demo/is-demo";
import { PRO_PRICE_USD } from "@/lib/plans";

const ALL_DELIVERABLES: { id: Deliverable; label: string }[] = [
  { id: "ig_post", label: "Instagram post" },
  { id: "ig_reel", label: "Instagram reel" },
  { id: "ig_story", label: "Instagram story" },
  { id: "tiktok_video", label: "TikTok video" },
  { id: "yt_integration", label: "YouTube integration" },
  { id: "yt_short", label: "YouTube Short" },
  { id: "x_post", label: "X post" },
  { id: "x_thread", label: "X thread" },
  { id: "appearance", label: "Appearance / local" },
];

function mainDeliverable(platform: string): Deliverable {
  if (platform === "tiktok") return "tiktok_video";
  if (platform === "youtube") return "yt_short";
  if (platform === "x") return "x_post";
  return "ig_reel";
}

export function MediaKitView() {
  const { ready, state, setState } = useDemo();
  const canKit = ready && profileHasFeature(state.profile, "mediaKit");
  const fullRates = ready && profileHasFeature(state.profile, "fullRateCalculator");
  const [deliverable, setDeliverable] = useState<Deliverable>(
    mainDeliverable(state.profile.platform),
  );
  const [explain, setExplain] = useState<string | null>(null);
  const basicDeliverable = mainDeliverable(state.profile.platform);
  const activeDeliverable = fullRates ? deliverable : basicDeliverable;
  const rate = useMemo(
    () =>
      calculateRate({
        followers: state.profile.followers,
        engagementRate: state.profile.engagementRate,
        deliverable: activeDeliverable,
        isAthlete: state.profile.userType === "athlete",
        includeUsageRightsNote: fullRates,
      }),
    [state.profile, activeDeliverable, fullRates],
  );

  if (!ready) return <p className="text-ink-muted">Loading…</p>;

  return (
    <>
      <PageHeader
        eyebrow="Media kit"
        title="Shareable proof"
        accent="of your brand"
        description="Confirmed fields only on the public page."
        action={
          canKit ? (
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  navigator.clipboard.writeText(
                    `${window.location.origin}/kit/${state.profile.handle}`,
                  )
                }
              >
                Copy link
              </Button>
              <Button size="sm" variant="secondary" onClick={() => window.print()}>
                Print / PDF
              </Button>
            </div>
          ) : undefined
        }
      />
      {state.profile.userType === "athlete" ? (
        <div className="mb-6">
          <NilNotice isMinor={state.profile.isMinor} />
        </div>
      ) : null}

      {!canKit ? (
        <div className="mb-6">
          <UpgradeCard
            title="Unlock your media kit"
            description="Publish a shareable kit with confirmed story fields, stats, and rates. Free accounts keep drafts private until Pro."
            featureLabel="Media kits"
          />
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          {canKit ? (
            <section className="slab-3d slab-float space-y-3 p-5">
              <h2 className="text-lg font-semibold">Editor</h2>
              <div>
                <Label htmlFor="email">Contact email</Label>
                <Input
                  id="email"
                  value={state.mediaKit.contactEmail}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      mediaKit: { ...prev.mediaKit, contactEmail: e.target.value },
                    }))
                  }
                />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={state.mediaKitPublic}
                  onChange={(e) =>
                    setState((prev) => ({ ...prev, mediaKitPublic: e.target.checked }))
                  }
                />
                Publish public kit
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={state.mediaKit.showRates}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      mediaKit: { ...prev.mediaKit, showRates: e.target.checked },
                    }))
                  }
                />
                Show rates on kit
              </label>
            </section>
          ) : null}

          <section className="slab-3d slab-float space-y-3 p-5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-semibold">
                {fullRates ? "Full rate calculator" : "Basic rate view"}
              </h2>
              {!fullRates ? <AccentChip>Free</AccentChip> : <AccentChip>Pro</AccentChip>}
            </div>
            {fullRates ? (
              <div>
                <Label htmlFor="deliv">Deliverable</Label>
                <select
                  id="deliv"
                  className="h-11 w-full rounded-xl border border-border-strong bg-surface-raised px-3 text-sm"
                  value={deliverable}
                  onChange={(e) => setDeliverable(e.target.value as Deliverable)}
                >
                  {ALL_DELIVERABLES.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <p className="text-sm text-ink-muted">
                Suggested range for your main platform (
                {state.profile.platform}) · one standard deliverable. Full calculator unlocks every
                deliverable, usage-rights notes, and AI explain — Pro ${PRO_PRICE_USD}/mo.
              </p>
            )}
            <p className="text-2xl font-semibold">{formatRateRange(rate)}</p>
            <p className="text-sm text-ink-muted">{rate.explanation}</p>
            {fullRates ? (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    await new Promise((r) => setTimeout(r, demoAiDelayMs()));
                    setExplain(`${rate.explanation} ${rate.notes.join(" ")}`);
                  }}
                >
                  Explain this with AI
                </Button>
                {explain ? <p className="text-sm text-ink-muted">{explain}</p> : null}
              </>
            ) : (
              <p className="rounded-xl bg-primary-soft px-3 py-2 text-sm text-primary">
                Engagement multipliers, athlete appearance rates, and AI negotiation tips unlock on
                Pro.
              </p>
            )}
          </section>
        </div>

        {canKit ? (
          <section className="slab-3d slab-float relative overflow-hidden p-6">
            <div className="flex flex-wrap items-center gap-2">
              <p className="flex items-center gap-2 font-label text-[11px] text-accent">
                <AccentDot />
                Preview
              </p>
              <AccentChip>@{state.profile.handle}</AccentChip>
            </div>
            <h2 className="mt-2 text-3xl font-semibold">{state.profile.fullName}</h2>
            <p className="text-ink-muted">@{state.profile.handle}</p>
            <p className="mt-4 text-xl font-medium">
              {state.storyConfirmed ? state.story.oneLiner : "Confirm your story to publish."}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              {state.storyConfirmed ? state.story.aboutMe : "…"}
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                ["Followers", state.profile.followers],
                ["Avg views", state.profile.avgViews],
                ["Engagement", `${state.profile.engagementRate}%`],
              ].map(([label, val]) => (
                <div key={String(label)} className="rounded-xl border border-border/70 bg-canvas p-3">
                  <p className="font-mono text-[10px] uppercase text-accent">{label}</p>
                  <p className="text-lg font-semibold text-primary">
                    {typeof val === "number" ? val.toLocaleString() : val}
                  </p>
                </div>
              ))}
            </div>
            {state.mediaKit.sportsProfile ? (
              <div className="mt-6 rounded-xl border border-border p-4">
                <p className="flex items-center gap-2 font-label text-[11px] text-accent">
                  <AccentDot />
                  Sports profile
                </p>
                <p className="mt-1 font-medium">
                  {state.mediaKit.sportsProfile.position} · {state.mediaKit.sportsProfile.team}
                </p>
                <p className="mt-2 text-sm text-ink-muted">
                  {state.mediaKit.sportsProfile.stats.join(" · ")}
                </p>
              </div>
            ) : null}
            {state.mediaKit.showRates ? (
              <p className="mt-6 text-sm">
                Rates: <strong>{formatRateRange(rate)}</strong>
              </p>
            ) : (
              <p className="mt-6 text-sm text-ink-muted">Rates hidden on public kit</p>
            )}
            <p className="mt-2 text-sm">Contact: {state.mediaKit.contactEmail}</p>
          </section>
        ) : null}
      </div>
    </>
  );
}
