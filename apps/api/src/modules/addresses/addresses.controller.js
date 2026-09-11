const { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } = require('@nestjs/common');
const { AddressesService } = require('./addresses.service');
const { JwtAuthGuard } = require('../../common/guards/jwt-auth.guard');
const { CurrentUser } = require('../../common/decorators/current-user.decorator');

@Controller('addresses')
@UseGuards(JwtAuthGuard)
class AddressesController {
  constructor(addressesService) {
    this.addressesService = addressesService;
  }

  @Get()
  findAll(@CurrentUser() user) {
    return this.addressesService.findByCustomer(user.id);
  }

  @Post()
  create(@CurrentUser() user, @Body() body) {
    return this.addressesService.create(user.id, body);
  }

  @Put(':id')
  update(@Param('id') id, @CurrentUser() user, @Body() body) {
    return this.addressesService.update(id, user.id, body);
  }

  @Delete(':id')
  remove(@Param('id') id, @CurrentUser() user) {
    return this.addressesService.delete(id, user.id);
  }
}

module.exports = { AddressesController };
