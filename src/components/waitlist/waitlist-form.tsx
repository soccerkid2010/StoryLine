"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { joinWaitlist } from "@/lib/demo/events";

export function WaitlistForm({
  source = "waitlist",
  compact = false,
}: {
  source?: string;
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [userType, setUserType] = useState<"creator" | "athlete" | "">("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    const result = joinWaitlist({
      email,
      userType: userType || null,
      source,
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setMessage("You're on the list. We'll be in touch — no auto-emails from this form.");
    setEmail("");
    setUserType("");
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "space-y-3" : "space-y-4"}>
      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "space-y-3"}>
        <div>
          <Label htmlFor={`wl-email-${source}`}>Email</Label>
          <Input
            id={`wl-email-${source}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <Label htmlFor={`wl-type-${source}`}>I am a</Label>
          <select
            id={`wl-type-${source}`}
            className="h-11 w-full rounded-xl border border-border-strong bg-surface-raised px-3 text-sm"
            value={userType}
            onChange={(e) => setUserType(e.target.value as "creator" | "athlete" | "")}
          >
            <option value="">Optional</option>
            <option value="creator">Creator</option>
            <option value="athlete">Athlete</option>
          </select>
        </div>
      </div>
      <Button type="submit" className={compact ? "w-full sm:w-auto" : "w-full"}>
        Join the waitlist
      </Button>
      {error ? <p className="text-sm text-alert">{error}</p> : null}
      {message ? <p className="text-sm text-primary">{message}</p> : null}
    </form>
  );
}
