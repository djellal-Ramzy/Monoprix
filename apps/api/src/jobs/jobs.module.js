const { Module } = require('@nestjs/common');
const { BullModule } = require('@nestjs/bullmq');
const { EmailProcessor, EMAIL_QUEUE } = require('./processors/email.processor');
const { DeliverySyncProcessor, DELIVERY_SYNC_QUEUE } = require('./processors/delivery-sync.processor');
const { WebhookProcessor, WEBHOOK_QUEUE } = require('./processors/webhook.processor');
const { ReservationExpiryProcessor, RESERVATION_EXPIRY_QUEUE } = require('./processors/reservation-expiry.processor');

@Module({
  imports: [
    BullModule.registerQueue(
      { name: EMAIL_QUEUE },
      { name: DELIVERY_SYNC_QUEUE },
      { name: WEBHOOK_QUEUE },
      { name: RESERVATION_EXPIRY_QUEUE },
    ),
  ],
  providers: [
    EmailProcessor,
    DeliverySyncProcessor,
    WebhookProcessor,
    ReservationExpiryProcessor,
  ],
  exports: [BullModule],
})
class JobsModule {}

module.exports = { JobsModule };
