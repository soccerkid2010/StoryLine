import Link from "next/link";
import { PERSONAS } from "@/lib/demo/personas";
import { profileHasFeature } from "@/lib/demo/access";
import { calculateRate, formatRateRange } from "@/lib/rates";

export function PublicKitView({ handle }: { handle: string }) {
  const persona =
    Object.values(PERSONAS).find(
      (p) => p.profile.handle.toLowerCase() === handle.toLowerCase(),
    ) ?? null;

  const allowed =
    persona &&
    persona.mediaKitPublic &&
    persona.storyConfirmed &&
    profileHasFeature(persona.profile, "mediaKit");

  if (!allowed) {
    return (
      <div className="perspective-floor flex min-h-dvh items-center justify-center px-4 text-center">
        <div>
          <h1 className="text-2xl font-semibold">Kit not found</h1>
          <p className="mt-2 text-sm text-ink-muted">
            Public kits are available for Pro creators with a confirmed story.
          </p>
          <Link href="/" className="mt-4 inline-block text-primary">
            ← Storyline
          </Link>
        </div>
      </div>
    );
  }

  const rate = calculateRate({
    followers: persona.profile.followers,
    engagementRate: persona.profile.engagementRate,
    deliverable: persona.profile.platform === "tiktok" ? "tiktok_video" : "ig_reel",
    isAthlete: persona.profile.userType === "athlete",
    includeUsageRightsNote: true,
  });

  return (
    <div className="perspective-floor min-h-dvh">
      <div className="mx-auto max-w-3xl px-4 py-10 md:px-8">
        <Link href="/" className="text-sm font-medium text-primary">
          Storyline
        </Link>
        <article className="slab-3d slab-float mt-6 p-6 md:p-10">
          <h1 className="text-3xl font-semibold">{persona.profile.fullName}</h1>
          <p className="text-ink-muted">@{persona.profile.handle}</p>
          <p className="mt-4 text-xl font-medium">{persona.story.oneLiner}</p>
          <p className="mt-4 leading-relaxed text-ink-muted">{persona.story.aboutMe}</p>
          {persona.mediaKit.showRates ? (
            <p className="mt-8 text-sm">
              Rates: <strong>{formatRateRange(rate)}</strong>
            </p>
          ) : null}
          <p className="mt-2 text-sm">Contact: {persona.mediaKit.contactEmail}</p>
        </article>
      </div>
    </div>
  );
}
