# Storyline

**Your story, turned into deals.**

AI personal-brand and brand-deal co-pilot for creators and athletes.

## Quick start (demo, zero keys)

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 → **Try the demo, no sign-up**.

Demo personas: **Maya Moves** (creator) and **Jordan Reyes** (athlete). Switch from the demo banner.

## Palette

Cream canvas and raised surfaces. **Cool blue** on CTAs, active nav, focus rings, selected chips, progress, and key icons. **Burgundy** on section labels, chips, dots, tags, and secondary emphasis — not large fills. 3D bezel / floating slabs kept.

## Scripts

`pnpm dev` · `pnpm build` · `pnpm typecheck` · `pnpm lint` · `pnpm test`

## Production notes

Copy `.env.example` → `.env.local`. Run `supabase/migrations/0001_init.sql`. Stripe / AI / search optional — without keys the app stays in demo mode. Adult account holder required for billing.
