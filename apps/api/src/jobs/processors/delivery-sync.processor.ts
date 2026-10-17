import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import type { Job } from 'bullmq';

const DELIVERY_SYNC_QUEUE = 'delivery-sync';

type SyncShipmentStatusData = { shipmentId: string };
type CreateShipmentData = { orderId: string };
type DeliverySyncJobData = SyncShipmentStatusData | CreateShipmentData;

@Processor(DELIVERY_SYNC_QUEUE)
class DeliverySyncProcessor extends WorkerHost {
  private readonly logger: Logger;
  constructor() {
    super();
    this.logger = new Logger(DeliverySyncProcessor.name);
  }

  async process(job: Job<DeliverySyncJobData, void, string>): Promise<void> {
    this.logger.log(`Processing delivery-sync job: ${job.name} | id=${job.id}`);

    switch (job.name) {
      case 'sync-shipment-status':
        if (!('shipmentId' in job.data)) {
          throw new Error('Invalid sync-shipment-status job payload');
        }
        await this._syncShipmentStatus(job.data);
        break;
      case 'create-shipment':
        if (!('orderId' in job.data)) {
          throw new Error('Invalid create-shipment job payload');
        }
        await this._createShipment(job.data);
        break;
      default:
        this.logger.warn(`Unknown delivery-sync job: ${job.name}`);
    }
  }

  async _syncShipmentStatus(data: SyncShipmentStatusData): Promise<void> {
    // TODO: Call DeliveryService.trackShipment(), update DB, trigger order transition
    this.logger.log(`[Delivery] Syncing status for shipment ${data.shipmentId}`);
  }

  async _createShipment(data: CreateShipmentData): Promise<void> {
    // TODO: Call DeliveryService.createShipment() and record result
    this.logger.log(`[Delivery] Creating shipment for order ${data.orderId}`);
  }
}

export { DeliverySyncProcessor, DELIVERY_SYNC_QUEUE };
