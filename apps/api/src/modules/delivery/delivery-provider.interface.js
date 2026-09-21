/**
 * DeliveryProviderInterface
 * 
 * All delivery provider adapters must implement these methods.
 * This is the contract that decouples the Order/Delivery domain
 * from any specific Algerian delivery company API.
 */
class DeliveryProviderInterface {
  /**
   * @param {object} shipmentData - Order and address data
   * @returns {Promise<{externalId: string, trackingNumber: string, labelUrl?: string}>}
   */
  async createShipment(shipmentData) {
    throw new Error('createShipment() must be implemented');
  }

  /**
   * @param {string} externalId - Provider shipment ID
   * @returns {Promise<void>}
   */
  async cancelShipment(externalId) {
    throw new Error('cancelShipment() must be implemented');
  }

  /**
   * @param {string} trackingNumber
   * @returns {Promise<{status: string, events: Array}>}
   */
  async trackShipment(trackingNumber) {
    throw new Error('trackShipment() must be implemented');
  }

  /**
   * @param {string} trackingNumber
   * @returns {Promise<string>} Normalized status string
   */
  async getShipmentStatus(trackingNumber) {
    throw new Error('getShipmentStatus() must be implemented');
  }

  /**
   * @param {string} wilayaCode
   * @param {string} deliveryType - 'HOME' | 'STOP_DESK'
   * @returns {Promise<number>} Shipping price in DZD
   */
  async calculateShippingCost(wilayaCode, deliveryType) {
    throw new Error('calculateShippingCost() must be implemented');
  }
}

module.exports = { DeliveryProviderInterface };
