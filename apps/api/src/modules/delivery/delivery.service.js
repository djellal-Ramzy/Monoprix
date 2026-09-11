const { Injectable, Logger, BadRequestException } = require('@nestjs/common');
const { PrismaService } = require('../../prisma/prisma.service');
const { YalidineAdapter } = require('./providers/yalidine/yalidine.adapter');
const { ZrExpressAdapter } = require('./providers/zr-express/zr-express.adapter');

const PROVIDERS = {
  YALIDINE: 'YALIDINE',
  ZR_EXPRESS: 'ZR_EXPRESS',
};

@Injectable()
class DeliveryService {
  constructor(prisma, yalidineAdapter, zrExpressAdapter) {
    this.prisma = prisma;
    this.yalidineAdapter = yalidineAdapter;
    this.zrExpressAdapter = zrExpressAdapter;
    this.logger = new Logger(DeliveryService.name);

    this._providerMap = {
      [PROVIDERS.YALIDINE]: yalidineAdapter,
      [PROVIDERS.ZR_EXPRESS]: zrExpressAdapter,
    };
  }

  _getProvider(providerCode) {
    const adapter = this._providerMap[providerCode?.toUpperCase()];
    if (!adapter) {
      throw new BadRequestException(`Unknown delivery provider: ${providerCode}`);
    }
    return adapter;
  }

  async calculateShippingCost(providerCode, wilayaCode, deliveryType) {
    // First check database for cached zone pricing
    const zone = await this.prisma.deliveryZone.findFirst({
      where: {
        provider: { code: providerCode },
        wilaya: { code: wilayaCode },
        isAvailable: true,
      },
    });

    if (zone) {
      return deliveryType === 'HOME'
        ? Number(zone.homeDeliveryPrice || 0)
        : Number(zone.stopDeskPrice || 0);
    }

    // Fall back to live API calculation
    const adapter = this._getProvider(providerCode);
    return adapter.calculateShippingCost(wilayaCode, deliveryType);
  }

  async createShipment(orderId, providerCode, shipmentData) {
    const provider = await this.prisma.deliveryProvider.findUnique({
      where: { code: providerCode },
    });
    if (!provider || !provider.isActive) {
      throw new BadRequestException('DELIVERY_PROVIDER_UNAVAILABLE');
    }

    const adapter = this._getProvider(providerCode);
    const result = await adapter.createShipment(shipmentData);

    return this.prisma.shipment.create({
      data: {
        orderId,
        providerId: provider.id,
        externalId: result.externalId,
        trackingNumber: result.trackingNumber,
        labelUrl: result.labelUrl,
        status: 'CREATED',
        deliveryType: shipmentData.deliveryType || 'HOME',
      },
    });
  }

  async processWebhook(providerCode, eventId, payload) {
    // Idempotency check — prevent duplicate webhook processing
    const existing = await this.prisma.deliveryWebhookEvent.findUnique({
      where: { providerCode_eventId: { providerCode, eventId } },
    });

    if (existing && existing.status === 'PROCESSED') {
      this.logger.warn(`[Webhook] Duplicate event ${eventId} from ${providerCode} — skipping`);
      return { skipped: true };
    }

    await this.prisma.deliveryWebhookEvent.upsert({
      where: { providerCode_eventId: { providerCode, eventId } },
      create: { providerCode, eventId, payload, status: 'RECEIVED' },
      update: { payload },
    });

    // TODO: Parse payload, update shipment status, trigger order state transition
    this.logger.log(`[Webhook] Received event ${eventId} from ${providerCode}`);

    await this.prisma.deliveryWebhookEvent.update({
      where: { providerCode_eventId: { providerCode, eventId } },
      data: { status: 'PROCESSED', processedAt: new Date() },
    });

    return { processed: true };
  }

  async getAvailableWilayas() {
    return this.prisma.wilaya.findMany({
      where: { isActive: true },
      include: {
        translations: true,
        communes: {
          where: { isActive: true },
          include: { translations: true },
        },
      },
      orderBy: { code: 'asc' },
    });
  }
}

module.exports = { DeliveryService };
