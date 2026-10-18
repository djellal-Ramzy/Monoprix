/**
 * Coupons feature types — admin view.
 */

export type CouponType = 'PERCENTAGE' | 'FIXED';

export interface Coupon {
  id: string;
  code: string;
  type: CouponType;
  value: number; // percentage (0–100) or fixed DZD amount
  minOrderAmount: number | null;
  maxUses: number | null;
  usedCount: number;
  isActive: boolean;
  expiresAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCouponDto {
  code: string;
  type: CouponType;
  value: number;
  minOrderAmount?: number;
  maxUses?: number;
  isActive?: boolean;
  expiresAt?: string;
}

export type UpdateCouponDto = Partial<CreateCouponDto>;
