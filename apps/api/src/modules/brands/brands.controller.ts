import { Controller, Get, Param, Query } from '@nestjs/common';
import type { Locale } from '@monoprix/shared';
import { BrandsService } from './brands.service';

@Controller('brands')
class BrandsController {
  constructor(private readonly brandsService: BrandsService) {
    this.brandsService = brandsService;
  }

  @Get()
  findAll(@Query('locale') locale?: Locale) {
    return this.brandsService.findAll(locale || 'ar');
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string, @Query('locale') locale?: Locale) {
    return this.brandsService.findBySlug(slug, locale || 'ar');
  }
}

export { BrandsController };
