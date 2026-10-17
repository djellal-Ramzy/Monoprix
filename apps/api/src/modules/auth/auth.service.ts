import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import type { User } from '@prisma/client';

const SALT_ROUNDS = 12;

type TokenMeta = {
  userAgent?: string;
  ipAddress?: string;
};

@Injectable()
class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwtService: JwtService, private readonly configService: ConfigService) {
    this.configService = configService;
  }

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException('EMAIL_ALREADY_REGISTERED');
    }

    const passwordHash = await bcrypt.hash(dto.password, SALT_ROUNDS);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        passwordHash,
        role: 'CUSTOMER',
        customer: {
          create: {
            firstName: dto.firstName,
            lastName: dto.lastName,
          },
        },
      },
    });

    const tokens = await this._generateTokens(user);
    await this._saveRefreshToken(user.id, tokens.refreshToken);
    return tokens;
  }

  async login(dto: LoginDto, meta: TokenMeta = {}) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('INVALID_CREDENTIALS');
    }

    if (user.status === 'SUSPENDED') {
      throw new UnauthorizedException('ACCOUNT_SUSPENDED');
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const tokens = await this._generateTokens(user);
    await this._saveRefreshToken(user.id, tokens.refreshToken, meta);
    return tokens;
  }

  async refresh(userId: string, rawRefreshToken: string) {
    const tokenHash = this._hashToken(rawRefreshToken);
    const storedToken = await this.prisma.refreshToken.findFirst({
      where: {
        userId,
        tokenHash,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
    });

    if (!storedToken) {
      throw new UnauthorizedException('INVALID_REFRESH_TOKEN');
    }

    await this.prisma.refreshToken.update({
      where: { id: storedToken.id },
      data: { revokedAt: new Date() },
    });

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new UnauthorizedException('INVALID_REFRESH_TOKEN');
    }
    const tokens = await this._generateTokens(user);
    await this._saveRefreshToken(user.id, tokens.refreshToken);
    return tokens;
  }

  async logout(userId: string, rawRefreshToken: string) {
    const tokenHash = this._hashToken(rawRefreshToken);
    await this.prisma.refreshToken.updateMany({
      where: { userId, tokenHash },
      data: { revokedAt: new Date() },
    });
  }

  private async _generateTokens(user: Pick<User, 'id' | 'email' | 'role'>) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.get('jwt.accessSecret'),
        expiresIn: this.configService.get('jwt.accessExpiresIn'),
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.get('jwt.refreshSecret'),
        expiresIn: this.configService.get('jwt.refreshExpiresIn'),
      }),
    ]);
    return { accessToken, refreshToken };
  }

  private async _saveRefreshToken(userId: string, rawToken: string, meta: TokenMeta = {}) {
    const tokenHash = this._hashToken(rawToken);
    const refreshExpiresIn = this.configService.get('jwt.refreshExpiresIn');
    const expiresAt = new Date(Date.now() + this._parseDuration(refreshExpiresIn));
    await this.prisma.refreshToken.create({
      data: {
        userId,
        tokenHash,
        expiresAt,
        userAgent: meta.userAgent || null,
        ipAddress: meta.ipAddress || null,
      },
    });
  }

  private _hashToken(token: string) {
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  private _parseDuration(duration: string | undefined): number {
    const units: Record<string, number> = {
      s: 1000,
      m: 60000,
      h: 3600000,
      d: 86400000,
    };
    const match = duration?.match(/^(\d+)([smhd])$/);
    if (!match) return 7 * 86400000;
    return Number(match[1]) * (units[match[2]] || 1000);
  }
}

export { AuthService };
