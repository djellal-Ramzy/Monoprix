const { Injectable } = require('@nestjs/common');
const { PaymentProviderInterface } = require('../payment-provider.interface');

/**
 * Cash on Delivery (COD) adapter.
 * No external API — payment is collected at door on delivery.
 * Status starts as PENDING and is marked PAID when delivery confirms receipt.
 */
@Injectable()
class CodAdapter extends PaymentProviderInterface {
  async initiate(paymentData) {
    // COD requires no external API call
    return {
      providerReference: `COD-${paymentData.orderId}`,
      redirectUrl: null,
      metadata: { method: 'CASH_ON_DELIVERY' },
    };
  }

  async verify(providerReference) {
    // COD is verified when delivery provider confirms delivery
    return { status: 'PENDING', metadata: { method: 'CASH_ON_DELIVERY' } };
  }

  async refund(providerReference, amount) {
    // COD refunds are handled manually (store credit or cash)
    return { success: true, note: 'COD refund must be processed manually' };
  }
}

module.exports = { CodAdapter };
