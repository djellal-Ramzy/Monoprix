import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
class InventoryService {
  constructor(private readonly prisma: PrismaService) {
    this.prisma = prisma;
  }

  async getVariantStock(variantId: string) {
    return this.prisma.inventory.findFirst({
      where: { variantId },
    });
  }

  /**
   * Reserve stock for a cart item.
   * Throws if insufficient available quantity.
   */
  async reserveStock(
    variantId: string,
    quantity: number,
    cartId: string | null,
    expiresAt: Date,
  ) {
    return this.prisma.$transaction(async (tx) => {
      const inventory = await tx.inventory.findFirst({
        where: { variantId },
      });

      if (!inventory || inventory.available - inventory.reserved < quantity) {
        throw new BadRequestException('INSUFFICIENT_STOCK');
      }

      await tx.inventory.update({
        where: { id: inventory.id },
        data: { reserved: { increment: quantity } },
      });

      return tx.inventoryReservation.create({
        data: {
          variantId,
          cartId,
          quantity,
          status: 'ACTIVE',
          expiresAt,
        },
      });
    });
  }

  /**
   * Release expired or cancelled reservations.
   * Called by BullMQ reservation-expiry processor.
   */
  async releaseExpiredReservations() {
    const expired = await this.prisma.inventoryReservation.findMany({
      where: { status: 'ACTIVE', expiresAt: { lte: new Date() } },
    });

    for (const reservation of expired) {
      await this.prisma.$transaction([
        this.prisma.inventory.updateMany({
          where: { variantId: reservation.variantId },
          data: { reserved: { decrement: reservation.quantity } },
        }),
        this.prisma.inventoryReservation.update({
          where: { id: reservation.id },
          data: { status: 'EXPIRED' },
        }),
      ]);
    }

    return expired.length;
  }

  /**
   * Consume reservation when order is placed.
   */
  async consumeReservation(reservationId: string): Promise<void> {
    const reservation = await this.prisma.inventoryReservation.findUnique({
      where: { id: reservationId },
    });
    if (!reservation || reservation.status !== 'ACTIVE') return;

    await this.prisma.$transaction([
      this.prisma.inventory.updateMany({
        where: { variantId: reservation.variantId },
        data: {
          reserved: { decrement: reservation.quantity },
          available: { decrement: reservation.quantity },
          sold: { increment: reservation.quantity },
        },
      }),
      this.prisma.inventoryReservation.update({
        where: { id: reservationId },
        data: { status: 'CONSUMED' },
      }),
    ]);
  }
}

export { InventoryService };
