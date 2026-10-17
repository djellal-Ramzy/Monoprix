import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import type { Job } from 'bullmq';

const RESERVATION_EXPIRY_QUEUE = 'reservation-expiry';

@Processor(RESERVATION_EXPIRY_QUEUE)
class ReservationExpiryProcessor extends WorkerHost {
  private readonly logger: Logger;
  constructor() {
    super();
    this.logger = new Logger(ReservationExpiryProcessor.name);
  }

  async process(job: Job<unknown, void, string>): Promise<void> {
    this.logger.log(`Processing reservation-expiry job | id=${job.id}`);
    // TODO: Inject InventoryService and call releaseExpiredReservations()
    this.logger.log('[Inventory] Releasing expired stock reservations');
  }
}

export { ReservationExpiryProcessor, RESERVATION_EXPIRY_QUEUE };
