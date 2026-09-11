const { Injectable, BadRequestException } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');
const { CodAdapter } = require('./providers/cod.adapter');

const PROVIDER_MAP = {
  COD: 'codAdapter',
};

@Injectable()
class PaymentsService {
  constructor(prisma, codAdapter) {
    this.prisma = prisma;
    this.codAdapter = codAdapter;
  }

  _getAdapter(provider) {
    const adapterKey = PROVIDER_MAP[provider];
    if (!adapterKey || !this[adapterKey]) {
      throw new BadRequestException(`Unsupported payment provider: ${provider}`);
    }
    return this[adapterKey];
  }

  async initiatePayment(orderId, provider = 'COD') {
    const order = await this.prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new BadRequestException('ORDER_NOT_FOUND');

    const adapter = this._getAdapter(provider);
    const result = await adapter.initiate({
      orderId,
      amount: Number(order.total),
      currency: order.currency,
    });

    return this.prisma.payment.upsert({
      where: { orderId },
      update: {
        provider,
        providerReference: result.providerReference,
        metadata: result.metadata,
      },
      create: {
        orderId,
        provider,
        status: 'PENDING',
        amount: order.total,
        currency: order.currency,
        providerReference: result.providerReference,
        metadata: result.metadata,
      },
    });
  }

  async markPaid(orderId, actorNote = 'Payment confirmed') {
    const payment = await this.prisma.payment.findUnique({ where: { orderId } });
    if (!payment) throw new BadRequestException('PAYMENT_NOT_FOUND');

    return this.prisma.payment.update({
      where: { orderId },
      data: { status: 'PAID', paidAt: new Date() },
    });
  }
}

module.exports = { PaymentsService };
