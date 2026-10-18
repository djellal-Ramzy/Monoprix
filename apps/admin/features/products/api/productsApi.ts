import { baseApi } from '@/lib/api/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type {
  Product,
  ProductListItem,
  CreateProductDto,
  UpdateProductDto,
  ProductFilters,
} from '../types';

/**
 * Products RTK Query endpoint injection.
 *
 * All endpoints point to /admin/products on the NestJS API.
 * When the backend is available, these hooks will work without any further changes.
 *
 * Usage (in Client Components):
 *   const { data, isLoading } = useGetProductsQuery({ page: 1, limit: 20 });
 *   const [createProduct] = useCreateProductMutation();
 */
export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ApiResponse<ProductListItem[]>, ProductFilters>({
      query: (filters) => ({ url: '/admin/products', params: filters }),
      providesTags: (result) =>
        result?.success
          ? [
              ...result.data.map(({ id }) => ({ type: 'Product' as const, id })),
              { type: 'Product', id: 'LIST' },
            ]
          : [{ type: 'Product', id: 'LIST' }],
    }),

    getProductById: builder.query<ApiResponse<Product>, string>({
      query: (id) => `/admin/products/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Product', id }],
    }),

    createProduct: builder.mutation<ApiResponse<Product>, CreateProductDto>({
      query: (body) => ({ url: '/admin/products', method: 'POST', body }),
      invalidatesTags: [{ type: 'Product', id: 'LIST' }],
    }),

    updateProduct: builder.mutation<
      ApiResponse<Product>,
      { id: string; dto: UpdateProductDto }
    >({
      query: ({ id, dto }) => ({
        url: `/admin/products/${id}`,
        method: 'PATCH',
        body: dto,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Product', id }],
    }),

    deleteProduct: builder.mutation<ApiResponse<void>, string>({
      query: (id) => ({ url: `/admin/products/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Product', id: 'LIST' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;
