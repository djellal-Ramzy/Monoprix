const { Controller, Get, Post, Delete, Patch, Body, Param, UseGuards, Req, Headers } = require('@nestjs/common');
const { CartsService } = require('./carts.service');
const { JwtAuthGuard } = require('../../common/guards/jwt-auth.guard');
const { CurrentUser } = require('../../common/decorators/current-user.decorator');

@Controller('carts')
class CartsController {
  constructor(cartsService) {
    this.cartsService = cartsService;
  }

  @Get('guest')
  getGuestCart(@Headers('x-guest-token') guestToken) {
    return this.cartsService.getOrCreateGuestCart(guestToken || null);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMyCart(@CurrentUser() user) {
    return this.cartsService.getCustomerCart(user.id);
  }

  @Post(':cartId/items')
  addItem(
    @Param('cartId') cartId,
    @Body() body,
  ) {
    return this.cartsService.addItem(cartId, body.variantId, body.quantity);
  }

  @Patch(':cartId/items/:variantId')
  updateItem(
    @Param('cartId') cartId,
    @Param('variantId') variantId,
    @Body() body,
  ) {
    return this.cartsService.updateItemQuantity(cartId, variantId, body.quantity);
  }

  @Delete(':cartId/items/:variantId')
  removeItem(
    @Param('cartId') cartId,
    @Param('variantId') variantId,
  ) {
    return this.cartsService.removeItem(cartId, variantId);
  }

  @Get(':cartId/calculate')
  calculate(@Param('cartId') cartId) {
    return this.cartsService.calculateCart(cartId);
  }
}

module.exports = { CartsController };
