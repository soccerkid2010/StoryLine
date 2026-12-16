import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AccentChip, AccentDot } from "@/components/ui/accents";
import {
  PLAN_FEATURES,
  PLAN_LIMITS,
  PRO_PRICE_USD,
  usageLabel,
} from "@/lib/plans";

export const metadata = { title: "Pricing" };

const KINDS = [
  "idea_runs",
  "pitches",
  "find_me",
  "story_regens",
  "brand_matches",
] as const;

export default function PricingPage() {
  return (
    <div className="perspective-floor scene-3d-shallow min-h-dvh overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <Link href="/" className="text-sm font-medium text-primary">
          ← Storyline
        </Link>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight">
          Free to start.{" "}
          <span className="font-display text-ink-muted">Pro to scale.</span>
        </h1>
        <p className="mt-3 text-ink-muted">Pro is ${PRO_PRICE_USD}/mo.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {(["free", "pro"] as const).map((plan) => {
            const features = PLAN_FEATURES[plan];
            return (
              <article
                key={plan}
                className={
                  plan === "pro"
                    ? "slab-3d slab-pop float-rise screen-pop-near p-6 md:-mt-3 md:p-8"
                    : "slab-3d slab-float float-rise screen-pop-far p-6 md:p-8"
                }
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p className="flex items-center gap-2 font-label text-[11px] uppercase text-accent">
                    <AccentDot />
                    {plan}
                  </p>
                  {plan === "pro" ? <AccentChip>Most chosen</AccentChip> : null}
                </div>
                <p className="mt-2 text-3xl font-semibold">
                  {plan === "free" ? "$0" : `$${PRO_PRICE_USD}`}
                  <span className="text-base font-normal text-ink-muted">
                    {plan === "pro" ? "/mo" : ""}
                  </span>
                </p>
                <ul className="mt-6 space-y-2 text-sm">
                  {KINDS.map((k) => {
                    const limit = PLAN_LIMITS[plan][k];
                    return (
                      <li key={k} className="flex justify-between gap-2">
                        <span className="text-ink-muted">{usageLabel(k)}</span>
                        <span className="font-mono text-xs">
                          {limit === "unlimited"
                            ? "Fair use / ∞"
                            : limit === 0
                              ? "Pro"
                              : `${limit}/mo`}
                        </span>
                      </li>
                    );
                  })}
                  <li className="flex justify-between gap-2">
                    <span className="text-ink-muted">Rate calculator</span>
                    <span className="font-mono text-xs capitalize">
                      {features.rateCalculator}
                    </span>
                  </li>
                  <li className="flex justify-between gap-2">
                    <span className="text-ink-muted">History</span>
                    <span className="font-mono text-xs">
                      {features.historyDays == null
                        ? "Full"
                        : `Last ${features.historyDays} days`}
                    </span>
                  </li>
                  <li className="flex justify-between gap-2">
                    <span className="text-ink-muted">Brand suggestions</span>
                    <span className="font-mono text-xs">
                      {features.brandSuggestions ? "Included" : "Pro"}
                    </span>
                  </li>
                  <li className="flex justify-between gap-2">
                    <span className="text-ink-muted">Pitch tracker</span>
                    <span className="font-mono text-xs">
                      {features.pitchTracker ? "Included" : "Pro"}
                    </span>
                  </li>
                  <li className="flex justify-between gap-2">
                    <span className="text-ink-muted">Media kit</span>
                    <span className="font-mono text-xs">
                      {features.mediaKit ? "Included" : "Pro"}
                    </span>
                  </li>
                  <li className="flex justify-between gap-2">
                    <span className="text-ink-muted">Support</span>
                    <span className="font-mono text-xs">
                      {features.prioritySupport ? "Priority" : "Standard"}
                    </span>
                  </li>
                </ul>
                <Link
                  href={plan === "free" ? "/dashboard" : "/signup"}
                  className="mt-8 block"
                >
                  <Button className="w-full" variant={plan === "pro" ? "primary" : "outline"}>
                    {plan === "free" ? "Try demo" : "Get Pro"}
                  </Button>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
