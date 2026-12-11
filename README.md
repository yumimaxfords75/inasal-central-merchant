# INASAL CENTRAL Restaurant Platform

A Next.js + TypeScript + Supabase foundation for the INASAL CENTRAL customer website and restaurant operations platform.

## Current implementation status

- Phase 1 foundation: project scaffold, responsive brand direction, homepage/menu/admin placeholder routes, Supabase browser/server client helpers, environment template, and initial database migration.
- Not yet production-ready: authentication, live product catalogue, ordering, payment processing, inventory workflows, reports, AI, and integrations are not implemented in this starter milestone.
- The admin route is intentionally a placeholder and must not be treated as a secure admin console until authentication and server-side authorization are added.

## Local setup

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set the Supabase project URL and anon key.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Supabase setup

1. Create a Supabase project in the appropriate region.
2. Open the SQL Editor and run `supabase/migrations/0001_initial_schema.sql`.
3. Configure Auth providers and redirect URLs before enabling customer or employee sign-in.
4. Configure Storage buckets and policies before enabling image uploads.
5. Keep service-role keys and provider secrets server-side only. Never commit `.env.local`.

## Architecture decisions

- PostgreSQL is the source of truth for orders, item prices, payments, inventory movements and financial records.
- Order line items store immutable name/price snapshots so historical receipts do not change when the menu changes.
- Monetary amounts use integer centavos (`*_centavos`) to avoid floating-point rounding errors.
- Payment records are separate from orders; sensitive card data and payment credentials are never stored.
- Inventory movements are append-only records; stock on hand is derived from movements or maintained transactionally.
- Financial reports distinguish gross sales, discounts, refunds, expenses and estimated costs/profit.
- RLS is enabled on application tables. Production policies and role provisioning must be reviewed before launch.

## Planned folder structure

```text
src/
  app/                 Next.js routes (customer, admin, API)
  components/          Shared UI components
  features/            Orders, menu, inventory, reports, AI modules
  lib/                 Supabase clients, validation, utilities
  server/              Authorization and business services
supabase/
  migrations/          Versioned SQL schema changes
  seed.sql             Development-only sample records (to be added)
public/                Approved static brand assets
```

## Brand system foundation

- Primary yellow: `#F5C400`
- Ink/black: `#171717`
- White: `#FFFFFF`
- Restrained green accent: `#477A45`
- UI primitives started: `Brand`, `SectionHeading`, and `PrimaryButton`.
- Food imagery in the scaffold is explicitly marked as placeholder; replace it with approved INASAL CENTRAL photography and logo assets before launch.
