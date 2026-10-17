import type { DeliveryType } from '@prisma/client';

export interface ShipmentData {
  orderNumber: string;
  recipientFirstName: string;
  recipientLastName: string;
  recipientPhone: string;
  address: string;
  wilayaName: string;
  communeName: string;
  productList: string;
  codAmount: number;
  deliveryType?: DeliveryType;
}

export interface ShipmentResult {
  externalId: string;
  trackingNumber: string;
  labelUrl?: string | null;
}

export abstract class DeliveryProviderInterface {
  abstract createShipment(shipmentData: ShipmentData): Promise<ShipmentResult>;
  abstract cancelShipment(externalId: string): Promise<void>;
  abstract trackShipment(
    trackingNumber: string,
  ): Promise<{ status: string; events: unknown[] }>;
  abstract getShipmentStatus(trackingNumber: string): Promise<string>;
  abstract calculateShippingCost(
    wilayaCode: string,
    deliveryType: DeliveryType,
  ): Promise<number>;
}
