import { baseApi } from '@/lib/api/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type { DeliveryZone, DeliveryProvider, UpdateDeliveryZoneDto } from '../types';

export const deliveryApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDeliveryZones: builder.query<ApiResponse<DeliveryZone[]>, void>({
      query: () => '/admin/delivery/zones',
      providesTags: [{ type: 'Delivery', id: 'ZONES' }],
    }),
    updateDeliveryZone: builder.mutation<ApiResponse<DeliveryZone>, { id: string; dto: UpdateDeliveryZoneDto }>({
      query: ({ id, dto }) => ({ url: `/admin/delivery/zones/${id}`, method: 'PATCH', body: dto }),
      invalidatesTags: [{ type: 'Delivery', id: 'ZONES' }],
    }),
    getDeliveryProviders: builder.query<ApiResponse<DeliveryProvider[]>, void>({
      query: () => '/admin/delivery/providers',
      providesTags: [{ type: 'Delivery', id: 'PROVIDERS' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetDeliveryZonesQuery,
  useUpdateDeliveryZoneMutation,
  useGetDeliveryProvidersQuery,
} = deliveryApi;
