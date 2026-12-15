# Decisions

## Rebuild (2026-12)

- **App path**: `/home/ubuntu/storyline` (symlinked at `/agent/storyline`). No GitHub remote.
- **Next.js 16** App Router via create-next-app (satisfies 14+).
- **Palette — Cream, cool blue, burgundy accents** (current): cream canvas `#F4EFE4`, cream surface `#FAF6EE`, raised cream `#FFFAF2`, ink `#1A2332`. Cool blue `#1B5F9E` (hover `#164E86`, soft `#DCEAF7`) on CTAs, active nav, focus rings, selected chips, progress fills, key icons, and interactive links. Burgundy `#7A2438` (soft `#F0DCE1`) is used more visibly on section labels, chips, dots, small tags, and secondary emphasis — not large surface fills. Alerts remain `#8E1E32` / `#F6E6EA`. Accent helpers live in `src/components/ui/accents.tsx` and CSS utilities (`.accent-chip`, `.accent-tag`, `.accent-dot`, `.select-chip`, `.progress-*`).
- Previous rebuild palette was ink + signal teal (`#EEF1F4` / `#0F766E` / rose `#BE123C`).
- **3D**: monitor bezel landing, `AppScreenTray`, thick slabs, `TiltCard` tilt (fine pointer only); `rise-in` opacity-only so tilt works; reduced-motion + touch static.
- **Fonts**: Inter Tight, Instrument Serif (accent words), JetBrains Mono labels — retained; chromatic restraint is in color, not type removal.
- Demo default when Supabase env missing or `NEXT_PUBLIC_DEMO_MODE=true`.
- `allowedDevOrigins` includes `127.0.0.1` so local captures hydrate (Next 16 HMR).
- Demo banner uses surface + burgundy label text (small accent), with blue reserved for CTAs / active nav / focus.
- Media kit “Show rates” toggle; pricing lists Media kit (watermarked vs clean).
