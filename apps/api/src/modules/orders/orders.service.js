const { Injectable, NotFoundException, BadRequestException } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');
const { canTransitionOrder } = require('@monoprix/shared');

let orderCounter = 1;

@Injectable()
class OrdersService {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async createFromCart(cartId, checkoutData, customerId = null) {
    const cart = await this.prisma.cart.findUnique({
      where: { id: cartId },
      include: {
        items: {
          include: {
            variant: {
              include: {
                inventory: true,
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

      const translation = item.variant.product.translations[0];
      return {
        productId: item.variant.productId,
        variantId: item.variant.id,
        productName: translation?.name || 'Unknown Product',
        variantSku: item.variant.sku,
        variantTitle: item.variant.sku, // expand with option values later
        unitPrice,
        quantity: item.quantity,
        lineTotal,
        imageUrl: item.variant.media[0]?.secureUrl || null,
        productSnapshot: JSON.parse(JSON.stringify(item.variant.product)),
        variantSnapshot: JSON.parse(JSON.stringify(item.variant)),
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

  async findById(id) {
    return this.prisma.order.findUnique({
      where: { id },
      include: { items: true, payment: true, shipments: true, timeline: true },
    });
  }

  async findByOrderNumber(orderNumber) {
    return this.prisma.order.findUnique({
      where: { orderNumber },
      include: { items: true, payment: true },
    });
  }

  async findCustomerOrders(customerId) {
    return this.prisma.order.findMany({
      where: { customerId },
      include: { items: { take: 3 }, payment: true },
      orderBy: { placedAt: 'desc' },
    });
  }

  async transitionStatus(orderId, toStatus, actorId = null, note = null) {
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

  _applyCoupon(coupon, subtotal) {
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

  _generateOrderNumber() {
    const date = new Date();
    const yy = String(date.getFullYear()).slice(2);
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const seq = String(orderCounter++).padStart(6, '0');
    return `MP-${yy}${mm}${dd}-${seq}`;
  }
}

module.exports = { OrdersService };
