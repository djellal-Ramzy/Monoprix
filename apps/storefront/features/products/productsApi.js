import { baseApi } from '../../services/baseApi';

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: ({ page = 1, limit = 24, locale = 'ar' }) => ({
        url: 'products',
        params: { page, limit, locale },
      }),
      providesTags: ['Product'],
    }),
    getFeaturedProducts: builder.query({
      query: (locale = 'ar') => ({
        url: 'products/featured',
        params: { locale },
      }),
      providesTags: ['Product'],
    }),
    getProductBySlug: builder.query({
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
