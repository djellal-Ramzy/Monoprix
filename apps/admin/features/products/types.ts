/**
 * Products feature types — admin view.
 * These are admin-specific shapes. Do not import Prisma types here.
 */

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number; // in DZD (whole units)
  compareAtPrice: number | null;
  sku: string | null;
  stock: number;
  categoryId: string;
  brandId: string | null;
  images: string[];
  isActive: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

/** Lighter shape used in list/table views. */
export interface ProductListItem {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock: number;
  isActive: boolean;
  images: string[];
  category: { id: string; name: string };
  brand: { id: string; name: string } | null;
}

export interface CreateProductDto {
  name: string;
  slug: string;
  description?: string;
  price: number;
  compareAtPrice?: number;
  sku?: string;
  stock: number;
  categoryId: string;
  brandId?: string;
  images?: string[];
  isActive?: boolean;
  isFeatured?: boolean;
}

export type UpdateProductDto = Partial<CreateProductDto>;

export interface ProductFilters {
  search?: string;
  categoryId?: string;
  brandId?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}
