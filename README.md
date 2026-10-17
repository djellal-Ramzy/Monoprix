# Monoprix

Production-oriented e-commerce platform for the Algerian market.

**[English](#english) · [Français](#français) · [العربية](#العربية)**

Repository: [github.com/djellal-Ramzy/Monoprix](https://github.com/djellal-Ramzy/Monoprix)

---

<a id="english"></a>

# English

Monoprix is a modular-monolith commerce system designed for Cash on Delivery, Arabic and French storefronts, Shopify-style product variants, and Algerian delivery networks (Wilaya / Commune, home delivery, and stop-desk). Online payment providers can be added later without redesigning orders.

This repository currently contains the **platform foundation**: architecture, domain model, module layout, Docker, CI, and documentation. Domain features are implemented incrementally. Do not treat unfinished modules as production-complete.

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

## Technology stack

| Layer | Stack |
| --- | --- |
| Storefront & Admin | Next.js (App Router), React, TypeScript, Tailwind CSS, Redux Toolkit, RTK Query, next-intl |
| API | NestJS, TypeScript, REST `/api/v1`, Prisma, PostgreSQL, Redis, BullMQ |
| Auth | JWT access tokens, hashed refresh tokens (revocable), RBAC (`CUSTOMER`, `ADMIN`, `MANAGER`, `STAFF`) |
| Media | Cloudinary (`publicId`, `secureUrl`, resource metadata) |
| Infra | Docker Compose, Nginx-ready reverse proxy, GitHub Actions |

Application and package implementation code uses TypeScript/TSX with strict checking. CommonJS files remain only for tooling configurations that require them.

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

## Prerequisites

- Node.js 20.11+ and npm 10+
- Docker Desktop (recommended for PostgreSQL and Redis)
- Cloudinary account (media upload; optional for local UI work)
- Delivery provider credentials when you enable live shipment APIs

## Local setup

### 1. Clone

```bash
git clone https://github.com/djellal-Ramzy/Monoprix.git
cd Monoprix
```

### 2. Environment files

Never commit `.env`. Copy examples:

```bash
# Windows
copy .env.example .env
copy apps\api\.env.example apps\api\.env
copy apps\storefront\.env.example apps\storefront\.env
copy apps\admin\.env.example apps\admin\.env

# macOS / Linux
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/storefront/.env.example apps/storefront/.env
cp apps/admin/.env.example apps/admin/.env
```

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

Optional seed:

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

## Docker

PostgreSQL and Redis only (typical local workflow):

```bash
docker compose up -d postgres redis
```

Full stack:

```bash
docker compose --profile full up --build
```

Production-oriented Compose: `docker-compose.prod.yml`. Secrets stay in environment files, never in Dockerfiles. Nginx example: `docker/nginx/nginx.conf.example`.

Deployment notes: [docs/deployment.md](docs/deployment.md)

## Repository layout (apps)

**API (`apps/api`)** — NestJS modular monolith. Controllers stay HTTP-thin; services own business rules; Prisma owns persistence.

Modules: `auth`, `users`, `customers`, `products`, `categories`, `brands`, `inventory`, `carts`, `orders`, `coupons`, `reviews`, `delivery`, `payments`, `media`, `addresses`, `settings`, plus `jobs` (BullMQ) and `common` (guards, filters, logger, Redis).

**Storefront (`apps/storefront`)** — customer experience, locale-prefixed routes, RTL-ready Arabic.

**Admin (`apps/admin`)** — staff operations. Authorization is enforced on the API, not only in the UI.

## Domain highlights

**Variants** — Product → ProductOption → ProductOptionValue and ProductVariant, linked through a join table. Prices, SKU, barcode, weight, and stock live on the variant.

**Orders** — Line items store product/variant snapshots. Later catalog edits do not rewrite history. Status changes follow [docs/orders.md](docs/orders.md).

**Coupons** — Percentage, fixed amount, min order, max discount, windows, usage caps, product/category/customer restrictions. Validation is server-side.

**Inventory** — Warehouse-ready unique `(variantId, warehouseId)`. Reservations expire asynchronously to limit overselling.

Schema details: [docs/database.md](docs/database.md)

## Security baseline

- Helmet, CORS allowlist, throttling, class-validator DTOs
- Passwords hashed (never stored plaintext)
- Refresh tokens stored hashed and revocable
- Cloudinary API secret never sent to the browser; signed uploads go through the API
- Client-supplied prices, discounts, totals, roles, and stock are ignored
- Logs must not include passwords, JWTs, refresh tokens, or provider secrets
- Production errors hide stack traces

## Quality and Git

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

CI on `main` and `develop`: install → lint → Prisma generate → test → strict TypeScript checks → build.

**Branches:** `main`, `develop`, `feature/*`, `fix/*`, `hotfix/*`

**Commits:** `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`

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

## Manual configuration checklist

1. Copy all `.env.example` files to `.env` and set JWT secrets (≥ 32 characters).
2. Start PostgreSQL and Redis (Compose or local installs).
3. Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` for media.
4. Set Yalidine / ZR Express credentials only in server env when enabling live shipping.
5. Configure SMTP and SMS when email verification and notifications go live.
6. Point `FRONTEND_URL`, `ADMIN_URL`, and `CORS_ORIGINS` at the real origins in each environment.

## Current status

Foundation is in place for incremental implementation. Complete storefront catalog, checkout, admin merchandising, live carrier APIs, and production secrets are **not** finished in this phase.

## License

Private project. All rights reserved unless a license file is added to this repository.

---

<a id="français"></a>

# Français

Monoprix est une plateforme e-commerce de type **monolithe modulaire**, conçue pour le marché algérien : paiement à la livraison (COD), vitrine arabe et française, variantes produits de type Shopify, et réseaux de livraison algériens (Wilaya / Commune, domicile et stop-desk). Des passerelles de paiement en ligne pourront être ajoutées plus tard **sans refondre** le domaine commande.

Ce dépôt contient aujourd’hui les **fondations** : architecture, modèle de données, modules, Docker, CI et documentation. Les fonctionnalités métier sont livrées progressivement. Les modules incomplets ne sont pas prêts pour la production.

## Objectifs métier

| Capacité | Approche |
| --- | --- |
| Paiements | COD en premier, abstraction des fournisseurs pour le futur |
| Catalogue | Produits, options, valeurs d’options et variantes normalisés (SKU, prix, médias, stock) |
| Inventaire | Disponible / réservé / vendu au niveau variante, expiration des réservations par jobs |
| Commandes | Instantanés immuables des lignes, machine d’états, chronologie |
| Géographie | Pays → Wilaya → Commune (pas de wilaya en texte libre) |
| Livraison | Adaptateurs (Yalidine, ZR Express, autres), webhooks idempotents |
| Localisation | Tables de traduction et `next-intl` — arabe et français, anglais prêt |
| Médias | Métadonnées Cloudinary dans PostgreSQL uniquement (pas de binaires) |
| Auth | JWT d’accès + refresh révocables, RBAC côté API |

## Architecture

Monorepo npm workspaces. Trois applications, des packages partagés, l’infrastructure à la racine.

```
.
├── apps/
│   ├── api/            API REST NestJS  (port 4000, préfixe /api/v1)
│   ├── storefront/     Boutique Next.js (port 3000)
│   └── admin/          Tableau de bord Next.js (port 3001)
├── packages/
│   ├── shared/         Constantes, enveloppe API, machine d’états commande
│   ├── ui/             Composants React partagés
│   └── config/         ESLint / Prettier
├── docker/             Dockerfiles et exemple Nginx
├── docs/               Documentation technique
├── .github/workflows/  CI (install, lint, tests, build)
├── docker-compose.yml
└── docker-compose.prod.yml
```

**L’API est la source de vérité.** La boutique et l’admin ne décident jamais des prix, remises, stocks ou totaux. Le backend recalcule panier et checkout à partir des variantes, coupons et zones de livraison.

**Paiement et livraison sont des adaptateurs.** Le code commande parle à des interfaces. COD est le premier adaptateur de paiement. Yalidine et ZR Express sont les premiers adaptateurs de livraison.

PostgreSQL est le système d’enregistrement. Redis sert au cache, au rate limiting, aux données temporaires et à BullMQ — pas comme base primaire.

Détails : [docs/architecture.md](docs/architecture.md)

## Pile technique

| Couche | Technologies |
| --- | --- |
| Boutique et admin | Next.js (App Router), React, TypeScript, Tailwind CSS, Redux Toolkit, RTK Query, next-intl |
| API | NestJS, TypeScript, REST `/api/v1`, Prisma, PostgreSQL, Redis, BullMQ |
| Auth | JWT d’accès, refresh hashés et révocables, RBAC (`CUSTOMER`, `ADMIN`, `MANAGER`, `STAFF`) |
| Médias | Cloudinary (`publicId`, `secureUrl`, métadonnées) |
| Infra | Docker Compose, Nginx, GitHub Actions |

Le code applicatif et les packages sont écrits en TypeScript/TSX avec vérification stricte. Les fichiers CommonJS sont conservés uniquement pour les configurations d’outils qui l’exigent.

## Contrat API

Chemin de base : `/api/v1`

Succès :

```json
{
  "success": true,
  "data": {},
  "message": null,
  "meta": {}
}
```

Erreur :

```json
{
  "success": false,
  "data": null,
  "message": "Message sûr pour l’utilisateur",
  "error": { "code": "VALIDATION_ERROR", "details": null },
  "meta": {}
}
```

Exemples : `GET /api/v1/health`, `GET /api/v1/products`, `GET /api/v1/products/:slug`, `POST /api/v1/auth/login`, `POST /api/v1/orders`.

Notes : [docs/api.md](docs/api.md)

## Prérequis

- Node.js 20.11+ et npm 10+
- Docker Desktop (recommandé pour PostgreSQL et Redis)
- Compte Cloudinary (uploads médias ; optionnel pour l’UI locale)
- Identifiants transporteurs lorsque les API live sont activées

## Installation locale

### 1. Cloner

```bash
git clone https://github.com/djellal-Ramzy/Monoprix.git
cd Monoprix
```

### 2. Fichiers d’environnement

Ne jamais committer `.env`. Copier les exemples :

```bash
# Windows
copy .env.example .env
copy apps\api\.env.example apps\api\.env
copy apps\storefront\.env.example apps\storefront\.env
copy apps\admin\.env.example apps\admin\.env

# macOS / Linux
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/storefront/.env.example apps/storefront/.env
cp apps/admin/.env.example apps/admin/.env
```

Remplacez les secrets JWT par des valeurs longues et aléatoires. Laissez Cloudinary, SMTP, SMS et livraison vides tant que ces intégrations ne sont pas configurées.

### 3. Services de données

```bash
docker compose up -d postgres redis
```

URL de base (développement uniquement) :

```
postgresql://monoprix:monoprix@localhost:5432/monoprix?schema=public
```

### 4. Installer et générer Prisma Client

```bash
npm install
npm run db:generate
```

Appliquer le schéma (phase fondation ; passer aux migrations versionnées quand le modèle est stable) :

```bash
cd apps/api
npx prisma db push
cd ../..
```

Seed optionnel :

```bash
npm run prisma:seed -w @monoprix/api
```

### 5. Lancer les applications

```bash
npm run dev:api
npm run dev:storefront
npm run dev:admin
```

| Application | URL |
| --- | --- |
| Boutique | http://localhost:3000 |
| Admin | http://localhost:3001 |
| API | http://localhost:4000/api/v1 |
| Santé | http://localhost:4000/api/v1/health |

## Docker

PostgreSQL et Redis seuls :

```bash
docker compose up -d postgres redis
```

Pile complète :

```bash
docker compose --profile full up --build
```

Compose production : `docker-compose.prod.yml`. Les secrets restent dans les fichiers d’environnement, jamais dans les Dockerfiles. Exemple Nginx : `docker/nginx/nginx.conf.example`.

Déploiement : [docs/deployment.md](docs/deployment.md)

## Organisation des applications

**API (`apps/api`)** — monolithe modulaire NestJS. Contrôleurs HTTP uniquement ; règles métier dans les services ; persistance Prisma.

Modules : `auth`, `users`, `customers`, `products`, `categories`, `brands`, `inventory`, `carts`, `orders`, `coupons`, `reviews`, `delivery`, `payments`, `media`, `addresses`, `settings`, plus `jobs` (BullMQ) et `common`.

**Boutique (`apps/storefront`)** — parcours client, routes préfixées par la locale, arabe RTL.

**Admin (`apps/admin`)** — opérations internes. L’autorisation est appliquée sur l’API, pas seulement dans l’UI.

## Points du domaine

**Variantes** — Produit → option → valeur d’option et variante, via table de jointure. Prix, SKU, code-barres, poids et stock sont sur la variante.

**Commandes** — Les lignes stockent des instantanés produit/variante. Une modification ultérieure du catalogue ne réécrit pas l’historique. États : [docs/orders.md](docs/orders.md).

**Coupons** — Pourcentage, montant fixe, minimum, plafond, dates, limites d’usage, restrictions produit/catégorie/client. Validation côté serveur.

**Inventaire** — Clé unique `(variantId, warehouseId)` prête pour plusieurs entrepôts. Les réservations expirent de façon asynchrone.

Schéma : [docs/database.md](docs/database.md)

## Sécurité

- Helmet, liste CORS, limitation de débit, DTOs class-validator
- Mots de passe hashés
- Refresh tokens hashés et révocables
- Secret Cloudinary jamais exposé au navigateur
- Prix, remises, totaux, rôles et stock fournis par le client sont ignorés
- Les journaux n’incluent pas mots de passe, JWT ni secrets
- En production, pas de stack traces exposées

## Qualité et Git

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

CI sur `main` et `develop` : install → lint → Prisma generate → tests → vérification stricte TypeScript → build.

**Branches :** `main`, `develop`, `feature/*`, `fix/*`, `hotfix/*`

**Commits :** `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`

## Documentation

| Document | Contenu |
| --- | --- |
| [Architecture](docs/architecture.md) | Monorepo, monolithe modulaire |
| [Base de données](docs/database.md) | Modèle Prisma, localisation, snapshots |
| [API](docs/api.md) | Versioning, enveloppes, auth |
| [Commandes](docs/orders.md) | Machine d’états et immuabilité |
| [Inventaire](docs/inventory.md) | Stock, réservation, entrepôts |
| [Livraison](docs/delivery.md) | Adaptateurs et webhooks |
| [Développement](docs/development.md) | Workflow quotidien |
| [Déploiement](docs/deployment.md) | Docker, Nginx, environnement |

## Configuration manuelle

1. Copier tous les `.env.example` vers `.env` et définir des secrets JWT (≥ 32 caractères).
2. Démarrer PostgreSQL et Redis.
3. Renseigner Cloudinary pour les médias.
4. Renseigner Yalidine / ZR Express uniquement côté serveur pour la livraison live.
5. Configurer SMTP et SMS pour la vérification e-mail et les notifications.
6. Aligner `FRONTEND_URL`, `ADMIN_URL` et `CORS_ORIGINS` sur les origines réelles.

## État actuel

Les fondations sont en place pour une implémentation incrémentale. Le catalogue boutique complet, le checkout, le merchandising admin, les API transporteurs live et les secrets de production **ne sont pas** terminés à cette étape.

## Licence

Projet privé. Tous droits réservés sauf ajout d’un fichier de licence.

---

<div dir="rtl" lang="ar">

<a id="العربية"></a>

# العربية

مونوبري منصة تجارة إلكترونية احترافية موجّهة للسوق الجزائري، مبنية كـ **نظام أحادي معياري (modular monolith)**. تركّز على الدفع عند الاستلام، واجهة بالعربية والفرنسية، متغيرات منتجات بأسلوب شبيه بشوبيفاي، وشبكة الولايات والبلديات مع التوصيل للمنزل ومكاتب التوقف (stop-desk). يمكن إضافة بوابات دفع إلكتروني لاحقاً **دون إعادة تصميم** نظام الطلبات.

المستودع يحتوي حالياً على **الأساس المعماري**: الهيكل، نموذج البيانات، الوحدات، دوكر، التكامل المستمر، والتوثيق. الميزات التجارية تُنفَّذ تدريجياً. لا تُعامل الوحدات غير المكتملة كمنتج جاهز للإنتاج.

## ما الذي صُممت المنصة لأجله

| القدرة | الأسلوب |
| --- | --- |
| المدفوعات | الدفع عند الاستلام أولاً، مع تجريد مزوّد الدفع للمستقبل |
| الكتالوج | منتجات وخيارات وقيم خيارات ومتغيرات علائقية (SKU، سعر، وسائط، مخزون) |
| المخزون | متاح / محجوز / مباع على مستوى المتغير، وانتهاء الحجز عبر مهام خلفية |
| الطلبات | لقطات ثابتة لبنود الطلب، آلة حالات مضبوطة، وخط زمني |
| الجغرافيا | دولة ← ولاية ← بلدية (ليست الولاية نصاً حراً) |
| التوصيل | محولات (يالدين، ZR Express، وشركات لاحقة) وويب هوكات متكررة بأمان (idempotent) |
| التعريب | جداول ترجمة و`next-intl` — عربية وفرنسية الآن، والإنجليزية جاهزة معمارياً |
| الوسائط | بيانات Cloudinary الوصفية فقط في PostgreSQL (بدون ملفات ثنائية) |
| المصادقة | توكن وصول JWT وتوكنات تحديث قابلة للإلغاء، وصلاحيات RBAC على الخادم |

## المعمارية

مستودع أحادي (monorepo) عبر npm workspaces. ثلاثة تطبيقات، حزم مشتركة، والبنية التحتية في الجذر.

```
.
├── apps/
│   ├── api/            واجهة NestJS REST  (المنفذ 4000، البادئة /api/v1)
│   ├── storefront/     متجر Next.js للعملاء (المنفذ 3000)
│   └── admin/          لوحة إدارة Next.js (المنفذ 3001)
├── packages/
│   ├── shared/         ثوابت المجال، غلاف الاستجابة، آلة حالات الطلب
│   ├── ui/             مكوّنات React مشتركة
│   └── config/         ESLint / Prettier
├── docker/             ملفات دوكر ومثال Nginx
├── docs/               التوثيق التقني
├── .github/workflows/  التكامل المستمر
├── docker-compose.yml
└── docker-compose.prod.yml
```

**الخادم هو مصدر الحقيقة.** المتجر ولوحة الإدارة لا يحدّدان الأسعار أو الخصومات أو المخزون أو الإجماليات. يعيد الخادم حساب السلة والدفع من بيانات المتغيرات والكوبونات ومناطق التوصيل.

**الدفع والتوصيل محولات (adapters).** منطق الطلب يخاطب واجهات مجرّدة. الدفع عند الاستلام هو المحول الأول للدفع. يالدين وZR Express هما المحولان الأولان للتوصيل.

PostgreSQL هو سجل النظام. Redis للتخزين المؤقت، تحديد المعدّل، البيانات قصيرة العمر، وطوابير BullMQ — وليس قاعدة بيانات أساسية.

التفاصيل: [docs/architecture.md](docs/architecture.md)

## المكدس التقني

| الطبقة | التقنيات |
| --- | --- |
| المتجر والإدارة | Next.js (App Router)، React، TypeScript، Tailwind CSS، Redux Toolkit، RTK Query، next-intl |
| الواجهة الخلفية | NestJS، TypeScript، REST `/api/v1`، Prisma، PostgreSQL، Redis، BullMQ |
| المصادقة | JWT للوصول، توكنات تحديث مُرمَّزة وقابلة للإلغاء، أدوار (`CUSTOMER`، `ADMIN`، `MANAGER`، `STAFF`) |
| الوسائط | Cloudinary (`publicId`، `secureUrl`، بيانات المورد) |
| البنية | Docker Compose، Nginx، GitHub Actions |

كود التطبيقات والحزم مكتوب بـ TypeScript/TSX مع فحص صارم للأنواع. تُحفظ ملفات CommonJS فقط لإعدادات الأدوات التي تتطلبها.

## عقد واجهة البرمجة

المسار الأساسي: `/api/v1`

نجاح:

```json
{
  "success": true,
  "data": {},
  "message": null,
  "meta": {}
}
```

خطأ:

```json
{
  "success": false,
  "data": null,
  "message": "رسالة آمنة للمستخدم",
  "error": { "code": "VALIDATION_ERROR", "details": null },
  "meta": {}
}
```

أمثلة: `GET /api/v1/health`، `GET /api/v1/products`، `GET /api/v1/products/:slug`، `POST /api/v1/auth/login`، `POST /api/v1/orders`.

المزيد: [docs/api.md](docs/api.md)

## المتطلبات المسبقة

- Node.js 20.11+ و npm 10+
- Docker Desktop (موصى به لـ PostgreSQL و Redis)
- حساب Cloudinary (رفع الوسائط؛ اختياري للعمل المحلي على الواجهة)
- بيانات شركات التوصيل عند تفعيل واجهات الشحن الحية

## الإعداد المحلي

### 1. استنساخ المستودع

```bash
git clone https://github.com/djellal-Ramzy/Monoprix.git
cd Monoprix
```

### 2. ملفات البيئة

لا ترفع ملف `.env` إلى Git. انسخ الأمثلة:

```bash
# Windows
copy .env.example .env
copy apps\api\.env.example apps\api\.env
copy apps\storefront\.env.example apps\storefront\.env
copy apps\admin\.env.example apps\admin\.env

# macOS / Linux
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/storefront/.env.example apps/storefront/.env
cp apps/admin/.env.example apps/admin/.env
```

استبدل أسرار JWT بقيم طويلة عشوائية قبل أي بيئة مشتركة أو إنتاج. اترك Cloudinary وSMTP وSMS والتوصيل فارغة حتى تُضبط تلك التكاملات.

### 3. خدمات البيانات

```bash
docker compose up -d postgres redis
```

رابط قاعدة البيانات الافتراضي (للتطوير فقط):

```
postgresql://monoprix:monoprix@localhost:5432/monoprix?schema=public
```

### 4. التثبيت وتوليد Prisma Client

```bash
npm install
npm run db:generate
```

تطبيق المخطط (مرحلة الأساس؛ انتقل إلى migrations عند استقرار النموذج):

```bash
cd apps/api
npx prisma db push
cd ../..
```

بذر اختياري:

```bash
npm run prisma:seed -w @monoprix/api
```

### 5. تشغيل التطبيقات

```bash
npm run dev:api
npm run dev:storefront
npm run dev:admin
```

| التطبيق | الرابط |
| --- | --- |
| المتجر | http://localhost:3000 |
| الإدارة | http://localhost:3001 |
| الواجهة الخلفية | http://localhost:4000/api/v1 |
| الصحة | http://localhost:4000/api/v1/health |

## دوكر

PostgreSQL و Redis فقط (سير العمل المحلي المعتاد):

```bash
docker compose up -d postgres redis
```

المنظومة كاملة:

```bash
docker compose --profile full up --build
```

ملف الإنتاج: `docker-compose.prod.yml`. الأسرار تبقى في ملفات البيئة وليس داخل Dockerfiles. مثال Nginx: `docker/nginx/nginx.conf.example`.

النشر: [docs/deployment.md](docs/deployment.md)

## تنظيم التطبيقات

**الواجهة الخلفية (`apps/api`)** — أحادي معياري NestJS. المتحكّمات للـ HTTP فقط؛ القواعد في الخدمات؛ Persistence عبر Prisma.

الوحدات: `auth`، `users`، `customers`، `products`، `categories`، `brands`، `inventory`، `carts`، `orders`، `coupons`، `reviews`، `delivery`، `payments`، `media`، `addresses`، `settings`، بالإضافة إلى `jobs` و`common`.

**المتجر (`apps/storefront`)** — تجربة العميل، مسارات مسبوقة باللغة، ودعم اتجاه العربية (RTL).

**الإدارة (`apps/admin`)** — عمليات الموظفين. الصلاحيات تُفرض على الخادم وليس على الواجهة وحدها.

## أبرز قرارات المجال

**المتغيرات** — منتج ← خيار ← قيمة خيار ومتغير، عبر جدول ربط. السعر وSKU والباركود والوزن والمخزون على المتغير.

**الطلبات** — البنود تخزّن لقطة المنتج والمتغير. تعديل الكتالوج لاحقاً لا يغيّر الطلبات القديمة. الحالات: [docs/orders.md](docs/orders.md).

**الكوبونات** — نسبة أو مبلغ ثابت، حد أدنى، سقف خصم، تواريخ، حدود استخدام، قيود منتج/تصنيف/عميل. التحقق على الخادم فقط.

**المخزون** — مفتاح فريد `(variantId, warehouseId)` جاهز لعدة مستودعات. الحجوزات تنتهي بشكل غير متزامن لتقليل البيع الزائد.

المخطط: [docs/database.md](docs/database.md)

## الأمن

- Helmet، قائمة CORS، تحديد المعدّل، والتحقق عبر DTO
- كلمات المرور مُرمَّزة (لا نص واضح)
- توكنات التحديث مُرمَّزة وقابلة للإلغاء
- سر Cloudinary لا يُرسل إلى المتصفح؛ الرفع عبر توقيع من الخادم
- الأسعار والخصومات والإجماليات والأدوار والمخزون القادمة من العميل تُتجاهل
- السجلات لا تتضمن كلمات مرور أو JWT أو أسرار المزوّدين
- في الإنتاج لا تُعرض تتبعات الأخطاء (stack traces)

## الجودة وGit

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

التكامل المستمر على `main` و`develop`: تثبيت ← فحص ← توليد Prisma ← اختبارات ← بناء.

**الفروع:** `main`، `develop`، `feature/*`، `fix/*`، `hotfix/*`

**الالتزامات:** `feat:`، `fix:`، `refactor:`، `docs:`، `chore:`، `test:`

## التوثيق

| المستند | المحتوى |
| --- | --- |
| [المعمارية](docs/architecture.md) | المستودع الأحادي والنظام المعياري |
| [قاعدة البيانات](docs/database.md) | Prisma والتعريب واللقطات |
| [واجهة البرمجة](docs/api.md) | الإصدار والغلاف والمصادقة |
| [الطلبات](docs/orders.md) | آلة الحالات وعدم قابلية التعديل |
| [المخزون](docs/inventory.md) | المخزون والحجز والمستودعات |
| [التوصيل](docs/delivery.md) | المحولات والويب هوك |
| [التطوير](docs/development.md) | سير العمل اليومي |
| [النشر](docs/deployment.md) | دوكر وNginx والبيئة |

## إعداد يدوي مطلوب

1. انسخ كل ملفات `.env.example` إلى `.env` وعيّن أسرار JWT (32 حرفاً على الأقل).
2. شغّل PostgreSQL و Redis.
3. اضبط بيانات Cloudinary للوسائط.
4. اضبط بيانات يالدين / ZR Express في بيئة الخادم فقط عند تفعيل الشحن الحي.
5. اضبط SMTP و SMS عند تفعيل التحقق بالبريد والإشعارات.
6. اجعل `FRONTEND_URL` و`ADMIN_URL` و`CORS_ORIGINS` تطابق النطاقات الحقيقية لكل بيئة.

## الحالة الحالية

الأساس جاهز للتنفيذ التدريجي. كتالوج المتجر الكامل، إتمام الشراء، إدارة المنتجات في لوحة التحكم، واجهات شركات التوصيل الحية، وأسرار الإنتاج **ليست مكتملة** في هذه المرحلة.

## الترخيص

مشروع خاص. جميع الحقوق محفوظة ما لم يُضف ملف ترخيص إلى المستودع.

</div>
