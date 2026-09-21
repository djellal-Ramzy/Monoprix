const { Controller, Get } = require('@nestjs/common');

@Controller('health')
class HealthController {
  @Get()
  check() {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}

module.exports = { HealthController };
