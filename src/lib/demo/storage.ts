import { clonePersona, DEFAULT_PERSONA, type PersonaKey } from "./personas";
import type { DemoPersona } from "./types";

const PERSONA_KEY = "storyline.demo.persona.v3";
const STATE_KEY = "storyline.demo.state.v3";
const SEED_CREATED_AT = "2026-01-10T12:00:00.000Z";

export type DemoState = DemoPersona & {
  usage: Record<string, number>;
  storyVersions: { version: number; data: DemoPersona["story"]; createdAt: string }[];
};

function emptyUsage() {
  // Seed modest usage so demo progress bars show primary fills.
  // brand_matches stays 0 — Free limit is 0 (Pro-gated).
  return {
    idea_runs: 2,
    pitches: 1,
    find_me: 1,
    story_regens: 0,
    brand_matches: 0,
  };
}

export function buildInitialState(key: PersonaKey = DEFAULT_PERSONA): DemoState {
  const persona = clonePersona(key);
  return {
    ...persona,
    usage: emptyUsage(),
    storyVersions: [
      {
        version: 1,
        data: structuredClone(persona.story),
        createdAt: SEED_CREATED_AT,
      },
    ],
  };
}

export function readPersonaKey(): PersonaKey {
  if (typeof window === "undefined") return DEFAULT_PERSONA;
  return window.localStorage.getItem(PERSONA_KEY) === "athlete"
    ? "athlete"
    : "creator";
}

export function writePersonaKey(key: PersonaKey) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PERSONA_KEY, key);
}

export function readDemoState(): DemoState {
  if (typeof window === "undefined") return buildInitialState();
  const raw = window.localStorage.getItem(STATE_KEY);
  if (!raw) {
    const initial = buildInitialState(readPersonaKey());
    writeDemoState(initial);
    return initial;
  }
  try {
    return JSON.parse(raw) as DemoState;
  } catch {
    const initial = buildInitialState(readPersonaKey());
    writeDemoState(initial);
    return initial;
  }
}

export function writeDemoState(state: DemoState) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

export function resetDemoState(key?: PersonaKey): DemoState {
  const personaKey = key ?? readPersonaKey();
  writePersonaKey(personaKey);
  const state = buildInitialState(personaKey);
  writeDemoState(state);
  return state;
}

export function switchPersona(key: PersonaKey): DemoState {
  writePersonaKey(key);
  return resetDemoState(key);
}
