const { Injectable, BadRequestException } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');

@Injectable()
class CouponsService {
  constructor(prisma) {
    this.prisma = prisma;
  }

  async validate(code, customerId, subtotal) {
    const coupon = await this.prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
      include: {
        products: true,
        categories: true,
        customers: true,
      },
    });

    if (!coupon) throw new BadRequestException('COUPON_NOT_FOUND');
    if (!coupon.isActive) throw new BadRequestException('COUPON_INACTIVE');

    const now = new Date();
    if (coupon.startsAt && coupon.startsAt > now) throw new BadRequestException('COUPON_NOT_STARTED');
    if (coupon.expiresAt && coupon.expiresAt < now) throw new BadRequestException('COUPON_EXPIRED');

    if (coupon.usageLimit && coupon.usageCount >= coupon.usageLimit) {
      throw new BadRequestException('COUPON_USAGE_LIMIT_REACHED');
    }

    if (coupon.minOrderAmount && subtotal < Number(coupon.minOrderAmount)) {
      throw new BadRequestException('COUPON_MIN_ORDER_NOT_MET');
    }

    // Check per-customer limit
    if (customerId && coupon.perCustomerLimit) {
      const customerUsage = await this.prisma.couponRedemption.count({
        where: { couponId: coupon.id, customerId },
      });
      if (customerUsage >= coupon.perCustomerLimit) {
        throw new BadRequestException('COUPON_PER_CUSTOMER_LIMIT_REACHED');
      }
    }

    // Check customer whitelist restriction
    if (coupon.customers.length > 0 && customerId) {
      const isAllowed = coupon.customers.some((c) => c.userId === customerId);
      if (!isAllowed) throw new BadRequestException('COUPON_NOT_APPLICABLE');
    }

    return coupon;
  }

  async applyCoupon(cartId, code, customerId = null, subtotal) {
    const coupon = await this.validate(code, customerId, subtotal);
    await this.prisma.cart.update({
      where: { id: cartId },
      data: { couponId: coupon.id },
    });
    return coupon;
  }

  async removeCoupon(cartId) {
    await this.prisma.cart.update({
      where: { id: cartId },
      data: { couponId: null },
    });
  }

  async recordRedemption(couponId, customerId, orderId) {
    await this.prisma.$transaction([
      this.prisma.coupon.update({
        where: { id: couponId },
        data: { usageCount: { increment: 1 } },
      }),
      this.prisma.couponRedemption.create({
        data: { couponId, customerId, orderId },
      }),
    ]);
  }
}

module.exports = { CouponsService };
