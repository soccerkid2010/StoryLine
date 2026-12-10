export function isDemoMode() {
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "true") return true;
  if (process.env.NEXT_PUBLIC_DEMO_MODE === "false") return !hasSupabaseEnv();
  return !hasSupabaseEnv();
}

export function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function demoAiDelayMs() {
  const n = Number(process.env.DEMO_AI_DELAY_MS ?? 500);
  return Number.isFinite(n) && n >= 0 ? n : 500;
}
