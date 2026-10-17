import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import type { Job } from 'bullmq';

const WEBHOOK_QUEUE = 'webhook';

type DeliveryWebhookData = { eventId: string; providerCode: string };

@Processor(WEBHOOK_QUEUE)
class WebhookProcessor extends WorkerHost {
  private readonly logger: Logger;
  constructor() {
    super();
    this.logger = new Logger(WebhookProcessor.name);
  }

  async process(job: Job<DeliveryWebhookData, void, string>): Promise<void> {
    this.logger.log(`Processing webhook job: ${job.name} | id=${job.id}`);

    switch (job.name) {
      case 'delivery-webhook':
        await this._processDeliveryWebhook(job.data);
        break;
      default:
        this.logger.warn(`Unknown webhook job: ${job.name}`);
    }
  }

  async _processDeliveryWebhook(data: DeliveryWebhookData): Promise<void> {
    // TODO: Call DeliveryService.processWebhook() and update order state
    this.logger.log(`[Webhook] Processing delivery event ${data.eventId} from ${data.providerCode}`);
  }
}

export { WebhookProcessor, WEBHOOK_QUEUE };
