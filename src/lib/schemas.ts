import { z } from 'zod'

// ─── Company ──────────────────────────────────────────────────────────────────
export const companySchema = z.object({
  name: z.string().min(2, 'Company name must be at least 2 characters'),
  tax_id: z.string().min(3, 'Tax ID is required'),
  base_currency: z.string().length(3, 'Currency must be a 3-letter code (e.g. USD)'),
  fiscal_year_start: z.string().min(1, 'Fiscal year start date is required'),
  status: z.enum(['active', 'inactive', 'suspended']),
})
export type CompanyFormData = z.infer<typeof companySchema>

// ─── Branch ───────────────────────────────────────────────────────────────────
export const branchSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  name: z.string().min(2, 'Branch name must be at least 2 characters'),
  address: z.string().min(5, 'Full address is required'),
  country_code: z.string().length(3, 'Country code must be 3 letters (e.g. IND)'),
  is_hq: z.boolean(),
  timezone: z.string().min(1, 'Timezone is required'),
})
export type BranchFormData = z.infer<typeof branchSchema>

// ─── Department ───────────────────────────────────────────────────────────────
export const departmentSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  name: z.string().min(2, 'Department name must be at least 2 characters'),
})
export type DepartmentFormData = z.infer<typeof departmentSchema>

// ─── Role ─────────────────────────────────────────────────────────────────────
export const roleSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  name: z.string().min(2, 'Role name must be at least 2 characters'),
  is_system: z.boolean(),
})
export type RoleFormData = z.infer<typeof roleSchema>

// ─── User / Employee ──────────────────────────────────────────────────────────
export const userSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  department_id: z.string().optional(),
  user_type: z.enum([
    'SUPER_ADMIN', 'COMPANY_DIRECTOR', 'SALES_MANAGER', 'SALES_EXECUTIVE',
    'INQUIRY_DESK', 'PRICING_OFFICER', 'BOOKING_EXECUTIVE', 'OPERATIONS_MANAGER',
    'DISPATCHER', 'WAREHOUSE_MANAGER', 'WAREHOUSE_STAFF', 'INVENTORY_CONTROLLER',
    'DOCUMENTATION_EXECUTIVE', 'FINANCE_CONTROLLER', 'ACCOUNTANT', 'ANALYST',
    'DRIVER', 'CUSTOMER_PORTAL', 'VENDOR_PORTAL',
  ]),
  full_name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  status: z.enum(['active', 'inactive', 'suspended']),
  mfa_enabled: z.boolean(),
})
export type UserFormData = z.infer<typeof userSchema>

// ─── Customer ─────────────────────────────────────────────────────────────────
export const customerSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  name: z.string().min(2, 'Customer name is required'),
  customer_type: z.enum(['SHIPPER', 'CONSIGNEE', 'BOTH']),
  tax_id: z.string().optional(),
  credit_limit: z.number().min(0, 'Credit limit must be ≥ 0'),
  credit_currency: z.string().length(3, 'Currency code must be 3 letters'),
  payment_terms_days: z.number().min(0).max(365),
  owner_user_id: z.string().optional(),
  status: z.enum(['active', 'inactive', 'suspended']),
})
export type CustomerFormData = z.infer<typeof customerSchema>

// ─── Lead & Opportunity ───────────────────────────────────────────────────────
export const leadSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  company_name: z.string().min(2, 'Company name is required'),
  contact_name: z.string().optional(),
  email: z.string().email('Valid email required').or(z.literal('')).optional(),
  phone: z.string().optional(),
  source: z.enum(['REFERRAL', 'WEB', 'EVENT', 'COLD_OUTREACH', 'PARTNER']),
  status: z.enum(['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'DISQUALIFIED']),
  score: z.number().min(0).max(100),
  assigned_to: z.string().optional(),
})
export type LeadFormData = z.infer<typeof leadSchema>

export const opportunitySchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  customer_id: z.string().min(1, 'Please select a customer'),
  stage_id: z.string().min(1, 'Please select a stage'),
  title: z.string().min(3, 'Opportunity title is required'),
  expected_value: z.number().min(0),
  currency: z.string().length(3),
  probability: z.number().min(0).max(100),
  expected_close_date: z.string().min(1, 'Expected close date is required'),
  owner_user_id: z.string().min(1, 'Owner is required'),
})
export type OpportunityFormData = z.infer<typeof opportunitySchema>

// ─── Item / SKU ───────────────────────────────────────────────────────────────
export const itemSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  sku: z.string().min(2, 'SKU code is required'),
  name: z.string().min(2, 'Product name is required'),
  category_id: z.string().optional(),
  uom_code: z.string().min(1, 'Unit of measure is required'),
  hs_code: z.string().optional(),
  dg_class: z.string().optional(),
  valuation_method: z.enum(['FIFO', 'AVERAGE', 'STANDARD']),
  standard_cost: z.number().optional(),
  reorder_point: z.number().optional(),
})
export type ItemFormData = z.infer<typeof itemSchema>

// ─── Warehouse ────────────────────────────────────────────────────────────────
export const warehouseSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  name: z.string().min(2, 'Warehouse name is required'),
  address: z.string().min(5, 'Address is required'),
  warehouse_type: z.enum(['BONDED', 'GENERAL', 'COLD']),
  capacity_m3: z.number().min(1, 'Capacity must be greater than 0'),
})
export type WarehouseFormData = z.infer<typeof warehouseSchema>

// ─── Inquiry ──────────────────────────────────────────────────────────────────
export const inquirySchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  doc_no: z.string().min(1, 'Document number is required'),
  source: z.enum(['WEB', 'EMAIL', 'PHONE', 'WHATSAPP', 'WALK_IN']),
  customer_id: z.string().optional(),
  contact_name: z.string().min(1, 'Contact name is required'),
  contact_email: z.string().email('Valid email required'),
  contact_phone: z.string().optional(),
  service_type: z.enum(['FCL', 'LCL', 'AIR_EXPRESS', 'AIR_FREIGHT', 'FTL', 'LTL', 'WAREHOUSING', 'DOOR_TO_DOOR']),
  origin_port_code: z.string().optional(),
  destination_port_code: z.string().optional(),
  origin_text: z.string().optional(),
  destination_text: z.string().optional(),
  incoterm: z.enum(['EXW', 'FOB', 'CIF', 'CFR', 'DAP', 'DDP', 'FCA', 'CPT', 'CIP', 'DPU']).optional(),
  cargo_summary: z.string().min(5, 'Please describe the cargo'),
  status: z.enum(['NEW', 'ASSIGNED', 'IN_PROGRESS', 'QUOTED', 'WON', 'LOST', 'CLOSED']),
  priority: z.enum(['LOW', 'NORMAL', 'HIGH', 'URGENT']),
  received_at: z.string().min(1, 'Received date is required'),
  assigned_to: z.string().optional(),
})
export type InquiryFormData = z.infer<typeof inquirySchema>

// ─── Quotation ────────────────────────────────────────────────────────────────
export const quotationSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  doc_no: z.string().min(1, 'Quote number is required'),
  inquiry_id: z.string().optional(),
  customer_id: z.string().min(1, 'Please select a customer'),
  opportunity_id: z.string().optional(),
  valid_from: z.string().min(1, 'Valid from date is required'),
  valid_to: z.string().min(1, 'Valid to date is required'),
  currency: z.string().length(3, '3-letter currency code required'),
  fx_rate: z.number().positive(),
  subtotal: z.number().min(0),
  tax_total: z.number().min(0),
  total: z.number().min(0),
  margin_percent: z.number().min(0).max(100),
  status: z.enum(['DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'SENT', 'ACCEPTED', 'REJECTED', 'EXPIRED']),
})
export type QuotationFormData = z.infer<typeof quotationSchema>

// ─── Booking ──────────────────────────────────────────────────────────────────
export const bookingSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  doc_no: z.string().min(1, 'Booking number is required'),
  quotation_id: z.string().optional(),
  customer_id: z.string().min(1, 'Please select a customer'),
  shipper_id: z.string().min(1, 'Please select a shipper'),
  consignee_id: z.string().min(1, 'Please select a consignee'),
  service_type: z.enum(['FCL', 'LCL', 'AIR_EXPRESS', 'AIR_FREIGHT', 'FTL', 'LTL', 'WAREHOUSING', 'DOOR_TO_DOOR']),
  incoterm: z.enum(['EXW', 'FOB', 'CIF', 'CFR', 'DAP', 'DDP', 'FCA', 'CPT', 'CIP', 'DPU']),
  etd: z.string().optional(),
  eta: z.string().optional(),
  status: z.enum(['DRAFT', 'CONFIRMED', 'ON_HOLD', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED']),
  booked_by: z.string().min(1, 'Please select booking handler'),
  currency: z.string().length(3),
  total_value: z.number().min(0),
})
export type BookingFormData = z.infer<typeof bookingSchema>

// ─── Shipment & Vehicle ───────────────────────────────────────────────────────
export const shipmentSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  doc_no: z.string().min(1, 'Shipment number is required'),
  booking_id: z.string().min(1, 'Please link to a booking'),
  mode: z.enum(['air', 'sea', 'road', 'rail']),
  master_bl_no: z.string().optional(),
  house_bl_no: z.string().optional(),
  awb_no: z.string().optional(),
  status: z.enum(['CREATED', 'PICKED_UP', 'IN_TRANSIT', 'AT_PORT', 'CUSTOMS', 'OUT_FOR_DELIVERY', 'DELIVERED', 'EXCEPTION']),
  current_location: z.string().optional(),
  eta_revised: z.string().optional(),
})
export type ShipmentFormData = z.infer<typeof shipmentSchema>

export const vehicleSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  registration_no: z.string().min(3, 'Registration number is required'),
  vehicle_type: z.string().min(2, 'Vehicle type is required'),
  capacity_kg: z.number().min(100, 'Capacity must be ≥ 100 kg'),
  ownership: z.enum(['OWNED', 'HIRED']),
  is_active: z.boolean(),
})
export type VehicleFormData = z.infer<typeof vehicleSchema>

// ─── Document & Customs ───────────────────────────────────────────────────────
export const documentSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  document_type_id: z.string().min(1, 'Please select document type'),
  file_name: z.string().min(3, 'File name is required'),
  storage_key: z.string().min(3, 'Storage key/URL is required'),
  mime_type: z.string().min(1),
  size_bytes: z.number().min(1),
  uploaded_by: z.string().min(1, 'Uploader is required'),
  entity_type: z.enum(['BOOKING', 'SHIPMENT', 'INVOICE', 'CUSTOMER', 'VENDOR', 'GOODS_RECEIPT', 'QUOTATION', 'INQUIRY']),
  entity_id: z.string().min(1, 'Please select linked record'),
})
export type DocumentFormData = z.infer<typeof documentSchema>

export const customsSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  shipment_id: z.string().min(1, 'Please select a shipment'),
  declaration_no: z.string().min(3, 'Declaration number is required'),
  country_code: z.string().length(3, '3-letter country code required'),
  status: z.enum(['FILED', 'UNDER_REVIEW', 'CLEARED', 'HELD']),
})
export type CustomsFormData = z.infer<typeof customsSchema>

// ─── Invoice, Payment & Vendor Bill ───────────────────────────────────────────
export const invoiceSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  doc_no: z.string().min(1, 'Invoice number is required'),
  booking_id: z.string().optional(),
  shipment_id: z.string().optional(),
  customer_id: z.string().min(1, 'Please select a customer'),
  invoice_date: z.string().min(1, 'Invoice date is required'),
  due_date: z.string().min(1, 'Due date is required'),
  currency: z.string().length(3, '3-letter currency code required'),
  subtotal: z.number().min(0),
  tax_total: z.number().min(0),
  total: z.number().min(0),
  balance_due: z.number().min(0),
  status: z.enum(['DRAFT', 'ISSUED', 'PARTIALLY_PAID', 'PAID', 'VOID']),
})
export type InvoiceFormData = z.infer<typeof invoiceSchema>

export const paymentSchema = z.object({
  company_id: z.string().min(1),
  branch_id: z.string().min(1),
  doc_no: z.string().min(1),
  customer_id: z.string().min(1, 'Please select a customer'),
  invoice_id: z.string().optional(),
  amount: z.number().positive('Amount must be greater than 0'),
  currency: z.string().length(3),
  method: z.enum(['BANK_TRANSFER', 'CHEQUE', 'CARD', 'CASH']),
  bank_account_id: z.string().optional(),
})
export type PaymentFormData = z.infer<typeof paymentSchema>

export const vendorBillSchema = z.object({
  company_id: z.string().min(1),
  branch_id: z.string().min(1),
  doc_no: z.string().min(1, 'Bill number is required'),
  vendor_id: z.string().min(1, 'Please select a vendor'),
  shipment_id: z.string().optional(),
  bill_date: z.string().min(1),
  due_date: z.string().min(1),
  currency: z.string().length(3),
  total: z.number().positive(),
  balance_due: z.number().min(0),
  status: z.enum(['DRAFT', 'ISSUED', 'PARTIALLY_PAID', 'PAID', 'VOID']),
})
export type VendorBillFormData = z.infer<typeof vendorBillSchema>

// ─── Driver ───────────────────────────────────────────────────────────────────
export const driverSchema = z.object({
  company_id: z.string().min(1, 'Please select a company'),
  branch_id: z.string().min(1, 'Please select a branch'),
  user_id: z.string().min(1, 'Please link to an employee'),
  license_no: z.string().min(4, 'License number is required'),
  license_expiry: z.string().min(1, 'License expiry date is required'),
  current_vehicle_id: z.string().optional(),
})
export type DriverFormData = z.infer<typeof driverSchema>
