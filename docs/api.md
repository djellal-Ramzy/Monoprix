# API

REST, versioned under `/api/v1`. NestJS global prefix is `API_PREFIX` (default `api/v1`).

## Envelope

Responses are wrapped by `ResponseInterceptor` using `@monoprix/shared` helpers.

Success: `{ success, data, message, meta }`

Error: `{ success: false, data: null, message, error: { code, details }, meta }`

HTTP status codes remain meaningful (`401`, `403`, `404`, `409`, `422`/`400`, `500`). Production `500` responses hide internals.

## Auth

- Register / login / logout / refresh
- Access JWT (short-lived) and refresh token (hashed at rest, revocable)
- Password reset and email-verification token tables are in the schema
- Role checks use `RolesGuard` on the API. UI route guards are not sufficient.

Do not send roles or permissions from the client as a source of truth.

## Trust boundary

The API ignores client prices, discounts, availability, and order totals. Cart and checkout services must recompute from variants, coupons, and delivery zones.

## Health

`GET /api/v1/health` — liveness for Compose and load balancers.

## Further routes

Module controllers live under `apps/api/src/modules/*`. Treat unimplemented handlers as placeholders until the corresponding increment lands.
