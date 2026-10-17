import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DeliveryProviderInterface } from '../../delivery-provider.interface';
import type { DeliveryType } from '@prisma/client';
import type {
  ShipmentData,
  ShipmentResult,
} from '../../delivery-provider.interface';

/**
 * ZR Express delivery provider adapter.
 * 
 * Credentials: ZR_EXPRESS_API_URL, ZR_EXPRESS_API_TOKEN
 */
@Injectable()
class ZrExpressAdapter extends DeliveryProviderInterface {
  private readonly logger: Logger;
  private readonly baseUrl: string | undefined;
  private readonly apiToken: string | undefined;
  constructor(private readonly configService: ConfigService) {
    super();
    this.logger = new Logger(ZrExpressAdapter.name);
    this.baseUrl = configService.get('delivery.zrExpress.apiUrl');
    this.apiToken = configService.get('delivery.zrExpress.apiToken');
  }

  get _headers() {
    return {
      Authorization: `Bearer ${this.apiToken}`,
      'Content-Type': 'application/json',
    };
  }

  async createShipment(shipmentData: ShipmentData): Promise<ShipmentResult> {
    this.logger.log(`[ZR-Express] Creating shipment for order ${shipmentData.orderNumber}`);
    throw new Error('ZrExpressAdapter.createShipment() not yet implemented');
  }

  async cancelShipment(externalId: string): Promise<void> {
    throw new Error('ZrExpressAdapter.cancelShipment() not yet implemented');
  }

  async trackShipment(
    trackingNumber: string,
  ): Promise<{ status: string; events: unknown[] }> {
    throw new Error('ZrExpressAdapter.trackShipment() not yet implemented');
  }

  async getShipmentStatus(trackingNumber: string): Promise<string> {
    throw new Error('ZrExpressAdapter.getShipmentStatus() not yet implemented');
  }

  async calculateShippingCost(
    wilayaCode: string,
    deliveryType: DeliveryType,
  ): Promise<number> {
    throw new Error('ZrExpressAdapter.calculateShippingCost() not yet implemented');
  }
}

export { ZrExpressAdapter };
