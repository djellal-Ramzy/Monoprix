import { Controller, Get, Post, Param, Query, Body, UseGuards } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import {
  CurrentUser,
  type AuthenticatedUser,
} from '../../common/decorators/current-user.decorator';

type ReviewsQuery = { page?: string; limit?: string };
type CreateReviewBody = { rating: number; title?: string | null; body?: string | null };

@Controller('reviews')
class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {
    this.reviewsService = reviewsService;
  }

  @Get('product/:productId')
  findByProduct(
    @Param('productId') productId: string,
    @Query() query: ReviewsQuery,
  ) {
    return this.reviewsService.findByProduct(productId, {
      page: Number(query.page) || 1,
      limit: Number(query.limit) || 10,
    });
  }

  @Post('product/:productId')
  @UseGuards(JwtAuthGuard)
  create(
    @Param('productId') productId: string,
    @Body() body: CreateReviewBody,
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.reviewsService.create(user.id, productId, body);
  }
}

export { ReviewsController };
