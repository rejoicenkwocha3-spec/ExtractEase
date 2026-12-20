# ExtractEase: Hostinger deployment guide

ExtractEase is a Next.js 15 app (Node.js runtime). It needs a Hostinger plan with **Node.js web app hosting** (Business / Cloud, or a VPS). Static-only shared hosting cannot run it.

## 1. One-time Supabase setup
1. Supabase dashboard → **SQL Editor** → paste and run `supabase/schema.sql` (tables, RLS policies, storage bucket, credit functions).
2. **Authentication → URL Configuration**: set *Site URL* to your domain and add `https://YOUR-DOMAIN/auth/callback` to *Redirect URLs*.
3. Copy the **service_role** key (Settings → API). It is server-only. Never put it in client code.

## 2. Deploy on Hostinger (Node.js web app)
1. hPanel → **Websites → Add website → Node.js Apps** → import from GitHub (`rejoicenkwocha3-spec/ExtractEase`, branch `main` or your deploy branch).
2. Settings: Framework **Next.js**, Node **20 or 22**, Build command `npm run build`, Start command `npm start`, entry file `server.js` (it honours `PORT`).
3. Add every variable from `.env.example` under **Environment variables** (see table below), then **Deploy**.
4. Point your domain to the app and enable the free SSL.

For a **VPS**: `git clone`, `npm ci`, create `.env.local`, `npm run build`, then run `npm start` under PM2 (`pm2 start server.js --name extractease`) behind Nginx on port 3000.

## 3. Stripe
- Payment Links (already supplied): Starter $47, Growth $57, Scale $97.
- In Stripe → **Developers → Webhooks** add endpoint `https://YOUR-DOMAIN/api/stripe/webhook` with events `checkout.session.completed`, `invoice.paid`, `customer.subscription.deleted`. Copy the signing secret into `STRIPE_WEBHOOK_SECRET`.
- Plans and credits change **only** from this verified webhook, never from the post-payment redirect. The app tags each checkout with the user id via `client_reference_id`.
- Currently the `test_` links are used. Swap in live links (and live webhook secret) to take real payments.
- Plans are matched by amount ($47/$57/$97). If you change prices, update `lib/plans.ts`.

## 4. Environment variables
| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase anon key (safe in browser, protected by RLS) |
| `NEXT_PUBLIC_SITE_URL` | public | Your production URL |
| `NEXT_PUBLIC_STRIPE_LINK_STARTER/GROWTH/SCALE` | public | Stripe Payment Links |
| `SUPABASE_SERVICE_ROLE_KEY` | **secret** | Used only by the Stripe webhook |
| `GEMINI_API_KEY` | **secret** | AI extraction |
| `GEMINI_MODEL` | secret | Defaults to `gemini-2.5-flash` |
| `STRIPE_WEBHOOK_SECRET` | **secret** | Verifies Stripe webhooks |

`NEXT_PUBLIC_*` values are baked in at build time, so set them **before** building.

## 5. Post-deploy checklist
- Sign up → confirm email → land on `/dashboard`.
- Create a workflow, extract a PDF (needs `GEMINI_API_KEY`).
- Make a test Stripe payment; confirm plan/credits update on **Billing**.
