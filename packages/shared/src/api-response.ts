export interface ApiSuccessResponse<TData> {
  success: true;
  data: TData;
  message: string | null;
  meta: Record<string, unknown>;
}

export interface ApiErrorResponse {
  success: false;
  data: null;
  message: string;
  error: {
    code: string;
    details: unknown | null;
  };
  meta: Record<string, never>;
}

export type ApiResponse<TData> = ApiSuccessResponse<TData> | ApiErrorResponse;

export function successResponse<TData>(
  data: TData,
  message: string | null = null,
  meta: Record<string, unknown> = {},
): ApiSuccessResponse<TData> {
  return {
    success: true,
    data,
    message,
    meta,
  };
}

export function errorResponse(
  code: string,
  message: string,
  details: unknown | null = null,
): ApiErrorResponse {
  return {
    success: false,
    data: null,
    message,
    error: {
      code,
      details,
    },
    meta: {},
  };
}
