import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CodAdapter } from './providers/cod.adapter';

const PROVIDER_MAP = {
  COD: 'COD',
} as const;

type PaymentProviderCode = keyof typeof PROVIDER_MAP;

function isPaymentProviderCode(
  provider: string,
): provider is PaymentProviderCode {
  return Object.prototype.hasOwnProperty.call(PROVIDER_MAP, provider);
}

@Injectable()
class PaymentsService {
  private readonly adapters: Record<PaymentProviderCode, CodAdapter>;

  constructor(private readonly prisma: PrismaService, private readonly codAdapter: CodAdapter) {
    this.codAdapter = codAdapter;
    this.adapters = { COD: codAdapter };
  }

  _getAdapter(provider: string): CodAdapter {
    if (!isPaymentProviderCode(provider)) {
      throw new BadRequestException(`Unsupported payment provider: ${provider}`);
    }
    const adapterKey = PROVIDER_MAP[provider];
    return this.adapters[adapterKey];
  }

  async initiatePayment(
    orderId: string,
    provider: PaymentProviderCode = 'COD',
  ) {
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

  async markPaid(orderId: string, _actorNote = 'Payment confirmed') {
    const payment = await this.prisma.payment.findUnique({ where: { orderId } });
    if (!payment) throw new BadRequestException('PAYMENT_NOT_FOUND');

    return this.prisma.payment.update({
      where: { orderId },
      data: { status: 'PAID', paidAt: new Date() },
    });
  }
}

export { PaymentsService };
