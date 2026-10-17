import { Injectable, UnauthorizedException, type ExecutionContext } from '@nestjs/common';
import type { AuthenticatedUser } from '../decorators/current-user.decorator';
import type { Request } from 'express';

type AuthenticatedRequest = Request & { user?: AuthenticatedUser };

@Injectable()
class JwtAuthGuard {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    if (!request.user) {
      throw new UnauthorizedException({
        message: 'Authentication required',
        code: 'UNAUTHORIZED',
      });
    }
    return true;
  }
}

export { JwtAuthGuard };
