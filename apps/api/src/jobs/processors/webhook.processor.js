const { Processor, WorkerHost } = require('@nestjs/bullmq');
const { Logger } = require('@nestjs/common');

const WEBHOOK_QUEUE = 'webhook';

@Processor(WEBHOOK_QUEUE)
class WebhookProcessor extends WorkerHost {
  constructor() {
    super();
    this.logger = new Logger(WebhookProcessor.name);
  }

  async process(job) {
    this.logger.log(`Processing webhook job: ${job.name} | id=${job.id}`);

    switch (job.name) {
      case 'delivery-webhook':
        await this._processDeliveryWebhook(job.data);
        break;
      default:
        this.logger.warn(`Unknown webhook job: ${job.name}`);
    }
  }

  async _processDeliveryWebhook(data) {
    // TODO: Call DeliveryService.processWebhook() and update order state
    this.logger.log(`[Webhook] Processing delivery event ${data.eventId} from ${data.providerCode}`);
  }
}

module.exports = { WebhookProcessor, WEBHOOK_QUEUE };
