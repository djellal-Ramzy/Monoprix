# Development

## Workflow

1. Branch from `develop` (or `main` if `develop` is not in use yet): `feature/short-name`, `fix/short-name`.
2. Keep API and frontend responsibilities split. Do not call Prisma from Next.js.
3. Put rules in services, HTTP mapping in controllers, persistence in Prisma.
4. Prefer small modules over new microservices.
5. Conventional commits: `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`, `test:`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Workspace install |
| `npm run dev:api` | Nest watch mode |
| `npm run dev:storefront` | Next.js :3000 |
| `npm run dev:admin` | Next.js :3001 |
| `npm run db:generate` | Prisma Client |
| `npm run db:migrate` | Prisma migrate (when migrations are introduced) |
| `npm run typecheck` | Strict TypeScript checks for API, storefront, and admin |
| `npm run build:packages` | Build shared workspace package outputs required by applications |
| `npm run lint` | Workspace lint |
| `npm test` | Workspace tests (`--passWithNoTests` until suites grow) |
| `npm run build` | Workspace builds |

## Environment

Copy `.env.example` files. Root `.gitignore` ignores `.env` and `.env.*` except `!.env.example`.

Local JWT secrets must not be reused in staging or production.

## Tests

- API: Jest unit (`*.spec.ts` under `src`), e2e config at `apps/api/test` when added
- Frontends: add component/e2e tests next to features; do not bulk-generate dummy tests

## Logging

`AppLogger` is human-readable in development and JSON in production. Never log passwords, tokens, or Cloudinary secrets.
