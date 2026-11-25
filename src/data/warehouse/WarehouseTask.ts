import { AuditFields, VersionField } from '../types';

export interface WarehouseTask extends AuditFields, VersionField {
  id: string;
  company_id: string;
  warehouse_id: string;
  task_type: 'PUTAWAY' | 'REPLENISH' | 'COUNT' | 'PICK' | 'PACK';
  assignee_id?: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED';
  due_at?: string;
}

export const defaultWarehouseTasks: WarehouseTask[] = [
  { id: 'wt-001', company_id: 'comp-001', warehouse_id: 'wh-001', task_type: 'PICK', assignee_id: 'usr-003', status: 'DONE', due_at: '2026-11-24T06:00:00Z', created_at: '2026-11-24T05:00:00Z', updated_at: '2026-11-24T06:00:00Z', version: 2 }
];
