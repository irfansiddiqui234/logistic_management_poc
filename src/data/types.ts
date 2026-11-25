export type ActiveStatus = 'active' | 'inactive' | 'suspended';

export type UserType =
  | 'SUPER_ADMIN'
  | 'COMPANY_DIRECTOR'
  | 'SALES_MANAGER'
  | 'SALES_EXECUTIVE'
  | 'INQUIRY_DESK'
  | 'PRICING_OFFICER'
  | 'BOOKING_EXECUTIVE'
  | 'OPERATIONS_MANAGER'
  | 'DISPATCHER'
  | 'WAREHOUSE_MANAGER'
  | 'WAREHOUSE_STAFF'
  | 'INVENTORY_CONTROLLER'
  | 'DOCUMENTATION_EXECUTIVE'
  | 'FINANCE_CONTROLLER'
  | 'ACCOUNTANT'
  | 'ANALYST'
  | 'DRIVER'
  | 'CUSTOMER_PORTAL'
  | 'VENDOR_PORTAL';

export type TransportMode = 'air' | 'sea' | 'road' | 'rail';

export type ServiceType =
  | 'FCL'
  | 'LCL'
  | 'AIR_EXPRESS'
  | 'AIR_FREIGHT'
  | 'FTL'
  | 'LTL'
  | 'WAREHOUSING'
  | 'DOOR_TO_DOOR';

export type Incoterm =
  | 'EXW'
  | 'FOB'
  | 'CIF'
  | 'CFR'
  | 'DAP'
  | 'DDP'
  | 'FCA'
  | 'CPT'
  | 'CIP'
  | 'DPU';

export type InquiryStatus =
  | 'NEW'
  | 'ASSIGNED'
  | 'IN_PROGRESS'
  | 'QUOTED'
  | 'WON'
  | 'LOST'
  | 'CLOSED';

export type BookingStatus =
  | 'DRAFT'
  | 'CONFIRMED'
  | 'ON_HOLD'
  | 'IN_TRANSIT'
  | 'DELIVERED'
  | 'CANCELLED';

export type ApprovalDecision = 'PENDING' | 'APPROVED' | 'REJECTED';

export type InventoryDocumentStatus =
  | 'DRAFT'
  | 'PENDING_APPROVAL'
  | 'APPROVED'
  | 'REJECTED'
  | 'FINAL';

export type BillingStatus =
  | 'DRAFT'
  | 'ISSUED'
  | 'PARTIALLY_PAID'
  | 'PAID'
  | 'VOID';

export type JobStatus = 'QUEUED' | 'RUNNING' | 'DONE' | 'FAILED';

export type ReportVisibility = 'PRIVATE' | 'BRANCH' | 'COMPANY';

export type ExportFormat = 'PDF' | 'XLSX' | 'CSV';

export interface AuditFields {
  created_at: string;
  created_by?: string;
  updated_at: string;
  updated_by?: string;
}

export interface VersionField {
  version: number;
}

export interface SoftDeleteFields {
  deleted_at?: string | null;
  deleted_by?: string | null;
}
