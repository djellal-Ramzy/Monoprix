import type { Prisma } from '@prisma/client';

export interface PaymentData {
  orderId: string;
  amount: number;
  currency: string;
  customerEmail?: string;
}

export interface PaymentInitiationResult {
  providerReference: string;
  redirectUrl?: string | null;
  metadata: Prisma.InputJsonObject;
}

export interface PaymentVerificationResult {
  status: 'PAID' | 'FAILED' | 'PENDING';
  metadata: Prisma.InputJsonObject;
}

export abstract class PaymentProviderInterface {
  abstract initiate(paymentData: PaymentData): Promise<PaymentInitiationResult>;
  abstract verify(providerReference: string): Promise<PaymentVerificationResult>;
  abstract refund(
    providerReference: string,
    amount: number,
  ): Promise<{ success: boolean; note?: string }>;
}
