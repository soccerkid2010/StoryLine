import { Suspense } from "react";
import { MediaKitView } from "@/components/media-kit/media-kit-view";

export const metadata = { title: "Media kit" };

export default function Page() {
  return (
    <Suspense fallback={<p className="text-ink-muted">Loading…</p>}>
      <MediaKitView />
    </Suspense>
  );
}
