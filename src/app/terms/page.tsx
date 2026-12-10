import Link from "next/link";
export const metadata = { title: "Terms" };
export default function Page() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <Link href="/" className="text-sm text-primary">← Storyline</Link>
      <h1 className="mt-6 text-3xl font-semibold">Terms</h1>
      <p className="mt-4 text-ink-muted">Placeholder. Storyline never auto-sends emails or DMs. Billing requires an adult account holder.</p>
    </div>
  );
}
