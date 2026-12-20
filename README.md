# ExtractEase

AI document-data-extraction SaaS: marketing site + authenticated app. Next.js 15, React, TypeScript, Tailwind, Supabase (Auth, Postgres, Storage, RLS), Gemini, Stripe Payment Links.

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```
Run `supabase/schema.sql` once in the Supabase SQL editor. See **DEPLOYMENT.md** for Hostinger.

## What is implemented
- **Public site**: home (17 sections), pricing, 4 product pages, 5 solution pages, use cases, docs, blog, free tools, about, contact, legal templates.
- **Auth**: sign up, sign in, sign out, password reset, protected `/dashboard` (middleware + RLS).
- **App**: overview + usage chart, Extract (upload → Gemini structured output → saved), Documents (review/correct, JSON/CSV export, delete), Workflows (custom schemas + templates), Billing (plans, payment history, credit ledger), Settings.
- **Backend**: RLS on every table, private storage bucket, atomic credit spend RPC, verified Stripe webhook.

## Known limitations
- Enterprise items marked *Roadmap* on the site (SSO/SCIM, data residency, private deploy) are not built.
- Multi-user organizations/seat management are not implemented.
- No native ERP/inbox connectors; output is JSON/CSV and a REST endpoint.
- Legal pages are placeholders and need counsel review.
