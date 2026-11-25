import { AuditFields, VersionField } from '../types';

export interface PickList extends AuditFields, VersionField {
  id: string;
  company_id: string;
  dispatch_order_id: string;
  picker_user_id: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED';
}

export const defaultPickLists: PickList[] = [
  { id: 'pl-001', company_id: 'comp-001', dispatch_order_id: 'do-001', picker_user_id: 'usr-003', status: 'COMPLETED', created_at: '2026-11-24T05:15:00Z', updated_at: '2026-11-24T06:00:00Z', version: 2 }
];
