import { Injectable, ForbiddenException, type ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { USER_ROLES, type UserRole } from '@monoprix/shared';
import type { AuthenticatedUser } from '../decorators/current-user.decorator';
import type { Request } from 'express';

type AuthenticatedRequest = Request & { user?: AuthenticatedUser };

function isUserRole(role: string): role is UserRole {
  return Object.values(USER_ROLES).some((knownRole) => knownRole === role);
}

@Injectable()
class RolesGuard {
  constructor(private readonly reflector: Reflector) {
    this.reflector = reflector;
  }

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }
    const { user } = context.switchToHttp().getRequest<AuthenticatedRequest>();
    if (!user || !isUserRole(user.role) || !requiredRoles.includes(user.role)) {
      throw new ForbiddenException({
        message: 'Insufficient permissions',
        code: 'FORBIDDEN',
      });
    }
    return true;
  }
}

export { RolesGuard };
