export const LOCALES = Object.freeze({
  AR: 'ar',
  FR: 'fr',
  EN: 'en',
} as const);

export const DEFAULT_LOCALE = LOCALES.AR;
export const SUPPORTED_LOCALES = Object.freeze([LOCALES.AR, LOCALES.FR, LOCALES.EN] as const);

export const CURRENCY = Object.freeze({
  CODE: 'DZD',
  MINOR_UNITS: 100,
} as const);

export const USER_ROLES = Object.freeze({
  CUSTOMER: 'CUSTOMER',
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  STAFF: 'STAFF',
} as const);

export const ORDER_STATUSES = Object.freeze({
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  PROCESSING: 'PROCESSING',
  READY_TO_SHIP: 'READY_TO_SHIP',
  SHIPPED: 'SHIPPED',
  OUT_FOR_DELIVERY: 'OUT_FOR_DELIVERY',
  DELIVERED: 'DELIVERED',
  CANCELLED: 'CANCELLED',
  FAILED: 'FAILED',
  RETURNED: 'RETURNED',
  REFUSED: 'REFUSED',
} as const);

export const PAYMENT_PROVIDERS = Object.freeze({
  COD: 'COD',
} as const);

export const QUEUE_NAMES = Object.freeze({
  EMAIL: 'email',
  SMS: 'sms',
  DELIVERY_SYNC: 'delivery-sync',
  WEBHOOKS: 'webhooks',
  INVENTORY: 'inventory',
} as const);

export type Locale = (typeof LOCALES)[keyof typeof LOCALES];
export type OrderStatus = (typeof ORDER_STATUSES)[keyof typeof ORDER_STATUSES];
export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];
