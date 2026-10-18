/**
 * Admin-specific TypeScript types barrel.
 *
 * Centralises types shared across multiple admin features but NOT suitable
 * for @monoprix/shared (which is also consumed by the NestJS API).
 *
 * Feature-specific types (ProductListItem, OrderFilters, etc.) live in
 * their respective feature type files and are NOT re-exported here
 * to avoid barrel file bloat.
 */

/** Generic paginated API response wrapper (for list endpoints). */
export interface PaginatedMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/** Table sort direction. */
export type SortDirection = 'asc' | 'desc';

/** Standard table column definition used across admin data tables. */
export interface TableColumn<TRow> {
  key: keyof TRow | string;
  label: string;
  sortable?: boolean;
  className?: string;
}

/** Standard query params for paginated list endpoints. */
export interface PaginationParams {
  page?: number;
  limit?: number;
}

/** Standard query params for sortable list endpoints. */
export interface SortParams {
  sortBy?: string;
  sortDirection?: SortDirection;
}
