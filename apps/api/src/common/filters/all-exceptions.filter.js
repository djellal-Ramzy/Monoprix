const { Catch, HttpException, HttpStatus } = require('@nestjs/common');
const { errorResponse } = require('@monoprix/shared');

@Catch()
class AllExceptionsFilter {
  constructor(logger) {
    this.logger = logger;
  }

  catch(exception, host) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    const isHttp = exception instanceof HttpException;
    const status = isHttp ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const exceptionResponse = isHttp ? exception.getResponse() : {};
    const code = exception.code || exceptionResponse.code || 'INTERNAL_ERROR';
    const message =
      typeof exceptionResponse === 'string'
        ? exceptionResponse
        : exceptionResponse.message || exception.message || 'Unexpected error';

    this.logger.error(
      `${request.method} ${request.url} ${status} ${code}`,
      exception.stack,
      'AllExceptionsFilter',
    );

    const safeMessage =
      process.env.NODE_ENV === 'production' && status === 500
        ? 'An unexpected error occurred'
        : Array.isArray(message)
          ? message[0]
          : message;

    response.status(status).json(
      errorResponse(code, safeMessage, process.env.NODE_ENV === 'production' ? null : exceptionResponse.details || null),
    );
  }
}

module.exports = { AllExceptionsFilter };
