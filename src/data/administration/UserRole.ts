export interface UserRole {
  id: string;
  user_id: string;
  role_id: string;
  branch_id?: string;
}

export const defaultUserRoles: UserRole[] = [
  { id: 'ur-001', user_id: 'usr-001', role_id: 'role-001', branch_id: 'br-001' },
  { id: 'ur-002', user_id: 'usr-002', role_id: 'role-002', branch_id: 'br-001' },
  { id: 'ur-003', user_id: 'usr-003', role_id: 'role-002', branch_id: 'br-001' },
  { id: 'ur-004', user_id: 'usr-004', role_id: 'role-003', branch_id: 'br-001' }
];
