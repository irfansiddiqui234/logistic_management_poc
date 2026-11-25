export interface BankTransaction {
  id: string;
  company_id: string;
  bank_account_id: string;
  transaction_date: string;
  amount: number;
  description: string;
  matched_entity_type?: 'PAYMENT_RECEIVED' | 'VENDOR_PAYMENT';
  matched_entity_id?: string;
}

export const defaultBankTransactions: BankTransaction[] = [
  { id: 'bt-001', company_id: 'comp-001', bank_account_id: 'bank-001', transaction_date: '2026-11-24', amount: 5000.00, description: 'Wire Transfer IN from Tata Steel Int Ltd', matched_entity_type: 'PAYMENT_RECEIVED', matched_entity_id: 'pay-001' }
];
