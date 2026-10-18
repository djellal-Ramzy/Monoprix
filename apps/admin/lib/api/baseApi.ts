import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

/**
 * The RTK Query base API for the admin dashboard.
 *
 * All feature endpoint injections (productsApi, ordersApi, etc.) extend this
 * single createApi instance so that the Redux store only has one `api` reducer
 * and one cache. Feature APIs use `baseApi.injectEndpoints()`.
 *
 * Base URL is driven by NEXT_PUBLIC_API_URL (set in .env.local).
 * Default fallback: http://localhost:4000/api/v1
 *
 * TODO: Add request headers for Authorization (Bearer token) once the
 * NestJS auth endpoints are ready. Use `prepareHeaders` here.
 */

const baseUrl =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api/v1';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl,
    // TODO: Uncomment and implement once the auth backend is ready.
    // prepareHeaders: (headers, { getState }) => {
    //   const token = (getState() as RootState).auth.accessToken;
    //   if (token) {
    //     headers.set('Authorization', `Bearer ${token}`);
    //   }
    //   return headers;
    // },
  }),
  tagTypes: [
    'Product',
    'Category',
    'Brand',
    'Order',
    'Customer',
    'Coupon',
    'Inventory',
    'Delivery',
    'Analytics',
    'Staff',
    'Settings',
  ],
  endpoints: () => ({}),
});
