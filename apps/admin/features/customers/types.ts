/**
 * Customers feature types — admin view.
 */

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string | null;
  phone: string;
  isActive: boolean;
  orderCount: number;
  totalSpent: number; // in DZD
  createdAt: string;
  updatedAt: string;
}

export interface CustomerFilters {
  search?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}
