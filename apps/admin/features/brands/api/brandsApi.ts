import { baseApi } from '@/lib/api/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type { Brand, CreateBrandDto, UpdateBrandDto } from '../types';

export const brandsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBrands: builder.query<ApiResponse<Brand[]>, void>({
      query: () => '/admin/brands',
      providesTags: [{ type: 'Brand', id: 'LIST' }],
    }),
    getBrandById: builder.query<ApiResponse<Brand>, string>({
      query: (id) => `/admin/brands/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Brand', id }],
    }),
    createBrand: builder.mutation<ApiResponse<Brand>, CreateBrandDto>({
      query: (body) => ({ url: '/admin/brands', method: 'POST', body }),
      invalidatesTags: [{ type: 'Brand', id: 'LIST' }],
    }),
    updateBrand: builder.mutation<ApiResponse<Brand>, { id: string; dto: UpdateBrandDto }>({
      query: ({ id, dto }) => ({ url: `/admin/brands/${id}`, method: 'PATCH', body: dto }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Brand', id }],
    }),
    deleteBrand: builder.mutation<ApiResponse<void>, string>({
      query: (id) => ({ url: `/admin/brands/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Brand', id: 'LIST' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetBrandsQuery,
  useGetBrandByIdQuery,
  useCreateBrandMutation,
  useUpdateBrandMutation,
  useDeleteBrandMutation,
} = brandsApi;
