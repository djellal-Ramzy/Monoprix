import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DeliveryProviderInterface } from '../../delivery-provider.interface';
import type { DeliveryType } from '@prisma/client';
import type {
  ShipmentData,
  ShipmentResult,
} from '../../delivery-provider.interface';

/**
 * Yalidine delivery provider adapter.
 * 
 * API docs: https://api.yalidine.app
 * Credentials: YALIDINE_API_URL, YALIDINE_API_ID, YALIDINE_API_TOKEN
 */
@Injectable()
class YalidineAdapter extends DeliveryProviderInterface {
  private readonly logger: Logger;
  private readonly baseUrl: string | undefined;
  private readonly apiId: string | undefined;
  private readonly apiToken: string | undefined;
  constructor(private readonly configService: ConfigService) {
    super();
    this.logger = new Logger(YalidineAdapter.name);
    this.baseUrl = configService.get('delivery.yalidine.apiUrl');
    this.apiId = configService.get('delivery.yalidine.apiId');
    this.apiToken = configService.get('delivery.yalidine.apiToken');
  }

  get _headers() {
    return {
      'X-API-ID': this.apiId,
      'X-API-TOKEN': this.apiToken,
      'Content-Type': 'application/json',
    };
  }

  async createShipment(shipmentData: ShipmentData): Promise<ShipmentResult> {
    this.logger.log(`[Yalidine] Creating shipment for order ${shipmentData.orderNumber}`);
    // TODO: Implement actual Yalidine API call
    // const response = await fetch(`${this.baseUrl}/parcels`, {
    //   method: 'POST',
    //   headers: this._headers,
    //   body: JSON.stringify(this._mapToYalidinePayload(shipmentData)),
    // });
    // const result = await response.json();
    // return { externalId: result.parcel_id, trackingNumber: result.tracking, labelUrl: result.label_url };
    throw new Error('YalidineAdapter.createShipment() not yet implemented');
  }

  async cancelShipment(externalId: string): Promise<void> {
    this.logger.log(`[Yalidine] Cancelling shipment ${externalId}`);
    throw new Error('YalidineAdapter.cancelShipment() not yet implemented');
  }

  async trackShipment(
    trackingNumber: string,
  ): Promise<{ status: string; events: unknown[] }> {
    this.logger.log(`[Yalidine] Tracking shipment ${trackingNumber}`);
    throw new Error('YalidineAdapter.trackShipment() not yet implemented');
  }

  async getShipmentStatus(trackingNumber: string): Promise<string> {
    throw new Error('YalidineAdapter.getShipmentStatus() not yet implemented');
  }

  async calculateShippingCost(
    wilayaCode: string,
    deliveryType: DeliveryType,
  ): Promise<number> {
    // TODO: Query Yalidine fee schedule
    throw new Error('YalidineAdapter.calculateShippingCost() not yet implemented');
  }

  _mapToYalidinePayload(data: ShipmentData) {
    // Map internal order structure to Yalidine API fields
    return {
      order_id: data.orderNumber,
      firstname: data.recipientFirstName,
      familyname: data.recipientLastName,
      contact_phone: data.recipientPhone,
      address: data.address,
      to_wilaya_name: data.wilayaName,
      to_commune_name: data.communeName,
      product_list: data.productList,
      price: data.codAmount,
      is_stopdesk: data.deliveryType === 'STOP_DESK' ? 1 : 0,
    };
  }
}

export { YalidineAdapter };
