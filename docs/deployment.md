# Deployment

## Principles

- Inject secrets via environment or a secret manager. Never bake them into images.
- PostgreSQL and Redis must have healthchecks and persistent volumes.
- Isolate data plane (`monoprix-internal`) from public edge (`monoprix-edge`) as in Compose files.
- Terminate TLS at Nginx or a managed load balancer. Example: `docker/nginx/nginx.conf.example`.

## Images

| File | App |
| --- | --- |
| `docker/api.Dockerfile` | Nest API (development and production targets) |
| `docker/storefront.Dockerfile` | Customer Next.js app |
| `docker/admin.Dockerfile` | Admin Next.js app |

`NEXT_PUBLIC_API_URL` is a public browser URL. It must not contain secrets.

## Compose

- `docker-compose.yml` — local Postgres, Redis; optional `--profile full` for apps
- `docker-compose.prod.yml` — production-oriented wiring; supply a real `.env`

## CI

`.github/workflows/ci.yml` runs on `main` and `develop`: `npm ci`, lint, Prisma generate, test, strict TypeScript checks, and build. Workspace package outputs are built before their consumers in the root build and Docker build stages.

Deployment secrets and CD to a host are intentionally not configured yet.

## Runtime checklist

1. Strong unique `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET`
2. `DATABASE_URL` and `REDIS_URL` pointing at private network hosts
3. `CORS_ORIGINS`, `FRONTEND_URL`, `ADMIN_URL` matching public origins
4. Cloudinary and delivery credentials on the API only
5. `NODE_ENV=production` so logs are structured and stack traces are hidden
