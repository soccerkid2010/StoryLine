import { cn } from "@/lib/utils";

export function ScreenStage({
  children,
  className,
  withStand = false,
  padded = true,
}: {
  children: React.ReactNode;
  className?: string;
  withStand?: boolean;
  padded?: boolean;
}) {
  return (
    <div className={cn("relative w-full", className)}>
      <div className="screen-bezel">
        <div className={cn("screen-glass", padded && "p-4 md:p-6")}>{children}</div>
      </div>
      {withStand ? (
        <div className="hidden md:block" aria-hidden>
          <div className="screen-stand" />
          <div className="screen-stand-base mt-1" />
        </div>
      ) : null}
    </div>
  );
}

export function AppScreenTray({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("app-screen-tray relative p-4 md:p-6 lg:p-8", className)}>
      <div
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent md:inset-x-10"
        aria-hidden
      />
      {children}
    </div>
  );
}
