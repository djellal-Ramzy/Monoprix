import { Controller, Get, Param, Query } from '@nestjs/common';
import type { Locale } from '@monoprix/shared';
import { ProductsService } from './products.service';

type ProductQuery = {
  locale?: Locale;
  page?: string;
  limit?: string;
};

@Controller('products')
class ProductsController {
  constructor(private readonly productsService: ProductsService) {
    this.productsService = productsService;
  }

  @Get()
  findAll(@Query() query: ProductQuery) {
    return this.productsService.findAll({
      locale: query.locale || 'ar',
      page: Number(query.page) || 1,
      limit: Math.min(Number(query.limit) || 24, 100),
      status: 'ACTIVE',
    });
  }

  @Get('featured')
  findFeatured(@Query('locale') locale?: Locale) {
    return this.productsService.findFeatured(locale || 'ar');
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string, @Query('locale') locale?: Locale) {
    return this.productsService.findBySlug(slug, locale || 'ar');
  }
}

export { ProductsController };
