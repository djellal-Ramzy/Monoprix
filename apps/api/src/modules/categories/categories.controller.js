const { Controller, Get, Param, Query } = require('@nestjs/common');
const { CategoriesService } = require('./categories.service');

@Controller('categories')
class CategoriesController {
  constructor(categoriesService) {
    this.categoriesService = categoriesService;
  }

  @Get()
  findAll(@Query('locale') locale) {
    return this.categoriesService.findAll(locale || 'ar');
  }

  @Get('roots')
  findRoots(@Query('locale') locale) {
    return this.categoriesService.findRoots(locale || 'ar');
  }

  @Get(':slug')
  findOne(@Param('slug') slug, @Query('locale') locale) {
    return this.categoriesService.findBySlug(slug, locale || 'ar');
  }
}

module.exports = { CategoriesController };
