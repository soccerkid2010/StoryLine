import { Suspense } from "react";
import { IdeasView } from "@/components/ideas/ideas-view";

export const metadata = { title: "Grow" };

export default function Page() {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <IdeasView />
    </Suspense>
  );
}
