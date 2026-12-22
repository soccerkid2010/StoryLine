/** Browser storage that never throws (private mode, blocked cookies, quota). */

const memory = new Map<string, string>();

export function safeGetItem(key: string): string | null {
  if (typeof window === "undefined") return memory.get(key) ?? null;
  try {
    const value = window.localStorage.getItem(key);
    if (value != null) {
      memory.set(key, value);
      return value;
    }
  } catch {
    // Fall through to in-memory copy for this tab.
  }
  return memory.get(key) ?? null;
}

export function safeSetItem(key: string, value: string) {
  memory.set(key, value);
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Keep the in-memory copy so try-it still works this session.
  }
}
