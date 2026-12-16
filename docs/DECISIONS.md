# Decisions

## Rebuild (2026-12)

- **App path**: `/home/ubuntu/storyline` (symlinked at `/agent/storyline`). No GitHub remote.
- **Next.js 16** App Router via create-next-app (satisfies 14+).
- **Palette — Cream, cool blue, burgundy accents** (current, kept through v2): cream canvas `#F4EFE4`, cream surface `#FAF6EE`, raised cream `#FFFAF2`, ink `#1A2332`. Cool blue `#1B5F9E` (hover `#164E86`, soft `#DCEAF7`) on CTAs, active nav, focus rings, selected chips, progress fills, key icons, and interactive links. Burgundy `#7A2438` (soft `#F0DCE1`) on section labels, chips, dots, small tags, and secondary emphasis — not large surface fills. Alerts `#8E1E32` / `#F6E6EA`.
- **Did not adopt** v2 prompt §9 soft blue `#3D5FA8` + lavender secondary — user chose to keep the current cream / cool (sky) blue / burgundy system.
- **3D**: monitor bezel landing, `AppScreenTray`, thick slabs, `TiltCard` tilt (fine pointer only); reduced-motion + touch static.
- **Fonts**: Inter Tight, Instrument Serif (accent words), JetBrains Mono labels.
- Demo default when Supabase env missing or `NEXT_PUBLIC_DEMO_MODE=true`.

## Product v2 (prompt v2)

- **Pro price**: `$19/mo` (`PRO_PRICE_USD` in `lib/plans.ts`; Stripe price must match).
- **Feature map** in `lib/plans.ts`: Free = basic rate calculator + 30-day idea history; Pro = full rates, brand suggestions, pitch tracker, media kit, priority support. Free brand_matches limit is `0`.
- **Gating UI**: consistent `UpgradeCard` naming Pro $19/mo on Deals tabs 01/03 and Media kit editor; public `/kit/[handle]` only for Pro owners with confirmed + public kit.
- **Referrals**: `/signup?ref=`; Account shows copyable link; `lib/referrals.ts` signup + idempotent conversion reward (free Pro month via `plan_source=referral` + `pro_until`).
- **Waitlist**: landing + `/waitlist` forms; demo stores in localStorage; SQL `waitlist` insert-only from server.
- **Metrics**: `lib/metrics.ts` formulas + `/admin/metrics` (demo: Maya `isAdmin`); events in demo localStorage.
- **Support**: Pro priority support records locally / `support_requests` table; contact noted in README (`support@storyline.example`).
