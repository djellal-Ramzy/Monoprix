import { baseApi } from '@/lib/api/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type { Coupon, CreateCouponDto, UpdateCouponDto } from '../types';

export const couponsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCoupons: builder.query<ApiResponse<Coupon[]>, void>({
      query: () => '/admin/coupons',
      providesTags: [{ type: 'Coupon', id: 'LIST' }],
    }),
    getCouponById: builder.query<ApiResponse<Coupon>, string>({
      query: (id) => `/admin/coupons/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Coupon', id }],
    }),
    createCoupon: builder.mutation<ApiResponse<Coupon>, CreateCouponDto>({
      query: (body) => ({ url: '/admin/coupons', method: 'POST', body }),
      invalidatesTags: [{ type: 'Coupon', id: 'LIST' }],
    }),
    updateCoupon: builder.mutation<ApiResponse<Coupon>, { id: string; dto: UpdateCouponDto }>({
      query: ({ id, dto }) => ({ url: `/admin/coupons/${id}`, method: 'PATCH', body: dto }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Coupon', id }],
    }),
    deleteCoupon: builder.mutation<ApiResponse<void>, string>({
      query: (id) => ({ url: `/admin/coupons/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Coupon', id: 'LIST' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetCouponsQuery,
  useGetCouponByIdQuery,
  useCreateCouponMutation,
  useUpdateCouponMutation,
  useDeleteCouponMutation,
} = couponsApi;
