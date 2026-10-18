import { baseApi } from '@/lib/api/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type { DashboardStats, RevenueDataPoint, TopProduct, AnalyticsPeriod } from '../types';

export const analyticsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardStats: builder.query<ApiResponse<DashboardStats>, AnalyticsPeriod>({
      query: (period) => ({ url: '/admin/analytics/summary', params: { period } }),
      providesTags: [{ type: 'Analytics', id: 'STATS' }],
    }),
    getRevenueData: builder.query<ApiResponse<RevenueDataPoint[]>, AnalyticsPeriod>({
      query: (period) => ({ url: '/admin/analytics/revenue', params: { period } }),
      providesTags: [{ type: 'Analytics', id: 'REVENUE' }],
    }),
    getTopProducts: builder.query<ApiResponse<TopProduct[]>, AnalyticsPeriod>({
      query: (period) => ({ url: '/admin/analytics/top-products', params: { period } }),
      providesTags: [{ type: 'Analytics', id: 'TOP_PRODUCTS' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetDashboardStatsQuery,
  useGetRevenueDataQuery,
  useGetTopProductsQuery,
} = analyticsApi;
