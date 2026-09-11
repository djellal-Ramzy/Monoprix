/**
 * PaymentProviderInterface
 *
 * Defines the contract for all payment provider adapters.
 * COD is the current provider. Online gateways (CIB, Dahabia, Stripe, etc.)
 * will be added as new adapters without changing the order domain.
 */
class PaymentProviderInterface {
  /**
   * Initiate a payment for an order.
   * @param {object} paymentData - { orderId, amount, currency, customerEmail, ... }
   * @returns {Promise<{providerReference: string, redirectUrl?: string, metadata: object}>}
   */
  async initiate(paymentData) {
    throw new Error('initiate() must be implemented');
  }

  /**
   * Verify a payment result (called after redirect or webhook).
   * @param {string} providerReference
   * @returns {Promise<{status: 'PAID'|'FAILED'|'PENDING', metadata: object}>}
   */
  async verify(providerReference) {
    throw new Error('verify() must be implemented');
  }

  /**
   * Refund a paid order.
   * @param {string} providerReference
   * @param {number} amount - Amount to refund in smallest unit
   * @returns {Promise<{success: boolean}>}
   */
  async refund(providerReference, amount) {
    throw new Error('refund() must be implemented');
  }
}

module.exports = { PaymentProviderInterface };
