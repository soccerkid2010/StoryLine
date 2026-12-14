# Decisions

## Rebuild (2026-12)

- **App path**: `/home/ubuntu/storyline` (symlinked at `/agent/storyline`). No GitHub remote.
- **Next.js 16** App Router via create-next-app (satisfies 14+).
- **Palette — Cream, cool blue, burgundy hints** (current): cream canvas `#F4EFE4`, cream surface `#FAF6EE`, raised cream `#FFFAF2`, ink `#1A2332`. Cool blue `#1B5F9E` (hover `#164E86`) on CTAs, active nav, focus rings, and selected toggles. Crimson/burgundy stays a hint: section labels `#7A2438`, alerts `#8E1E32`, soft alert wash `#F6E6EA` — not large fills. Prior ink + signal teal notes are superseded.
- Previous rebuild palette was ink + signal teal (`#EEF1F4` / `#0F766E` / rose `#BE123C`).
- **3D**: monitor bezel landing, `AppScreenTray`, thick slabs, `TiltCard` tilt (fine pointer only); `rise-in` opacity-only so tilt works; reduced-motion + touch static.
- **Fonts**: Inter Tight, Instrument Serif (accent words), JetBrains Mono labels — retained; chromatic restraint is in color, not type removal.
- Demo default when Supabase env missing or `NEXT_PUBLIC_DEMO_MODE=true`.
- `allowedDevOrigins` includes `127.0.0.1` so local captures hydrate (Next 16 HMR).
- Demo banner uses surface + burgundy label text (small accent), with blue reserved for CTAs / active nav / focus.
- Media kit “Show rates” toggle; pricing lists Media kit (watermarked vs clean).
