"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AccentChip, AccentDot } from "@/components/ui/accents";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";
import { ScreenStage } from "@/components/depth/screen-stage";
import { TiltCard } from "@/components/depth/tilt-card";
import { PERSONAS } from "@/lib/demo/personas";
import { PRO_PRICE_USD } from "@/lib/plans";

const FAQ = [
  {
    q: "Do you post or send anything for me?",
    a: "No, never. Storyline only drafts. You copy or open your own mail or DM app.",
  },
  {
    q: "Can I look up someone else's story?",
    a: "No. Story and Find me online are self-only for the signed-in user.",
  },
  {
    q: "Do I need API keys to try it?",
    a: "No. You can explore with built-in try-it data and zero keys.",
  },
];

export default function LandingPage() {
  const [audience, setAudience] = useState<"creators" | "athletes">("creators");
  const example = audience === "creators" ? PERSONAS.creator : PERSONAS.athlete;

  return (
    <div className="perspective-floor min-h-dvh overflow-x-hidden">
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-4 py-5 md:px-8">
        <Link href="/" className="text-xl font-semibold tracking-tight text-ink">
          Storyline
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/pricing" className="hidden rounded-xl px-3 py-2 text-sm font-medium text-ink-muted hover:text-ink sm:inline">
            Pricing
          </Link>
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Log in
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">Sign up</Button>
          </Link>
        </nav>
      </header>

      <main>
        <section className="scene-3d relative mx-auto max-w-6xl px-4 pb-20 pt-8 md:px-8 md:pb-28 md:pt-12">
          <div className="relative z-10 max-w-2xl rise-in">
            <p className="flex items-center gap-2 font-label text-[11px] text-accent">
              <AccentDot />
              Your story, turned into deals
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-ink md:text-6xl">
              Know your story. Grow your audience.{" "}
              <span className="font-display text-ink-muted">Land the deal.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-muted">
              The AI co-pilot for creators and athletes — story, ideas, and pitches that sound like you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard">
                <Button size="lg">Try it free, no sign-up</Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline">
                  See pricing
                </Button>
              </Link>
            </div>
            <div className="mt-8 grid max-w-xl gap-4 sm:grid-cols-2">
              <div className="slab-3d slab-float p-4">
                <p className="font-label text-[11px] text-accent">Join the waitlist</p>
                <div className="mt-3">
                  <WaitlistForm source="landing" compact />
                </div>
              </div>
              <div className="slab-3d slab-float flex flex-col justify-between p-4">
                <div>
                  <p className="font-label text-[11px] text-accent">Sign up free</p>
                  <p className="mt-2 text-sm text-ink-muted">
                    Start building your story now — no waitlist required.
                  </p>
                </div>
                <Link href="/signup" className="mt-4">
                  <Button className="w-full" variant="secondary">
                    Sign up free
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          <div className="relative z-0 mt-10 md:mt-12">
            <ScreenStage withStand className="rise-in-lift rise-in-delay-1 mx-auto max-w-4xl">
              <div className="relative pb-28 md:min-h-[16rem] md:pb-36">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,228,219,0.7),transparent_70%)]" />
                <p className="relative flex items-center gap-2 font-label text-[10px] text-accent">
                  <AccentDot />
                  Live preview · Storyline
                </p>
                <p className="relative mt-2 max-w-md text-sm text-ink-muted md:text-base">
                  Brand story, ideas, and deal drafts float forward from the screen — ready to copy, never auto-sent.
                </p>
                <div className="relative mt-4 hidden max-w-md flex-wrap gap-2 md:flex">
                  {["Story", "Grow", "Deals"].map((label, i) => (
                    <span
                      key={label}
                      className={i === 2 ? "select-chip select-chip-selected" : "select-chip"}
                      data-selected={i === 2 ? "true" : "false"}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </ScreenStage>

            <div className="pointer-events-none absolute inset-x-0 bottom-16 flex justify-center md:pointer-events-auto md:bottom-24">
              <div className="grid w-full max-w-4xl gap-3 px-3 md:grid-cols-3 md:gap-4 md:px-8">
                <TiltCard pop="far" className="rise-in rise-in-delay-1 pointer-events-auto md:translate-y-2">
                  <div className="slab-3d slab-float p-4 md:p-5">
                    <p className="flex items-center gap-2 font-label text-[11px] text-accent">
                      <AccentDot />
                      Story
                    </p>
                    <p className="mt-2 line-clamp-3 text-sm font-medium md:text-base">{example.story.oneLiner}</p>
                  </div>
                </TiltCard>
                <TiltCard pop="near" className="rise-in rise-in-delay-2 pointer-events-auto md:-translate-y-6">
                  <div className="slab-3d slab-pop p-4 md:p-5">
                    <p className="flex items-center gap-2 font-label text-[11px] text-accent">
                      <AccentDot />
                      Idea
                    </p>
                    <p className="mt-2 text-sm font-medium md:text-base">{example.ideas[0]?.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-ink-muted">{example.ideas[0]?.hook}</p>
                  </div>
                </TiltCard>
                <TiltCard pop="mid" className="rise-in rise-in-delay-3 pointer-events-auto md:translate-y-8">
                  <div className="slab-3d slab-float p-4 md:p-5">
                    <p className="flex items-center gap-2 font-label text-[11px] text-accent">
                      <AccentDot />
                      Pitch draft
                    </p>
                    <p className="mt-2 line-clamp-3 text-sm text-ink-muted">{example.pitches[0]?.body}</p>
                  </div>
                </TiltCard>
              </div>
            </div>
            <div className="h-20 md:h-28" aria-hidden />
          </div>
        </section>

        <section className="relative z-10 border-y border-border bg-surface/80 py-14">
          <div className="scene-3d-shallow mx-auto max-w-6xl px-4 md:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl font-semibold">Built for</h2>
              <div className="flex gap-2">
                {(["creators", "athletes"] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAudience(a)}
                    className={
                      audience === a
                        ? "rounded-full bg-primary px-4 py-2 text-sm text-white"
                        : "rounded-full bg-canvas px-4 py-2 text-sm text-ink-muted"
                    }
                  >
                    {a === "creators" ? "Creators" : "Athletes"}
                  </button>
                ))}
              </div>
            </div>
            <TiltCard pop="mid" className="mt-8">
              <div className="slab-3d slab-float p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="flex items-center gap-2 font-label text-[11px] text-accent">
                    <AccentDot />
                    Example
                  </p>
                  <AccentChip>@{example.profile.handle}</AccentChip>
                  <AccentChip>{audience === "creators" ? "Creator" : "Athlete"}</AccentChip>
                </div>
                <p className="mt-2 text-2xl font-semibold">{example.profile.fullName}</p>
                <p className="mt-2 max-w-2xl text-ink-muted">{example.story.aboutMe}</p>
              </div>
            </TiltCard>
          </div>
        </section>

        <section className="scene-3d-shallow mx-auto max-w-6xl px-4 py-16 md:px-8">
          <h2 className="text-3xl font-semibold">
            How it <span className="font-display text-ink-muted">works</span>
          </h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { n: "01", t: "Story", d: "Paste links, confirm what's you, edit the draft." },
              { n: "02", t: "Grow", d: "Ideas and captions that fit your pillars and voice." },
              { n: "03", t: "Deals", d: "Match brands, draft pitches, track — you send." },
            ].map((s, i) => (
              <li key={s.n}>
                <TiltCard pop={i === 1 ? "near" : "mid"}>
                  <div className="slab-3d slab-float float-rise h-full p-5">
                    <p className="flex items-center gap-2 font-mono text-xs text-accent">
                      <AccentDot />
                      {s.n}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold">{s.t}</h3>
                    <p className="mt-2 text-sm text-ink-muted">{s.d}</p>
                  </div>
                </TiltCard>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-surface py-16">
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <h2 className="text-3xl font-semibold">Simple pricing</h2>
            <p className="mt-2 text-ink-muted">Free to start. Pro is ${PRO_PRICE_USD}/mo.</p>
            <Link href="/pricing" className="mt-6 inline-block">
              <Button>Compare plans</Button>
            </Link>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
          <h2 className="text-3xl font-semibold">FAQ</h2>
          <dl className="mt-8 space-y-6">
            {FAQ.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold">{item.q}</dt>
                <dd className="mt-1 text-ink-muted">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer className="border-t border-border bg-surface py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 md:px-8">
          <p className="font-semibold">Storyline</p>
          <div className="flex gap-4 text-sm text-ink-muted">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/pricing">Pricing</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
