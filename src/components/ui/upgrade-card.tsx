import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AccentDot } from "@/components/ui/accents";
import { PRO_PRICE_USD } from "@/lib/plans";

export function UpgradeCard({
  title,
  description,
  featureLabel,
}: {
  title: string;
  description: string;
  featureLabel?: string;
}) {
  return (
    <section className="slab-3d slab-float space-y-4 p-6 md:p-8">
      <p className="flex items-center gap-2 font-label text-[11px] text-accent">
        <AccentDot />
        Pro feature
      </p>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="max-w-xl text-ink-muted">{description}</p>
      {featureLabel ? (
        <p className="text-sm font-medium text-primary">
          {featureLabel} are part of Pro, ${PRO_PRICE_USD}/mo
        </p>
      ) : (
        <p className="text-sm font-medium text-primary">Pro is ${PRO_PRICE_USD}/mo</p>
      )}
      <div className="flex flex-wrap gap-3">
        <Link href="/pricing">
          <Button>Upgrade to Pro</Button>
        </Link>
        <Link href="/settings/billing">
          <Button variant="outline">View account</Button>
        </Link>
      </div>
    </section>
  );
}
