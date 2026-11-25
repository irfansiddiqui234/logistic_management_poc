import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { AppLayout } from '@/layouts/AppLayout'

const DashboardPage = lazy(() => import('@/pages/DashboardPage').then((m) => ({ default: m.DashboardPage })))
const CompanyPage = lazy(() => import('@/pages/company/CompanyPage').then((m) => ({ default: m.CompanyPage })))
const BranchesPage = lazy(() => import('@/pages/company/BranchesPage').then((m) => ({ default: m.BranchesPage })))
const DepartmentsPage = lazy(() => import('@/pages/company/DepartmentsPage').then((m) => ({ default: m.DepartmentsPage })))
const AuditLogsPage = lazy(() => import('@/pages/company/AuditLogsPage').then((m) => ({ default: m.AuditLogsPage })))
const EmployeesPage = lazy(() => import('@/pages/employees/EmployeesPage').then((m) => ({ default: m.EmployeesPage })))
const RolesPage = lazy(() => import('@/pages/employees/RolesPage').then((m) => ({ default: m.RolesPage })))
const DriversPage = lazy(() => import('@/pages/employees/DriversPage').then((m) => ({ default: m.DriversPage })))
const ProductsPage = lazy(() => import('@/pages/products/ProductsPage').then((m) => ({ default: m.ProductsPage })))
const WarehousesPage = lazy(() => import('@/pages/products/WarehousesPage').then((m) => ({ default: m.WarehousesPage })))
const StockPage = lazy(() => import('@/pages/products/StockPage').then((m) => ({ default: m.StockPage })))
const CustomersPage = lazy(() => import('@/pages/crm/CustomersPage').then((m) => ({ default: m.CustomersPage })))
const InquiriesPage = lazy(() => import('@/pages/inquiries/InquiriesPage').then((m) => ({ default: m.InquiriesPage })))
const QuotationsPage = lazy(() => import('@/pages/inquiries/QuotationsPage').then((m) => ({ default: m.QuotationsPage })))
const BookingsPage = lazy(() => import('@/pages/inquiries/BookingsPage').then((m) => ({ default: m.BookingsPage })))
const ShipmentsPage = lazy(() => import('@/pages/shipments/ShipmentsPage').then((m) => ({ default: m.ShipmentsPage })))
const DocumentsPage = lazy(() => import('@/pages/documents/DocumentsPage').then((m) => ({ default: m.DocumentsPage })))
const FinancePage = lazy(() => import('@/pages/finance/FinancePage').then((m) => ({ default: m.FinancePage })))
const AnalyticsPage = lazy(() => import('@/pages/analytics/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage })))

function PageLoader() {
  return (
    <div className="flex items-center justify-center h-64 text-sm text-muted-foreground">
      Loading module...
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<DashboardPage />} />

            {/* Company Management */}
            <Route path="company" element={<CompanyPage />} />
            <Route path="company/branches" element={<BranchesPage />} />
            <Route path="company/departments" element={<DepartmentsPage />} />

            {/* Employee & Access Handling */}
            <Route path="employees" element={<EmployeesPage />} />
            <Route path="employees/roles" element={<RolesPage />} />
            <Route path="employees/drivers" element={<DriversPage />} />

            {/* Product & Cargo Inventory Handling */}
            <Route path="products" element={<ProductsPage />} />
            <Route path="products/warehouses" element={<WarehousesPage />} />
            <Route path="products/stock" element={<StockPage />} />

            {/* Commercial & Freight Operations */}
            <Route path="crm" element={<CustomersPage />} />
            <Route path="inquiries" element={<InquiriesPage />} />
            <Route path="quotations" element={<QuotationsPage />} />
            <Route path="bookings" element={<BookingsPage />} />
            <Route path="shipments" element={<ShipmentsPage />} />
            <Route path="documents" element={<DocumentsPage />} />
            <Route path="finance" element={<FinancePage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="admin/audit-logs" element={<AuditLogsPage />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
      <SpeedInsights />
    </BrowserRouter>
  )
}

export default App
