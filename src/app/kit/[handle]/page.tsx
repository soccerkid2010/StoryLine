import { Suspense } from "react";
import { PublicKitView } from "@/components/media-kit/public-kit-view";

export const metadata = { title: "Media kit" };

export default function PublicKitPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  return (
    <Suspense fallback={<div className="flex min-h-dvh items-center justify-center text-ink-muted">Loading…</div>}>
      <KitLoader params={params} />
    </Suspense>
  );
}

async function KitLoader({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  return <PublicKitView handle={handle} />;
}
