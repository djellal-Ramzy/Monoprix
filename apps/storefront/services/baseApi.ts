import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function getAuthToken(state: unknown): string | null {
  const auth = isRecord(state) ? state.auth : undefined;
  const token = isRecord(auth) ? auth.token : undefined;
  return typeof token === 'string' ? token : null;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = getAuthToken(getState());
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      
      // Pass locale for backend translations
      const locale =
        typeof document === 'undefined'
          ? 'ar'
          : document.documentElement.lang || 'ar';
      headers.set('accept-language', locale);
      
      return headers;
    },
  }),
  tagTypes: ['Product', 'Cart', 'Order', 'User', 'Address'],
  endpoints: () => ({}),
});
