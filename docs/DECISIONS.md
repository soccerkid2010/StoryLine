# Decisions

## Rebuild (2026-12)

- **App path**: `/home/ubuntu/storyline` (symlinked at `/agent/storyline`). No GitHub remote.
- **Next.js 16** App Router via create-next-app (satisfies 14+).
- **Palette — Ink & signal teal**: cool mineral canvas `#EEF1F4`, ink `#0F172A`, signal teal `#0F766E` only on CTAs / active nav / focus; rose `#BE123C` for alerts. No purple, no cream+terracotta whole look.
- **3D**: monitor bezel landing, `AppScreenTray`, thick slabs, `TiltCard` tilt (fine pointer only); `rise-in` opacity-only so tilt works; reduced-motion + touch static.
- **Fonts**: Inter Tight, Instrument Serif (accent words), JetBrains Mono labels — retained; chromatic restraint is in color, not type removal.
- Demo default when Supabase env missing or `NEXT_PUBLIC_DEMO_MODE=true`.
- `allowedDevOrigins` includes `127.0.0.1` so local captures hydrate (Next 16 HMR).
- Demo banner uses surface + teal label text (not a full mint bar) so teal stays on CTAs / active nav / focus.
- Media kit “Show rates” toggle; pricing lists Media kit (watermarked vs clean).
