const { Module } = require('@nestjs/common');
const { AddressesService } = require('./addresses.service');
const { AddressesController } = require('./addresses.controller');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  controllers: [AddressesController],
  providers: [AddressesService],
  exports: [AddressesService],
})
class AddressesModule {}

module.exports = { AddressesModule };
