# Database

PostgreSQL is the system of record. Prisma schema: `apps/api/prisma/schema.prisma`.

## Principles

- Normalized catalog: products, options, option values, variants, and join tables — not variant JSON.
- Localized content uses translation tables with a `locale` enum (`ar`, `fr`, `en`), never `name_ar` / `name_fr` columns.
- Order lines store snapshots (`productSnapshot`, `variantSnapshot`, names, SKU, unit price) so later catalog edits do not rewrite history.
- Media rows store Cloudinary metadata (`publicId`, `secureUrl`, type, dimensions, duration, bytes, position). Binaries are not stored in PostgreSQL.
- Inventory is per variant and warehouse (`@@unique([variantId, warehouseId])`) so additional warehouses can be added without a redesign.

## Core aggregates

| Area | Models |
| --- | --- |
| Identity | `User`, `Customer`, `RefreshToken`, `PasswordResetToken`, `EmailVerificationToken` |
| Geography | `Country`, `Wilaya`, `Commune` + translation tables, `Address` |
| Catalog | `Product`, `ProductOption`, `ProductOptionValue`, `ProductVariant`, categories, brands |
| Stock | `Warehouse`, `Inventory`, `InventoryReservation` |
| Commerce | `Cart`, `Coupon` (+ restrictions and redemptions), `Order`, `OrderItem`, `OrderTimeline`, `Payment` |
| Fulfillment | `DeliveryProvider`, `DeliveryZone`, `Shipment`, `DeliveryWebhookEvent` |
| Content | `Media`, `Review`, `WishlistItem`, `Setting` |

## Pricing and money

Monetary fields use `Decimal(12, 2)`. Store currency on carts and orders (default `DZD`). Never persist a client-supplied total as authoritative.

## SEO

`ProductTranslation` and `CategoryTranslation` include slug, SEO title/description/keywords, canonical URL, and Open Graph fields, unique per `(locale, slug)`.
