"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings } from "lucide-react";
import { APP_NAV } from "./nav-items";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="relative z-20 hidden md:flex md:w-60 md:shrink-0 md:flex-col md:border-r md:border-border md:bg-surface md:shadow-[8px_0_24px_-18px_rgba(20,20,22,0.2)]">
      <div className="flex h-16 items-center gap-2 border-b border-border px-5">
        <span className="accent-dot" aria-hidden />
        <Link href="/dashboard" className="text-xl font-semibold tracking-tight text-ink">
          Storyline
        </Link>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Main">
        {APP_NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary-soft text-primary"
                  : "text-ink-muted hover:bg-canvas hover:text-ink",
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon
                className={cn("h-5 w-5 shrink-0", active ? "text-primary" : "text-ink-faint")}
                aria-hidden
              />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-border p-3">
        <Link
          href="/settings/billing"
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
            pathname.startsWith("/settings")
              ? "bg-primary-soft text-primary"
              : "text-ink-muted hover:bg-canvas hover:text-ink",
          )}
        >
          <Settings
            className={cn(
              "h-5 w-5 shrink-0",
              pathname.startsWith("/settings") ? "text-primary" : "text-ink-faint",
            )}
            aria-hidden
          />
          Account
        </Link>
      </div>
    </aside>
  );
}
