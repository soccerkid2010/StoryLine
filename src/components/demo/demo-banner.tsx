"use client";

import Link from "next/link";
import { useDemo } from "./demo-provider";

export function DemoBanner() {
  const { state, reset, switchTo } = useDemo();
  const other = state.key === "maya" ? "jordan" : "maya";
  const otherLabel = state.key === "maya" ? "Jordan (athlete)" : "Maya (creator)";
  return (
    <div className="border-b border-border bg-surface px-3 py-2 text-sm text-ink">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
        <p>
          <span className="font-medium text-primary">Demo mode · sample data</span>
          <span className="ml-2 font-normal text-ink-muted">
            Viewing {state.profile.fullName} (@{state.profile.handle})
          </span>
        </p>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <button type="button" className="underline-offset-2 hover:underline" onClick={() => switchTo(other)}>
            Switch to {otherLabel}
          </button>
          <button type="button" className="underline-offset-2 hover:underline" onClick={reset}>
            Reset
          </button>
          <Link href="/" className="underline-offset-2 hover:underline">
            Exit
          </Link>
        </div>
      </div>
    </div>
  );
}
