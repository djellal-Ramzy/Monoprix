import { baseApi } from '@/lib/api/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type { Category, CategoryListItem, CreateCategoryDto, UpdateCategoryDto } from '../types';

export const categoriesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<ApiResponse<CategoryListItem[]>, void>({
      query: () => '/admin/categories',
      providesTags: [{ type: 'Category', id: 'LIST' }],
    }),
    getCategoryById: builder.query<ApiResponse<Category>, string>({
      query: (id) => `/admin/categories/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Category', id }],
    }),
    createCategory: builder.mutation<ApiResponse<Category>, CreateCategoryDto>({
      query: (body) => ({ url: '/admin/categories', method: 'POST', body }),
      invalidatesTags: [{ type: 'Category', id: 'LIST' }],
    }),
    updateCategory: builder.mutation<ApiResponse<Category>, { id: string; dto: UpdateCategoryDto }>({
      query: ({ id, dto }) => ({ url: `/admin/categories/${id}`, method: 'PATCH', body: dto }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Category', id }],
    }),
    deleteCategory: builder.mutation<ApiResponse<void>, string>({
      query: (id) => ({ url: `/admin/categories/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Category', id: 'LIST' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetCategoriesQuery,
  useGetCategoryByIdQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoriesApi;
