import { Catch, HttpException, HttpStatus, type ArgumentsHost } from '@nestjs/common';
import { errorResponse } from '@monoprix/shared';
import { AppLogger } from '../logger/app-logger.service';
import type { Request, Response } from 'express';

type ExceptionBody = {
  code?: string;
  message?: string | string[];
  details?: unknown;
};

function isExceptionBody(value: unknown): value is ExceptionBody {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

@Catch()
class AllExceptionsFilter {
  constructor(private readonly logger: AppLogger) {
    this.logger = logger;
  }

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const isHttp = exception instanceof HttpException;
    const status = isHttp ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const exceptionResponse: unknown = isHttp ? exception.getResponse() : {};
    const responseBody = isExceptionBody(exceptionResponse) ? exceptionResponse : {};
    const responseMessage =
      typeof exceptionResponse === 'string' ? exceptionResponse : undefined;
    const error = exception instanceof Error ? exception : undefined;
    const exceptionCode =
      exception instanceof Error &&
      'code' in exception &&
      typeof exception.code === 'string'
        ? exception.code
        : undefined;
    const code = exceptionCode || responseBody.code || 'INTERNAL_ERROR';
    const message =
      responseMessage || responseBody.message || error?.message || 'Unexpected error';

    this.logger.error(
      `${request.method} ${request.url} ${status} ${code}`,
      error?.stack,
      'AllExceptionsFilter',
    );

    const safeMessage =
      process.env.NODE_ENV === 'production' && status === 500
        ? 'An unexpected error occurred'
        : Array.isArray(message)
          ? message[0]
          : message;

    response.status(status).json(
      errorResponse(code, safeMessage, process.env.NODE_ENV === 'production' ? null : responseBody.details || null),
    );
  }
}

export { AllExceptionsFilter };
