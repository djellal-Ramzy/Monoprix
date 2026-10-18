/**
 * Delivery feature types — admin view.
 * Aligned with Algerian wilayas (58 provinces).
 */

export type DeliveryProviderName = 'YALIDINE' | 'ZR_EXPRESS' | 'INTERNAL';

export interface DeliveryZone {
  id: string;
  wilaya: string;
  wilayaCode: number; // 1–58
  homeDeliveryFee: number; // DZD
  deskDeliveryFee: number; // DZD (agency pickup)
  isActive: boolean;
}

export interface DeliveryProvider {
  id: string;
  name: DeliveryProviderName;
  isActive: boolean;
}

export interface UpdateDeliveryZoneDto {
  homeDeliveryFee?: number;
  deskDeliveryFee?: number;
  isActive?: boolean;
}
