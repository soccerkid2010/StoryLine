import { Suspense } from "react";
import { SignupClient } from "./signup-client";

export const metadata = { title: "Sign up" };

export default function SignupPage() {
  return (
    <div className="perspective-floor flex min-h-dvh items-center justify-center px-4">
      <Suspense fallback={<div className="text-ink-muted">Loading…</div>}>
        <SignupClient />
      </Suspense>
    </div>
  );
}
