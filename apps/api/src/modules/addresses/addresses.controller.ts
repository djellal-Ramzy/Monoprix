import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { AddressesService } from './addresses.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import {
  CurrentUser,
  type AuthenticatedUser,
} from '../../common/decorators/current-user.decorator';
import type { CreateAddressInput, UpdateAddressInput } from './addresses.service';

@Controller('addresses')
@UseGuards(JwtAuthGuard)
class AddressesController {
  constructor(private readonly addressesService: AddressesService) {
    this.addressesService = addressesService;
  }

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.addressesService.findByCustomer(user.id);
  }

  @Post()
  create(@CurrentUser() user: AuthenticatedUser, @Body() body: CreateAddressInput) {
    return this.addressesService.create(user.id, body);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @CurrentUser() user: AuthenticatedUser,
    @Body() body: UpdateAddressInput,
  ) {
    return this.addressesService.update(id, user.id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.addressesService.delete(id, user.id);
  }
}

export { AddressesController };
