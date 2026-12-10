"use client";

import { DemoProvider } from "@/components/demo/demo-provider";
import { DemoBanner } from "@/components/demo/demo-banner";

export function Providers({
  children,
  showBanner = false,
}: {
  children: React.ReactNode;
  showBanner?: boolean;
}) {
  return (
    <DemoProvider>
      {showBanner ? <DemoBanner /> : null}
      {children}
    </DemoProvider>
  );
}
