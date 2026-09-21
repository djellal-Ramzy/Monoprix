const { Injectable, Logger } = require('@nestjs/common');
const { ConfigService } = require('@nestjs/config');
const { DeliveryProviderInterface } = require('../../delivery-provider.interface');

/**
 * Yalidine delivery provider adapter.
 * 
 * API docs: https://api.yalidine.app
 * Credentials: YALIDINE_API_URL, YALIDINE_API_ID, YALIDINE_API_TOKEN
 */
@Injectable()
class YalidineAdapter extends DeliveryProviderInterface {
  constructor(configService) {
    super();
    this.configService = configService;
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

  async createShipment(shipmentData) {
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

  async cancelShipment(externalId) {
    this.logger.log(`[Yalidine] Cancelling shipment ${externalId}`);
    throw new Error('YalidineAdapter.cancelShipment() not yet implemented');
  }

  async trackShipment(trackingNumber) {
    this.logger.log(`[Yalidine] Tracking shipment ${trackingNumber}`);
    throw new Error('YalidineAdapter.trackShipment() not yet implemented');
  }

  async getShipmentStatus(trackingNumber) {
    throw new Error('YalidineAdapter.getShipmentStatus() not yet implemented');
  }

  async calculateShippingCost(wilayaCode, deliveryType) {
    // TODO: Query Yalidine fee schedule
    throw new Error('YalidineAdapter.calculateShippingCost() not yet implemented');
  }

  _mapToYalidinePayload(data) {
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

module.exports = { YalidineAdapter };
