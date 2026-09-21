const { Injectable } = require('@nestjs/common');
const { PassportStrategy } = require('@nestjs/passport');
const { ExtractJwt, Strategy } = require('passport-jwt');
const { ConfigService } = require('@nestjs/config');

@Injectable()
class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(configService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get('jwt.accessSecret'),
    });
    this.configService = configService;
  }

  async validate(payload) {
    return {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  }
}

module.exports = { JwtStrategy };
