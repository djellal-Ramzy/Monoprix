import { baseApi } from '@/lib/api/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type { InventoryItem, InventoryFilters, StockMovement, UpdateStockDto } from '../types';

export const inventoryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getInventory: builder.query<ApiResponse<InventoryItem[]>, InventoryFilters>({
      query: (filters) => ({ url: '/admin/inventory', params: filters }),
      providesTags: [{ type: 'Inventory', id: 'LIST' }],
    }),
    getStockMovements: builder.query<ApiResponse<StockMovement[]>, string>({
      query: (productId) => `/admin/inventory/${productId}/movements`,
      providesTags: (_result, _error, productId) => [{ type: 'Inventory', id: productId }],
    }),
    updateStock: builder.mutation<ApiResponse<InventoryItem>, UpdateStockDto>({
      query: (body) => ({ url: '/admin/inventory/adjust', method: 'POST', body }),
      invalidatesTags: [{ type: 'Inventory', id: 'LIST' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetInventoryQuery,
  useGetStockMovementsQuery,
  useUpdateStockMutation,
} = inventoryApi;
