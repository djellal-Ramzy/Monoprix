const { Injectable, Logger } = require('@nestjs/common');
const { ConfigService } = require('@nestjs/config');
const { DeliveryProviderInterface } = require('../../delivery-provider.interface');

/**
 * ZR Express delivery provider adapter.
 * 
 * Credentials: ZR_EXPRESS_API_URL, ZR_EXPRESS_API_TOKEN
 */
@Injectable()
class ZrExpressAdapter extends DeliveryProviderInterface {
  constructor(configService) {
    super();
    this.configService = configService;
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

  async createShipment(shipmentData) {
    this.logger.log(`[ZR-Express] Creating shipment for order ${shipmentData.orderNumber}`);
    throw new Error('ZrExpressAdapter.createShipment() not yet implemented');
  }

  async cancelShipment(externalId) {
    throw new Error('ZrExpressAdapter.cancelShipment() not yet implemented');
  }

  async trackShipment(trackingNumber) {
    throw new Error('ZrExpressAdapter.trackShipment() not yet implemented');
  }

  async getShipmentStatus(trackingNumber) {
    throw new Error('ZrExpressAdapter.getShipmentStatus() not yet implemented');
  }

  async calculateShippingCost(wilayaCode, deliveryType) {
    throw new Error('ZrExpressAdapter.calculateShippingCost() not yet implemented');
  }
}

module.exports = { ZrExpressAdapter };
