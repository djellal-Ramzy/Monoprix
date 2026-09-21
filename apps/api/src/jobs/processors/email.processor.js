const { Processor, WorkerHost } = require('@nestjs/bullmq');
const { Logger } = require('@nestjs/common');

const EMAIL_QUEUE = 'email';

@Processor(EMAIL_QUEUE)
class EmailProcessor extends WorkerHost {
  constructor() {
    super();
    this.logger = new Logger(EmailProcessor.name);
  }

  async process(job) {
    this.logger.log(`Processing email job: ${job.name} | id=${job.id}`);

    switch (job.name) {
      case 'order-confirmation':
        await this._sendOrderConfirmation(job.data);
        break;
      case 'password-reset':
        await this._sendPasswordReset(job.data);
        break;
      case 'registration-welcome':
        await this._sendWelcome(job.data);
        break;
      default:
        this.logger.warn(`Unknown email job: ${job.name}`);
    }
  }

  async _sendOrderConfirmation(data) {
    // TODO: Integrate with SMTP provider (nodemailer / Resend / SendGrid)
    this.logger.log(`[Email] Order confirmation → ${data.email} | order=${data.orderNumber}`);
  }

  async _sendPasswordReset(data) {
    this.logger.log(`[Email] Password reset → ${data.email}`);
  }

  async _sendWelcome(data) {
    this.logger.log(`[Email] Welcome email → ${data.email}`);
  }
}

module.exports = { EmailProcessor, EMAIL_QUEUE };
