import { cn } from "@/lib/utils";
import { AccentDot } from "@/components/ui/accents";

export function PageHeader({
  eyebrow,
  title,
  accent,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl space-y-2">
        {eyebrow ? (
          <p className="flex items-center gap-2 font-label text-[11px] text-accent">
            <AccentDot />
            {eyebrow}
          </p>
        ) : null}
        <h1 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          {title}
          {accent ? (
            <>
              {" "}
              <span className="font-display text-ink-muted">{accent}</span>
            </>
          ) : null}
        </h1>
        {description ? <p className="text-base text-ink-muted">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  );
}
