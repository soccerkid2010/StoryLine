"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { ThinkingSteps } from "@/components/ui/thinking";
import { useDemo } from "@/components/demo/demo-provider";
import { demoAiDelayMs } from "@/lib/demo/is-demo";
import { assertSelfOnlySearch } from "@/lib/search/self-only";
import type { Source, StoryData } from "@/lib/demo/types";

const TABS = [
  { id: "sources", label: "Sources" },
  { id: "story", label: "My story" },
  { id: "voice", label: "Voice" },
];

export function StoryView() {
  const { ready, state, setState, consumeUsage, pushStoryVersion } = useDemo();
  const [tab, setTab] = useState("sources");
  const [thinking, setThinking] = useState(false);
  const [pasteBio, setPasteBio] = useState("");
  const [urlInput, setUrlInput] = useState("");
  const [nameOverride, setNameOverride] = useState("");
  const [confirmIsMe, setConfirmIsMe] = useState(false);

  if (!ready) return <p className="text-ink-muted">Loading…</p>;

  const searchName = nameOverride.trim() || state.profile.fullName;

  async function think() {
    setThinking(true);
    await new Promise((r) => setTimeout(r, demoAiDelayMs()));
    setThinking(false);
  }

  function addSources() {
    const next: Source[] = [];
    if (urlInput.trim()) {
      next.push({
        id: `src-${Date.now()}`,
        kind: "url",
        url: urlInput.trim(),
        title: urlInput.trim(),
        rawText: `Saved link (no social scrape): ${urlInput.trim()}`,
        confirmed: true,
      });
    }
    if (pasteBio.trim()) {
      next.push({
        id: `paste-${Date.now()}`,
        kind: "paste",
        title: "Pasted bio",
        rawText: pasteBio,
        confirmed: true,
      });
    }
    if (!next.length) return;
    setState((prev) => ({ ...prev, sources: [...next, ...prev.sources] }));
    setUrlInput("");
    setPasteBio("");
  }

  async function runFindMe() {
    const guard = assertSelfOnlySearch({
      signedInUserId: state.profile.id,
      queryName: searchName,
      profileFullName: state.profile.fullName,
      confirmedIsMe: confirmIsMe || searchName === state.profile.fullName,
    });
    if (!guard.ok) {
      alert(guard.error);
      return;
    }
    if (!consumeUsage("find_me")) {
      alert("Find me online limit reached.");
      return;
    }
    await think();
  }

  async function regenerate() {
    if (!consumeUsage("story_regens")) {
      alert("Story regeneration limit reached.");
      return;
    }
    await think();
    pushStoryVersion({ ...state.story });
  }

  function updateField<K extends keyof StoryData>(key: K, value: StoryData[K]) {
    setState((prev) => ({
      ...prev,
      story: { ...prev.story, [key]: value },
      storyConfirmed: false,
    }));
  }

  return (
    <>
      <PageHeader
        eyebrow="Story"
        title="Build your"
        accent="personal brand story"
        description="Self-only sources. Confirm facts before pitches or the public kit."
        action={
          tab === "story" ? (
            <Button
              onClick={() => setState((p) => ({ ...p, storyConfirmed: true }))}
              disabled={state.storyConfirmed}
            >
              {state.storyConfirmed ? "Story confirmed" : "Confirm story"}
            </Button>
          ) : null
        }
      />
      <Tabs tabs={TABS} value={tab} onChange={setTab} label="Story sections" />
      <ThinkingSteps active={thinking} />

      {tab === "sources" ? (
        <div className="space-y-6">
          <section className="slab-3d slab-float space-y-4 p-5">
            <h2 className="text-lg font-semibold">Paste your accounts</h2>
            <div>
              <Label htmlFor="url">Profile URL</Label>
              <Input id="url" value={urlInput} onChange={(e) => setUrlInput(e.target.value)} placeholder="https://tiktok.com/@you" />
              <p className="mt-1 text-xs text-ink-faint">Social platforms stored as links only — no scraping.</p>
            </div>
            <div>
              <Label htmlFor="bio">Paste your bio</Label>
              <Textarea id="bio" value={pasteBio} onChange={(e) => setPasteBio(e.target.value)} />
            </div>
            <Button type="button" onClick={addSources}>
              Save sources
            </Button>
          </section>
          <section className="slab-3d slab-float space-y-4 p-5">
            <h2 className="text-lg font-semibold">Find me online</h2>
            <p className="text-sm text-ink-muted">
              Locked to your profile. People can share your name — only confirm what&apos;s really you.
            </p>
            <div>
              <Label htmlFor="qname">Full name</Label>
              <Input
                id="qname"
                value={searchName}
                onChange={(e) => {
                  setNameOverride(e.target.value);
                  setConfirmIsMe(false);
                }}
              />
            </div>
            {nameOverride &&
            nameOverride.trim().toLowerCase() !== state.profile.fullName.toLowerCase() ? (
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" checked={confirmIsMe} onChange={(e) => setConfirmIsMe(e.target.checked)} className="mt-1" />
                This is me
              </label>
            ) : null}
            <Button type="button" onClick={runFindMe}>
              Run search
            </Button>
            <ul className="space-y-3">
              {state.searchResults.map((r) => (
                <li key={r.url} className="rounded-xl border border-border bg-canvas p-4">
                  <label className="flex gap-3">
                    <input
                      type="checkbox"
                      checked={Boolean(r.confirmed)}
                      onChange={() =>
                        setState((prev) => ({
                          ...prev,
                          searchResults: prev.searchResults.map((x) =>
                            x.url === r.url ? { ...x, confirmed: !x.confirmed } : x,
                          ),
                        }))
                      }
                      className="mt-1"
                    />
                    <span>
                      <span className="font-medium">{r.title}</span>
                      <span className="mt-1 block text-sm text-ink-muted">{r.snippet}</span>
                      <span className="mt-1 block font-mono text-[11px] text-ink-faint">
                        {r.type} · {(r.likely_about_user * 100).toFixed(0)}% · {r.reason}
                      </span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
          <section className="slab-3d slab-float p-5">
            <h2 className="text-lg font-semibold">Confirmed sources</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {state.sources.filter((s) => s.confirmed).map((s) => (
                <li key={s.id} className="flex justify-between gap-2">
                  <span>{s.title ?? s.kind}</span>
                  <button
                    type="button"
                    className="text-alert"
                    onClick={() =>
                      setState((prev) => ({
                        ...prev,
                        sources: prev.sources.filter((x) => x.id !== s.id),
                      }))
                    }
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      ) : null}

      {tab === "story" ? (
        <section className="slab-3d slab-float space-y-4 p-5">
          <div className="flex justify-between gap-2">
            <h2 className="text-lg font-semibold">My story</h2>
            <Button variant="outline" onClick={regenerate}>
              Regenerate
            </Button>
          </div>
          {(["oneLiner", "shortBio", "aboutMe", "origin"] as const).map((key) => (
            <div key={key}>
              <Label htmlFor={key}>{key}</Label>
              <Textarea id={key} value={state.story[key]} onChange={(e) => updateField(key, e.target.value)} />
            </div>
          ))}
          <ul className="space-y-2 text-sm">
            {state.story.proofPoints.map((p) => (
              <li key={p.text} className="rounded-lg bg-canvas px-3 py-2">
                {p.text}
                {p.sourceUrl ? <span className="block text-xs text-ink-faint">{p.sourceUrl}</span> : null}
              </li>
            ))}
          </ul>
          <div>
            <p className="mb-2 text-sm font-medium">Version history</p>
            {state.storyVersions.map((v) => (
              <button
                key={v.version}
                type="button"
                className="mr-3 text-sm text-primary"
                onClick={() =>
                  setState((prev) => ({
                    ...prev,
                    story: structuredClone(v.data),
                    storyConfirmed: false,
                  }))
                }
              >
                Restore v{v.version}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {tab === "voice" ? (
        <section className="slab-3d slab-float space-y-4 p-5">
          <h2 className="text-lg font-semibold">Voice</h2>
          <div>
            <Label>Tone words</Label>
            <Input
              value={state.voice.toneWords.join(", ")}
              onChange={(e) =>
                setState((prev) => ({
                  ...prev,
                  voice: {
                    ...prev.voice,
                    toneWords: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                  },
                }))
              }
            />
          </div>
          <p className="text-sm text-ink-muted">
            Sentence length: {state.voice.sentenceLength} · Emoji: {state.voice.emojiUse}
          </p>
        </section>
      ) : null}
    </>
  );
}
