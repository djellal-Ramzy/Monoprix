const { Module } = require('@nestjs/common');
const { CustomersService } = require('./customers.service');
const { PrismaModule } = require('../../prisma/prisma.module');

@Module({
  imports: [PrismaModule],
  providers: [CustomersService],
  exports: [CustomersService],
})
class CustomersModule {}

module.exports = { CustomersModule };
