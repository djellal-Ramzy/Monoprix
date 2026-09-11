const { Controller, Get, Post, Patch, Param, Body, UseGuards } = require('@nestjs/common');
const { OrdersService } = require('./orders.service');
const { JwtAuthGuard } = require('../../common/guards/jwt-auth.guard');
const { CurrentUser } = require('../../common/decorators/current-user.decorator');

@Controller('orders')
class OrdersController {
  constructor(ordersService) {
    this.ordersService = ordersService;
  }

  @Post()
  createOrder(@Body() body) {
    return this.ordersService.createFromCart(body.cartId, body, body.customerId);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMyOrders(@CurrentUser() user) {
    return this.ordersService.findCustomerOrders(user.id);
  }

  @Get(':id')
  findOne(@Param('id') id) {
    return this.ordersService.findById(id);
  }

  @Get('number/:orderNumber')
  findByNumber(@Param('orderNumber') orderNumber) {
    return this.ordersService.findByOrderNumber(orderNumber);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard)
  transitionStatus(
    @Param('id') id,
    @Body() body,
    @CurrentUser() user,
  ) {
    return this.ordersService.transitionStatus(id, body.status, user.id, body.note);
  }
}

module.exports = { OrdersController };
