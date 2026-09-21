# Monoprix

Production-oriented e-commerce platform for the Algerian market.

Monoprix is a modular-monolith commerce system designed for Cash on Delivery, Arabic and French storefronts, Shopify-style product variants, and Algerian delivery networks (Wilaya / Commune, home delivery, and stop-desk). Online payment providers can be added later without redesigning orders.

This repository currently contains the **platform foundation**: architecture, domain model, module layout, Docker, CI, and documentation. Domain features are implemented incrementally. Do not treat unfinished modules as production-complete.

**Repository:** [github.com/djellal-Ramzy/Monoprix](https://github.com/djellal-Ramzy/Monoprix)

---

## What this platform is built for

| Capability | Approach |
| --- | --- |
| Payments | COD first, payment provider abstraction for future gateways |
| Catalog | Normalized products, options, option values, and variants (SKU, price, media, inventory) |
| Inventory | Variant-level available / reserved / sold, reservation expiry via jobs |
| Orders | Immutable line snapshots, controlled status state machine, timeline |
| Geography | Country → Wilaya → Commune (not free-text wilaya fields) |
| Delivery | Provider adapters (Yalidine, ZR Express, future carriers), idempotent webhooks |
| Localization | Translation tables and `next-intl` — Arabic and French now, English-ready |
| Media | Cloudinary metadata only in PostgreSQL (no binary blobs) |
| Auth | JWT access + revocable refresh tokens, backend RBAC |

---

## Architecture

npm workspaces monorepo. Three applications, shared packages, infrastructure at the root.

```
.
├── apps/
│   ├── api/            NestJS REST API  (port 4000, prefix /api/v1)
│   ├── storefront/     Next.js customer storefront (port 3000)
│   └── admin/          Next.js operations dashboard (port 3001)
├── packages/
│   ├── shared/         Domain constants, API envelope, order state machine
│   ├── ui/             Shared React primitives
│   └── config/         ESLint / Prettier shared config
├── docker/             App Dockerfiles and Nginx example
├── docs/               Architecture and operations docs
├── .github/workflows/  CI (install, lint, test, build)
├── docker-compose.yml
└── docker-compose.prod.yml
```

**Source of truth is the API.** The storefront and admin never decide prices, discounts, stock, or totals. The backend recalculates cart and checkout from persisted variant data, coupons, and delivery zones.

**Payments and delivery are adapters.** Order code talks to interfaces. COD is the first payment adapter. Yalidine and ZR Express are the first delivery adapters.

PostgreSQL is the system of record. Redis is used for cache, rate limiting, short-lived data, and BullMQ — not as a primary store.

See [docs/architecture.md](docs/architecture.md) for design decisions.

---

## Technology stack

| Layer | Stack |
| --- | --- |
| Storefront & Admin | Next.js (App Router), React, JavaScript, Tailwind CSS, Redux Toolkit, RTK Query, next-intl |
| API | NestJS, JavaScript, REST `/api/v1`, Prisma, PostgreSQL, Redis, BullMQ |
| Auth | JWT access tokens, hashed refresh tokens (revocable), RBAC (`CUSTOMER`, `ADMIN`, `MANAGER`, `STAFF`) |
| Media | Cloudinary (`publicId`, `secureUrl`, resource metadata) |
| Infra | Docker Compose, Nginx-ready reverse proxy, GitHub Actions |

JavaScript is used across apps. Do not introduce TypeScript without an explicit project decision.

---

## API contract

Base path: `/api/v1`

Success:

```json
{
  "success": true,
  "data": {},
  "message": null,
  "meta": {}
}
```

Error:

```json
{
  "success": false,
  "data": null,
  "message": "User-safe message",
  "error": { "code": "VALIDATION_ERROR", "details": null },
  "meta": {}
}
```

Examples:

- `GET /api/v1/health`
- `GET /api/v1/products`
- `GET /api/v1/products/:slug`
- `POST /api/v1/auth/login`
- `POST /api/v1/orders`

Full notes: [docs/api.md](docs/api.md)

---

## Prerequisites

- Node.js 20.11+ and npm 10+
- Docker Desktop (recommended for PostgreSQL and Redis)
- Cloudinary account (media upload; optional for local UI work)
- Delivery provider credentials when you enable live shipment APIs

---

## Local setup

### 1. Clone

```bash
git clone https://github.com/djellal-Ramzy/Monoprix.git
cd Monoprix
```

### 2. Environment files

Never commit `.env`. Copy examples:

```bash
copy .env.example .env
copy apps\api\.env.example apps\api\.env
copy apps\storefront\.env.example apps\storefront\.env
copy apps\admin\.env.example apps\admin\.env
```

On macOS/Linux use `cp` instead of `copy`.

Replace JWT secrets with long random values before any shared or production environment. Leave Cloudinary, SMTP, SMS, and delivery keys empty until those integrations are configured.

### 3. Data services

```bash
docker compose up -d postgres redis
```

Default database URL (development only):

```
postgresql://monoprix:monoprix@localhost:5432/monoprix?schema=public
```

### 4. Install and generate Prisma Client

```bash
npm install
npm run db:generate
```

Apply the schema (foundation phase; switch to versioned migrations when the model is stable):

```bash
cd apps/api
npx prisma db push
cd ../..
```

Optional seed (wilaya/commune reference data will be filled in a later increment):

```bash
npm run prisma:seed -w @monoprix/api
```

### 5. Run apps

```bash
npm run dev:api
npm run dev:storefront
npm run dev:admin
```

| App | URL |
| --- | --- |
| Storefront | http://localhost:3000 |
| Admin | http://localhost:3001 |
| API | http://localhost:4000/api/v1 |
| Health | http://localhost:4000/api/v1/health |

---

## Docker

Bring up PostgreSQL and Redis only (typical local workflow):

```bash
docker compose up -d postgres redis
```

Full stack (API, storefront, admin + data) uses Compose profiles:

```bash
docker compose --profile full up --build
```

Production-oriented Compose lives in `docker-compose.prod.yml`. Secrets stay in environment files, never in Dockerfiles. Nginx example: `docker/nginx/nginx.conf.example`.

Deployment notes: [docs/deployment.md](docs/deployment.md)

---

## Repository layout (apps)

**API (`apps/api`)** — NestJS modular monolith. Controllers stay HTTP-thin; services own business rules; Prisma owns persistence.

Modules: `auth`, `users`, `customers`, `products`, `categories`, `brands`, `inventory`, `carts`, `orders`, `coupons`, `reviews`, `delivery`, `payments`, `media`, `addresses`, `settings`, plus `jobs` (BullMQ) and `common` (guards, filters, logger, Redis).

**Storefront (`apps/storefront`)** — customer experience, locale-prefixed routes, RTL-ready Arabic.

**Admin (`apps/admin`)** — staff operations. Authorization is enforced on the API, not only in the UI.

---

## Domain highlights

**Variants** — Product → ProductOption → ProductOptionValue and ProductVariant, linked through a join table. Prices, SKU, barcode, weight, and stock live on the variant, not as JSON blobs.

**Orders** — Line items store product/variant snapshots. Later catalog edits do not rewrite history. Status changes must follow [docs/orders.md](docs/orders.md).

**Coupons** — Percentage, fixed amount, min order, max discount, windows, usage caps, product/category/customer restrictions. Validation is server-side.

**Inventory** — Warehouse-ready unique `(variantId, warehouseId)`. Reservations expire asynchronously to limit overselling.

Schema details: [docs/database.md](docs/database.md)

---

## Security baseline

- Helmet, CORS allowlist, throttling, class-validator DTOs
- Passwords hashed (never stored plaintext)
- Refresh tokens stored hashed and revocable
- Cloudinary API secret never sent to the browser; signed uploads go through the API
- Client-supplied prices, discounts, totals, roles, and stock are ignored
- Logs must not include passwords, JWTs, refresh tokens, or provider secrets
- Production errors hide stack traces

---

## Quality and Git

```bash
npm run lint
npm test
npm run build
```

CI on `main` and `develop`: install → lint → Prisma generate → test → build.

**Branches:** `main`, `develop`, `feature/*`, `fix/*`, `hotfix/*`

**Commits:** `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`

---

## Documentation

| Document | Contents |
| --- | --- |
| [Architecture](docs/architecture.md) | Monorepo, modular monolith, frontend/backend split |
| [Database](docs/database.md) | Prisma model, localization, snapshots |
| [API](docs/api.md) | Versioning, envelopes, auth |
| [Orders](docs/orders.md) | Status machine and immutability |
| [Inventory](docs/inventory.md) | Stock, reservation, warehouses |
| [Delivery](docs/delivery.md) | Provider adapters and webhooks |
| [Development](docs/development.md) | Day-to-day workflow |
| [Deployment](docs/deployment.md) | Docker, Nginx, environment |

---

## Manual configuration checklist

Before running beyond a local empty stack:

1. Copy all `.env.example` files to `.env` and set JWT secrets (≥ 32 characters).
2. Start PostgreSQL and Redis (Compose or local installs).
3. Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` for media.
4. Set Yalidine / ZR Express credentials only in server env when enabling live shipping.
5. Configure SMTP and SMS when email verification and notifications go live.
6. Point `FRONTEND_URL`, `ADMIN_URL`, and `CORS_ORIGINS` at the real origins in each environment.

---

## Current status

Foundation is in place for incremental implementation:

- Workspace, Docker, CI, Prisma schema, Nest modules, Next.js apps, shared packages
- Payment and delivery abstractions
- Order state machine in `@monoprix/shared`

Complete storefront catalog, checkout, admin merchandising, live carrier APIs, and production secrets are **not** finished in this phase. Implement them module by module on top of this structure.

---

## License

Private project. All rights reserved unless a license file is added to this repository.
