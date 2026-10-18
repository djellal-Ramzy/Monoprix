import { baseApi } from '@/lib/api/baseApi';
import type { ApiResponse } from '@monoprix/shared';
import type { StaffMember, CreateStaffDto, UpdateStaffDto } from '../types';

export const staffApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStaff: builder.query<ApiResponse<StaffMember[]>, void>({
      query: () => '/admin/staff',
      providesTags: [{ type: 'Staff', id: 'LIST' }],
    }),
    getStaffById: builder.query<ApiResponse<StaffMember>, string>({
      query: (id) => `/admin/staff/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Staff', id }],
    }),
    createStaffMember: builder.mutation<ApiResponse<StaffMember>, CreateStaffDto>({
      query: (body) => ({ url: '/admin/staff', method: 'POST', body }),
      invalidatesTags: [{ type: 'Staff', id: 'LIST' }],
    }),
    updateStaffMember: builder.mutation<ApiResponse<StaffMember>, { id: string; dto: UpdateStaffDto }>({
      query: ({ id, dto }) => ({ url: `/admin/staff/${id}`, method: 'PATCH', body: dto }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Staff', id }],
    }),
    deleteStaffMember: builder.mutation<ApiResponse<void>, string>({
      query: (id) => ({ url: `/admin/staff/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Staff', id: 'LIST' }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetStaffQuery,
  useGetStaffByIdQuery,
  useCreateStaffMemberMutation,
  useUpdateStaffMemberMutation,
  useDeleteStaffMemberMutation,
} = staffApi;
