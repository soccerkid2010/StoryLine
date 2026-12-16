import { Suspense } from "react";
import { DealsView } from "@/components/deals/deals-view";

export const metadata = { title: "Deals" };

export default function Page() {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <DealsView />
    </Suspense>
  );
}
