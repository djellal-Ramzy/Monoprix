const { Processor, WorkerHost } = require('@nestjs/bullmq');
const { Logger } = require('@nestjs/common');

const DELIVERY_SYNC_QUEUE = 'delivery-sync';

@Processor(DELIVERY_SYNC_QUEUE)
class DeliverySyncProcessor extends WorkerHost {
  constructor() {
    super();
    this.logger = new Logger(DeliverySyncProcessor.name);
  }

  async process(job) {
    this.logger.log(`Processing delivery-sync job: ${job.name} | id=${job.id}`);

    switch (job.name) {
      case 'sync-shipment-status':
        await this._syncShipmentStatus(job.data);
        break;
      case 'create-shipment':
        await this._createShipment(job.data);
        break;
      default:
        this.logger.warn(`Unknown delivery-sync job: ${job.name}`);
    }
  }

  async _syncShipmentStatus(data) {
    // TODO: Call DeliveryService.trackShipment(), update DB, trigger order transition
    this.logger.log(`[Delivery] Syncing status for shipment ${data.shipmentId}`);
  }

  async _createShipment(data) {
    // TODO: Call DeliveryService.createShipment() and record result
    this.logger.log(`[Delivery] Creating shipment for order ${data.orderId}`);
  }
}

module.exports = { DeliverySyncProcessor, DELIVERY_SYNC_QUEUE };
