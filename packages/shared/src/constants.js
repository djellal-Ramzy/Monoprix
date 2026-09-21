const LOCALES = Object.freeze({
  AR: 'ar',
  FR: 'fr',
  EN: 'en',
});

const DEFAULT_LOCALE = LOCALES.AR;
const SUPPORTED_LOCALES = Object.freeze([LOCALES.AR, LOCALES.FR, LOCALES.EN]);

const CURRENCY = Object.freeze({
  CODE: 'DZD',
  MINOR_UNITS: 100,
});

const USER_ROLES = Object.freeze({
  CUSTOMER: 'CUSTOMER',
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  STAFF: 'STAFF',
});

const ORDER_STATUSES = Object.freeze({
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
});

const PAYMENT_PROVIDERS = Object.freeze({
  COD: 'COD',
});

const QUEUE_NAMES = Object.freeze({
  EMAIL: 'email',
  SMS: 'sms',
  DELIVERY_SYNC: 'delivery-sync',
  WEBHOOKS: 'webhooks',
  INVENTORY: 'inventory',
});

module.exports = {
  LOCALES,
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  CURRENCY,
  USER_ROLES,
  ORDER_STATUSES,
  PAYMENT_PROVIDERS,
  QUEUE_NAMES,
};
