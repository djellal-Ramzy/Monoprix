import { baseApi } from '@/lib/api/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type { Customer, CustomerFilters } from '../types';

export const customersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCustomers: builder.query<ApiResponse<Customer[]>, CustomerFilters>({
      query: (filters) => ({ url: '/admin/customers', params: filters }),
      providesTags: [{ type: 'Customer', id: 'LIST' }],
    }),
    getCustomerById: builder.query<ApiResponse<Customer>, string>({
      query: (id) => `/admin/customers/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Customer', id }],
    }),
    toggleCustomerStatus: builder.mutation<ApiResponse<Customer>, string>({
      query: (id) => ({ url: `/admin/customers/${id}/toggle-status`, method: 'PATCH' }),
      invalidatesTags: (_result, _error, id) => [{ type: 'Customer', id }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetCustomersQuery,
  useGetCustomerByIdQuery,
  useToggleCustomerStatusMutation,
} = customersApi;
