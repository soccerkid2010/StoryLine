import Link from "next/link";
import { Button } from "@/components/ui/button";
export const metadata = { title: "Sign up" };
export default function SignupPage() {
  return (
    <div className="perspective-floor flex min-h-dvh items-center justify-center px-4">
      <div className="slab-3d slab-float w-full max-w-md p-8">
        <Link href="/" className="text-xl font-semibold">Storyline</Link>
        <h1 className="mt-6 text-2xl font-semibold">Create your account</h1>
        <p className="mt-2 text-sm text-ink-muted">By continuing you accept our <Link href="/terms" className="text-primary underline">Terms</Link>.</p>
        <div className="mt-6 flex flex-col gap-3">
          <Button disabled>Continue with Google</Button>
          <Button variant="outline" disabled>Email magic link</Button>
          <Link href="/onboarding"><Button variant="secondary" className="w-full">Continue in demo</Button></Link>
        </div>
      </div>
    </div>
  );
}
