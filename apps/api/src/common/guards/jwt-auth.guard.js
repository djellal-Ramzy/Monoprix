const { Injectable, UnauthorizedException } = require('@nestjs/common');

@Injectable()
class JwtAuthGuard {
  canActivate(context) {
    const request = context.switchToHttp().getRequest();
    if (!request.user) {
      throw new UnauthorizedException({
        message: 'Authentication required',
        code: 'UNAUTHORIZED',
      });
    }
    return true;
  }
}

module.exports = { JwtAuthGuard };
