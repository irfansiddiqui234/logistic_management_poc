export interface Permission {
  code: string;
  module: string;
  action: 'view' | 'create' | 'edit' | 'delete' | 'approve' | 'configure';
}

export const defaultPermissions: Permission[] = [
  { code: 'INQ_VIEW', module: 'Inquiry', action: 'view' },
  { code: 'INQ_CREATE', module: 'Inquiry', action: 'create' },
  { code: 'QUOT_APPROVE', module: 'Quotation', action: 'approve' },
  { code: 'BK_CONFIRM', module: 'Booking', action: 'edit' },
  { code: 'SHP_DISPATCH', module: 'Shipment', action: 'edit' },
  { code: 'INV_ISSUE', module: 'Billing', action: 'create' },
  { code: 'FIN_POST', module: 'Finance', action: 'approve' },
  { code: 'SYS_CONFIG', module: 'System', action: 'configure' }
];
