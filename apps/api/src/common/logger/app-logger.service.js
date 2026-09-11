const { Injectable, LoggerService } = require('@nestjs/common');
const winston = require('winston');

@Injectable()
class AppLogger {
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

  log(message, context) {
    this.logger.info(message, { context });
  }

  error(message, trace, context) {
    this.logger.error(message, { context, trace: this.sanitize(trace) });
  }

  warn(message, context) {
    this.logger.warn(message, { context });
  }

  debug(message, context) {
    this.logger.debug(message, { context });
  }

  verbose(message, context) {
    this.logger.verbose(message, { context });
  }

  sanitize(value) {
    if (!value) {
      return value;
    }
    const text = String(value);
    return text.replace(/(password|token|secret|authorization)=[^&\s]+/gi, '$1=[REDACTED]');
  }
}

module.exports = { AppLogger };
