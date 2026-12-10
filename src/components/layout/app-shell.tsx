import { Sidebar } from "./sidebar";
import { BottomNav } from "./bottom-nav";
import { AppScreenTray } from "@/components/depth/screen-stage";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="perspective-floor scene-3d-shallow flex min-h-dvh overflow-x-hidden">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="mx-auto w-full max-w-6xl flex-1 px-3 pb-24 pt-4 md:px-6 md:pb-10 md:pt-6 lg:px-8">
          <AppScreenTray className="min-h-[70dvh]">{children}</AppScreenTray>
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
