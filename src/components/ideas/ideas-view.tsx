"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { ThinkingSteps } from "@/components/ui/thinking";
import { AccentChip, AccentDot } from "@/components/ui/accents";
import { useDemo } from "@/components/demo/demo-provider";
import { effectivePlanFromProfile } from "@/lib/demo/access";
import { DEMO_NOW } from "@/lib/demo/clock";
import { trackDemoEvent } from "@/lib/demo/events";
import { demoAiDelayMs } from "@/lib/demo/is-demo";
import { getFeatures, isWithinHistoryWindow, PRO_PRICE_USD } from "@/lib/plans";
import type { Idea, Platform } from "@/lib/demo/types";

const TABS = [
  { id: "generate", label: "Generate" },
  { id: "saved", label: "Saved" },
  { id: "history", label: "History" },
];

export function IdeasView() {
  const { ready, state, setState, consumeUsage } = useDemo();
  const [tab, setTab] = useState("generate");
  const [platform, setPlatform] = useState<Platform>(state.profile.platform);
  const [topic, setTopic] = useState("");
  const [useStory, setUseStory] = useState(true);
  const [thinking, setThinking] = useState(false);
  const [batch, setBatch] = useState<Idea[]>([]);
  const saved = useMemo(() => state.ideas.filter((i) => i.saved), [state.ideas]);

  if (!ready) return <p className="text-ink-muted">Loading…</p>;

  function patch(id: string, p: Partial<Idea>) {
    setState((prev) => ({
      ...prev,
      ideas: prev.ideas.map((i) => (i.id === id ? { ...i, ...p } : i)),
    }));
    setBatch((prev) => prev.map((i) => (i.id === id ? { ...i, ...p } : i)));
  }

  async function generate() {
    if (!consumeUsage("idea_runs")) {
      alert("Idea run limit reached.");
      return;
    }
    setThinking(true);
    await new Promise((r) => setTimeout(r, demoAiDelayMs()));
    const generationId = `gen-${Date.now()}`;
    const next = state.ideas.slice(0, 8).map((idea, idx) => ({
      ...idea,
      id: `${generationId}-${idx}`,
      generationId,
      saved: false,
      title: topic ? `${idea.title} (${topic})` : idea.title,
      whyItFits: useStory ? idea.whyItFits : "Open brief",
      format: platform,
    }));
    const stamped = next.map((idea) => ({
      ...idea,
      createdAt: new Date().toISOString(),
    }));
    setBatch(stamped);
    setState((prev) => ({ ...prev, ideas: [...stamped, ...prev.ideas] }));
    trackDemoEvent("idea_generated", { userId: state.profile.id });
    setThinking(false);
    setTab("history");
  }

  function Card({ idea }: { idea: Idea }) {
    return (
      <article className="slab-3d slab-float space-y-3 p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <AccentChip>
                <AccentDot className="!h-1 !w-1" />
                {idea.format}
              </AccentChip>
              {idea.saved ? <span className="accent-tag">Saved</span> : null}
            </div>
            <h3 className="text-lg font-semibold">{idea.title}</h3>
            <p className="text-sm text-ink-muted">{idea.hook}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant={idea.saved ? "secondary" : "outline"} onClick={() => patch(idea.id, { saved: !idea.saved })}>
              {idea.saved ? "Saved" : "Save"}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => navigator.clipboard.writeText(idea.caption)}>
              Copy caption
            </Button>
          </div>
        </div>
        <p className="text-sm">{idea.caption}</p>
        <div className="flex flex-wrap gap-1.5">
          {idea.hashtags.slice(0, 6).map((tag) => (
            <span key={tag} className="accent-tag">
              {tag}
            </span>
          ))}
        </div>
      </article>
    );
  }

  const plan = effectivePlanFromProfile(state.profile);
  const historySource = batch.length ? batch : state.ideas;
  const history = historySource.filter((idea) =>
    isWithinHistoryWindow(idea.createdAt, plan, DEMO_NOW),
  );
  const hiddenOlder =
    getFeatures(plan).historyDays != null
      ? historySource.length - history.length
      : 0;

  return (
    <>
      <PageHeader eyebrow="Grow" title="Ideas that fit" accent="your story" description="Generate captions in your voice. Never auto-posts." />
      <Tabs tabs={TABS} value={tab} onChange={setTab} label="Grow" />
      <ThinkingSteps active={thinking} />
      {tab === "generate" ? (
        <section className="slab-3d slab-float space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="platform">Platform</Label>
              <select
                id="platform"
                className="h-11 w-full rounded-xl border border-border-strong bg-surface-raised px-3 text-sm"
                value={platform}
                onChange={(e) => setPlatform(e.target.value as Platform)}
              >
                {(["tiktok", "instagram", "youtube", "x"] as const).map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="topic">Optional topic</Label>
              <Input id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} />
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={useStory} onChange={(e) => setUseStory(e.target.checked)} />
            Use my story
          </label>
          <Button onClick={generate}>Generate ideas</Button>
        </section>
      ) : null}
      {tab === "saved" ? (
        <div className="space-y-4">
          {saved.length ? saved.map((i) => <Card key={i.id} idea={i} />) : <p className="text-ink-muted">No saved ideas yet.</p>}
        </div>
      ) : null}
      {tab === "history" ? (
        <div className="space-y-4">
          {hiddenOlder > 0 ? (
            <p className="rounded-xl bg-primary-soft px-3 py-2 text-sm text-primary">
              Free shows the last 30 days. {hiddenOlder} older idea
              {hiddenOlder === 1 ? "" : "s"} stay stored — upgrade to Pro (${PRO_PRICE_USD}/mo) to
              see full history.
            </p>
          ) : null}
          {history.length ? (
            history.map((i) => <Card key={i.id} idea={i} />)
          ) : (
            <p className="text-ink-muted">No ideas in this window yet.</p>
          )}
        </div>
      ) : null}
    </>
  );
}
