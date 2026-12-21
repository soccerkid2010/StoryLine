# Storyline

**Your story, turned into deals.**

AI personal-brand and brand-deal co-pilot for creators and athletes.

## Quick start (demo, zero keys)

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 → **Try the demo, no sign-up**.

Try-it personas: **Brightline** (@brightline, Pro) — a personal brand landing deals — and **Home Court** (@homecourt, Free) — an athlete building NIL-ready story. Switch from the banner to see Pro gating and athlete notices.

## Plans

| | Free | Pro ($19/mo) |
|---|---|---|
| Idea runs | 5 / mo | Fair use 100 |
| Pitches | 3 / mo | Fair use 100 |
| Rate calculator | Basic | Full |
| History | Last 30 days | Full |
| Brand suggestions | — | Included |
| Pitch tracker | — | Included |
| Media kit | — | Included |
| Support | Standard | Priority |

Priority support contact (no auto-send): **support@storyline.example**

## Palette

Cream canvas and raised surfaces. **Platinum black** on CTAs, active nav, focus, selected chips, progress, and key icons. **Red** accents on section labels, chips, dots, and tags — not large fills. 3D bezel / floating slabs kept.

## Scripts

`pnpm dev` · `pnpm build` · `pnpm typecheck` · `pnpm lint` · `pnpm test`

## Production notes

Copy `.env.example` → `.env.local`. Run `supabase/migrations/0001_init.sql`. Configure Google OAuth, Stripe (`STRIPE_PRICE_PRO` = $19/mo recurring), AI, and search keys as needed. Without keys the app stays in demo mode. Adult account holder required for billing. `/admin/metrics` stays unavailable in the public try-it preview until real signed-in admins exist.
