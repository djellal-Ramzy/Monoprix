/**
 * Brands feature types — admin view.
 */

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  isActive: boolean;
  productCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBrandDto {
  name: string;
  slug: string;
  logo?: string;
  isActive?: boolean;
}

export type UpdateBrandDto = Partial<CreateBrandDto>;
