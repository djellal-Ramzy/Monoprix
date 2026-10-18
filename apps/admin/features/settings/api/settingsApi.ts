import { baseApi } from '@/lib/api/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type {
  StoreSettings,
  UpdateStoreSettingsDto,
  NotificationSettings,
  UpdateNotificationSettingsDto,
} from '../types';

export const settingsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStoreSettings: builder.query<ApiResponse<StoreSettings>, void>({
      query: () => '/admin/settings/store',
      providesTags: [{ type: 'Settings', id: 'STORE' }],
    }),
    updateStoreSettings: builder.mutation<ApiResponse<StoreSettings>, UpdateStoreSettingsDto>({
      query: (body) => ({ url: '/admin/settings/store', method: 'PATCH', body }),
      invalidatesTags: [{ type: 'Settings', id: 'STORE' }],
    }),
    getNotificationSettings: builder.query<ApiResponse<NotificationSettings>, void>({
      query: () => '/admin/settings/notifications',
      providesTags: [{ type: 'Settings', id: 'NOTIFICATIONS' }],
    }),
    updateNotificationSettings: builder.mutation<ApiResponse<NotificationSettings>, UpdateNotificationSettingsDto>({
      query: (body) => ({ url: '/admin/settings/notifications', method: 'PATCH', body }),
      invalidatesTags: [{ type: 'Settings', id: 'NOTIFICATIONS' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetStoreSettingsQuery,
  useUpdateStoreSettingsMutation,
  useGetNotificationSettingsQuery,
  useUpdateNotificationSettingsMutation,
} = settingsApi;
