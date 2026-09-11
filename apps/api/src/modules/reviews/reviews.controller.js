const { Controller, Get, Post, Param, Query, Body, UseGuards } = require('@nestjs/common');
const { ReviewsService } = require('./reviews.service');
const { JwtAuthGuard } = require('../../common/guards/jwt-auth.guard');
const { CurrentUser } = require('../../common/decorators/current-user.decorator');

@Controller('reviews')
class ReviewsController {
  constructor(reviewsService) {
    this.reviewsService = reviewsService;
  }

  @Get('product/:productId')
  findByProduct(@Param('productId') productId, @Query() query) {
    return this.reviewsService.findByProduct(productId, {
      page: Number(query.page) || 1,
      limit: Number(query.limit) || 10,
    });
  }

  @Post('product/:productId')
  @UseGuards(JwtAuthGuard)
  create(
    @Param('productId') productId,
    @Body() body,
    @CurrentUser() user,
  ) {
    return this.reviewsService.create(user.id, productId, body);
  }
}

module.exports = { ReviewsController };
