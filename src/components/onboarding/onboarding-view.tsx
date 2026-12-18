"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Providers } from "@/components/providers";
import { useDemo } from "@/components/demo/demo-provider";
import type { Platform, UserType } from "@/lib/demo/types";

function Inner() {
  const router = useRouter();
  const { setState } = useDemo();
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState<UserType>("creator");
  const [platform, setPlatform] = useState<Platform>("tiktok");
  const [niche, setNiche] = useState("personal brand");
  const [followers, setFollowers] = useState(1000);

  function finish(toSources: boolean) {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        userType,
        platform,
        niche,
        followers,
        onboardedAt: new Date().toISOString(),
      },
      storyConfirmed: false,
    }));
    router.push(toSources ? "/story" : "/dashboard");
  }

  return (
    <div className="perspective-floor min-h-dvh">
      <div className="mx-auto max-w-3xl px-4 py-10 md:px-8">
        <PageHeader
          eyebrow={`Step ${step} of 3`}
          title={step === 1 ? "Who are you" : step === 2 ? "Your stats" : "Add your links"}
          accent={step === 1 ? "building for?" : step === 2 ? "today" : "next"}
          action={
            <Button variant="ghost" onClick={() => finish(false)}>
              Skip for now
            </Button>
          }
        />
        <div className="slab-3d slab-float space-y-4 p-6">
          {step === 1 ? (
            <>
              <div className="flex gap-2">
                {(["creator", "athlete"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setUserType(t)}
                    className={
                      userType === t
                        ? "rounded-xl bg-primary-soft px-4 py-3 text-sm font-medium text-primary"
                        : "rounded-xl bg-canvas px-4 py-3 text-sm text-ink-muted"
                    }
                  >
                    I&apos;m a {t}
                  </button>
                ))}
              </div>
              <div>
                <Label htmlFor="platform">Main platform</Label>
                <select
                  id="platform"
                  className="h-11 w-full rounded-xl border border-border-strong bg-surface-raised px-3 text-sm"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value as Platform)}
                >
                  {(["tiktok", "instagram", "youtube", "x"] as const).map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label htmlFor="niche">Niche / sport</Label>
                <Input id="niche" value={niche} onChange={(e) => setNiche(e.target.value)} />
              </div>
              <Button onClick={() => setStep(2)}>Continue</Button>
            </>
          ) : null}
          {step === 2 ? (
            <>
              <div>
                <Label htmlFor="followers">Followers</Label>
                <Input
                  id="followers"
                  type="number"
                  value={followers}
                  onChange={(e) => setFollowers(Number(e.target.value))}
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button onClick={() => setStep(3)}>Continue</Button>
              </div>
            </>
          ) : null}
          {step === 3 ? (
            <>
              <p className="text-sm text-ink-muted">Next: Story → Sources to paste links and bios.</p>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button onClick={() => finish(true)}>Add your links</Button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function OnboardingView() {
  return (
    <Providers>
      <Inner />
    </Providers>
  );
}
