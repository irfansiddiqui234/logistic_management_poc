import { describe, it, expect, beforeEach } from 'vitest'
import { useAppStore } from '@/store'

describe('End-to-End Store Connectivity, Persistence & Business Logic', () => {
  beforeEach(() => {
    localStorage.clear()
    useAppStore.getState().resetToDefaults()
  })

  it('executes full Company -> Branch -> Department -> Role/RBAC -> Employee -> Vehicle -> Driver chain', () => {
    const store = useAppStore.getState()

    const comp = store.addCompany({
      name: 'Horizon Maritime Logistics Ltd.',
      tax_id: 'IN-GST-9988',
      base_currency: 'USD',
      fiscal_year_start: '2026-04-01',
      status: 'active',
    })
    expect(useAppStore.getState().companies.some((c) => c.id === comp.id)).toBe(true)

    const br = store.addBranch({
      company_id: comp.id,
      name: 'Nhava Sheva Hub',
      address: 'JNPT SEZ, Navi Mumbai',
      country_code: 'IND',
      is_hq: true,
      timezone: 'Asia/Kolkata',
    })
    expect(br.company_id).toBe(comp.id)

    const dept = store.addDepartment({
      company_id: comp.id,
      branch_id: br.id,
      name: 'Port Customs & Clearance',
    })
    expect(dept.branch_id).toBe(br.id)

    const role = store.addRole({
      company_id: comp.id,
      name: 'Port Clearance Lead',
      is_system: false,
    })
    store.toggleRolePermission(role.id, 'SHP_DISPATCH', 'branch')
    expect(
      useAppStore.getState().rolePermissions.some((rp) => rp.role_id === role.id && rp.permission_code === 'SHP_DISPATCH'),
    ).toBe(true)

    const emp = store.addUser({
      company_id: comp.id,
      branch_id: br.id,
      department_id: dept.id,
      user_type: 'OPERATIONS_MANAGER',
      full_name: 'Aarav Mehta',
      email: 'aarav@horizon.com',
      status: 'active',
      mfa_enabled: true,
    })
    store.assignUserRole(emp.id, role.id, br.id)
    expect(useAppStore.getState().userRoles.some((ur) => ur.user_id === emp.id && ur.role_id === role.id)).toBe(true)

    const veh = store.addVehicle({
      company_id: comp.id,
      branch_id: br.id,
      registration_no: 'MH-43-TR-9001',
      vehicle_type: '40-Ton Trailer',
      capacity_kg: 40000,
      ownership: 'OWNED',
      is_active: true,
    })

    const drv = store.addDriver({
      company_id: comp.id,
      branch_id: br.id,
      user_id: emp.id,
      license_no: 'DL-MH43-2024',
      license_expiry: '2029-12-31',
      current_vehicle_id: veh.id,
    })
    expect(drv.current_vehicle_id).toBe(veh.id)
  })

  it('executes Lead -> Customer -> Opportunity -> Inquiry -> Quotation -> Booking -> Shipment -> POD -> Document -> Invoice -> Payment', () => {
    const store = useAppStore.getState()

    const lead = store.addLead({
      company_id: 'comp-001',
      branch_id: 'br-001',
      company_name: 'SolarGrid Energy Pvt Ltd',
      contact_name: 'Rohan Kulkarni',
      email: 'rohan@solargrid.in',
      source: 'WEB',
      status: 'QUALIFIED',
      score: 90,
      assigned_to: 'usr-002',
    })

    const cust = store.convertLeadToCustomer(lead.id)
    expect(cust).not.toBeNull()
    expect(useAppStore.getState().leads.find((l) => l.id === lead.id)?.status).toBe('CONVERTED')
    expect(useAppStore.getState().customers.some((c) => c.id === cust!.id)).toBe(true)

    const opp = store.addOpportunity({
      company_id: 'comp-001',
      branch_id: 'br-001',
      customer_id: cust!.id,
      stage_id: 'stg-003',
      title: 'Solar Inverter Ocean Freight',
      expected_value: 120000,
      currency: 'USD',
      probability: 75,
      expected_close_date: '2026-12-31',
      owner_user_id: 'usr-002',
    })

    const inq = store.addInquiry({
      company_id: 'comp-001',
      branch_id: 'br-001',
      doc_no: 'INQ-TEST-001',
      source: 'EMAIL',
      customer_id: cust!.id,
      contact_name: 'Rohan',
      contact_email: 'rohan@solargrid.in',
      service_type: 'FCL',
      origin_port_code: 'INNSA',
      destination_port_code: 'AEJEA',
      cargo_summary: '2 x 40ft Solar Inverters',
      status: 'QUOTED',
      priority: 'HIGH',
      received_at: '2026-11-25',
      assigned_to: 'usr-002',
    })

    const quot = store.addQuotation(
      {
        company_id: 'comp-001',
        branch_id: 'br-001',
        doc_no: 'QT-TEST-001',
        inquiry_id: inq.id,
        customer_id: cust!.id,
        opportunity_id: opp.id,
        valid_from: '2026-11-25',
        valid_to: '2026-12-10',
        currency: 'USD',
        fx_rate: 1,
        subtotal: 4500,
        tax_total: 810,
        total: 5310,
        margin_percent: 18,
        status: 'APPROVED',
      },
      [
        {
          line_no: 1,
          charge_code: 'BAS-FRT',
          description: 'Ocean Freight',
          unit: 'CONTAINER',
          quantity: 2,
          unit_rate: 2250,
          amount: 4500,
        },
      ],
    )
    expect(useAppStore.getState().quotationLines.some((l) => l.quotation_id === quot.id)).toBe(true)

    const bk = store.addBooking({
      company_id: 'comp-001',
      branch_id: 'br-001',
      doc_no: 'BK-TEST-001',
      quotation_id: quot.id,
      customer_id: cust!.id,
      shipper_id: cust!.id,
      consignee_id: 'cust-002',
      service_type: 'FCL',
      incoterm: 'CIF',
      status: 'CONFIRMED',
      booked_by: 'usr-001',
      currency: 'USD',
      total_value: 5310,
    })

    const shp = store.addShipment({
      company_id: 'comp-001',
      branch_id: 'br-001',
      doc_no: 'SHP-TEST-001',
      booking_id: bk.id,
      mode: 'sea',
      master_bl_no: 'MSC998877',
      status: 'IN_TRANSIT',
      current_location: 'Arabian Sea',
    })

    store.addDeliveryProof({
      shipment_id: shp.id,
      shipment_leg_id: 'sleg-test',
      received_by_name: 'Tariq Al-Mansoor',
      received_at: '2026-11-25T12:00:00Z',
    })
    expect(useAppStore.getState().shipments.find((s) => s.id === shp.id)?.status).toBe('DELIVERED')

    const doc = store.addDocument(
      {
        company_id: 'comp-001',
        document_type_id: 'dt-001',
        file_name: 'HBL_TEST.pdf',
        storage_key: 's3://docs/hbl_test.pdf',
        mime_type: 'application/pdf',
        size_bytes: 102400,
        checksum_sha256: 'abc123',
        uploaded_by: 'usr-001',
        uploaded_at: '2026-11-25T12:00:00Z',
      },
      { entity_type: 'SHIPMENT', entity_id: shp.id },
    )
    expect(
      useAppStore.getState().documentLinks.some((dl) => dl.document_id === doc.id && dl.entity_id === shp.id),
    ).toBe(true)

    const inv = store.addInvoice({
      company_id: 'comp-001',
      branch_id: 'br-001',
      doc_no: 'INV-TEST-001',
      booking_id: bk.id,
      shipment_id: shp.id,
      customer_id: cust!.id,
      invoice_date: '2026-11-25',
      due_date: '2026-12-25',
      currency: 'USD',
      subtotal: 4500,
      tax_total: 810,
      total: 5310,
      balance_due: 5310,
      status: 'ISSUED',
    })

    // Partial payment
    store.recordPayment({
      company_id: 'comp-001',
      branch_id: 'br-001',
      doc_no: 'PAY-TEST-001',
      customer_id: cust!.id,
      invoice_id: inv.id,
      amount: 2000,
      currency: 'USD',
      method: 'BANK_TRANSFER',
      received_at: '2026-11-25T13:00:00Z',
    })
    const afterPartial = useAppStore.getState().invoices.find((i) => i.id === inv.id)!
    expect(afterPartial.balance_due).toBe(3310)
    expect(afterPartial.status).toBe('PARTIALLY_PAID')

    // Remaining payment
    store.recordPayment({
      company_id: 'comp-001',
      branch_id: 'br-001',
      doc_no: 'PAY-TEST-002',
      customer_id: cust!.id,
      invoice_id: inv.id,
      amount: 3310,
      currency: 'USD',
      method: 'BANK_TRANSFER',
      received_at: '2026-11-25T14:00:00Z',
    })
    const afterFull = useAppStore.getState().invoices.find((i) => i.id === inv.id)!
    expect(afterFull.balance_due).toBe(0)
    expect(afterFull.status).toBe('PAID')

    // Credit note on a new invoice reduces balance_due
    const inv2 = store.addInvoice({
      company_id: 'comp-001',
      branch_id: 'br-001',
      doc_no: 'INV-TEST-002',
      customer_id: cust!.id,
      invoice_date: '2026-11-25',
      due_date: '2026-12-25',
      currency: 'USD',
      subtotal: 1000,
      tax_total: 0,
      total: 1000,
      balance_due: 1000,
      status: 'ISSUED',
    })
    store.addCreditNote({
      company_id: 'comp-001',
      doc_no: 'CN-TEST-001',
      invoice_id: inv2.id,
      amount: 250,
      reason: 'Rebate',
    })
    expect(useAppStore.getState().invoices.find((i) => i.id === inv2.id)?.balance_due).toBe(750)
  })

  it('handles Warehouse Zones/Bins, Stock Adjustments, Inter-Warehouse Transfers, AuditLogs & localStorage persistence', () => {
    const store = useAppStore.getState()

    const wh2 = store.addWarehouse({
      company_id: 'comp-001',
      branch_id: 'br-002',
      name: 'Test Cold Storage',
      address: 'Dubai South',
      warehouse_type: 'COLD',
      capacity_m3: 10000,
    })

    const zone = store.addWarehouseZone({ warehouse_id: wh2.id, code: 'ZN-COLD-01', temperature_class: 'CHILLED' })
    const bin = store.addWarehouseBin({ zone_id: zone.id, code: 'C-01-01', capacity_m3: 20, is_active: true })
    expect(useAppStore.getState().warehouseBins.some((b) => b.id === bin.id)).toBe(true)

    const beforeOnHand = useAppStore.getState().stockBalances.find((sb) => sb.item_id === 'itm-001' && sb.warehouse_id === 'wh-001')!.quantity_on_hand
    store.adjustStock({ company_id: 'comp-001', item_id: 'itm-001', warehouse_id: 'wh-001', delta: 10, reason: 'Cycle count surplus' })
    const afterAdj = useAppStore.getState().stockBalances.find((sb) => sb.item_id === 'itm-001' && sb.warehouse_id === 'wh-001')!.quantity_on_hand
    expect(afterAdj).toBe(beforeOnHand + 10)

    store.transferStock({ company_id: 'comp-001', item_id: 'itm-001', from_warehouse_id: 'wh-001', to_warehouse_id: wh2.id, quantity: 5 })
    expect(useAppStore.getState().stockBalances.find((sb) => sb.item_id === 'itm-001' && sb.warehouse_id === 'wh-001')!.quantity_on_hand).toBe(afterAdj - 5)
    expect(useAppStore.getState().stockBalances.find((sb) => sb.item_id === 'itm-001' && sb.warehouse_id === wh2.id)!.quantity_on_hand).toBe(5)

    // Audit log automatically recorded
    expect(useAppStore.getState().auditLogs.some((a) => a.entity === 'StockTransfer' && a.action === 'CREATE')).toBe(true)

    // localStorage persisted
    const persistedRaw = localStorage.getItem('crm-logistics-store')
    expect(persistedRaw).not.toBeNull()
    expect(persistedRaw!).toContain('Test Cold Storage')

    // Reset restores defaults
    useAppStore.getState().resetToDefaults()
    expect(useAppStore.getState().warehouses.some((w) => w.name === 'Test Cold Storage')).toBe(false)
  })
})
