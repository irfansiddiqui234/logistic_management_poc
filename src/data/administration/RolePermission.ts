export interface RolePermission {
  id: string;
  role_id: string;
  permission_code: string;
  scope: 'all' | 'branch' | 'own' | 'assigned';
}

export const defaultRolePermissions: RolePermission[] = [
  { id: 'rp-001', role_id: 'role-001', permission_code: 'SYS_CONFIG', scope: 'all' },
  { id: 'rp-002', role_id: 'role-001', permission_code: 'FIN_POST', scope: 'all' },
  { id: 'rp-003', role_id: 'role-002', permission_code: 'SHP_DISPATCH', scope: 'branch' },
  { id: 'rp-004', role_id: 'role-002', permission_code: 'INQ_CREATE', scope: 'branch' },
  { id: 'rp-005', role_id: 'role-003', permission_code: 'INV_ISSUE', scope: 'branch' }
];
