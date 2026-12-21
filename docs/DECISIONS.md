# Decisions

## Rebuild (2026-12)

- **App path**: `/home/ubuntu/storyline` (symlinked at `/agent/storyline`). No GitHub remote.
- **Next.js 16** App Router via create-next-app (satisfies 14+).
- **Palette — Cream, platinum black, red accent hints** (current): cream canvas `#F4EFE4`, cream surface `#FAF6EE`, raised cream `#FFFAF2`, ink `#161618`. Platinum black `#141416` (hover `#000000`, soft `#E8E4DB`) on CTAs, active nav, focus rings, selected chips, progress fills, key icons, and interactive links. Red accent `#9B1C2E` (soft `#F6E4E7`) on section labels, chips, dots, small tags, and alerts — not large surface fills. Alerts `#8E1E32` / `#F6E6EA`.
- **Superseded** cream / cool sky blue `#1B5F9E` / burgundy chrome; blue primary replaced by platinum black per user palette change.
- **3D**: monitor bezel landing, `AppScreenTray`, thick slabs, `TiltCard` tilt (fine pointer only); reduced-motion + touch static.
- **Fonts**: Inter Tight, Instrument Serif (accent words), JetBrains Mono labels.
- Demo default when Supabase env missing or `NEXT_PUBLIC_DEMO_MODE=true`.

## Product v2 (prompt v2)

- **Pro price**: `$19/mo` (`PRO_PRICE_USD` in `lib/plans.ts`; Stripe price must match).
- **Feature map** in `lib/plans.ts`: Free = basic rate calculator + 30-day idea history; Pro = full rates, brand suggestions, pitch tracker, media kit, priority support. Free brand_matches limit is `0`.
- **Gating UI**: consistent `UpgradeCard` naming Pro $19/mo on Deals tabs 01/03 and Media kit editor; public `/kit/[handle]` only for Pro owners with confirmed + public kit.
- **Referrals**: `/signup?ref=`; Account shows copyable link; `lib/referrals.ts` signup + idempotent conversion reward (free Pro month via `plan_source=referral` + `pro_until`).
- **Waitlist**: landing + `/waitlist` forms; demo stores in localStorage; SQL `waitlist` insert-only from server.
- **Metrics**: `lib/metrics.ts` formulas remain for later live admin analytics. `/admin/metrics` is hidden (404) in the public try-it preview until real signed-in admins exist — sample metrics are not shown to Brightline or anyone else.
- **Try-it identity**: Aspirational brand-style personas **Brightline** (@brightline) and **Home Court** (@homecourt) — not “Demo/Sample”, not Maya Moves, not real influencer lookalikes.
- **Support**: Pro priority support records locally / `support_requests` table; contact noted in README (`support@storyline.example`).
