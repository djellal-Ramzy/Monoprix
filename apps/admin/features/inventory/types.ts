/**
 * Inventory feature types — admin view.
 */

export interface InventoryItem {
  id: string;
  productId: string;
  productName: string;
  sku: string | null;
  stock: number;
  lowStockThreshold: number;
  updatedAt: string;
}

export type StockMovementType = 'IN' | 'OUT' | 'ADJUSTMENT';

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  type: StockMovementType;
  reason: string;
  createdAt: string;
}

export interface UpdateStockDto {
  productId: string;
  quantity: number;
  type: StockMovementType;
  reason: string;
}

export interface InventoryFilters {
  search?: string;
  lowStockOnly?: boolean;
  page?: number;
  limit?: number;
}
