"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

function subscribe(onStoreChange: () => void) {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  fine.addEventListener("change", onStoreChange);
  reduce.addEventListener("change", onStoreChange);
  return () => {
    fine.removeEventListener("change", onStoreChange);
    reduce.removeEventListener("change", onStoreChange);
  };
}

function getEnabled() {
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function TiltCard({
  children,
  className,
  maxTilt = 6,
  pop = "mid",
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  pop?: "near" | "mid" | "far";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(subscribe, getEnabled, () => false);
  const [style, setStyle] = useState<React.CSSProperties>({});

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!enabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotY = (x - 0.5) * maxTilt * 2;
      const rotX = (0.5 - y) * maxTilt * 2;
      const z = pop === "near" ? 72 : pop === "far" ? 18 : 40;
      setStyle({
        transform: `translate3d(0, -8px, ${z}px) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
        transition: "transform 80ms linear",
      });
    },
    [enabled, maxTilt, pop],
  );

  const onLeave = useCallback(() => {
    if (!enabled) return;
    const z = pop === "near" ? 48 : pop === "far" ? 8 : 24;
    setStyle({
      transform: `translate3d(0, 0, ${z}px)`,
      transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
    });
  }, [enabled, pop]);

  const basePop =
    pop === "near" ? "screen-pop-near" : pop === "far" ? "screen-pop-far" : "screen-pop";

  return (
    <div
      ref={ref}
      className={cn("tilt-enabled will-change-transform", enabled ? basePop : undefined, className)}
      style={enabled ? style : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="relative z-[1] [backface-visibility:hidden] [transform:translateZ(0)] [transform-style:flat]">
        {children}
      </div>
    </div>
  );
}
