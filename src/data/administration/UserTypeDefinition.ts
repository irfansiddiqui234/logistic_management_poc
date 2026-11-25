import { UserType } from '../types';

export interface UserTypeDefinition {
  code: UserType;
  label: string;
  is_external: boolean;
}

export const defaultUserTypeDefinitions: UserTypeDefinition[] = [
  { code: 'SUPER_ADMIN', label: 'Super Administrator', is_external: false },
  { code: 'COMPANY_DIRECTOR', label: 'Company Director', is_external: false },
  { code: 'SALES_MANAGER', label: 'Sales Manager', is_external: false },
  { code: 'SALES_EXECUTIVE', label: 'Sales Executive', is_external: false },
  { code: 'INQUIRY_DESK', label: 'Inquiry Desk Officer', is_external: false },
  { code: 'PRICING_OFFICER', label: 'Pricing Officer', is_external: false },
  { code: 'BOOKING_EXECUTIVE', label: 'Booking Executive', is_external: false },
  { code: 'OPERATIONS_MANAGER', label: 'Operations Manager', is_external: false },
  { code: 'DISPATCHER', label: 'Fleet Dispatcher', is_external: false },
  { code: 'WAREHOUSE_MANAGER', label: 'Warehouse Manager', is_external: false },
  { code: 'WAREHOUSE_STAFF', label: 'Warehouse Staff', is_external: false },
  { code: 'INVENTORY_CONTROLLER', label: 'Inventory Controller', is_external: false },
  { code: 'DOCUMENTATION_EXECUTIVE', label: 'Documentation Executive', is_external: false },
  { code: 'FINANCE_CONTROLLER', label: 'Finance Controller', is_external: false },
  { code: 'ACCOUNTANT', label: 'Senior Accountant', is_external: false },
  { code: 'ANALYST', label: 'BI & Data Analyst', is_external: false },
  { code: 'DRIVER', label: 'Fleet Driver', is_external: false },
  { code: 'CUSTOMER_PORTAL', label: 'Customer Portal User', is_external: true },
  { code: 'VENDOR_PORTAL', label: 'Vendor Portal User', is_external: true }
];
