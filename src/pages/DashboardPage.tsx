import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { defaultKpiSnapshots } from '@/data'
import { useAppStore } from '@/store'
import { Ship, DollarSign, Users, PackageCheck, AlertCircle, ArrowUpRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Link } from 'react-router-dom'

export function DashboardPage() {
  const { companies, branches, invoices, shipments, inquiries, items, users } = useAppStore()
  const totalRevenue = invoices.reduce((acc, inv) => acc + inv.total, 0)
  const openBalance = invoices.reduce((acc, inv) => acc + inv.balance_due, 0)

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Page Title & Intro */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Operations & Executive Cockpit
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Real-time multimodal logistics overview for {companies[0]?.name}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/inquiries"
            className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white')}
          >
            New Booking / Quote
          </Link>
          <Link
            to="/shipments"
            className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}
          >
            Track Shipments
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Gross Invoiced Revenue
            </CardTitle>
            <div className="p-2 rounded-md bg-emerald-50 text-emerald-600">
              <DollarSign className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">${totalRevenue.toLocaleString()} USD</div>
            <p className="text-xs text-muted-foreground mt-1">
              Outstanding receivables: <span className="text-amber-600 font-semibold">${openBalance.toLocaleString()}</span>
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Live Shipments in Transit
            </CardTitle>
            <div className="p-2 rounded-md bg-blue-50 text-blue-600">
              <Ship className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{shipments.length} Active</div>
            <p className="text-xs text-emerald-600 font-medium mt-1">
              100% On-schedule arrival
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Fulfillment OTIF
            </CardTitle>
            <div className="p-2 rounded-md bg-purple-50 text-purple-600">
              <PackageCheck className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{defaultKpiSnapshots[0]?.value}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Monthly target: ≥ 95.0%
            </p>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Staff & Fleet Drivers
            </CardTitle>
            <div className="p-2 rounded-md bg-amber-50 text-amber-600">
              <Users className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{users.length} Active</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across {branches.length} global branches
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Active Shipments & Recent Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base font-semibold">Active Ocean & Multimodal Shipments</CardTitle>
              <CardDescription>Live movements requiring gate-in and customs clearance</CardDescription>
            </div>
            <Link
              to="/shipments"
              className={cn(buttonVariants({ variant: 'ghost', size: 'sm' }), 'text-xs text-blue-600')}
            >
              View All ({shipments.length})
            </Link>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Shipment No</TableHead>
                  <TableHead>Mode</TableHead>
                  <TableHead>Master B/L</TableHead>
                  <TableHead>Current Location</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {shipments.map((shp) => (
                  <TableRow key={shp.id}>
                    <TableCell className="font-mono font-medium text-xs text-blue-600">{shp.doc_no}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[11px] uppercase">
                        {shp.mode}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{shp.master_bl_no || '—'}</TableCell>
                    <TableCell className="text-xs text-slate-600">{shp.current_location}</TableCell>
                    <TableCell>
                      <Badge className="bg-blue-100 text-blue-800 border-0 text-[11px]">
                        {shp.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Quick Module Shortcuts */}
        <Card className="border-slate-200">
          <CardHeader>
            <CardTitle className="text-base font-semibold">Company Management</CardTitle>
            <CardDescription>Quick administrative access</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link
              to="/company"
              className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <div>
                <p className="font-medium text-sm text-slate-900">Company Configuration</p>
                <p className="text-xs text-muted-foreground">{companies.length} registered legal entities</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </Link>

            <Link
              to="/employees"
              className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <div>
                <p className="font-medium text-sm text-slate-900">Employee Directory</p>
                <p className="text-xs text-muted-foreground">{users.length} staff accounts, RBAC enabled</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </Link>

            <Link
              to="/products"
              className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-colors"
            >
              <div>
                <p className="font-medium text-sm text-slate-900">Cargo & Product SKUs</p>
                <p className="text-xs text-muted-foreground">{items.length} catalog items tracked</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </Link>

            <div className="pt-2">
              <div className="rounded-lg bg-blue-50/70 p-3 border border-blue-100">
                <div className="flex gap-2 text-xs text-blue-900 font-medium items-center">
                  <AlertCircle className="h-4 w-4 text-blue-600 shrink-0" />
                  <span>SLA Watch: {inquiries.filter(i => i.status === 'NEW' || i.status === 'IN_PROGRESS').length} active inquiries pending sign-off</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
