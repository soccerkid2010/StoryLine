export type SelfSearchInput = {
  signedInUserId: string;
  queryName: string;
  profileFullName: string;
  confirmedIsMe: boolean;
};

export function assertSelfOnlySearch(input: SelfSearchInput) {
  if (!input.signedInUserId) {
    return { ok: false as const, error: "Must be signed in to search." };
  }
  const q = input.queryName.trim().toLowerCase();
  const profile = input.profileFullName.trim().toLowerCase();
  if (!q || !profile) {
    return { ok: false as const, error: "Name is required." };
  }
  if (q !== profile && !input.confirmedIsMe) {
    return {
      ok: false as const,
      error:
        "Name differs from your profile. Confirm “This is me” before searching.",
    };
  }
  return { ok: true as const };
}
