/**
 * Analytics feature types — admin view.
 */

export interface DashboardStats {
  totalRevenue: number; // DZD
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  revenueChange: number; // percentage vs previous period
  ordersChange: number;
  customersChange: number;
}

export interface RevenueDataPoint {
  date: string; // ISO date string (YYYY-MM-DD)
  revenue: number;
  orders: number;
}

export interface TopProduct {
  productId: string;
  productName: string;
  totalSold: number;
  totalRevenue: number;
}

export interface DateRange {
  startDate: string; // ISO date string
  endDate: string;
}

export type AnalyticsPeriod = '7d' | '30d' | '90d' | '12m';
