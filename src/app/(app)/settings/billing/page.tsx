import { Suspense } from "react";
import { BillingView } from "@/components/billing/billing-view";

export const metadata = { title: "Account" };

export default function Page() {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <BillingView />
    </Suspense>
  );
}