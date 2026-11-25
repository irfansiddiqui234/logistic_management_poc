export interface DashboardWidget {
  id: string;
  dashboard_id: string;
  report_id?: string;
  chart_type: 'TABLE' | 'BAR' | 'LINE' | 'PIE' | 'KPI';
  position_json: Record<string, any>;
}

export const defaultDashboardWidgets: DashboardWidget[] = [
  { id: 'dw-001', dashboard_id: 'dash-001', report_id: 'rep-001', chart_type: 'BAR', position_json: { x: 0, y: 0, w: 6, h: 4 } }
];
