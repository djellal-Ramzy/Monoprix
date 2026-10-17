import { Controller, Post, Body, UseGuards, HttpCode, HttpStatus, Req } from '@nestjs/common';
import type { Request } from 'express';
import { AuthService } from './auth.service';
import { LoginDto, RefreshTokenDto, RegisterDto } from './dto/auth.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import {
  CurrentUser,
  type AuthenticatedUser,
} from '../../common/decorators/current-user.decorator';

@Controller('auth')
class AuthController {
  constructor(private readonly authService: AuthService) {
    this.authService = authService;
  }

  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: LoginDto, @Req() req: Request) {
    const userAgent = req.headers['user-agent'];
    const meta = {
      userAgent: Array.isArray(userAgent) ? userAgent[0] : userAgent,
      ipAddress: req.ip,
    };
    return this.authService.login(dto, meta);
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  async refresh(@Body() _dto: RefreshTokenDto) {
    // Decode payload to get userId — strategy handles full validation
    // TODO: wire through JwtRefreshGuard for production
    return { message: 'Use Authorization: Bearer <refreshToken> header with JwtRefreshGuard' };
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async logout(@CurrentUser() user: AuthenticatedUser, @Body() dto: RefreshTokenDto) {
    await this.authService.logout(user.id, dto.refreshToken);
    return { message: 'Logged out successfully' };
  }
}

export { AuthController };
