# Monoprix Roadmap

This roadmap turns the current platform foundation into a usable local product,
then into a production-ready commerce system. The project already has the
monorepo layout, Prisma domain model, NestJS modules, Next.js apps, Docker
services, and documentation baseline.

## Current Stabilization

- Keep install, Prisma Client generation, lint, tests, and builds green.
- Keep PostgreSQL and Redis as the required local data services.
- Keep storefront, admin, and API responsibilities separate: Next.js calls the
  API; only the API talks to Prisma.
- Track generated folders (`node_modules`, `.next`, `dist`) as local artifacts
  only and do not commit them.

## Phase 1: Local MVP

- Finish product listing and product detail reads from `GET /api/v1/products`.
- Connect storefront catalog pages to RTK Query.
- Add cart flows: add item, update quantity, remove item, restore anonymous
  cart by session id.
- Add customer register/login/logout using access and refresh tokens.
- Add basic admin authentication guard and dashboard shell.

## Phase 2: Checkout and Orders

- Implement checkout from server-side cart recalculation.
- Create COD order flow with immutable order line snapshots.
- Reserve inventory during checkout and release expired reservations via jobs.
- Add customer address selection based on country, wilaya, and commune.
- Add order timeline and customer order history.

## Phase 3: Admin Operations

- Build admin product management: products, translations, options, variants,
  media, and status.
- Build inventory screens for warehouse stock, low stock alerts, and adjustments.
- Build order management: status transitions, payment state, delivery state,
  and staff notes.
- Add coupon management with usage limits and validation previews.
- Add review moderation.

## Phase 4: Delivery, Media, and Notifications

- Wire live Yalidine and ZR Express adapters behind the delivery interface.
- Add idempotent delivery webhook handling.
- Add Cloudinary signed upload endpoint and media library screens.
- Add email/SMS notification jobs for important order events.
- Add observability: structured logs, job dashboards, and error monitoring.

## Phase 5: Production Readiness

- Replace schema push with versioned Prisma migrations.
- Add API unit and e2e tests around auth, carts, orders, payments, delivery,
  and inventory reservations.
- Add frontend smoke/e2e tests for catalog, cart, checkout, and admin login.
- Harden secrets, CORS, cookies, rate limiting, and production error responses.
- Prepare deployment runbooks for Docker Compose, Nginx, backups, and restores.

## Local Runbook

### 1. Install dependencies

```bash
npm install
```

### 2. Copy environment files

On Windows:

```bat
copy .env.example .env
copy apps\api\.env.example apps\api\.env
copy apps\storefront\.env.example apps\storefront\.env
copy apps\admin\.env.example apps\admin\.env
```

On macOS or Linux:

```bash
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/storefront/.env.example apps/storefront/.env
cp apps/admin/.env.example apps/admin/.env
```

Use long random values for `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` before
sharing any environment.

### 3. Start data services

```bash
docker compose up -d postgres redis
```

### 4. Prepare the database

```bash
npm run db:generate
cd apps/api
npx prisma db push
cd ../..
```

Optional seed:

```bash
npm run prisma:seed -w @monoprix/api
```

### 5. Run backend and frontend

Open separate terminals:

```bash
npm run dev:api
npm run dev:storefront
npm run dev:admin
```

Local URLs:

| App | URL |
| --- | --- |
| Storefront | http://localhost:3000 |
| Admin | http://localhost:3001 |
| API | http://localhost:4000/api/v1 |
| Health | http://localhost:4000/api/v1/health |

### 6. Verify before pushing

```bash
npm run db:generate
npm run lint
npm test
npm run build
```

If `next build` fails on Windows with `EPERM` for `.next/trace`, stop any
running `next dev` process for the same app and run the build again.
