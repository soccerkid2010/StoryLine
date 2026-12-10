"use client";

import { useEffect, useState } from "react";

const STEPS = ["Reading your sources…", "Finding the thread…", "Drafting in your voice…"];

export function ThinkingSteps({ active }: { active: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % STEPS.length), 900);
    return () => window.clearInterval(id);
  }, [active]);
  if (!active) return null;
  return (
    <p className="mb-4 font-label text-[11px] text-primary" aria-live="polite">
      {STEPS[i % STEPS.length]}
    </p>
  );
}
