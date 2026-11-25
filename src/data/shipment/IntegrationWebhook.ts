export interface IntegrationWebhook {
  id: string;
  company_id: string;
  connection_id: string;
  direction: 'INBOUND' | 'OUTBOUND';
  event_type: string;
  payload_json: Record<string, any>;
  status: 'RECEIVED' | 'PROCESSED' | 'FAILED';
  retry_count: number;
  received_at: string;
}

export const defaultIntegrationWebhooks: IntegrationWebhook[] = [
  { id: 'whk-001', company_id: 'comp-001', connection_id: 'conn-001', direction: 'INBOUND', event_type: 'VESSEL_BERTHING', payload_json: { vessel: 'MAERSK IBERIA' }, status: 'PROCESSED', retry_count: 0, received_at: '2026-11-24T05:00:00Z' }
];
