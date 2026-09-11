const { Processor, WorkerHost } = require('@nestjs/bullmq');
const { Logger } = require('@nestjs/common');

const RESERVATION_EXPIRY_QUEUE = 'reservation-expiry';

@Processor(RESERVATION_EXPIRY_QUEUE)
class ReservationExpiryProcessor extends WorkerHost {
  constructor() {
    super();
    this.logger = new Logger(ReservationExpiryProcessor.name);
  }

  async process(job) {
    this.logger.log(`Processing reservation-expiry job | id=${job.id}`);
    // TODO: Inject InventoryService and call releaseExpiredReservations()
    this.logger.log('[Inventory] Releasing expired stock reservations');
  }
}

module.exports = { ReservationExpiryProcessor, RESERVATION_EXPIRY_QUEUE };
