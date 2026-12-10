import {
  buildInitialState,
  readDemoState,
  resetDemoState,
  switchPersona,
  writeDemoState,
  type DemoState,
} from "./storage";
import type { PersonaKey } from "./personas";

let snapshot: DemoState | null = null;
const listeners = new Set<() => void>();

function ensureSnapshot(): DemoState {
  if (!snapshot) {
    snapshot =
      typeof window === "undefined" ? buildInitialState() : readDemoState();
  }
  return snapshot;
}

export function getDemoSnapshot() {
  return ensureSnapshot();
}

const serverSnapshot = buildInitialState();

export function getServerDemoSnapshot() {
  return serverSnapshot;
}

export function subscribeDemo(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emit() {
  listeners.forEach((l) => l());
}

export function replaceDemoState(next: DemoState) {
  snapshot = next;
  writeDemoState(next);
  emit();
}

export function updateDemoState(updater: (prev: DemoState) => DemoState) {
  replaceDemoState(updater(ensureSnapshot()));
}

export function resetDemoStore(key?: PersonaKey) {
  const next = resetDemoState(key);
  snapshot = next;
  emit();
  return next;
}

export function switchDemoPersona(key: PersonaKey) {
  const next = switchPersona(key);
  snapshot = next;
  emit();
  return next;
}

export function hydrateDemoStore() {
  if (typeof window === "undefined") return;
  snapshot = readDemoState();
}
