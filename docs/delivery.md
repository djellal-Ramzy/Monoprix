# Delivery

Orders must not depend on a single carrier.

## Abstraction

`DeliveryProvider` records (`code`, `name`, `isActive`) plus adapters under `apps/api/src/modules/delivery/providers/`.

Expected operations:

- `createShipment`
- `cancelShipment`
- `trackShipment`
- `getShipmentStatus`
- `calculateShippingCost`

Credentials (`YALIDINE_*`, `ZR_EXPRESS_*`) are environment variables on the API.

## Algeria-specific pricing

`DeliveryZone` ties a provider to a Wilaya and `DeliveryType` (`HOME` | `STOP_DESK`) with availability and prices.

## Webhooks

`DeliveryWebhookEvent` is unique on `(providerCode, eventId)` so processing is idempotent. Signature verification belongs in the provider adapter before the payload is persisted.
