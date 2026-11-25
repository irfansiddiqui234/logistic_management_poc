export interface PaymentAllocation {
  id: string;
  payment_id: string;
  invoice_id: string;
  amount: number;
}

export const defaultPaymentAllocations: PaymentAllocation[] = [
  { id: 'pa-001', payment_id: 'pay-001', invoice_id: 'inv-001', amount: 5000.00 }
];
