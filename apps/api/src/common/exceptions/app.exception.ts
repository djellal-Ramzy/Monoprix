import { HttpException, HttpStatus } from '@nestjs/common';

class AppException extends HttpException {
  readonly code: string;
  readonly details: unknown;

  constructor(
    message: string,
    status = HttpStatus.BAD_REQUEST,
    code = 'APP_ERROR',
    details: unknown = null,
  ) {
    super({ message, code, details }, status);
    this.code = code;
    this.details = details;
  }
}

export { AppException };
