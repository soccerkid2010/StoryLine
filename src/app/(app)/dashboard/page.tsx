import { Suspense } from "react";
import { DashboardView } from "@/components/dashboard/dashboard-view";

export const metadata = { title: "Home" };

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <DashboardView />
    </Suspense>
  );
}
