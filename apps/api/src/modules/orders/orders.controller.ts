import { Controller, Get, Post, Patch, Param, Body, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import {
  CurrentUser,
  type AuthenticatedUser,
} from '../../common/decorators/current-user.decorator';
import type { OrderStatus } from '@prisma/client';
import type { CreateOrderInput } from './orders.service';

type TransitionStatusBody = { status: OrderStatus; note?: string | null };

@Controller('orders')
class OrdersController {
  constructor(private readonly ordersService: OrdersService) {
    this.ordersService = ordersService;
  }

  @Post()
  createOrder(@Body() body: CreateOrderInput) {
    return this.ordersService.createFromCart(body.cartId, body, body.customerId);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMyOrders(@CurrentUser() user: AuthenticatedUser) {
    return this.ordersService.findCustomerOrders(user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findById(id);
  }

  @Get('number/:orderNumber')
  findByNumber(@Param('orderNumber') orderNumber: string) {
    return this.ordersService.findByOrderNumber(orderNumber);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  transitionStatus(
    @Param('id') id: string,
    @Body() body: TransitionStatusBody,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.ordersService.transitionStatus(id, body.status, user.id, body.note);
  }
}

export { OrdersController };
