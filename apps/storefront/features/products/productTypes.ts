export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription?: string | null;
  description?: string | null;
  price: number;
  compareAtPrice?: number | null;
  currency?: string;
  imageUrl?: string | null;
  brand?: { id: string; name: string } | null;
  category?: { id: string; name: string; slug: string } | null;
  stock: number;
  isFeatured?: boolean;
  unit?: string | null;
}

export interface ProductCollection {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
