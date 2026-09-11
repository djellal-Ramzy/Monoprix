const { Injectable } = require('@nestjs/common');
const { successResponse } = require('@monoprix/shared');

@Injectable()
class ResponseInterceptor {
  intercept(_context, next) {
    return next.handle().pipe
      ? require('rxjs').map.call
        ? this._map(next)
        : this._map(next)
      : this._map(next);
  }

  _map(next) {
    const { map } = require('rxjs');
    return next.handle().pipe(
      map((data) => {
        if (data && data.success === true) {
          return data;
        }
        return successResponse(data);
      }),
    );
  }
}

module.exports = { ResponseInterceptor };
