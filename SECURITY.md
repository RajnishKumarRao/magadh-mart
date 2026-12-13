# MAGADH MART — Security & Compliance

## Implemented Security Controls
- **Server-Side Input Validation**: All API routes validate payloads with `zod` (e.g., `/api/orders`).
- **Webhook Signature Verification**: `/api/payments/razorpay/webhook` verifies `x-razorpay-signature` using HMAC-SHA256 and `crypto.timingSafeEqual`.
- **Database Row Level Security (RLS)**: Enabled on `profiles`, `shops`, `seller_products`, `orders`, `seller_orders`, `shop_assignments`, `executive_permissions`, `executive_activity_logs`, and `seller_ledgers`.
- **Secret Management**: `SUPABASE_SERVICE_ROLE_KEY` and `RAZORPAY_KEY_SECRET` are never exposed to client bundles.

## India-Specific Compliance Notes
- Categories requiring regulatory verification (e.g., `medical`, `bakery` / FSSAI) have `requires_regulatory_verification = TRUE` in `categories` and require document verification in `shop_documents` before approval.
- GST, DPDP Act data retention/deletion, and merchant KYC workflows should be reviewed by qualified legal/tax counsel before public launch.
