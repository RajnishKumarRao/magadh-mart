# MAGADH MART — Project Architecture

## Overview
MAGADH MART is a modular, hyperlocal, multi-vendor B2C marketplace built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **PostgreSQL / Supabase**.

## Core Architectural Principles
1. **Dynamic Geography**: Zero hardcoded locations (`Rajgir`, `Silao`, `Nalanda`, `Bihar`) in business logic. All states, districts, cities, localities, postal codes, and service zones are database-driven.
2. **Central Catalogue + Seller Offers**: Global products live in `products` (with `product_identifiers` for barcode/SKU matching); individual shop offers live in `seller_products` with independent `price_updated_at`, `stock_updated_at`, and `product_content_updated_at`.
3. **Multi-Shop Cart & Suborder Splitting**: A single customer checkout creates one parent `orders` row and N independent `seller_orders` rows, each with its own fulfillment method (`shopkeeper_delivery`, `customer_pickup`, `platform_delivery`), inventory reservation, and financial ledger.
4. **Concurrency-Safe Inventory**: `reserve_inventory_atomic` uses `SELECT ... FOR UPDATE` row-level locking in PostgreSQL to prevent overselling.
5. **Granular Field Executive RBAC**: Executives can only access assigned shops and only perform actions explicitly authorized by both the shop owner and administrator (`authorizeExecutiveAction` + RLS).
