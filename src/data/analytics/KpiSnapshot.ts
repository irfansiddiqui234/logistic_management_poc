export interface KpiSnapshot {
  id: string;
  company_id: string;
  kpi_code: string;
  branch_id?: string;
  period: string;
  value: number;
  computed_at: string;
}

export const defaultKpiSnapshots: KpiSnapshot[] = [
  { id: 'ks-001', company_id: 'comp-001', kpi_code: 'KPI_ON_TIME_DELIVERY', branch_id: 'br-001', period: '2026-11-01', value: 96.4, computed_at: '2026-11-24T00:00:00Z' },
  { id: 'ks-002', company_id: 'comp-001', kpi_code: 'KPI_AVG_INQ_RESPONSE_HOURS', branch_id: 'br-001', period: '2026-11-20', value: 1.8, computed_at: '2026-11-24T00:00:00Z' },
  { id: 'ks-003', company_id: 'comp-001', kpi_code: 'KPI_GROSS_MARGIN_PCT', branch_id: 'br-001', period: '2026-11-01', value: 18.2, computed_at: '2026-11-24T00:00:00Z' }
];
