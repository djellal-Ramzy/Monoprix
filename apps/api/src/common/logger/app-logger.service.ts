import { Injectable, LoggerService } from '@nestjs/common';
import * as winston from 'winston';

@Injectable()
class AppLogger implements LoggerService {
  private readonly logger: winston.Logger;

  constructor() {
    const isProduction = process.env.NODE_ENV === 'production';
    this.logger = winston.createLogger({
      level: isProduction ? 'info' : 'debug',
      format: isProduction
        ? winston.format.combine(winston.format.timestamp(), winston.format.json())
        : winston.format.combine(
            winston.format.colorize(),
            winston.format.timestamp(),
            winston.format.printf(
              ({ level, message, timestamp, context }) =>
                `${timestamp} [${context || 'App'}] ${level}: ${message}`,
            ),
          ),
      defaultMeta: { service: 'monoprix-api' },
      transports: [new winston.transports.Console()],
    });
  }

  log(message: string, context?: string) {
    this.logger.info(message, { context });
  }

  error(message: string, trace?: string, context?: string) {
    this.logger.error(message, { context, trace: this.sanitize(trace) });
  }

  warn(message: string, context?: string) {
    this.logger.warn(message, { context });
  }

  debug(message: string, context?: string) {
    this.logger.debug(message, { context });
  }

  verbose(message: string, context?: string) {
    this.logger.verbose(message, { context });
  }

  private sanitize(value?: string) {
    if (!value) {
      return value;
    }
    const text = String(value);
    return text.replace(/(password|token|secret|authorization)=[^&\s]+/gi, '$1=[REDACTED]');
  }
}

export { AppLogger };
