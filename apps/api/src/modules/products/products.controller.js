const { Controller, Get, Param, Query } = require('@nestjs/common');
const { ProductsService } = require('./products.service');

@Controller('products')
class ProductsController {
  constructor(productsService) {
    this.productsService = productsService;
  }

  @Get()
  findAll(@Query() query) {
    return this.productsService.findAll({
      locale: query.locale || 'ar',
      page: Number(query.page) || 1,
      limit: Math.min(Number(query.limit) || 24, 100),
      status: 'ACTIVE',
    });
  }

  @Get('featured')
  findFeatured(@Query('locale') locale) {
    return this.productsService.findFeatured(locale || 'ar');
  }

  @Get(':slug')
  findOne(@Param('slug') slug, @Query('locale') locale) {
    return this.productsService.findBySlug(slug, locale || 'ar');
  }
}

module.exports = { ProductsController };
