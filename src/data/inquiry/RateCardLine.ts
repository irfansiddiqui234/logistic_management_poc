export interface RateCardLine {
  id: string;
  rate_card_id: string;
  charge_code: string;
  min_charge?: number;
  unit_rate: number;
  unit: string;
  slab_json?: Record<string, any>;
}

export const defaultRateCardLines: RateCardLine[] = [
  { id: 'rcl-001', rate_card_id: 'rc-001', charge_code: 'BAS-FRT', unit_rate: 1025.00, unit: '40HC' },
  { id: 'rcl-002', rate_card_id: 'rc-001', charge_code: 'THC-ORG', unit_rate: 180.00, unit: '40HC' }
];
