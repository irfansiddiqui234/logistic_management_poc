import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

import { defaultCompanies, type Company } from '@/data/administration/Company'
import { defaultBranches, type Branch } from '@/data/administration/Branch'
import { defaultDepartments, type Department } from '@/data/administration/Department'
import { defaultRoles, type Role } from '@/data/administration/Role'
import { defaultRolePermissions, type RolePermission } from '@/data/administration/RolePermission'
import { defaultUserRoles, type UserRole } from '@/data/administration/UserRole'
import { defaultUsers, type User } from '@/data/administration/User'
import { defaultAuditLogs, type AuditLog } from '@/data/administration/AuditLog'
import { defaultCustomers, type Customer } from '@/data/crm/Customer'
import { defaultLeads, type Lead } from '@/data/crm/Lead'
import { defaultOpportunities, type Opportunity } from '@/data/crm/Opportunity'
import { defaultItems, type Item } from '@/data/inventory/Item'
import { defaultStockBalances, type StockBalance } from '@/data/inventory/StockBalance'
import { defaultStockMovements, type StockMovement } from '@/data/inventory/StockMovement'
import { defaultStockAdjustments, type StockAdjustment } from '@/data/inventory/StockAdjustment'
import { defaultStockTransfers, type StockTransfer } from '@/data/inventory/StockTransfer'
import { defaultWarehouses, type Warehouse } from '@/data/warehouse/Warehouse'
import { defaultWarehouseZones, type WarehouseZone } from '@/data/warehouse/WarehouseZone'
import { defaultWarehouseBins, type WarehouseBin } from '@/data/warehouse/WarehouseBin'
import { defaultInquiries, type Inquiry } from '@/data/inquiry/Inquiry'
import { defaultQuotations, type Quotation } from '@/data/inquiry/Quotation'
import { defaultQuotationLines, type QuotationLine } from '@/data/inquiry/QuotationLine'
import { defaultBookings, type Booking } from '@/data/inquiry/Booking'
import { defaultShipments, type Shipment } from '@/data/shipment/Shipment'
import { defaultVehicles, type Vehicle } from '@/data/shipment/Vehicle'
import { defaultShipmentEvents, type ShipmentEvent } from '@/data/shipment/ShipmentEvent'
import { defaultDeliveryProofs, type DeliveryProof } from '@/data/shipment/DeliveryProof'
import { defaultDrivers, type Driver } from '@/data/shipment/Driver'
import { defaultDocuments, type Document } from '@/data/documentation/Document'
import { defaultDocumentLinks, type DocumentLink } from '@/data/documentation/DocumentLink'
import { defaultCustomsDeclarations, type CustomsDeclaration } from '@/data/documentation/CustomsDeclaration'
import { defaultInvoices, type Invoice } from '@/data/finance/Invoice'
import { defaultPaymentsReceived, type PaymentReceived } from '@/data/finance/PaymentReceived'
import { defaultVendorBills, type VendorBill } from '@/data/finance/VendorBill'
import { defaultCreditNotes, type CreditNote } from '@/data/finance/CreditNote'

function uid(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

function now() {
  return new Date().toISOString()
}

interface AppState {
  companies: Company[]
  branches: Branch[]
  departments: Department[]
  roles: Role[]
  rolePermissions: RolePermission[]
  userRoles: UserRole[]
  users: User[]
  auditLogs: AuditLog[]
  customers: Customer[]
  leads: Lead[]
  opportunities: Opportunity[]
  items: Item[]
  stockBalances: StockBalance[]
  stockMovements: StockMovement[]
  stockAdjustments: StockAdjustment[]
  stockTransfers: StockTransfer[]
  warehouses: Warehouse[]
  warehouseZones: WarehouseZone[]
  warehouseBins: WarehouseBin[]
  inquiries: Inquiry[]
  quotations: Quotation[]
  quotationLines: QuotationLine[]
  bookings: Booking[]
  shipments: Shipment[]
  vehicles: Vehicle[]
  shipmentEvents: ShipmentEvent[]
  deliveryProofs: DeliveryProof[]
  drivers: Driver[]
  documents: Document[]
  documentLinks: DocumentLink[]
  customsDeclarations: CustomsDeclaration[]
  invoices: Invoice[]
  paymentsReceived: PaymentReceived[]
  vendorBills: VendorBill[]
  creditNotes: CreditNote[]

  // Company
  addCompany: (data: Omit<Company, 'id' | 'created_at' | 'updated_at' | 'version'>) => Company
  updateCompany: (id: string, data: Partial<Company>) => void
  deleteCompany: (id: string) => void

  // Branch
  addBranch: (data: Omit<Branch, 'id' | 'created_at' | 'updated_at' | 'version'>) => Branch
  updateBranch: (id: string, data: Partial<Branch>) => void
  deleteBranch: (id: string) => void

  // Department
  addDepartment: (data: Omit<Department, 'id' | 'created_at' | 'updated_at' | 'version'>) => Department
  updateDepartment: (id: string, data: Partial<Department>) => void
  deleteDepartment: (id: string) => void

  // Role & RBAC
  addRole: (data: Omit<Role, 'id' | 'created_at' | 'updated_at' | 'version'>) => Role
  updateRole: (id: string, data: Partial<Role>) => void
  deleteRole: (id: string) => void
  toggleRolePermission: (roleId: string, permissionCode: string, scope?: RolePermission['scope']) => void
  assignUserRole: (userId: string, roleId: string, branchId?: string) => void
  removeUserRole: (id: string) => void

  // User
  addUser: (data: Omit<User, 'id' | 'created_at' | 'updated_at' | 'version'>) => User
  updateUser: (id: string, data: Partial<User>) => void
  deleteUser: (id: string) => void

  // CRM
  addCustomer: (data: Omit<Customer, 'id' | 'created_at' | 'updated_at' | 'version'>) => Customer
  updateCustomer: (id: string, data: Partial<Customer>) => void
  deleteCustomer: (id: string) => void
  addLead: (data: Omit<Lead, 'id' | 'created_at' | 'updated_at' | 'version'>) => Lead
  updateLead: (id: string, data: Partial<Lead>) => void
  deleteLead: (id: string) => void
  convertLeadToCustomer: (leadId: string) => Customer | null
  addOpportunity: (data: Omit<Opportunity, 'id' | 'created_at' | 'updated_at' | 'version'>) => Opportunity
  updateOpportunity: (id: string, data: Partial<Opportunity>) => void
  deleteOpportunity: (id: string) => void

  // Inventory & Warehouse
  addItem: (data: Omit<Item, 'id' | 'created_at' | 'updated_at' | 'version'>) => Item
  updateItem: (id: string, data: Partial<Item>) => void
  deleteItem: (id: string) => void
  addWarehouse: (data: Omit<Warehouse, 'id' | 'created_at' | 'updated_at' | 'version'>) => Warehouse
  updateWarehouse: (id: string, data: Partial<Warehouse>) => void
  deleteWarehouse: (id: string) => void
  addWarehouseZone: (data: Omit<WarehouseZone, 'id'>) => WarehouseZone
  deleteWarehouseZone: (id: string) => void
  addWarehouseBin: (data: Omit<WarehouseBin, 'id'>) => WarehouseBin
  deleteWarehouseBin: (id: string) => void
  adjustStock: (params: { company_id: string; item_id: string; warehouse_id: string; bin_id?: string; delta: number; reason: string }) => void
  transferStock: (params: { company_id: string; item_id: string; from_warehouse_id: string; to_warehouse_id: string; quantity: number }) => void

  // Inquiry, Quotation & Booking
  addInquiry: (data: Omit<Inquiry, 'id' | 'created_at' | 'updated_at' | 'version'>) => Inquiry
  updateInquiry: (id: string, data: Partial<Inquiry>) => void
  deleteInquiry: (id: string) => void
  addQuotation: (data: Omit<Quotation, 'id' | 'created_at' | 'updated_at' | 'version'>, lines?: Omit<QuotationLine, 'id' | 'quotation_id'>[]) => Quotation
  updateQuotation: (id: string, data: Partial<Quotation>) => void
  deleteQuotation: (id: string) => void
  addBooking: (data: Omit<Booking, 'id' | 'created_at' | 'updated_at' | 'version'>) => Booking
  updateBooking: (id: string, data: Partial<Booking>) => void
  deleteBooking: (id: string) => void

  // Shipment, Fleet & Delivery
  addShipment: (data: Omit<Shipment, 'id' | 'created_at' | 'updated_at' | 'version'>) => Shipment
  updateShipment: (id: string, data: Partial<Shipment>) => void
  deleteShipment: (id: string) => void
  addVehicle: (data: Omit<Vehicle, 'id' | 'created_at' | 'updated_at' | 'version'>) => Vehicle
  updateVehicle: (id: string, data: Partial<Vehicle>) => void
  deleteVehicle: (id: string) => void
  addShipmentEvent: (data: Omit<ShipmentEvent, 'id' | 'received_at'>) => ShipmentEvent
  addDeliveryProof: (data: Omit<DeliveryProof, 'id'> & { shipment_id?: string }) => DeliveryProof
  addDriver: (data: Omit<Driver, 'id' | 'created_at' | 'updated_at' | 'version'>) => Driver
  updateDriver: (id: string, data: Partial<Driver>) => void
  deleteDriver: (id: string) => void

  // Documents & Customs
  addDocument: (data: Omit<Document, 'id' | 'created_at' | 'updated_at' | 'version'>, link?: { entity_type: DocumentLink['entity_type']; entity_id: string }) => Document
  deleteDocument: (id: string) => void
  addCustomsDeclaration: (data: Omit<CustomsDeclaration, 'id' | 'created_at' | 'updated_at' | 'version'>) => CustomsDeclaration
  updateCustomsDeclaration: (id: string, data: Partial<CustomsDeclaration>) => void
  deleteCustomsDeclaration: (id: string) => void

  // Finance
  addInvoice: (data: Omit<Invoice, 'id' | 'created_at' | 'updated_at' | 'version'>) => Invoice
  updateInvoice: (id: string, data: Partial<Invoice>) => void
  deleteInvoice: (id: string) => void
  recordPayment: (data: Omit<PaymentReceived, 'id' | 'created_at' | 'updated_at' | 'version'> & { invoice_id?: string }) => PaymentReceived
  addVendorBill: (data: Omit<VendorBill, 'id' | 'created_at' | 'updated_at' | 'version'>) => VendorBill
  updateVendorBill: (id: string, data: Partial<VendorBill>) => void
  deleteVendorBill: (id: string) => void
  addCreditNote: (data: Omit<CreditNote, 'id' | 'created_at' | 'updated_at' | 'version'>) => CreditNote

  // Reset
  resetToDefaults: () => void
}

function appendAudit(
  state: AppState,
  entity: string,
  entity_id: string,
  action: AuditLog['action'],
  company_id = 'comp-001',
  after_json?: Record<string, unknown>,
): AuditLog[] {
  const entry: AuditLog = {
    id: uid('aud'),
    company_id,
    actor_id: 'usr-001',
    entity,
    entity_id,
    action,
    after_json,
    occurred_at: now(),
  }
  return [entry, ...state.auditLogs].slice(0, 100)
}

function makeCrud<T extends { id: string; created_at: string; updated_at: string; version: number }>(
  prefix: string,
  key: keyof AppState & string,
  entityName: string,
  _get: () => AppState,
  set: (fn: (s: AppState) => Partial<AppState>) => void,
) {
  return {
    add: (data: Omit<T, 'id' | 'created_at' | 'updated_at' | 'version'>): T => {
      const item = { ...data, id: uid(prefix), created_at: now(), updated_at: now(), version: 1 } as T
      set((s) => ({
        [key]: [...(s[key] as unknown as T[]), item],
        auditLogs: appendAudit(s, entityName, item.id, 'CREATE', (data as Record<string, string>).company_id || 'comp-001', data as Record<string, unknown>),
      }))
      return item
    },
    update: (id: string, data: Partial<T>) => {
      set((s) => ({
        [key]: (s[key] as unknown as T[]).map((x) =>
          x.id === id ? { ...x, ...data, updated_at: now(), version: x.version + 1 } : x,
        ),
        auditLogs: appendAudit(s, entityName, id, 'UPDATE', 'comp-001', data as Record<string, unknown>),
      }))
    },
    remove: (id: string) => {
      set((s) => ({
        [key]: (s[key] as unknown as T[]).filter((x) => x.id !== id),
        auditLogs: appendAudit(s, entityName, id, 'DELETE', 'comp-001'),
      }))
    },
  }
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      companies: defaultCompanies,
      branches: defaultBranches,
      departments: defaultDepartments,
      roles: defaultRoles,
      rolePermissions: defaultRolePermissions,
      userRoles: defaultUserRoles,
      users: defaultUsers,
      auditLogs: defaultAuditLogs,
      customers: defaultCustomers,
      leads: defaultLeads,
      opportunities: defaultOpportunities,
      items: defaultItems,
      stockBalances: defaultStockBalances,
      stockMovements: defaultStockMovements,
      stockAdjustments: defaultStockAdjustments,
      stockTransfers: defaultStockTransfers,
      warehouses: defaultWarehouses,
      warehouseZones: defaultWarehouseZones,
      warehouseBins: defaultWarehouseBins,
      inquiries: defaultInquiries,
      quotations: defaultQuotations,
      quotationLines: defaultQuotationLines,
      bookings: defaultBookings,
      shipments: defaultShipments,
      vehicles: defaultVehicles,
      shipmentEvents: defaultShipmentEvents,
      deliveryProofs: defaultDeliveryProofs,
      drivers: defaultDrivers,
      documents: defaultDocuments,
      documentLinks: defaultDocumentLinks,
      customsDeclarations: defaultCustomsDeclarations,
      invoices: defaultInvoices,
      paymentsReceived: defaultPaymentsReceived,
      vendorBills: defaultVendorBills,
      creditNotes: defaultCreditNotes,

      // Company
      addCompany: (d) => makeCrud<Company>('comp', 'companies', 'Company', get, set).add(d),
      updateCompany: (id, d) => makeCrud<Company>('comp', 'companies', 'Company', get, set).update(id, d),
      deleteCompany: (id) => makeCrud<Company>('comp', 'companies', 'Company', get, set).remove(id),

      // Branch
      addBranch: (d) => makeCrud<Branch>('br', 'branches', 'Branch', get, set).add(d),
      updateBranch: (id, d) => makeCrud<Branch>('br', 'branches', 'Branch', get, set).update(id, d),
      deleteBranch: (id) => makeCrud<Branch>('br', 'branches', 'Branch', get, set).remove(id),

      // Department
      addDepartment: (d) => makeCrud<Department>('dept', 'departments', 'Department', get, set).add(d),
      updateDepartment: (id, d) => makeCrud<Department>('dept', 'departments', 'Department', get, set).update(id, d),
      deleteDepartment: (id) => makeCrud<Department>('dept', 'departments', 'Department', get, set).remove(id),

      // Role & RBAC
      addRole: (d) => makeCrud<Role>('role', 'roles', 'Role', get, set).add(d),
      updateRole: (id, d) => makeCrud<Role>('role', 'roles', 'Role', get, set).update(id, d),
      deleteRole: (id) => makeCrud<Role>('role', 'roles', 'Role', get, set).remove(id),
      toggleRolePermission: (roleId, permissionCode, scope = 'branch') => {
        set((s) => {
          const exists = s.rolePermissions.find(
            (rp) => rp.role_id === roleId && rp.permission_code === permissionCode,
          )
          const rolePermissions = exists
            ? s.rolePermissions.filter((rp) => rp.id !== exists.id)
            : [...s.rolePermissions, { id: uid('rp'), role_id: roleId, permission_code: permissionCode, scope }]
          return {
            rolePermissions,
            auditLogs: appendAudit(s, 'RolePermission', roleId, exists ? 'DELETE' : 'CREATE', 'comp-001', { permissionCode, scope }),
          }
        })
      },
      assignUserRole: (userId, roleId, branchId) => {
        set((s) => {
          const exists = s.userRoles.some((ur) => ur.user_id === userId && ur.role_id === roleId)
          if (exists) return {}
          const ur: UserRole = { id: uid('ur'), user_id: userId, role_id: roleId, branch_id: branchId }
          return {
            userRoles: [...s.userRoles, ur],
            auditLogs: appendAudit(s, 'UserRole', ur.id, 'CREATE', 'comp-001', { userId, roleId }),
          }
        })
      },
      removeUserRole: (id) => set((s) => ({ userRoles: s.userRoles.filter((ur) => ur.id !== id) })),

      // User
      addUser: (d) => makeCrud<User>('usr', 'users', 'User', get, set).add(d),
      updateUser: (id, d) => makeCrud<User>('usr', 'users', 'User', get, set).update(id, d),
      deleteUser: (id) => makeCrud<User>('usr', 'users', 'User', get, set).remove(id),

      // CRM
      addCustomer: (d) => makeCrud<Customer>('cust', 'customers', 'Customer', get, set).add(d),
      updateCustomer: (id, d) => makeCrud<Customer>('cust', 'customers', 'Customer', get, set).update(id, d),
      deleteCustomer: (id) => makeCrud<Customer>('cust', 'customers', 'Customer', get, set).remove(id),
      addLead: (d) => makeCrud<Lead>('lead', 'leads', 'Lead', get, set).add(d),
      updateLead: (id, d) => makeCrud<Lead>('lead', 'leads', 'Lead', get, set).update(id, d),
      deleteLead: (id) => makeCrud<Lead>('lead', 'leads', 'Lead', get, set).remove(id),
      convertLeadToCustomer: (leadId) => {
        const lead = get().leads.find((l) => l.id === leadId)
        if (!lead) return null
        const cust = get().addCustomer({
          company_id: lead.company_id,
          name: lead.company_name,
          customer_type: 'BOTH',
          credit_limit: 50000,
          credit_currency: 'USD',
          payment_terms_days: 30,
          owner_user_id: lead.assigned_to,
          status: 'active',
          created_by: 'usr-001',
        })
        get().updateLead(leadId, { status: 'CONVERTED', converted_customer_id: cust.id })
        return cust
      },
      addOpportunity: (d) => makeCrud<Opportunity>('opp', 'opportunities', 'Opportunity', get, set).add(d),
      updateOpportunity: (id, d) => makeCrud<Opportunity>('opp', 'opportunities', 'Opportunity', get, set).update(id, d),
      deleteOpportunity: (id) => makeCrud<Opportunity>('opp', 'opportunities', 'Opportunity', get, set).remove(id),

      // Inventory & Warehouse
      addItem: (d) => makeCrud<Item>('itm', 'items', 'Item', get, set).add(d),
      updateItem: (id, d) => makeCrud<Item>('itm', 'items', 'Item', get, set).update(id, d),
      deleteItem: (id) => makeCrud<Item>('itm', 'items', 'Item', get, set).remove(id),
      addWarehouse: (d) => makeCrud<Warehouse>('wh', 'warehouses', 'Warehouse', get, set).add(d),
      updateWarehouse: (id, d) => makeCrud<Warehouse>('wh', 'warehouses', 'Warehouse', get, set).update(id, d),
      deleteWarehouse: (id) => makeCrud<Warehouse>('wh', 'warehouses', 'Warehouse', get, set).remove(id),
      addWarehouseZone: (d) => {
        const z: WarehouseZone = { ...d, id: uid('zone') }
        set((s) => ({ warehouseZones: [...s.warehouseZones, z] }))
        return z
      },
      deleteWarehouseZone: (id) => set((s) => ({ warehouseZones: s.warehouseZones.filter((z) => z.id !== id) })),
      addWarehouseBin: (d) => {
        const b: WarehouseBin = { ...d, id: uid('bin') }
        set((s) => ({ warehouseBins: [...s.warehouseBins, b] }))
        return b
      },
      deleteWarehouseBin: (id) => set((s) => ({ warehouseBins: s.warehouseBins.filter((b) => b.id !== id) })),
      adjustStock: ({ company_id, item_id, warehouse_id, bin_id, delta, reason }) => {
        set((s) => {
          const adjId = uid('sa')
          const adj: StockAdjustment = {
            id: adjId,
            doc_no: `ADJ-${Date.now().toString().slice(-6)}`,
            reason,
            approved_by: 'usr-001',
            status: 'FINAL',
            created_at: now(),
            updated_at: now(),
            version: 1,
          }
          const existing = s.stockBalances.find(
            (sb) => sb.item_id === item_id && sb.warehouse_id === warehouse_id,
          )
          const stockBalances = existing
            ? s.stockBalances.map((sb) =>
                sb.id === existing.id
                  ? {
                      ...sb,
                      quantity_on_hand: Math.max(0, sb.quantity_on_hand + delta),
                      quantity_available: Math.max(0, sb.quantity_available + delta),
                      updated_at: now(),
                      version: sb.version + 1,
                    }
                  : sb,
              )
            : [
                ...s.stockBalances,
                {
                  id: uid('sb'),
                  company_id,
                  item_id,
                  warehouse_id,
                  bin_id,
                  lot_no: `LOT-${Date.now().toString().slice(-4)}`,
                  quantity_on_hand: Math.max(0, delta),
                  quantity_reserved: 0,
                  quantity_available: Math.max(0, delta),
                  created_at: now(),
                  updated_at: now(),
                  version: 1,
                },
              ]
          const mov: StockMovement = {
            id: uid('sm'),
            company_id,
            item_id,
            to_bin_id: bin_id,
            quantity: Math.abs(delta),
            movement_type: 'ADJUSTMENT',
            reference_type: 'StockAdjustment',
            reference_id: adjId,
            moved_at: now(),
            moved_by: 'usr-001',
          }
          return {
            stockAdjustments: [adj, ...s.stockAdjustments],
            stockBalances,
            stockMovements: [mov, ...s.stockMovements],
            auditLogs: appendAudit(s, 'StockAdjustment', adjId, 'CREATE', company_id, { item_id, delta, reason }),
          }
        })
      },
      transferStock: ({ company_id, item_id, from_warehouse_id, to_warehouse_id, quantity }) => {
        set((s) => {
          const trId = uid('st')
          const tr: StockTransfer = {
            id: trId,
            doc_no: `ST-${Date.now().toString().slice(-6)}`,
            from_warehouse_id,
            to_warehouse_id,
            status: 'APPROVED',
            created_at: now(),
            updated_at: now(),
            version: 1,
          }
          let updated = s.stockBalances.map((sb) => {
            if (sb.item_id === item_id && sb.warehouse_id === from_warehouse_id) {
              return {
                ...sb,
                quantity_on_hand: Math.max(0, sb.quantity_on_hand - quantity),
                quantity_available: Math.max(0, sb.quantity_available - quantity),
                updated_at: now(),
                version: sb.version + 1,
              }
            }
            return sb
          })
          const targetExists = updated.find((sb) => sb.item_id === item_id && sb.warehouse_id === to_warehouse_id)
          if (targetExists) {
            updated = updated.map((sb) =>
              sb.id === targetExists.id
                ? {
                    ...sb,
                    quantity_on_hand: sb.quantity_on_hand + quantity,
                    quantity_available: sb.quantity_available + quantity,
                    updated_at: now(),
                    version: sb.version + 1,
                  }
                : sb,
            )
          } else {
            updated = [
              ...updated,
              {
                id: uid('sb'),
                company_id,
                item_id,
                warehouse_id: to_warehouse_id,
                lot_no: `TRF-${Date.now().toString().slice(-4)}`,
                quantity_on_hand: quantity,
                quantity_reserved: 0,
                quantity_available: quantity,
                created_at: now(),
                updated_at: now(),
                version: 1,
              },
            ]
          }
          const mov: StockMovement = {
            id: uid('sm'),
            company_id,
            item_id,
            quantity,
            movement_type: 'TRANSFER',
            reference_type: 'StockTransfer',
            reference_id: trId,
            moved_at: now(),
            moved_by: 'usr-001',
          }
          return {
            stockTransfers: [tr, ...s.stockTransfers],
            stockBalances: updated,
            stockMovements: [mov, ...s.stockMovements],
            auditLogs: appendAudit(s, 'StockTransfer', trId, 'CREATE', company_id, { item_id, from_warehouse_id, to_warehouse_id, quantity }),
          }
        })
      },

      // Inquiry, Quotation & Booking
      addInquiry: (d) => makeCrud<Inquiry>('inq', 'inquiries', 'Inquiry', get, set).add(d),
      updateInquiry: (id, d) => makeCrud<Inquiry>('inq', 'inquiries', 'Inquiry', get, set).update(id, d),
      deleteInquiry: (id) => makeCrud<Inquiry>('inq', 'inquiries', 'Inquiry', get, set).remove(id),
      addQuotation: (d, lines = []) => {
        const q = makeCrud<Quotation>('quot', 'quotations', 'Quotation', get, set).add(d)
        if (lines.length > 0) {
          const newLines: QuotationLine[] = lines.map((l, idx) => ({
            ...l,
            id: uid('ql'),
            quotation_id: q.id,
            line_no: idx + 1,
          }))
          set((s) => ({ quotationLines: [...s.quotationLines, ...newLines] }))
        }
        return q
      },
      updateQuotation: (id, d) => makeCrud<Quotation>('quot', 'quotations', 'Quotation', get, set).update(id, d),
      deleteQuotation: (id) => {
        makeCrud<Quotation>('quot', 'quotations', 'Quotation', get, set).remove(id)
        set((s) => ({ quotationLines: s.quotationLines.filter((l) => l.quotation_id !== id) }))
      },
      addBooking: (d) => makeCrud<Booking>('bk', 'bookings', 'Booking', get, set).add(d),
      updateBooking: (id, d) => makeCrud<Booking>('bk', 'bookings', 'Booking', get, set).update(id, d),
      deleteBooking: (id) => makeCrud<Booking>('bk', 'bookings', 'Booking', get, set).remove(id),

      // Shipment, Fleet & Delivery
      addShipment: (d) => makeCrud<Shipment>('shp', 'shipments', 'Shipment', get, set).add(d),
      updateShipment: (id, d) => makeCrud<Shipment>('shp', 'shipments', 'Shipment', get, set).update(id, d),
      deleteShipment: (id) => makeCrud<Shipment>('shp', 'shipments', 'Shipment', get, set).remove(id),
      addVehicle: (d) => makeCrud<Vehicle>('veh', 'vehicles', 'Vehicle', get, set).add(d),
      updateVehicle: (id, d) => makeCrud<Vehicle>('veh', 'vehicles', 'Vehicle', get, set).update(id, d),
      deleteVehicle: (id) => makeCrud<Vehicle>('veh', 'vehicles', 'Vehicle', get, set).remove(id),
      addShipmentEvent: (d) => {
        const evt: ShipmentEvent = { ...d, id: uid('evt'), received_at: now() }
        set((s) => ({
          shipmentEvents: [evt, ...s.shipmentEvents],
          shipments: s.shipments.map((sh) =>
            sh.id === d.shipment_id && d.location_name ? { ...sh, current_location: d.location_name, updated_at: now() } : sh,
          ),
        }))
        return evt
      },
      addDeliveryProof: ({ shipment_id, ...d }) => {
        const pod: DeliveryProof = { ...d, id: uid('pod') }
        set((s) => ({
          deliveryProofs: [pod, ...s.deliveryProofs],
          shipments: shipment_id
            ? s.shipments.map((sh) => (sh.id === shipment_id ? { ...sh, status: 'DELIVERED', updated_at: now() } : sh))
            : s.shipments,
          auditLogs: appendAudit(s, 'DeliveryProof', pod.id, 'CREATE', 'comp-001', { received_by_name: d.received_by_name }),
        }))
        return pod
      },
      addDriver: (d) => makeCrud<Driver>('drv', 'drivers', 'Driver', get, set).add(d),
      updateDriver: (id, d) => makeCrud<Driver>('drv', 'drivers', 'Driver', get, set).update(id, d),
      deleteDriver: (id) => makeCrud<Driver>('drv', 'drivers', 'Driver', get, set).remove(id),

      // Documents & Customs
      addDocument: (d, link) => {
        const doc = makeCrud<Document>('doc', 'documents', 'Document', get, set).add(d)
        if (link) {
          const dl: DocumentLink = {
            id: uid('dlink'),
            company_id: d.company_id,
            document_id: doc.id,
            entity_type: link.entity_type,
            entity_id: link.entity_id,
          }
          set((s) => ({ documentLinks: [...s.documentLinks, dl] }))
        }
        return doc
      },
      deleteDocument: (id) => {
        makeCrud<Document>('doc', 'documents', 'Document', get, set).remove(id)
        set((s) => ({ documentLinks: s.documentLinks.filter((l) => l.document_id !== id) }))
      },
      addCustomsDeclaration: (d) => makeCrud<CustomsDeclaration>('cd', 'customsDeclarations', 'CustomsDeclaration', get, set).add(d),
      updateCustomsDeclaration: (id, d) => makeCrud<CustomsDeclaration>('cd', 'customsDeclarations', 'CustomsDeclaration', get, set).update(id, d),
      deleteCustomsDeclaration: (id) => makeCrud<CustomsDeclaration>('cd', 'customsDeclarations', 'CustomsDeclaration', get, set).remove(id),

      // Finance
      addInvoice: (d) => makeCrud<Invoice>('inv', 'invoices', 'Invoice', get, set).add(d),
      updateInvoice: (id, d) => makeCrud<Invoice>('inv', 'invoices', 'Invoice', get, set).update(id, d),
      deleteInvoice: (id) => makeCrud<Invoice>('inv', 'invoices', 'Invoice', get, set).remove(id),
      recordPayment: ({ invoice_id, ...d }) => {
        const pay = makeCrud<PaymentReceived>('pay', 'paymentsReceived', 'PaymentReceived', get, set).add(d)
        if (invoice_id) {
          set((s) => ({
            invoices: s.invoices.map((inv) => {
              if (inv.id !== invoice_id) return inv
              const newBal = Math.max(0, inv.balance_due - d.amount)
              return {
                ...inv,
                balance_due: newBal,
                status: newBal === 0 ? 'PAID' : 'PARTIALLY_PAID',
                updated_at: now(),
                version: inv.version + 1,
              }
            }),
          }))
        }
        return pay
      },
      addVendorBill: (d) => makeCrud<VendorBill>('vb', 'vendorBills', 'VendorBill', get, set).add(d),
      updateVendorBill: (id, d) => makeCrud<VendorBill>('vb', 'vendorBills', 'VendorBill', get, set).update(id, d),
      deleteVendorBill: (id) => makeCrud<VendorBill>('vb', 'vendorBills', 'VendorBill', get, set).remove(id),
      addCreditNote: (d) => {
        const cn = makeCrud<CreditNote>('cn', 'creditNotes', 'CreditNote', get, set).add(d)
        set((s) => ({
          invoices: s.invoices.map((inv) => {
            if (inv.id !== d.invoice_id) return inv
            const newBal = Math.max(0, inv.balance_due - d.amount)
            return {
              ...inv,
              balance_due: newBal,
              status: newBal === 0 ? 'PAID' : inv.status,
              updated_at: now(),
              version: inv.version + 1,
            }
          }),
        }))
        return cn
      },

      // Reset
      resetToDefaults: () =>
        set({
          companies: defaultCompanies,
          branches: defaultBranches,
          departments: defaultDepartments,
          roles: defaultRoles,
          rolePermissions: defaultRolePermissions,
          userRoles: defaultUserRoles,
          users: defaultUsers,
          auditLogs: defaultAuditLogs,
          customers: defaultCustomers,
          leads: defaultLeads,
          opportunities: defaultOpportunities,
          items: defaultItems,
          stockBalances: defaultStockBalances,
          stockMovements: defaultStockMovements,
          stockAdjustments: defaultStockAdjustments,
          stockTransfers: defaultStockTransfers,
          warehouses: defaultWarehouses,
          warehouseZones: defaultWarehouseZones,
          warehouseBins: defaultWarehouseBins,
          inquiries: defaultInquiries,
          quotations: defaultQuotations,
          quotationLines: defaultQuotationLines,
          bookings: defaultBookings,
          shipments: defaultShipments,
          vehicles: defaultVehicles,
          shipmentEvents: defaultShipmentEvents,
          deliveryProofs: defaultDeliveryProofs,
          drivers: defaultDrivers,
          documents: defaultDocuments,
          documentLinks: defaultDocumentLinks,
          customsDeclarations: defaultCustomsDeclarations,
          invoices: defaultInvoices,
          paymentsReceived: defaultPaymentsReceived,
          vendorBills: defaultVendorBills,
          creditNotes: defaultCreditNotes,
        }),
    }),
    {
      name: 'crm-logistics-store',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
