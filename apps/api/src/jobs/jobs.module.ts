import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { EmailProcessor, EMAIL_QUEUE } from './processors/email.processor';
import { DeliverySyncProcessor, DELIVERY_SYNC_QUEUE } from './processors/delivery-sync.processor';
import { WebhookProcessor, WEBHOOK_QUEUE } from './processors/webhook.processor';
import { ReservationExpiryProcessor, RESERVATION_EXPIRY_QUEUE } from './processors/reservation-expiry.processor';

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

export { JobsModule };
