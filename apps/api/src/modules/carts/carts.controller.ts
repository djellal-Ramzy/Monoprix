import { Controller, Get, Post, Delete, Patch, Body, Param, UseGuards, Headers } from '@nestjs/common';
import { CartsService } from './carts.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import {
  CurrentUser,
  type AuthenticatedUser,
} from '../../common/decorators/current-user.decorator';

type AddCartItemBody = { variantId: string; quantity: number };
type UpdateCartItemBody = { quantity: number };

@Controller('carts')
class CartsController {
  constructor(private readonly cartsService: CartsService) {
    this.cartsService = cartsService;
  }

  @Get('guest')
  getGuestCart(@Headers('x-guest-token') guestToken?: string) {
    return this.cartsService.getOrCreateGuestCart(guestToken || null);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMyCart(@CurrentUser() user: AuthenticatedUser) {
    return this.cartsService.getCustomerCart(user.id);
  }

  @Post(':cartId/items')
  addItem(
    @Param('cartId') cartId: string,
    @Body() body: AddCartItemBody,
  ) {
    return this.cartsService.addItem(cartId, body.variantId, body.quantity);
  }

  @Patch(':cartId/items/:variantId')
  updateItem(
    @Param('cartId') cartId: string,
    @Param('variantId') variantId: string,
    @Body() body: UpdateCartItemBody,
  ) {
    return this.cartsService.updateItemQuantity(cartId, variantId, body.quantity);
  }

  @Delete(':cartId/items/:variantId')
  removeItem(
    @Param('cartId') cartId: string,
    @Param('variantId') variantId: string,
  ) {
    return this.cartsService.removeItem(cartId, variantId);
  }

  @Get(':cartId/calculate')
  calculate(@Param('cartId') cartId: string) {
    return this.cartsService.calculateCart(cartId);
  }
}

export { CartsController };
