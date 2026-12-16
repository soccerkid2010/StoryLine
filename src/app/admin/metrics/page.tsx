import { Suspense } from "react";
import Link from "next/link";
import { AdminMetricsGate } from "@/components/admin/metrics-view";

export const metadata = { title: "Admin metrics" };

export default function AdminMetricsPage() {
  return (
    <div className="perspective-floor min-h-dvh overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <Link href="/" className="text-sm font-medium text-primary">
          ← Storyline
        </Link>
        <Suspense fallback={<p className="mt-8 text-ink-muted">Loading…</p>}>
          <AdminMetricsGate />
        </Suspense>
      </div>
    </div>
  );
}
