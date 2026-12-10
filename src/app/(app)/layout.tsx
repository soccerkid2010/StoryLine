import { AppShell } from "@/components/layout/app-shell";
import { Providers } from "@/components/providers";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers showBanner>
      <AppShell>{children}</AppShell>
    </Providers>
  );
}
