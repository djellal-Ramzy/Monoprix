const { Module } = require('@nestjs/common');
const { SettingsService } = require('./settings.service');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  providers: [SettingsService],
  exports: [SettingsService],
})
class SettingsModule {}

module.exports = { SettingsModule };
