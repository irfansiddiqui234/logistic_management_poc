import { describe, it, expect } from 'vitest'
import {
  companySchema,
  branchSchema,
  departmentSchema,
  roleSchema,
  userSchema,
  customerSchema,
  leadSchema,
  opportunitySchema,
  itemSchema,
  warehouseSchema,
  inquirySchema,
  quotationSchema,
  bookingSchema,
  shipmentSchema,
  vehicleSchema,
  documentSchema,
  customsSchema,
  invoiceSchema,
  paymentSchema,
  vendorBillSchema,
  driverSchema,
} from '@/lib/schemas'

describe('Zod Form Validation Schemas', () => {
  it('validates companySchema correctly and rejects invalid currency/name', () => {
    expect(
      companySchema.safeParse({
        name: 'Horizon Logistics',
        tax_id: 'US-12345',
        base_currency: 'USD',
        fiscal_year_start: '2026-01-01',
        status: 'active',
      }).success,
    ).toBe(true)

    expect(
      companySchema.safeParse({
        name: 'A',
        tax_id: '12',
        base_currency: 'US',
        fiscal_year_start: '',
        status: 'active',
      }).success,
    ).toBe(false)
  })

  it('validates branchSchema and rejects invalid 3-letter country code', () => {
    expect(
      branchSchema.safeParse({
        company_id: 'comp-001',
        name: 'Mumbai HQ',
        address: '123 Port Road, Mumbai',
        country_code: 'IND',
        is_hq: true,
        timezone: 'Asia/Kolkata',
      }).success,
    ).toBe(true)

    expect(
      branchSchema.safeParse({
        company_id: '',
        name: 'HQ',
        address: '123',
        country_code: 'IN',
        is_hq: false,
        timezone: '',
      }).success,
    ).toBe(false)
  })

  it('validates departmentSchema and roleSchema', () => {
    expect(departmentSchema.safeParse({ company_id: 'comp-001', branch_id: 'br-001', name: 'Customs' }).success).toBe(true)
    expect(departmentSchema.safeParse({ company_id: 'comp-001', branch_id: '', name: 'A' }).success).toBe(false)
    expect(roleSchema.safeParse({ company_id: 'comp-001', name: 'Auditor', is_system: false }).success).toBe(true)
    expect(roleSchema.safeParse({ company_id: '', name: 'A', is_system: false }).success).toBe(false)
  })

  it('validates userSchema email and required links', () => {
    expect(
      userSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        user_type: 'OPERATIONS_MANAGER',
        full_name: 'Aarav Mehta',
        email: 'aarav@horizon.com',
        status: 'active',
        mfa_enabled: true,
      }).success,
    ).toBe(true)

    expect(
      userSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        user_type: 'OPERATIONS_MANAGER',
        full_name: 'Aarav',
        email: 'not-an-email',
        status: 'active',
        mfa_enabled: false,
      }).success,
    ).toBe(false)
  })

  it('validates customerSchema, leadSchema, and opportunitySchema', () => {
    expect(
      customerSchema.safeParse({
        company_id: 'comp-001',
        name: 'SolarGrid Pvt Ltd',
        customer_type: 'SHIPPER',
        credit_limit: 50000,
        credit_currency: 'USD',
        payment_terms_days: 30,
        status: 'active',
      }).success,
    ).toBe(true)

    expect(
      customerSchema.safeParse({
        company_id: 'comp-001',
        name: 'SolarGrid',
        customer_type: 'SHIPPER',
        credit_limit: -100,
        credit_currency: 'US',
        payment_terms_days: 400,
        status: 'active',
      }).success,
    ).toBe(false)

    expect(
      leadSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        company_name: 'New Prospect',
        source: 'WEB',
        status: 'NEW',
        score: 80,
      }).success,
    ).toBe(true)

    expect(
      opportunitySchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        customer_id: 'cust-001',
        stage_id: 'stg-001',
        title: 'Q1 Freight Contract',
        expected_value: 100000,
        currency: 'USD',
        probability: 75,
        expected_close_date: '2026-12-31',
        owner_user_id: 'usr-001',
      }).success,
    ).toBe(true)
  })

  it('validates itemSchema and warehouseSchema', () => {
    expect(
      itemSchema.safeParse({
        company_id: 'comp-001',
        sku: 'SKU-001',
        name: 'Solar Inverter',
        uom_code: 'PAL',
        valuation_method: 'FIFO',
      }).success,
    ).toBe(true)

    expect(
      warehouseSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        name: 'JNPT CFS',
        address: 'Sector 4, Dronagiri',
        warehouse_type: 'BONDED',
        capacity_m3: 0,
      }).success,
    ).toBe(false)
  })

  it('validates inquirySchema, quotationSchema, bookingSchema, shipmentSchema, vehicleSchema, driverSchema', () => {
    expect(
      inquirySchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        doc_no: 'INQ-001',
        source: 'EMAIL',
        contact_name: 'Rohan',
        contact_email: 'rohan@test.com',
        service_type: 'FCL',
        cargo_summary: '2 x 40ft containers of solar equipment',
        status: 'NEW',
        priority: 'HIGH',
        received_at: '2026-11-25',
      }).success,
    ).toBe(true)

    expect(
      quotationSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        doc_no: 'QT-001',
        customer_id: 'cust-001',
        valid_from: '2026-11-25',
        valid_to: '2026-12-10',
        currency: 'USD',
        fx_rate: 1,
        subtotal: 1000,
        tax_total: 180,
        total: 1180,
        margin_percent: 20,
        status: 'DRAFT',
      }).success,
    ).toBe(true)

    expect(
      bookingSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        doc_no: 'BK-001',
        customer_id: 'cust-001',
        shipper_id: 'cust-001',
        consignee_id: 'cust-002',
        service_type: 'FCL',
        incoterm: 'CIF',
        status: 'CONFIRMED',
        booked_by: 'usr-001',
        currency: 'USD',
        total_value: 1180,
      }).success,
    ).toBe(true)

    expect(
      shipmentSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        doc_no: 'SHP-001',
        booking_id: 'bk-001',
        mode: 'sea',
        status: 'CREATED',
      }).success,
    ).toBe(true)

    expect(
      vehicleSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        registration_no: 'MH-04-8890',
        vehicle_type: 'Trailer',
        capacity_kg: 40000,
        ownership: 'OWNED',
        is_active: true,
      }).success,
    ).toBe(true)

    expect(
      driverSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        user_id: 'usr-001',
        license_no: 'DL-998811',
        license_expiry: '2029-01-01',
      }).success,
    ).toBe(true)
  })

  it('validates documentSchema, customsSchema, invoiceSchema, paymentSchema, vendorBillSchema', () => {
    expect(
      documentSchema.safeParse({
        company_id: 'comp-001',
        document_type_id: 'dt-001',
        file_name: 'HBL.pdf',
        storage_key: 's3://docs/hbl.pdf',
        mime_type: 'application/pdf',
        size_bytes: 1024,
        uploaded_by: 'usr-001',
        entity_type: 'SHIPMENT',
        entity_id: 'shp-001',
      }).success,
    ).toBe(true)

    expect(
      customsSchema.safeParse({
        company_id: 'comp-001',
        shipment_id: 'shp-001',
        declaration_no: 'IN-SB-001',
        country_code: 'IND',
        status: 'FILED',
      }).success,
    ).toBe(true)

    expect(
      invoiceSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        doc_no: 'INV-001',
        customer_id: 'cust-001',
        invoice_date: '2026-11-25',
        due_date: '2026-12-25',
        currency: 'USD',
        subtotal: 1000,
        tax_total: 180,
        total: 1180,
        balance_due: 1180,
        status: 'ISSUED',
      }).success,
    ).toBe(true)

    expect(
      paymentSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        doc_no: 'PAY-001',
        customer_id: 'cust-001',
        amount: 0,
        currency: 'USD',
        method: 'BANK_TRANSFER',
      }).success,
    ).toBe(false)

    expect(
      vendorBillSchema.safeParse({
        company_id: 'comp-001',
        branch_id: 'br-001',
        doc_no: 'VB-001',
        vendor_id: 'vend-001',
        bill_date: '2026-11-25',
        due_date: '2026-12-10',
        currency: 'USD',
        total: 500,
        balance_due: 500,
        status: 'ISSUED',
      }).success,
    ).toBe(true)
  })
})
