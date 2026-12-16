"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  getDemoSnapshot,
  getServerDemoSnapshot,
  hydrateDemoStore,
  resetDemoStore,
  subscribeDemo,
  switchDemoPersona,
  updateDemoState,
} from "@/lib/demo/store";
import type { PersonaKey } from "@/lib/demo/personas";
import { canConsume, type UsageKind } from "@/lib/plans";
import { effectivePlanFromProfile } from "@/lib/demo/access";
import type { Pitch, StoryData } from "@/lib/demo/types";
import type { DemoState } from "@/lib/demo/storage";

hydrateDemoStore();

type DemoContextValue = {
  ready: boolean;
  state: DemoState;
  setState: (updater: (prev: DemoState) => DemoState) => void;
  reset: () => void;
  switchTo: (key: PersonaKey) => void;
  consumeUsage: (kind: UsageKind) => boolean;
  pushStoryVersion: (data: StoryData) => void;
  updatePitch: (id: string, patch: Partial<Pitch>) => void;
};

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const storeState = useSyncExternalStore(
    subscribeDemo,
    getDemoSnapshot,
    getServerDemoSnapshot,
  );

  const setState = useCallback((updater: (prev: DemoState) => DemoState) => {
    updateDemoState(updater);
  }, []);

  const reset = useCallback(() => resetDemoStore(), []);
  const switchTo = useCallback((key: PersonaKey) => switchDemoPersona(key), []);

  const consumeUsage = useCallback((kind: UsageKind) => {
    const current = getDemoSnapshot();
    const used = current.usage[kind] ?? 0;
    const plan = effectivePlanFromProfile(current.profile);
    if (!canConsume(plan, kind, used)) return false;
    updateDemoState((prev) => ({
      ...prev,
      usage: { ...prev.usage, [kind]: (prev.usage[kind] ?? 0) + 1 },
    }));
    return true;
  }, []);

  const pushStoryVersion = useCallback((data: StoryData) => {
    updateDemoState((prev) => {
      const versions = [
        {
          version: (prev.storyVersions.at(-1)?.version ?? 0) + 1,
          data: structuredClone(data),
          createdAt: new Date().toISOString(),
        },
        ...prev.storyVersions,
      ].slice(0, 5);
      return { ...prev, story: data, storyConfirmed: false, storyVersions: versions };
    });
  }, []);

  const updatePitch = useCallback((id: string, patch: Partial<Pitch>) => {
    updateDemoState((prev) => ({
      ...prev,
      pitches: prev.pitches.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  }, []);

  const value = useMemo(
    () => ({
      ready: true,
      state: storeState,
      setState,
      reset,
      switchTo,
      consumeUsage,
      pushStoryVersion,
      updatePitch,
    }),
    [storeState, setState, reset, switchTo, consumeUsage, pushStoryVersion, updatePitch],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error("useDemo must be used within DemoProvider");
  return ctx;
}
