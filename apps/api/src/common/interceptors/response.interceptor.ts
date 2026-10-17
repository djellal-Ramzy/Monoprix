import {
  Injectable,
  type CallHandler,
  type ExecutionContext,
  type NestInterceptor,
} from '@nestjs/common';
import { successResponse } from '@monoprix/shared';
import { map, type Observable } from 'rxjs';

@Injectable()
class ResponseInterceptor implements NestInterceptor {
  intercept(_context: ExecutionContext, next: CallHandler): Observable<unknown> {
    return next.handle().pipe(
      map((data: unknown) => {
        if (
          typeof data === 'object' &&
          data !== null &&
          'success' in data &&
          data.success === true
        ) {
          return data;
        }
        return successResponse(data);
      }),
    );
  }
}

export { ResponseInterceptor };
