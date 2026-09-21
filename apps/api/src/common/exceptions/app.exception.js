const { HttpException, HttpStatus } = require('@nestjs/common');

class AppException extends HttpException {
  constructor(message, status = HttpStatus.BAD_REQUEST, code = 'APP_ERROR', details = null) {
    super({ message, code, details }, status);
    this.code = code;
    this.details = details;
  }
}

module.exports = { AppException };
