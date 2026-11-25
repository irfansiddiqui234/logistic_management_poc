import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store'
import { defaultKpiSnapshots } from '@/data/analytics/KpiSnapshot'
import { defaultReportDefinitions } from '@/data/analytics/ReportDefinition'
import { BarChart3, Download, TrendingUp, Ship, DollarSign, Users } from 'lucide-react'
import { toast } from 'sonner'

export function AnalyticsPage() {
  const { companies, branches, users, customers, inquiries, quotations, bookings, shipments, invoices } = useAppStore()

  const companyName = (id?: string) => companies.find((c) => c.id === id)?.name ?? id ?? ''
  const branchName = (id?: string) => branches.find((b) => b.id === id)?.name ?? id ?? ''
  const customerName = (id?: string) => customers.find((c) => c.id === id)?.name ?? id ?? ''
  const userName = (id?: string) => users.find((u) => u.id === id)?.full_name ?? id ?? ''
  const bookingNo = (id?: string) => bookings.find((b) => b.id === id)?.doc_no ?? id ?? ''
  const shipmentNo = (id?: string) => shipments.find((s) => s.id === id)?.doc_no ?? id ?? ''
  const quotationNo = (id?: string) => quotations.find((q) => q.id === id)?.doc_no ?? id ?? ''

  const shipmentExportRows = shipments.map((s) => ({
    'Shipment No': s.doc_no,
    Company: companyName(s.company_id),
    Branch: branchName(s.branch_id),
    'Booking No': bookingNo(s.booking_id),
    Mode: s.mode.toUpperCase(),
    'Master B/L': s.master_bl_no ?? '',
    'House B/L': s.house_bl_no ?? '',
    'AWB No': s.awb_no ?? '',
    'Current Location': s.current_location ?? '',
    Status: s.status,
    'Revised ETA': s.eta_revised ?? '',
    'Created At': s.created_at,
  }))

  const invoiceExportRows = invoices.map((inv) => ({
    'Invoice No': inv.doc_no,
    Company: companyName(inv.company_id),
    Branch: branchName(inv.branch_id),
    Customer: customerName(inv.customer_id),
    'Booking No': bookingNo(inv.booking_id),
    'Shipment No': shipmentNo(inv.shipment_id),
    'Invoice Date': inv.invoice_date,
    'Due Date': inv.due_date,
    Currency: inv.currency,
    Subtotal: inv.subtotal,
    Tax: inv.tax_total,
    Total: inv.total,
    'Balance Due': inv.balance_due,
    Status: inv.status,
    'Created At': inv.created_at,
  }))

  const bookingExportRows = bookings.map((b) => ({
    'Booking No': b.doc_no,
    Company: companyName(b.company_id),
    Branch: branchName(b.branch_id),
    'Quotation No': quotationNo(b.quotation_id),
    Customer: customerName(b.customer_id),
    Shipper: customerName(b.shipper_id),
    Consignee: customerName(b.consignee_id),
    'Service Type': b.service_type,
    Incoterm: b.incoterm,
    ETD: b.etd ?? '',
    ETA: b.eta ?? '',
    'Booked By': userName(b.booked_by),
    Currency: b.currency,
    'Total Value': b.total_value,
    Status: b.status,
  }))

  function exportCsv(name: string, rows: Record<string, unknown>[]) {
    if (rows.length === 0) {
      toast.info('No rows to export')
      return
    }
    const headers = Object.keys(rows[0])
    const csv = [
      headers.join(','),
      ...rows.map((r) => headers.map((h) => JSON.stringify(r[h] ?? '')).join(',')),
    ].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${name.toLowerCase().replace(/\s+/g, '_')}.csv`
    a.click()
    URL.revokeObjectURL(url)
    toast.success(`Exported ${name}.csv`)
  }

  const totalQuoted = quotations.reduce((s, q) => s + q.total, 0)
  const totalInvoiced = invoices.reduce((s, i) => s + i.total, 0)
  const conversionRate = inquiries.length ? Math.round((bookings.length / inquiries.length) * 100) : 0

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Analytics & Reports</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Live operational KPIs, commercial conversion funnel, and CSV report exports</p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => exportCsv('shipments_report', shipmentExportRows)}>
            <Download className="h-4 w-4 mr-1.5" /> Export Shipments CSV
          </Button>
          <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => exportCsv('invoices_report', invoiceExportRows)}>
            <Download className="h-4 w-4 mr-1.5" /> Export Finance CSV
          </Button>
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-slate-200"><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-xs font-semibold uppercase text-muted-foreground">Quoted Value</CardTitle><TrendingUp className="h-4 w-4 text-blue-500" /></CardHeader><CardContent><p className="text-2xl font-bold">${totalQuoted.toLocaleString()}</p></CardContent></Card>
        <Card className="border-slate-200"><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-xs font-semibold uppercase text-muted-foreground">Invoiced Revenue</CardTitle><DollarSign className="h-4 w-4 text-emerald-500" /></CardHeader><CardContent><p className="text-2xl font-bold">${totalInvoiced.toLocaleString()}</p></CardContent></Card>
        <Card className="border-slate-200"><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-xs font-semibold uppercase text-muted-foreground">Inquiry → Booking</CardTitle><Ship className="h-4 w-4 text-violet-500" /></CardHeader><CardContent><p className="text-2xl font-bold">{conversionRate}%</p></CardContent></Card>
        <Card className="border-slate-200"><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-xs font-semibold uppercase text-muted-foreground">Active Accounts</CardTitle><Users className="h-4 w-4 text-amber-500" /></CardHeader><CardContent><p className="text-2xl font-bold">{customers.length}</p></CardContent></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-slate-200">
          <CardHeader><CardTitle className="text-base font-semibold flex items-center gap-2"><BarChart3 className="h-4 w-4 text-blue-600" />KPI Snapshots</CardTitle><CardDescription>Recorded performance benchmarks</CardDescription></CardHeader>
          <CardContent>
            <Table>
              <TableHeader><TableRow><TableHead>Metric</TableHead><TableHead>Company</TableHead><TableHead>Period</TableHead><TableHead className="text-right">Value</TableHead></TableRow></TableHeader>
              <TableBody>
                {defaultKpiSnapshots.map((k) => (
                  <TableRow key={k.id}>
                    <TableCell className="font-mono text-xs font-medium">{k.kpi_code}</TableCell>
                    <TableCell className="text-xs text-slate-600">{companies.find((c) => c.id === k.company_id)?.name ?? k.company_id}</TableCell>
                    <TableCell className="text-xs text-slate-600">{k.period}</TableCell>
                    <TableCell className="text-right font-semibold">{k.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-slate-200">
          <CardHeader><CardTitle className="text-base font-semibold">Saved Report Definitions</CardTitle><CardDescription>One-click exportable business reports</CardDescription></CardHeader>
          <CardContent>
            <Table>
              <TableHeader><TableRow><TableHead>Report Name</TableHead><TableHead>Module</TableHead><TableHead>Visibility</TableHead><TableHead className="text-right">Export</TableHead></TableRow></TableHeader>
              <TableBody>
                {defaultReportDefinitions.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="text-sm font-medium">{r.name}</TableCell>
                    <TableCell><Badge variant="outline" className="text-xs">{r.module}</Badge></TableCell>
                    <TableCell className="text-xs text-slate-600">{r.visibility}</TableCell>
                    <TableCell className="text-right">
                      <Button size="xs" variant="outline" onClick={() => exportCsv(r.name, bookingExportRows)}>
                        <Download className="h-3.5 w-3.5 mr-1" /> CSV
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
