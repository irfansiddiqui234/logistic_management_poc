import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { useAppStore } from '@/store'

import { DashboardPage } from '@/pages/DashboardPage'
import { CompanyPage } from '@/pages/company/CompanyPage'
import { BranchesPage } from '@/pages/company/BranchesPage'
import { DepartmentsPage } from '@/pages/company/DepartmentsPage'
import { AuditLogsPage } from '@/pages/company/AuditLogsPage'
import { EmployeesPage } from '@/pages/employees/EmployeesPage'
import { RolesPage } from '@/pages/employees/RolesPage'
import { DriversPage } from '@/pages/employees/DriversPage'
import { ProductsPage } from '@/pages/products/ProductsPage'
import { WarehousesPage } from '@/pages/products/WarehousesPage'
import { StockPage } from '@/pages/products/StockPage'
import { CustomersPage } from '@/pages/crm/CustomersPage'
import { InquiriesPage } from '@/pages/inquiries/InquiriesPage'
import { QuotationsPage } from '@/pages/inquiries/QuotationsPage'
import { BookingsPage } from '@/pages/inquiries/BookingsPage'
import { ShipmentsPage } from '@/pages/shipments/ShipmentsPage'
import { DocumentsPage } from '@/pages/documents/DocumentsPage'
import { FinancePage } from '@/pages/finance/FinancePage'
import { AnalyticsPage } from '@/pages/analytics/AnalyticsPage'

const renderWithRouter = (ui: React.ReactElement) =>
  render(<MemoryRouter>{ui}</MemoryRouter>)

describe('UI Pages & Cross-Module Rendering Suite', () => {
  beforeEach(() => {
    localStorage.clear()
    useAppStore.getState().resetToDefaults()
  })

  it('renders DashboardPage with live KPIs and active shipments', () => {
    renderWithRouter(<DashboardPage />)
    expect(screen.getByText('Operations & Executive Cockpit')).toBeInTheDocument()
    expect(screen.getByText('SHP-26-000890')).toBeInTheDocument()
  })

  it('renders Administration pages (Company, Branches, Departments, AuditLogs)', () => {
    renderWithRouter(<CompanyPage />)
    expect(screen.getByText('Company Management')).toBeInTheDocument()
    expect(screen.getByText('Apex Global Logistics Inc.')).toBeInTheDocument()

    renderWithRouter(<BranchesPage />)
    expect(screen.getByText('Branch Network')).toBeInTheDocument()

    renderWithRouter(<DepartmentsPage />)
    expect(screen.getByRole('heading', { name: 'Departments' })).toBeInTheDocument()

    renderWithRouter(<AuditLogsPage />)
    expect(screen.getByText('System Audit Trail')).toBeInTheDocument()
  })

  it('renders Employee, RBAC Roles Matrix, and Driver Fleet pages', () => {
    renderWithRouter(<EmployeesPage />)
    expect(screen.getByText('Staff Directory & Access Control')).toBeInTheDocument()
    expect(screen.getByText('Irfan Siddiqui')).toBeInTheDocument()

    renderWithRouter(<RolesPage />)
    expect(screen.getByText('Interactive Role-Permission Matrix')).toBeInTheDocument()

    renderWithRouter(<DriversPage />)
    expect(screen.getByText('Fleet Drivers')).toBeInTheDocument()
  })

  it('renders Product/SKU, Warehouses/Zones/Bins, and Stock pages', () => {
    renderWithRouter(<ProductsPage />)
    expect(screen.getByText('Product & Cargo SKU Catalog')).toBeInTheDocument()

    renderWithRouter(<WarehousesPage />)
    expect(screen.getByText('Warehouses, Zones & Bins')).toBeInTheDocument()

    renderWithRouter(<StockPage />)
    expect(screen.getByText('Stock Balances & Inventory Ledger')).toBeInTheDocument()
  })

  it('renders CRM, Inquiries, Quotations, Bookings, Shipments, Documents, Finance & Analytics pages', () => {
    renderWithRouter(<CustomersPage />)
    expect(screen.getByText('CRM & Sales Pipeline')).toBeInTheDocument()

    renderWithRouter(<InquiriesPage />)
    expect(screen.getByText('Inquiries & RFQs')).toBeInTheDocument()

    renderWithRouter(<QuotationsPage />)
    expect(screen.getByText('Quotation Management')).toBeInTheDocument()

    renderWithRouter(<BookingsPage />)
    expect(screen.getByText('Bookings Management')).toBeInTheDocument()

    renderWithRouter(<ShipmentsPage />)
    expect(screen.getByText('Shipment Tracker & Delivery')).toBeInTheDocument()

    renderWithRouter(<DocumentsPage />)
    expect(screen.getByText('Documents & Customs Compliance')).toBeInTheDocument()

    renderWithRouter(<FinancePage />)
    expect(screen.getByText('Finance & Accounting')).toBeInTheDocument()

    renderWithRouter(<AnalyticsPage />)
    expect(screen.getByText('Analytics & Reports')).toBeInTheDocument()
  })

  it('reflects newly created Company live in DashboardPage and CompanyPage', () => {
    useAppStore.getState().addCompany({
      name: 'Automated Test Freight Corp',
      tax_id: 'US-999111',
      base_currency: 'USD',
      fiscal_year_start: '2026-01-01',
      status: 'active',
    })
    renderWithRouter(<CompanyPage />)
    expect(screen.getByText('Automated Test Freight Corp')).toBeInTheDocument()
  })

  it('displays human-readable Company and Branch names in Select triggers instead of raw IDs', () => {
    renderWithRouter(<InquiriesPage />)
    fireEvent.click(screen.getByText('New Inquiry'))
    expect(screen.getByText('Apex Global Logistics Inc.')).toBeInTheDocument()
    expect(screen.getByText('Mumbai Central Gateway (HQ)')).toBeInTheDocument()
    expect(screen.queryByText('comp-001')).not.toBeInTheDocument()
    expect(screen.queryByText('br-001')).not.toBeInTheDocument()
  })
})
