import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import type { Job } from 'bullmq';

const EMAIL_QUEUE = 'email';

type OrderConfirmationData = { email: string; orderNumber: string };
type PasswordResetData = { email: string };
type WelcomeEmailData = { email: string };
type EmailJobData = OrderConfirmationData | PasswordResetData | WelcomeEmailData;

@Processor(EMAIL_QUEUE)
class EmailProcessor extends WorkerHost {
  private readonly logger: Logger;
  constructor() {
    super();
    this.logger = new Logger(EmailProcessor.name);
  }

  async process(job: Job<EmailJobData, void, string>): Promise<void> {
    this.logger.log(`Processing email job: ${job.name} | id=${job.id}`);

    switch (job.name) {
      case 'order-confirmation':
        if (!('orderNumber' in job.data)) {
          throw new Error('Invalid order-confirmation job payload');
        }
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

  async _sendOrderConfirmation(data: OrderConfirmationData): Promise<void> {
    // TODO: Integrate with SMTP provider (nodemailer / Resend / SendGrid)
    this.logger.log(`[Email] Order confirmation → ${data.email} | order=${data.orderNumber}`);
  }

  async _sendPasswordReset(data: PasswordResetData): Promise<void> {
    this.logger.log(`[Email] Password reset → ${data.email}`);
  }

  async _sendWelcome(data: WelcomeEmailData): Promise<void> {
    this.logger.log(`[Email] Welcome email → ${data.email}`);
  }
}

export { EmailProcessor, EMAIL_QUEUE };
