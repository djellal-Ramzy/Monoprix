import { baseApi } from '../../services/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type { Product, ProductCollection } from './productTypes';

export type ProductQuery = {
  page?: number;
  limit?: number;
  locale?: 'ar' | 'fr' | 'en';
};

export type ProductSlugQuery = { slug: string; locale?: ProductQuery['locale'] };

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ApiResponse<ProductCollection>, ProductQuery>({
      query: ({ page = 1, limit = 24, locale = 'ar' }) => ({
        url: 'products',
        params: { page, limit, locale },
      }),
      providesTags: ['Product'],
    }),
    getFeaturedProducts: builder.query<
      ApiResponse<Product[] | ProductCollection>,
      ProductQuery['locale'] | void
    >({
      query: (locale = 'ar') => ({
        url: 'products/featured',
        params: { locale },
      }),
      providesTags: ['Product'],
    }),
    getProductBySlug: builder.query<ApiResponse<Product>, ProductSlugQuery>({
      query: ({ slug, locale = 'ar' }) => ({
        url: `products/${slug}`,
        params: { locale },
      }),
      providesTags: (result, error, arg) => [{ type: 'Product', id: arg.slug }],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetFeaturedProductsQuery,
  useGetProductBySlugQuery,
} = productsApi;
