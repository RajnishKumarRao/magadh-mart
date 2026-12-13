# MAGADH MART — Apne Shehar Ki Apni Dukaan

A hyperlocal, multi-vendor, multi-category B2C e-commerce marketplace built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **PostgreSQL / Supabase**.

## Quick Start (Non-Technical Founder Guide)

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment**:
   Copy `.env.example` to `.env.local` and add your Supabase & Razorpay credentials.
   *(If credentials are not yet added, the app runs in clearly labeled Demo Mode for local testing.)*
3. **Run database migrations**:
   Apply `supabase/migrations/0001_initial_schema.sql` and `supabase/migrations/0002_rls_and_functions.sql` in your Supabase SQL Editor, followed by `supabase/seed.sql` for demo geography (Bihar → Nalanda → Rajgir & Silao).
4. **Start the development server**:
   ```bash
   npm run dev
   ```

## Portals
- `/` — Customer Marketplace (Multi-shop price comparison, EN/HI localization, Multi-shop cart)
- `/seller` — Seller Dashboard (Inventory, independent price/stock timestamps, CSV import, suborders)
- `/executive` — Field Executive Mobile Dashboard (Assigned shops, granular permissions)
- `/admin` — Admin Control Center (Dynamic service zones, seller moderation)
- `/delivery` — Delivery Partner Portal
