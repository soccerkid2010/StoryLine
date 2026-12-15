import { cn } from "@/lib/utils";

export function AccentDot({ className }: { className?: string }) {
  return (
    <span
      className={cn("inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent", className)}
      aria-hidden
    />
  );
}

export function AccentChip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-accent/15 bg-accent-soft px-2.5 py-0.5 font-label text-[10px] text-accent",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function SelectChip({
  children,
  selected = false,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
        selected
          ? "bg-primary text-white shadow-sm"
          : "border border-border bg-canvas text-ink-muted hover:border-primary/40 hover:text-primary",
        className,
      )}
      aria-pressed={selected}
      {...props}
    >
      {children}
    </button>
  );
}

export function ProgressBar({
  value,
  max,
  className,
}: {
  value: number;
  max: number | "unlimited";
  className?: string;
}) {
  const pct =
    max === "unlimited"
      ? Math.min(24, value * 6)
      : Math.min(100, (value / Math.max(1, max)) * 100);
  return (
    <div
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-primary-soft", className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max === "unlimited" ? undefined : max}
    >
      <div
        className="h-full rounded-full bg-primary transition-[width] duration-300"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
