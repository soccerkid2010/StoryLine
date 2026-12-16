"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { ThinkingSteps } from "@/components/ui/thinking";
import { AccentChip, AccentDot } from "@/components/ui/accents";
import { UpgradeCard } from "@/components/ui/upgrade-card";
import { useDemo } from "@/components/demo/demo-provider";
import { NilNotice } from "@/components/nil-notice";
import { profileHasFeature } from "@/lib/demo/access";
import { demoAiDelayMs } from "@/lib/demo/is-demo";
import { trackDemoEvent } from "@/lib/demo/events";
import type { DealType, Pitch, PitchStatus } from "@/lib/demo/types";

const TABS = [
  { id: "matches", label: "01 Brand matches" },
  { id: "pitch", label: "02 Write the pitch" },
  { id: "pipeline", label: "03 Pipeline" },
];
const STATUSES: PitchStatus[] = ["draft", "sent", "replied", "negotiating", "deal", "declined"];

export function DealsView() {
  const { ready, state, setState, consumeUsage, updatePitch } = useDemo();
  const [tab, setTab] = useState("matches");
  const [thinking, setThinking] = useState(false);
  const [brand, setBrand] = useState("");
  const [channel, setChannel] = useState<"email" | "dm">("email");
  const [dealType, setDealType] = useState<DealType>("paid");
  const [deliverables, setDeliverables] = useState("2 TikToks");
  const [notes, setNotes] = useState("");
  const [draft, setDraft] = useState<{
    subject?: string;
    body: string;
    followUp: string;
    personalizationNotes: string;
  } | null>(null);
  const [listView, setListView] = useState(false);

  const totals = useMemo(() => {
    const pitches = state.pitches.length;
    const replied = state.pitches.filter((p) =>
      ["replied", "negotiating", "deal"].includes(p.status),
    ).length;
    const deals = state.pitches.filter((p) => p.status === "deal").length;
    const closed = state.pitches
      .filter((p) => p.status === "deal")
      .reduce((s, p) => s + (p.dealValue ?? 0), 0);
    return {
      pitches,
      replyRate: pitches ? Math.round((replied / pitches) * 100) : 0,
      deals,
      closed,
    };
  }, [state.pitches]);

  if (!ready) return <p className="text-ink-muted">Loading…</p>;

  const canMatches = profileHasFeature(state.profile, "brandSuggestions");
  const canTracker = profileHasFeature(state.profile, "pitchTracker");

  async function writePitch() {
    if (!state.storyConfirmed) {
      alert("Confirm your story before generating pitches.");
      return;
    }
    if (!consumeUsage("pitches")) {
      alert("Pitch limit reached.");
      return;
    }
    setThinking(true);
    await new Promise((r) => setTimeout(r, demoAiDelayMs()));
    setDraft({
      subject: channel === "email" ? `${state.story.oneLiner.slice(0, 40)} × ${brand}` : undefined,
      body: `Hi ${brand} team,\n\nI'm ${state.profile.fullName} (@${state.profile.handle}) — ${state.story.oneLiner}.\n\n${state.story.shortBio}\n\nI'd love a ${dealType} partnership (${deliverables}). ${notes}\n\nThis is a draft only — I send it myself.\n\n${state.profile.fullName}`,
      followUp: `Circling back on collaborating with ${brand}.`,
      personalizationNotes: `Voice: ${state.voice.toneWords.join(", ")}`,
    });
    trackDemoEvent("pitch_generated", { userId: state.profile.id });
    setThinking(false);
  }

  function savePipeline() {
    if (!draft || !brand) return;
    const pitch: Pitch = {
      id: `pitch-${Date.now()}`,
      brand,
      channel,
      status: "draft",
      subject: draft.subject,
      body: draft.body,
      followUp: draft.followUp,
      personalizationNotes: draft.personalizationNotes,
      notes,
      followUpAt: new Date(Date.now() + 6 * 86400000).toISOString(),
    };
    setState((prev) => ({ ...prev, pitches: [pitch, ...prev.pitches] }));
    setTab("pipeline");
  }

  return (
    <>
      <PageHeader
        eyebrow="Deals"
        title="Match, pitch,"
        accent="track"
        description="Drafts only — copy or mailto. Never auto-sent."
      />
      {state.profile.userType === "athlete" ? (
        <div className="mb-6">
          <NilNotice isMinor={state.profile.isMinor} />
        </div>
      ) : null}
      <Tabs tabs={TABS} value={tab} onChange={setTab} label="Deals" />
      <ThinkingSteps active={thinking} />

      {tab === "matches" ? (
        canMatches ? (
          <div className="grid gap-4 md:grid-cols-2">
            {state.brandMatches.map((m) => (
              <article key={m.brand} className="slab-3d slab-float space-y-2 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <AccentChip>{m.category}</AccentChip>
                  <span className="accent-tag">{m.dealType}</span>
                  <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-semibold text-primary">
                    {m.sizeFit}
                  </span>
                </div>
                <h3 className="text-lg font-semibold">{m.brand}</h3>
                <p className="text-sm text-ink-muted">{m.whyMatch}</p>
                <p className="text-xs text-ink-faint">Hint: {m.contactHint}</p>
                <Button
                  size="sm"
                  onClick={() => {
                    setBrand(m.brand);
                    setTab("pitch");
                  }}
                >
                  Pitch this brand
                </Button>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid gap-4 opacity-50 md:grid-cols-2">
              {state.brandMatches.slice(0, 2).map((m) => (
                <article key={m.brand} className="slab-3d slab-float p-5">
                  <p className="font-label text-[11px] text-accent">{m.category}</p>
                  <h3 className="mt-1 text-lg font-semibold">{m.brand}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-ink-muted">{m.whyMatch}</p>
                </article>
              ))}
            </div>
            <UpgradeCard
              title="Unlock brand suggestions"
              description="See matches that cite your story pillars, audience size, and values — then jump straight into a pitch draft."
              featureLabel="Brand suggestions"
            />
          </div>
        )
      ) : null}

      {tab === "pitch" ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="slab-3d slab-float space-y-4 p-5">
            <div>
              <Label htmlFor="brand">Brand</Label>
              <Input id="brand" value={brand} onChange={(e) => setBrand(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="channel">Channel</Label>
                <select
                  id="channel"
                  className="h-11 w-full rounded-xl border border-border-strong bg-surface-raised px-3 text-sm"
                  value={channel}
                  onChange={(e) => setChannel(e.target.value as "email" | "dm")}
                >
                  <option value="email">Email</option>
                  <option value="dm">DM</option>
                </select>
              </div>
              <div>
                <Label htmlFor="dealType">Deal type</Label>
                <select
                  id="dealType"
                  className="h-11 w-full rounded-xl border border-border-strong bg-surface-raised px-3 text-sm"
                  value={dealType}
                  onChange={(e) => setDealType(e.target.value as DealType)}
                >
                  {(["gifted", "paid", "affiliate", "ambassador"] as const).map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <Label htmlFor="deliv">Deliverables</Label>
              <Input id="deliv" value={deliverables} onChange={(e) => setDeliverables(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
            <Button onClick={writePitch} disabled={!brand.trim()}>
              Draft pitch
            </Button>
          </section>
          <section className="slab-3d slab-float space-y-3 p-5">
            <h2 className="text-lg font-semibold">Draft</h2>
            {!draft ? (
              <p className="text-sm text-ink-muted">Generate a draft to copy or open in mail.</p>
            ) : (
              <>
                {draft.subject ? <p className="text-sm"><strong>Subject:</strong> {draft.subject}</p> : null}
                <pre className="whitespace-pre-wrap rounded-xl bg-canvas p-4 text-sm">{draft.body}</pre>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" onClick={() => navigator.clipboard.writeText(draft.body)}>
                    Copy
                  </Button>
                  {channel === "email" ? (
                    <a
                      href={`mailto:?${new URLSearchParams({
                        ...(draft.subject ? { subject: draft.subject } : {}),
                        body: draft.body,
                      }).toString()}`}
                    >
                      <Button size="sm" variant="secondary">
                        Open in mail app
                      </Button>
                    </a>
                  ) : null}
                  <Button size="sm" onClick={savePipeline}>
                    Save to pipeline
                  </Button>
                </div>
              </>
            )}
          </section>
        </div>
      ) : null}

      {tab === "pipeline" ? (
        canTracker ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
              <div className="flex flex-wrap gap-3">
                <AccentChip>Pitches {totals.pitches}</AccentChip>
                <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                  Reply {totals.replyRate}%
                </span>
                <AccentChip>Deals {totals.deals}</AccentChip>
                <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                  ${totals.closed.toLocaleString()} closed
                </span>
              </div>
              <Button size="sm" variant="outline" onClick={() => setListView((v) => !v)}>
                {listView ? "Board view" : "List view"}
              </Button>
            </div>
            {listView ? (
              <ul className="space-y-3">
                {state.pitches.map((p) => (
                  <li key={p.id} className="slab-3d slab-float p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold">{p.brand}</p>
                        <p className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                          <span className="accent-tag">{p.channel}</span>
                          <span className="font-medium text-primary">{p.status}</span>
                        </p>
                      </div>
                      <select
                        className="rounded-lg border border-border bg-surface-raised px-2 py-1 text-sm"
                        value={p.status}
                        onChange={(e) => updatePitch(p.id, { status: e.target.value as PitchStatus })}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="hidden gap-3 overflow-x-auto md:flex">
                {STATUSES.map((status) => (
                  <div key={status} className="w-56 shrink-0 rounded-xl border border-border/70 bg-canvas p-3">
                    <p className="mb-2 flex items-center gap-2 font-label text-[11px] text-accent">
                      <AccentDot />
                      {status}
                    </p>
                    <div className="space-y-2">
                      {state.pitches
                        .filter((p) => p.status === status)
                        .map((p) => (
                          <div
                            key={p.id}
                            className="rounded-xl border border-border bg-surface-raised p-3 text-sm shadow-sm"
                            draggable
                            onDragStart={(e) => e.dataTransfer.setData("text/pitch-id", p.id)}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={(e) => {
                              e.preventDefault();
                              const id = e.dataTransfer.getData("text/pitch-id");
                              if (id) updatePitch(id, { status });
                            }}
                          >
                            <p className="font-medium">{p.brand}</p>
                            {p.followUpAt && p.status === "sent" ? (
                              <p className="mt-1 rounded bg-alert-soft px-1.5 py-0.5 text-[10px] text-alert">
                                Follow-up due
                              </p>
                            ) : null}
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {!listView ? (
              <p className="text-sm text-ink-muted md:hidden">
                Use list view on mobile for keyboard-friendly status changes.
              </p>
            ) : null}
          </div>
        ) : (
          <UpgradeCard
            title="Unlock the pitch tracker"
            description="Your saved pitches stay ready. Upgrade to open the board, follow-ups, and deal totals."
            featureLabel="Pitch tracker"
          />
        )
      ) : null}
    </>
  );
}
