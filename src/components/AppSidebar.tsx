import { NavLink, useLocation } from 'react-router-dom'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar'
import { Badge } from '@/components/ui/badge'
import {
  LayoutDashboard,
  Building2,
  GitBranch,
  Layers,
  Users,
  ShieldCheck,
  Truck,
  Package,
  Warehouse,
  Boxes,
  Handshake,
  FileSpreadsheet,
  FileCheck,
  ClipboardCheck,
  FileText,
  BarChart3,
  History,
  Ship,
  Receipt,
} from 'lucide-react'
import { useAppStore } from '@/store'

const navGroups = [
  {
    label: 'Overview',
    items: [
      { title: 'Dashboard', url: '/', icon: LayoutDashboard },
      { title: 'Analytics & Reports', url: '/analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'Company Management',
    items: [
      { title: 'Company Profile', url: '/company', icon: Building2 },
      { title: 'Branches & Sites', url: '/company/branches', icon: GitBranch },
      { title: 'Departments', url: '/company/departments', icon: Layers },
      { title: 'Audit Logs', url: '/admin/audit-logs', icon: History },
    ],
  },
  {
    label: 'Employee Details',
    items: [
      { title: 'Staff Directory', url: '/employees', icon: Users },
      { title: 'Roles & Permissions', url: '/employees/roles', icon: ShieldCheck },
      { title: 'Driver Fleet', url: '/employees/drivers', icon: Truck },
    ],
  },
  {
    label: 'Product & Inventory',
    items: [
      { title: 'Product Catalog / SKUs', url: '/products', icon: Package },
      { title: 'Warehouses & Bins', url: '/products/warehouses', icon: Warehouse },
      { title: 'Stock & Movements', url: '/products/stock', icon: Boxes },
    ],
  },
  {
    label: 'Freight Operations',
    items: [
      { title: 'CRM & Sales', url: '/crm', icon: Handshake },
      { title: 'Inquiries', url: '/inquiries', icon: FileSpreadsheet },
      { title: 'Quotations', url: '/quotations', icon: FileCheck },
      { title: 'Bookings', url: '/bookings', icon: ClipboardCheck },
      { title: 'Shipments & POD', url: '/shipments', icon: Ship },
      { title: 'Documents', url: '/documents', icon: FileText },
      { title: 'Finance & Accounting', url: '/finance', icon: Receipt },
    ],
  },
]

export function AppSidebar() {
  const location = useLocation()
  const companies = useAppStore((s) => s.companies)
  const users = useAppStore((s) => s.users)
  const company = companies[0]
  const currentUser = users[0]

  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200">
      <SidebarHeader className="border-b border-slate-100 p-4 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:py-3 group-data-[collapsible=icon]:items-center">
        <div className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-lg shadow-xs">
            🚢
          </div>
          <div className="flex flex-col overflow-hidden leading-tight group-data-[collapsible=icon]:hidden">
            <span className="font-semibold text-sm truncate">{company?.name || 'Logistics ERP'}</span>
            <span className="text-[11px] text-muted-foreground flex items-center gap-1 font-mono">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block"></span>
              {company?.base_currency} • Active
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3 group-data-[collapsible=icon]:px-0">
        {navGroups.map((group) => (
          <SidebarGroup key={group.label} className="py-1 group-data-[collapsible=icon]:items-center">
            <SidebarGroupLabel className="text-[11px] font-semibold text-slate-500 tracking-wider uppercase px-2">
              {group.label}
            </SidebarGroupLabel>
            <SidebarGroupContent className="group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:justify-center">
              <SidebarMenu className="group-data-[collapsible=icon]:items-center">
                {group.items.map((item) => {
                  const isActive = location.pathname === item.url

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        render={<NavLink to={item.url} end />}
                        isActive={isActive}
                        tooltip={item.title}
                        className={
                          isActive
                            ? 'bg-blue-50 text-blue-700 font-medium'
                            : ''
                        }
                      >
                        <item.icon className={`h-4 w-4 ${isActive ? 'text-blue-600' : 'text-slate-500'}`} />
                        <span className="text-sm">{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-100 p-3">
        <div className="flex items-center justify-between group-data-[collapsible=icon]:hidden">
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-semibold text-slate-700 shrink-0">
              {currentUser.full_name.charAt(0)}
            </div>
            <div className="flex flex-col truncate leading-tight">
              <span className="text-xs font-medium truncate">{currentUser.full_name}</span>
              <span className="text-[10px] text-muted-foreground truncate">{currentUser.email}</span>
            </div>
          </div>
          <Badge variant="outline" className="text-[10px] px-1 py-0">
            Admin
          </Badge>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
