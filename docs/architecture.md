# Architecture Overview

Monoprix Algeria is built as an npm workspace monorepo. This structure allows us to share domain logic and UI components between our distinct applications while maintaining clear boundaries.

## Monorepo Structure

```
├── apps/
│   ├── api/          # NestJS Backend (Port 4000)
│   ├── storefront/   # Next.js B2C E-commerce (Port 3000)
│   └── admin/        # Next.js Internal Dashboard (Port 3001)
├── packages/
│   ├── shared/       # Shared TS/JS logic (validators, state machines)
│   └── ui/           # Shared React components (shadcn/ui)
└── docs/             # Technical documentation
```

## Backend: NestJS Modular Monolith

We chose a modular monolith architecture for the backend. It offers the tight cohesion needed for complex e-commerce logic without the operational overhead of microservices.

### Key Principles:
1. **Backend is the Source of Truth**: The frontend never dictates price. The backend recalculates cart totals dynamically based on variant prices, applied coupons, and delivery destination.
2. **Abstracted Third-Party Services**: Payment and Delivery are abstracted behind interfaces. Adding a new delivery company (e.g. ZR Express) or payment gateway (e.g. CIB) requires writing an adapter, not changing order logic.
3. **Event-Driven Asynchrony**: Non-critical paths (emails, syncing tracking statuses, releasing abandoned cart reservations) are pushed to Redis-backed BullMQ queues.

## Frontend: Next.js App Router

Both frontend applications utilize the Next.js App Router for optimal performance and SEO.

### Storefront Specifics:
- **i18n**: Managed by `next-intl`. URL paths are prefixed with the locale (`/ar/products`, `/fr/produits`). Arabic is the default language.
- **State**: Redux Toolkit for UI state (cart drawer, auth status). RTK Query handles all API caching and invalidation to ensure UI remains perfectly in sync with the backend source of truth.

### Admin Specifics:
- **Language**: English only, bypassing the overhead of i18n for internal tools.
- **Layout**: Uses shadcn/ui sidebar primitives for a dense, data-rich layout.

## Database Strategy
We use PostgreSQL managed by Prisma ORM. 
- **Soft Deletes**: Active status flags (`status = 'ACTIVE' | 'ARCHIVED'`) are preferred over physical deletion to maintain order history integrity.
- **JSON Fields**: Used sparingly for snapshots (e.g., saving the exact product name and image URL at the time an order was placed, so future product edits don't mutate historical receipts).
