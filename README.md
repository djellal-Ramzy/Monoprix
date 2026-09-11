# Monoprix Algeria 🇩🇿

A production-ready e-commerce platform built for the Algerian market.

## Features

- **Monorepo Architecture**: Clean separation of `apps/` (API, Storefront, Admin) and `packages/` (Shared logic, UI components).
- **Algerian Context**: First-class support for Wilayas, Communes, and Cash on Delivery (COD).
- **Dynamic Pricing**: Centralized backend pricing and discount logic — zero trust in frontend totals.
- **Robust Order Lifecycle**: State-machine enforced order statuses.
- **Inventory Protection**: BullMQ-backed stock reservation system prevents overselling.
- **Delivery Integration**: Abstracted provider interface ready for Yalidine and ZR Express.
- **Localization**: Full Arabic, French, and English support via `next-intl`.
- **Media Management**: Cloudinary integration for optimized image and video delivery.

## Tech Stack

- **Backend (`apps/api`)**: NestJS, Prisma ORM, PostgreSQL, Redis, BullMQ.
- **Frontend (`apps/storefront` & `apps/admin`)**: Next.js 15 App Router, React 19, Tailwind CSS, shadcn/ui.
- **State Management**: Redux Toolkit & RTK Query.

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL
- Redis
- Cloudinary Account (optional, for media)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Setup environment variables:
   Copy `.env.example` to `.env` in `apps/api`, `apps/storefront`, and `apps/admin`.

3. Initialize the database:
   ```bash
   cd apps/api
   npx prisma generate
   npx prisma db push
   npm run seed
   ```

4. Start development servers:
   ```bash
   # In terminal 1 (API - port 4000)
   npm run dev -w @monoprix/api
   
   # In terminal 2 (Storefront - port 3000)
   npm run dev -w @monoprix/storefront

   # In terminal 3 (Admin - port 3001)
   npm run dev -w @monoprix/admin
   ```

## Documentation

See the `docs/` directory for detailed architecture and design decisions:
- [Architecture Overview](docs/architecture.md)
- [Order Lifecycle](docs/orders.md)
- [Inventory Management](docs/inventory.md)
- [Delivery Providers](docs/delivery.md)
