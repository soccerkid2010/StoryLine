"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AccentChip } from "@/components/ui/accents";
import { PERSONAS } from "@/lib/demo/personas";
import { createSignupReferral } from "@/lib/referrals";
import { trackDemoEvent } from "@/lib/demo/events";
import { safeGetItem, safeSetItem } from "@/lib/demo/safe-storage";

const REF_KEY = "storyline.demo.pending_ref";

export function SignupClient() {
  const params = useSearchParams();
  const ref = params.get("ref")?.trim() || "";

  const referrer = useMemo(() => {
    if (!ref) return null;
    return (
      Object.values(PERSONAS).find((p) => p.profile.referralCode === ref) ?? null
    );
  }, [ref]);

  const note = referrer
    ? `Referral from @${referrer.profile.handle} applied.`
    : ref
      ? "Referral code saved. It will attach when auth is connected."
      : null;

  if (ref && typeof window !== "undefined") {
    safeSetItem(REF_KEY, ref);
  }

  function continueDemo() {
    if (ref && typeof window !== "undefined") {
      safeSetItem(REF_KEY, ref);
    }
    if (referrer && typeof window !== "undefined") {
      const result = createSignupReferral({
        referrer: {
          id: referrer.profile.id,
          referralCode: referrer.profile.referralCode ?? ref,
          plan: referrer.profile.plan,
          planSource: referrer.profile.planSource,
          proUntil: referrer.profile.proUntil,
        },
        referredId: `demo-signup-${Date.now()}`,
        code: ref,
      });
      if (result.ok) {
        const existing = safeGetItem("storyline.demo.referrals");
        const list = existing ? JSON.parse(existing) : [];
        safeSetItem(
          "storyline.demo.referrals",
          JSON.stringify([result.referral, ...list].slice(0, 50)),
        );
        trackDemoEvent("signup", {
          userId: result.referral.referredId,
          props: { ref },
        });
      }
    } else {
      trackDemoEvent("signup", { props: { demo: true } });
    }
  }

  return (
    <div className="slab-3d slab-float w-full max-w-md p-8">
      <Link href="/" className="text-xl font-semibold">
        Storyline
      </Link>
      <h1 className="mt-6 text-2xl font-semibold">Create your account</h1>
      <p className="mt-2 text-sm text-ink-muted">
        By continuing you accept our{" "}
        <Link href="/terms" className="text-primary underline">
          Terms
        </Link>
        .
      </p>
      {ref ? (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <AccentChip>ref={ref}</AccentChip>
          {note ? <p className="text-sm text-primary">{note}</p> : null}
        </div>
      ) : null}
      <div className="mt-6 flex flex-col gap-3">
        <Button disabled>Continue with Google</Button>
        <Button variant="outline" disabled>
          Email magic link
        </Button>
        <Link href="/onboarding" onClick={continueDemo}>
          <Button variant="secondary" className="w-full">
            Continue in demo
          </Button>
        </Link>
      </div>
    </div>
  );
}
