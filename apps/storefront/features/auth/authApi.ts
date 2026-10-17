import { baseApi } from '../../services/baseApi';
import type { ApiResponse } from '@monoprix/shared';

export type AuthUser = {
  id: string;
  email: string;
  role: string;
};

export type LoginCredentials = { email: string; password: string };
export type RegistrationData = LoginCredentials & {
  firstName: string;
  lastName: string;
};
export type AuthResult = {
  accessToken: string;
  refreshToken: string;
};

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<ApiResponse<AuthResult>, LoginCredentials>({
      query: (credentials) => ({
        url: 'auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    register: builder.mutation<ApiResponse<AuthResult>, RegistrationData>({
      query: (userData) => ({
        url: 'auth/register',
        method: 'POST',
        body: userData,
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
