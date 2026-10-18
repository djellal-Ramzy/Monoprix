import { baseApi } from '@/lib/api/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type { Order, OrderListItem, OrderFilters, UpdateOrderStatusDto } from '../types';

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query<ApiResponse<OrderListItem[]>, OrderFilters>({
      query: (filters) => ({ url: '/admin/orders', params: filters }),
      providesTags: (result) =>
        result?.success
          ? [
              ...result.data.map(({ id }) => ({ type: 'Order' as const, id })),
              { type: 'Order', id: 'LIST' },
            ]
          : [{ type: 'Order', id: 'LIST' }],
    }),
    getOrderById: builder.query<ApiResponse<Order>, string>({
      query: (id) => `/admin/orders/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Order', id }],
    }),
    updateOrderStatus: builder.mutation<ApiResponse<Order>, { id: string; dto: UpdateOrderStatusDto }>({
      query: ({ id, dto }) => ({ url: `/admin/orders/${id}/status`, method: 'PATCH', body: dto }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Order', id },
        { type: 'Order', id: 'LIST' },
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useUpdateOrderStatusMutation,
} = ordersApi;
