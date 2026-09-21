const { Controller, Get, Param, Query } = require('@nestjs/common');
const { BrandsService } = require('./brands.service');

@Controller('brands')
class BrandsController {
  constructor(brandsService) {
    this.brandsService = brandsService;
  }

  @Get()
  findAll(@Query('locale') locale) {
    return this.brandsService.findAll(locale || 'ar');
  }

  @Get(':slug')
  findOne(@Param('slug') slug, @Query('locale') locale) {
    return this.brandsService.findBySlug(slug, locale || 'ar');
  }
}

module.exports = { BrandsController };
