import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token;
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      
      // Pass locale for backend translations
      const locale = document.documentElement.lang || 'ar';
      headers.set('accept-language', locale);
      
      return headers;
    },
  }),
  tagTypes: ['Product', 'Cart', 'Order', 'User', 'Address'],
  endpoints: () => ({}),
});
