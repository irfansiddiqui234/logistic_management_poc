export interface SalesStage {
  id: string;
  name: string;
  sort_order: number;
  default_probability: number;
}

export const defaultSalesStages: SalesStage[] = [
  { id: 'stg-001', name: 'Prospecting & Initial Scoping', sort_order: 1, default_probability: 20 },
  { id: 'stg-002', name: 'RFQ & Volume Estimation', sort_order: 2, default_probability: 40 },
  { id: 'stg-003', name: 'Quotation / Commercial Offer', sort_order: 3, default_probability: 60 },
  { id: 'stg-004', name: 'Contract & SLA Negotiation', sort_order: 4, default_probability: 80 },
  { id: 'stg-005', name: 'Closed Won (Onboarded)', sort_order: 5, default_probability: 100 },
  { id: 'stg-006', name: 'Closed Lost', sort_order: 6, default_probability: 0 }
];
