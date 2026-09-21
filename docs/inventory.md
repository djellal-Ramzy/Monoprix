# Inventory

Stock is **variant-based** (SKU such as `IPHONE15-BLK-128`), not product-based.

## Counters

On `Inventory`: `available`, `reserved`, `sold`, plus `lowStockThreshold`.

Overselling is prevented by decrementing `available` and incrementing `reserved` in the same transaction when a cart or checkout holds stock. Jobs expire stale reservations (`InventoryReservation` with `expiresAt`).

## Warehouses

`Warehouse` exists so multiple locations and later transfers/adjustments can be added without changing the variant identity. The current unique key is `(variantId, warehouseId)`. Do not over-build transfer UX until operations need it.

## Source of truth

PostgreSQL inventory rows are authoritative. Redis may cache read models; it must not be the only stock ledger.
