"use client";

import Link from "next/link";
import { AccentChip, AccentDot } from "@/components/ui/accents";
import { useDemo } from "./demo-provider";

export function DemoBanner() {
  const { state, reset, switchTo } = useDemo();
  const other = state.key === "creator" ? "athlete" : "creator";
  const otherLabel =
    state.key === "creator" ? "Home Court (athlete · Free)" : "Brightline (Pro)";
  return (
    <div className="border-b border-border bg-surface px-3 py-2 text-sm text-ink">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <AccentChip>
            <AccentDot className="!h-1 !w-1" />
            Try Storyline · live preview
          </AccentChip>
          <span className="font-normal text-ink-muted">
            Viewing {state.profile.fullName} (@{state.profile.handle})
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <button
            type="button"
            className="font-medium text-primary underline-offset-2 hover:text-primary-hover hover:underline"
            onClick={() => switchTo(other)}
          >
            Switch to {otherLabel}
          </button>
          <button
            type="button"
            className="font-medium text-primary underline-offset-2 hover:text-primary-hover hover:underline"
            onClick={reset}
          >
            Reset
          </button>
          <Link
            href="/"
            className="font-medium text-primary underline-offset-2 hover:text-primary-hover hover:underline"
          >
            Exit
          </Link>
        </div>
      </div>
    </div>
  );
}
