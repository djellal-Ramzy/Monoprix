import type { OrderStatus } from '@monoprix/shared';

/**
 * Orders feature types — admin view.
 * Reuses OrderStatus from @monoprix/shared so it stays in sync
 * with the state machine and the backend.
 */

export interface DeliveryAddress {
  fullName: string;
  phone: string;
  wilaya: string;
  commune: string;
  address: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string | null;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  reference: string;
  customerId: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: string;
  deliveryAddress: DeliveryAddress;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Lighter shape for the orders list/table view. */
export interface OrderListItem {
  id: string;
  reference: string;
  status: OrderStatus;
  total: number;
  paymentMethod: string;
  itemCount: number;
  createdAt: string;
  customer: { id: string; firstName: string; lastName: string; phone: string };
}

export interface UpdateOrderStatusDto {
  status: OrderStatus;
  notes?: string;
}

export interface OrderFilters {
  status?: OrderStatus;
  search?: string;
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
}
