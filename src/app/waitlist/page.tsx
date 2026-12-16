import Link from "next/link";
import { WaitlistForm } from "@/components/waitlist/waitlist-form";
import { AccentDot } from "@/components/ui/accents";

export const metadata = { title: "Waitlist" };

export default function WaitlistPage() {
  return (
    <div className="perspective-floor flex min-h-dvh items-center justify-center px-4 py-12">
      <div className="slab-3d slab-float w-full max-w-lg p-8">
        <Link href="/" className="text-sm font-medium text-primary">
          ← Storyline
        </Link>
        <p className="mt-6 flex items-center gap-2 font-label text-[11px] text-accent">
          <AccentDot />
          Waitlist
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Get early access
        </h1>
        <p className="mt-2 text-ink-muted">
          Leave your email. We store it for launch — this form never auto-sends mail.
        </p>
        <div className="mt-6">
          <WaitlistForm source="waitlist_page" />
        </div>
        <p className="mt-6 text-sm text-ink-muted">
          Ready now?{" "}
          <Link href="/signup" className="font-medium text-primary">
            Sign up free
          </Link>{" "}
          or{" "}
          <Link href="/dashboard" className="font-medium text-primary">
            try the demo
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
