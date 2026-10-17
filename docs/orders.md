# Order Lifecycle State Machine

The order lifecycle in Monoprix is strict. Orders must flow logically from creation to fulfillment.

## Statuses

1. `PENDING`: Order created, awaiting payment or confirmation (default state for COD).
2. `CONFIRMED`: Customer service verified the order via phone (crucial for Algerian COD).
3. `PROCESSING`: Warehouse is picking and packing the order.
4. `READY_TO_SHIP`: Packed and waiting for delivery company pickup.
5. `SHIPPED`: Handed over to the delivery provider.
6. `OUT_FOR_DELIVERY`: Out with the driver.
7. `DELIVERED`: Successfully handed to the customer and paid.
8. `CANCELLED`: Cancelled before shipping (by user or admin).
9. `REFUSED`: Customer refused the package at the door.
10. `RETURNED`: Order delivered but subsequently returned to the warehouse.
11. `FAILED`: Delivery attempt failed (e.g., wrong address, unreachable).

## Enforced Transitions

Transitions are enforced by `packages/shared/src/order-state-machine.ts`.

**Valid Example:**
`PENDING` -> `CONFIRMED` -> `PROCESSING` -> `READY_TO_SHIP`

**Invalid Example:**
`PENDING` -> `SHIPPED` (Throws error: Must be processed and ready first)

## Snapshots

When an order is placed, the backend takes a snapshot of the Product and Variant details. If an admin later deletes a product or changes its price, the Order record remains immutable.
