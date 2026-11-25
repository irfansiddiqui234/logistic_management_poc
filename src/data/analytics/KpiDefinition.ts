export interface KpiDefinition {
  code: string;
  name: string;
  formula: string;
  grain: 'DAY' | 'WEEK' | 'MONTH';
}

export const defaultKpiDefinitions: KpiDefinition[] = [
  { code: 'KPI_ON_TIME_DELIVERY', name: 'On-Time In-Full (OTIF) Delivery %', formula: 'count(actual_end <= planned_end) / count(total_legs) * 100', grain: 'MONTH' },
  { code: 'KPI_AVG_INQ_RESPONSE_HOURS', name: 'Average Inquiry First Response Time (Hrs)', formula: 'avg(first_responded_at - received_at)', grain: 'WEEK' },
  { code: 'KPI_GROSS_MARGIN_PCT', name: 'Gross Commercial Freight Margin %', formula: '(sum(revenue) - sum(carrier_cost)) / sum(revenue) * 100', grain: 'MONTH' }
];
