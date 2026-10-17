import { Controller, Get, Param, Query } from '@nestjs/common';
import type { Locale } from '@monoprix/shared';
import { CategoriesService } from './categories.service';

@Controller('categories')
class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {
    this.categoriesService = categoriesService;
  }

  @Get()
  findAll(@Query('locale') locale?: Locale) {
    return this.categoriesService.findAll(locale || 'ar');
  }

  @Get('roots')
  findRoots(@Query('locale') locale?: Locale) {
    return this.categoriesService.findRoots(locale || 'ar');
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string, @Query('locale') locale?: Locale) {
    return this.categoriesService.findBySlug(slug, locale || 'ar');
  }
}

export { CategoriesController };
