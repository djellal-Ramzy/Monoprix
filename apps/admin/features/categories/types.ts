/**
 * Categories feature types — admin view.
 */

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parentId: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  /** Populated in nested list views. */
  children?: CategoryListItem[];
}

export interface CategoryListItem {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  isActive: boolean;
  productCount: number;
  parent: { id: string; name: string } | null;
}

export interface CreateCategoryDto {
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  isActive?: boolean;
}

export type UpdateCategoryDto = Partial<CreateCategoryDto>;
