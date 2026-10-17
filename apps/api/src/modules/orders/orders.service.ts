import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import type { Coupon, DeliveryType, OrderStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { canTransitionOrder } from '@monoprix/shared';

let orderCounter = 1;

export type CheckoutData = {
  email: string;
  phone: string;
  shippingFullName: string;
  shippingPhone: string;
  shippingCountryCode?: string;
  shippingWilayaCode: string;
  shippingCommuneName: string;
  shippingAddressLine: string;
  shippingAdditional?: string | null;
  deliveryType?: DeliveryType;
  shippingSnapshot?: Prisma.InputJsonValue;
  shippingAmount?: number;
  notes?: string | null;
};

export type CreateOrderInput = CheckoutData & {
  cartId: string;
  customerId?: string | null;
};

function toJsonInputValue(value: unknown): Prisma.InputJsonValue {
  const serialized = JSON.stringify(value);
  if (serialized === undefined) {
    throw new TypeError('Order snapshot must be JSON serializable');
  }

  const parsed: unknown = JSON.parse(serialized);
  if (!isJsonInputValue(parsed)) {
    throw new TypeError('Order snapshot must contain only JSON values');
  }
  return parsed;
}

function isJsonInputValue(value: unknown): value is Prisma.InputJsonValue {
  if (
    value === null ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean'
  ) {
    return true;
  }
  if (Array.isArray(value)) {
    return value.every(isJsonInputValue);
  }
  if (typeof value === 'object') {
    return Object.values(value).every(isJsonInputValue);
  }
  return false;
}

function summarizeInventory(
  inventories: readonly { available: number; reserved: number }[],
): { available: number; reserved: number } | null {
  if (inventories.length === 0) {
    return null;
  }

  return inventories.reduce(
    (totals, inventory) => ({
      available: totals.available + inventory.available,
      reserved: totals.reserved + inventory.reserved,
    }),
    { available: 0, reserved: 0 },
  );
}

@Injectable()
class OrdersService {
  constructor(private readonly prisma: PrismaService) {
    this.prisma = prisma;
  }

  async createFromCart(
    cartId: string,
    checkoutData: CheckoutData,
    customerId: string | null = null,
  ) {
    const cart = await this.prisma.cart.findUnique({
      where: { id: cartId },
      include: {
        items: {
          include: {
            variant: {
              include: {
                inventories: {
                  select: { available: true, reserved: true },
                },
                product: { include: { translations: { take: 1 } } },
                media: { take: 1 },
              },
            },
          },
        },
        coupon: true,
      },
    });

    if (!cart || cart.items.length === 0) {
      throw new BadRequestException('CART_EMPTY');
    }

    // Recalculate everything on backend — never trust frontend
    let subtotal = 0;
    const orderItems = cart.items.map((item) => {
      const unitPrice = Number(item.variant.price);
      const lineTotal = unitPrice * item.quantity;
      subtotal += lineTotal;

      const { inventories, ...variant } = item.variant;
      const translation = variant.product.translations[0];
      return {
        productId: variant.productId,
        variantId: variant.id,
        productName: translation?.name || 'Unknown Product',
        variantSku: variant.sku,
        variantTitle: variant.sku, // expand with option values later
        unitPrice,
        quantity: item.quantity,
        lineTotal,
        imageUrl: variant.media[0]?.secureUrl || null,
        productSnapshot: toJsonInputValue(variant.product),
        variantSnapshot: toJsonInputValue({
          ...variant,
          inventory: summarizeInventory(inventories),
        }),
      };
    });

    let discountAmount = 0;
    if (cart.coupon) {
      discountAmount = this._applyCoupon(cart.coupon, subtotal);
    }

    // Shipping calculated by delivery module — placeholder for now
    const shippingAmount = checkoutData.shippingAmount || 0;
    const total = subtotal - discountAmount + shippingAmount;
    const orderNumber = this._generateOrderNumber();

    const order = await this.prisma.order.create({
      data: {
        orderNumber,
        customerId,
        email: checkoutData.email,
        phone: checkoutData.phone,
        subtotal,
        discountAmount,
        shippingAmount,
        total,
        couponCode: cart.coupon?.code || null,
        notes: checkoutData.notes || null,
        shippingFullName: checkoutData.shippingFullName,
        shippingPhone: checkoutData.shippingPhone,
        shippingCountryCode: checkoutData.shippingCountryCode || 'DZ',
        shippingWilayaCode: checkoutData.shippingWilayaCode,
        shippingCommuneName: checkoutData.shippingCommuneName,
        shippingAddressLine: checkoutData.shippingAddressLine,
        shippingAdditional: checkoutData.shippingAdditional || null,
        shippingDeliveryType: checkoutData.deliveryType || 'HOME',
        shippingSnapshot: checkoutData.shippingSnapshot || {},
        items: { createMany: { data: orderItems } },
        payment: {
          create: {
            provider: 'COD',
            status: 'PENDING',
            amount: total,
            currency: 'DZD',
          },
        },
        timeline: {
          create: { toStatus: 'PENDING', note: 'Order created' },
        },
      },
      include: { items: true, payment: true },
    });

    return order;
  }

  async findById(id: string) {
    return this.prisma.order.findUnique({
      where: { id },
      include: { items: true, payment: true, shipments: true, timeline: true },
    });
  }

  async findByOrderNumber(orderNumber: string) {
    return this.prisma.order.findUnique({
      where: { orderNumber },
      include: { items: true, payment: true },
    });
  }

  async findCustomerOrders(customerId: string) {
    return this.prisma.order.findMany({
      where: { customerId },
      include: { items: { take: 3 }, payment: true },
      orderBy: { placedAt: 'desc' },
    });
  }

  async transitionStatus(
    orderId: string,
    toStatus: OrderStatus,
    actorId: string | null = null,
    note: string | null = null,
  ) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new NotFoundException('ORDER_NOT_FOUND');

    if (!canTransitionOrder(order.status, toStatus)) {
      throw new BadRequestException(
        `INVALID_TRANSITION: ${order.status} -> ${toStatus}`,
      );
    }

    return this.prisma.order.update({
      where: { id: orderId },
      data: {
        status: toStatus,
        timeline: {
          create: { fromStatus: order.status, toStatus, actorId, note },
        },
      },
    });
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

  _generateOrderNumber(): string {
    const date = new Date();
    const yy = String(date.getFullYear()).slice(2);
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const seq = String(orderCounter++).padStart(6, '0');
    return `MP-${yy}${mm}${dd}-${seq}`;
  }
}

export { OrdersService };
