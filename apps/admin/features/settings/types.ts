/**
 * Settings feature types — admin view.
 */

export interface StoreSettings {
  storeName: string;
  storeEmail: string;
  storePhone: string;
  storeAddress: string;
  currency: string; // e.g. 'DZD'
  timezone: string; // e.g. 'Africa/Algiers'
  defaultLocale: string; // e.g. 'ar'
}

export type UpdateStoreSettingsDto = Partial<StoreSettings>;

export interface NotificationSettings {
  orderConfirmation: boolean;
  orderStatusUpdate: boolean;
  lowStockAlert: boolean;
  lowStockThreshold: number;
}

export type UpdateNotificationSettingsDto = Partial<NotificationSettings>;
