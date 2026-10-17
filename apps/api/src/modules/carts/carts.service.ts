import { Injectable, NotFoundException } from '@nestjs/common';
import type { Coupon } from '@prisma/client';
import * as crypto from 'crypto';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
class CartsService {
  constructor(private readonly prisma: PrismaService) {
    this.prisma = prisma;
  }

  async getOrCreateGuestCart(guestToken: string | null | undefined) {
    if (guestToken) {
      const cart = await this.prisma.cart.findUnique({
        where: { guestToken },
        include: this._cartIncludes(),
      });
      if (cart) return cart;
    }

    const newToken = crypto.randomUUID();
    const cart = await this.prisma.cart.create({
      data: {
        guestToken: newToken,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      },
      include: this._cartIncludes(),
    });
    return { cart, guestToken: newToken };
  }

  async getCustomerCart(customerId: string) {
    let cart = await this.prisma.cart.findFirst({
      where: { customerId },
      include: this._cartIncludes(),
    });
    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { customerId },
        include: this._cartIncludes(),
      });
    }
    return cart;
  }

  async addItem(cartId: string, variantId: string, quantity: number) {
    const variant = await this.prisma.productVariant.findUnique({
      where: { id: variantId, status: 'ACTIVE' },
      include: { inventories: true },
    });

    if (!variant) throw new NotFoundException('VARIANT_NOT_FOUND');

    const available = variant.inventories.reduce(
      (total, inventory) => total + inventory.available - inventory.reserved,
      0,
    );
    if (available < quantity) {
      throw new NotFoundException('INSUFFICIENT_STOCK');
    }

    await this.prisma.cartItem.upsert({
      where: { cartId_variantId: { cartId, variantId } },
      update: { quantity: { increment: quantity } },
      create: { cartId, variantId, quantity },
    });

    return this.calculateCart(cartId);
  }

  async removeItem(cartId: string, variantId: string) {
    await this.prisma.cartItem.deleteMany({ where: { cartId, variantId } });
    return this.calculateCart(cartId);
  }

  async updateItemQuantity(cartId: string, variantId: string, quantity: number) {
    if (quantity <= 0) return this.removeItem(cartId, variantId);
    await this.prisma.cartItem.update({
      where: { cartId_variantId: { cartId, variantId } },
      data: { quantity },
    });
    return this.calculateCart(cartId);
  }

  /**
   * Recalculates cart totals from live variant prices.
   * NEVER trusts frontend prices.
   */
  async calculateCart(cartId: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { id: cartId },
      include: {
        items: {
          include: {
            variant: {
              select: { price: true, compareAtPrice: true, status: true },
            },
          },
        },
        coupon: true,
      },
    });

    if (!cart) throw new NotFoundException('CART_NOT_FOUND');

    let subtotal = 0;
    for (const item of cart.items) {
      subtotal += Number(item.variant.price) * item.quantity;
    }

    let discountAmount = 0;
    if (cart.coupon) {
      discountAmount = this._applyCoupon(cart.coupon, subtotal);
    }

    const shippingAmount = 0; // Calculated at checkout with wilaya
    const total = subtotal - discountAmount + shippingAmount;

    return {
      cartId,
      items: cart.items,
      subtotal,
      discountAmount,
      shippingAmount,
      total,
      currency: cart.currency,
      coupon: cart.coupon ? { code: cart.coupon.code, type: cart.coupon.type } : null,
    };
  }

  _applyCoupon(
    coupon: Pick<Coupon, 'type' | 'value' | 'maxDiscount'>,
    subtotal: number,
  ): number {
    if (coupon.type === 'PERCENTAGE') {
      const discount = (subtotal * Number(coupon.value)) / 100;
      return coupon.maxDiscount
        ? Math.min(discount, Number(coupon.maxDiscount))
        : discount;
    }
    if (coupon.type === 'FIXED_AMOUNT') {
      return Math.min(Number(coupon.value), subtotal);
    }
    return 0;
  }

  _cartIncludes() {
    return {
      items: {
        include: {
          variant: {
            select: {
              id: true,
              sku: true,
              price: true,
              compareAtPrice: true,
              status: true,
              product: {
                select: { id: true, translations: { take: 1 } },
              },
              media: { take: 1, select: { secureUrl: true } },
            },
          },
        },
      },
      coupon: { select: { code: true, type: true, value: true } },
    };
  }
}

export { CartsService };
