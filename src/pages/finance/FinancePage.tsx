import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store'
import { defaultVendors } from '@/data/finance/Vendor'
import { invoiceSchema, paymentSchema, vendorBillSchema, type InvoiceFormData, type PaymentFormData, type VendorBillFormData } from '@/lib/schemas'
import { DollarSign, Plus, Pencil, Trash2, TrendingUp, CreditCard, Receipt } from 'lucide-react'
import { toast } from 'sonner'
import type { BillingStatus } from '@/data/types'

const STATUS_COLORS: Record<BillingStatus, string> = {
  DRAFT: 'bg-slate-50 text-slate-700 border-slate-200',
  ISSUED: 'bg-blue-50 text-blue-700 border-blue-200',
  PARTIALLY_PAID: 'bg-amber-50 text-amber-700 border-amber-200',
  PAID: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  VOID: 'bg-red-50 text-red-700 border-red-200',
}

export function FinancePage() {
  const {
    companies, branches, customers, bookings, shipments, invoices, paymentsReceived, vendorBills, creditNotes,
    addInvoice, updateInvoice, deleteInvoice, recordPayment, addVendorBill, deleteVendorBill, addCreditNote,
  } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [payOpen, setPayOpen] = useState(false)
  const [billOpen, setBillOpen] = useState(false)
  const [cnOpen, setCnOpen] = useState(false)
  const [cnInvoiceId, setCnInvoiceId] = useState(invoices[0]?.id ?? '')
  const [cnAmount, setCnAmount] = useState(100)
  const [cnReason, setCnReason] = useState('Service adjustment credit')
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<InvoiceFormData>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: {
      company_id: companies[0]?.id ?? '', branch_id: '', doc_no: `INV-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
      booking_id: '', shipment_id: '', customer_id: '',
      invoice_date: new Date().toISOString().slice(0, 10),
      due_date: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
      currency: 'USD', subtotal: 0, tax_total: 0, total: 0, balance_due: 0, status: 'DRAFT',
    },
  })

  const payForm = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      company_id: companies[0]?.id ?? '', branch_id: branches[0]?.id ?? '',
      doc_no: `PAY-${new Date().getFullYear().toString().slice(-2)}-${String(Date.now()).slice(-5)}`,
      customer_id: customers[0]?.id ?? '', invoice_id: invoices[0]?.id ?? '',
      amount: 1000, currency: 'USD', method: 'BANK_TRANSFER',
    },
  })

  const billForm = useForm<VendorBillFormData>({
    resolver: zodResolver(vendorBillSchema),
    defaultValues: {
      company_id: companies[0]?.id ?? '', branch_id: branches[0]?.id ?? '',
      doc_no: `VB-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`,
      vendor_id: defaultVendors[0]?.id ?? '', shipment_id: shipments[0]?.id ?? '',
      bill_date: new Date().toISOString().slice(0, 10),
      due_date: new Date(Date.now() + 15 * 86400000).toISOString().slice(0, 10),
      currency: 'USD', total: 1000, balance_due: 1000, status: 'ISSUED',
    },
  })

  const watchedCompany = useWatch({ control: form.control, name: 'company_id' })
  const filteredBranches = branches.filter((b) => b.company_id === watchedCompany)
  const filteredCustomers = customers.filter((c) => c.company_id === watchedCompany)
  const filteredShipments = shipments.filter((s) => s.company_id === watchedCompany)
  const filteredBookings = bookings.filter((b) => b.company_id === watchedCompany)

  function openCreate() {
    setEditTarget(null)
    form.reset({
      company_id: companies[0]?.id ?? '', branch_id: branches[0]?.id ?? '',
      doc_no: `INV-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
      booking_id: '', shipment_id: '', customer_id: '',
      invoice_date: new Date().toISOString().slice(0, 10),
      due_date: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
      currency: 'USD', subtotal: 0, tax_total: 0, total: 0, balance_due: 0, status: 'DRAFT',
    })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const inv = invoices.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({ company_id: inv.company_id, branch_id: inv.branch_id, doc_no: inv.doc_no, booking_id: inv.booking_id ?? '', shipment_id: inv.shipment_id ?? '', customer_id: inv.customer_id, invoice_date: inv.invoice_date, due_date: inv.due_date, currency: inv.currency, subtotal: inv.subtotal, tax_total: inv.tax_total, total: inv.total, balance_due: inv.balance_due, status: inv.status })
    setDialogOpen(true)
  }

  function onSubmit(data: InvoiceFormData) {
    if (editTarget) {
      updateInvoice(editTarget, data)
      toast.success('Invoice updated')
    } else {
      addInvoice({ ...data, created_by: 'usr-001' })
      toast.success('Invoice created')
    }
    setDialogOpen(false)
  }

  const totalRevenue = invoices.reduce((s, i) => s + i.total, 0)
  const outstanding = invoices.reduce((s, i) => s + i.balance_due, 0)
  const collected = totalRevenue - outstanding

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-slate-200"><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Invoiced</CardTitle><TrendingUp className="h-4 w-4 text-emerald-500" /></CardHeader><CardContent><p className="text-2xl font-bold text-slate-900">${totalRevenue.toLocaleString()}</p></CardContent></Card>
        <Card className="border-slate-200"><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Collected</CardTitle><DollarSign className="h-4 w-4 text-blue-500" /></CardHeader><CardContent><p className="text-2xl font-bold text-slate-900">${collected.toLocaleString()}</p></CardContent></Card>
        <Card className="border-slate-200"><CardHeader className="flex flex-row items-center justify-between pb-2"><CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Outstanding</CardTitle><DollarSign className="h-4 w-4 text-amber-500" /></CardHeader><CardContent><p className="text-2xl font-bold text-amber-600">${outstanding.toLocaleString()}</p></CardContent></Card>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Finance & Accounting</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Customer invoices, payment receipts, vendor bills, and credit notes</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Dialog open={payOpen} onOpenChange={setPayOpen}>
            <DialogTrigger className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'cursor-pointer')}>
              <CreditCard className="h-4 w-4 mr-1.5" /> Record Payment
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader><DialogTitle>Record Payment Received</DialogTitle><DialogDescription>Apply payment to an open invoice to update balance due</DialogDescription></DialogHeader>
              <Form {...payForm}>
                <form onSubmit={payForm.handleSubmit((d) => {
                  recordPayment({ ...d, received_at: new Date().toISOString(), created_by: 'usr-001' })
                  toast.success('Payment recorded & invoice balance updated')
                  setPayOpen(false)
                })} className="space-y-4 pt-2">
                  <FormField control={payForm.control} name="customer_id" render={({ field }) => (
                    <FormItem><FormLabel>Customer *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{customers.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <FormField control={payForm.control} name="invoice_id" render={({ field }) => (
                    <FormItem><FormLabel>Apply To Invoice</FormLabel><Select onValueChange={field.onChange} value={field.value ?? ''}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Optional" /></SelectTrigger></FormControl><SelectContent>{invoices.map((i) => <SelectItem key={i.id} value={i.id}>{i.doc_no} (Due: {i.currency} {i.balance_due.toLocaleString()})</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={payForm.control} name="amount" render={({ field }) => (
                      <FormItem><FormLabel>Amount *</FormLabel><FormControl><Input type="number" step="0.01" value={field.value} onChange={(e) => field.onChange(Number(e.target.value || 0))} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={payForm.control} name="method" render={({ field }) => (
                      <FormItem><FormLabel>Method *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{['BANK_TRANSFER', 'CHEQUE', 'CARD', 'CASH'].map((m) => <SelectItem key={m} value={m}>{m.replace(/_/g, ' ')}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setPayOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white">Post Payment</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>

          <Dialog open={billOpen} onOpenChange={setBillOpen}>
            <DialogTrigger className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'cursor-pointer')}>
              <Receipt className="h-4 w-4 mr-1.5" /> Add Vendor Bill
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader><DialogTitle>Record Vendor / Carrier Bill</DialogTitle></DialogHeader>
              <Form {...billForm}>
                <form onSubmit={billForm.handleSubmit((d) => {
                  addVendorBill({ ...d, balance_due: d.total, created_by: 'usr-001' })
                  toast.success('Vendor bill recorded')
                  setBillOpen(false)
                })} className="space-y-4 pt-2">
                  <FormField control={billForm.control} name="doc_no" render={({ field }) => (
                    <FormItem><FormLabel>Bill No. *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={billForm.control} name="vendor_id" render={({ field }) => (
                    <FormItem><FormLabel>Vendor / Carrier *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{defaultVendors.map((v) => <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <FormField control={billForm.control} name="shipment_id" render={({ field }) => (
                    <FormItem><FormLabel>Shipment</FormLabel><Select onValueChange={field.onChange} value={field.value ?? ''}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Optional" /></SelectTrigger></FormControl><SelectContent>{shipments.map((s) => <SelectItem key={s.id} value={s.id}>{s.doc_no}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <FormField control={billForm.control} name="total" render={({ field }) => (
                    <FormItem><FormLabel>Total (USD) *</FormLabel><FormControl><Input type="number" step="0.01" value={field.value} onChange={(e) => field.onChange(Number(e.target.value || 0))} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setBillOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">Save Bill</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
              <Plus className="h-4 w-4 mr-1.5" /> New Invoice
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader><DialogTitle>{editTarget ? 'Edit Invoice' : 'Create New Invoice'}</DialogTitle><DialogDescription>Link to customer, booking, and shipment</DialogDescription></DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={form.control} name="company_id" render={({ field }) => (
                      <FormItem><FormLabel>Company *</FormLabel><Select onValueChange={(v) => { field.onChange(v); form.setValue('branch_id', ''); form.setValue('customer_id', ''); form.setValue('shipment_id', '') }} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select" /></SelectTrigger></FormControl><SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="branch_id" render={({ field }) => (
                      <FormItem><FormLabel>Branch *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select" /></SelectTrigger></FormControl><SelectContent>{filteredBranches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="doc_no" render={({ field }) => (
                    <FormItem><FormLabel>Invoice No. *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="customer_id" render={({ field }) => (
                    <FormItem><FormLabel>Customer *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select customer" /></SelectTrigger></FormControl><SelectContent>{filteredCustomers.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={form.control} name="booking_id" render={({ field }) => (
                      <FormItem><FormLabel>Linked Booking</FormLabel><Select onValueChange={field.onChange} value={field.value ?? ''}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Optional" /></SelectTrigger></FormControl><SelectContent>{filteredBookings.map((b) => <SelectItem key={b.id} value={b.id}>{b.doc_no}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="shipment_id" render={({ field }) => (
                      <FormItem><FormLabel>Linked Shipment</FormLabel><Select onValueChange={field.onChange} value={field.value ?? ''}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Optional" /></SelectTrigger></FormControl><SelectContent>{filteredShipments.map((s) => <SelectItem key={s.id} value={s.id}>{s.doc_no}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <FormField control={form.control} name="subtotal" render={({ field }) => (
                      <FormItem><FormLabel>Subtotal *</FormLabel><FormControl><Input type="number" step="0.01" value={field.value} onChange={(e) => { const sub = e.target.value === '' ? 0 : Number(e.target.value); field.onChange(sub); const tax = form.getValues('tax_total'); form.setValue('total', sub + tax); form.setValue('balance_due', sub + tax) }} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="tax_total" render={({ field }) => (
                      <FormItem><FormLabel>Tax *</FormLabel><FormControl><Input type="number" step="0.01" value={field.value} onChange={(e) => { const tax = e.target.value === '' ? 0 : Number(e.target.value); field.onChange(tax); const sub = form.getValues('subtotal'); form.setValue('total', sub + tax); form.setValue('balance_due', sub + tax) }} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="total" render={({ field }) => (
                      <FormItem><FormLabel>Total *</FormLabel><FormControl><Input type="number" step="0.01" value={field.value} onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={form.control} name="invoice_date" render={({ field }) => (
                      <FormItem><FormLabel>Invoice Date *</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="due_date" render={({ field }) => (
                      <FormItem><FormLabel>Due Date *</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={form.control} name="currency" render={({ field }) => (
                      <FormItem><FormLabel>Currency *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{['USD', 'EUR', 'SGD', 'INR', 'AED'].map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="status" render={({ field }) => (
                      <FormItem><FormLabel>Status *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{['DRAFT', 'ISSUED', 'PARTIALLY_PAID', 'PAID', 'VOID'].map((s) => <SelectItem key={s} value={s}>{s.replace(/_/g, ' ')}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Create Invoice'}</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Separator />

      <Tabs defaultValue="invoices">
        <TabsList>
          <TabsTrigger value="invoices">Invoices ({invoices.length})</TabsTrigger>
          <TabsTrigger value="payments">Payments Received ({paymentsReceived.length})</TabsTrigger>
          <TabsTrigger value="bills">Vendor Bills ({vendorBills.length})</TabsTrigger>
          <TabsTrigger value="credits">Credit Notes ({creditNotes.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="invoices" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Invoice Register</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Invoice No.</TableHead><TableHead>Customer</TableHead><TableHead>Shipment</TableHead><TableHead>Date</TableHead><TableHead>Total</TableHead><TableHead>Balance Due</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                <TableBody>
                  {invoices.map((inv) => {
                    const customer = customers.find((c) => c.id === inv.customer_id)
                    const shipment = shipments.find((s) => s.id === inv.shipment_id)
                    return (
                      <TableRow key={inv.id}>
                        <TableCell className="font-mono text-xs font-medium">{inv.doc_no}</TableCell>
                        <TableCell className="text-sm text-slate-900">{customer?.name ?? '—'}</TableCell>
                        <TableCell className="font-mono text-xs text-slate-600">{shipment?.doc_no ?? inv.shipment_id ?? '—'}</TableCell>
                        <TableCell className="text-sm text-slate-600">{inv.invoice_date}</TableCell>
                        <TableCell className="font-semibold text-slate-900">{inv.currency} {inv.total.toLocaleString()}</TableCell>
                        <TableCell className={inv.balance_due > 0 ? 'font-semibold text-amber-700' : 'text-emerald-700'}>{inv.currency} {inv.balance_due.toLocaleString()}</TableCell>
                        <TableCell><Badge className={`text-xs ${STATUS_COLORS[inv.status]}`}>{inv.status.replace(/_/g, ' ')}</Badge></TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button size="icon-sm" variant="ghost" onClick={() => openEdit(inv.id)}><Pencil className="h-3.5 w-3.5" /></Button>
                            <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => setDeleteId(inv.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Payments Received</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Receipt No.</TableHead><TableHead>Customer</TableHead><TableHead>Method</TableHead><TableHead>Amount</TableHead><TableHead>Received At</TableHead></TableRow></TableHeader>
                <TableBody>
                  {paymentsReceived.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-mono text-xs font-medium">{p.doc_no}</TableCell>
                      <TableCell className="text-sm">{customers.find((c) => c.id === p.customer_id)?.name ?? p.customer_id}</TableCell>
                      <TableCell><Badge variant="outline" className="text-xs">{p.method.replace(/_/g, ' ')}</Badge></TableCell>
                      <TableCell className="font-semibold text-emerald-700">{p.currency} {p.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-xs text-slate-600">{new Date(p.received_at).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bills" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Vendor & Carrier Bills</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Bill No.</TableHead><TableHead>Vendor</TableHead><TableHead>Shipment</TableHead><TableHead>Total</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
                <TableBody>
                  {vendorBills.map((vb) => (
                    <TableRow key={vb.id}>
                      <TableCell className="font-mono text-xs font-medium">{vb.doc_no}</TableCell>
                      <TableCell className="text-sm">{defaultVendors.find((v) => v.id === vb.vendor_id)?.name ?? vb.vendor_id}</TableCell>
                      <TableCell className="font-mono text-xs">{shipments.find((s) => s.id === vb.shipment_id)?.doc_no ?? '—'}</TableCell>
                      <TableCell className="font-semibold">{vb.currency} {vb.total.toLocaleString()}</TableCell>
                      <TableCell><Badge className={`text-xs ${STATUS_COLORS[vb.status]}`}>{vb.status}</Badge></TableCell>
                      <TableCell className="text-right"><Button size="icon-sm" variant="ghost" className="text-red-500" onClick={() => deleteVendorBill(vb.id)}><Trash2 className="h-3.5 w-3.5" /></Button></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="credits" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base font-semibold">Credit Notes</CardTitle>
              <Dialog open={cnOpen} onOpenChange={setCnOpen}>
                <DialogTrigger className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'cursor-pointer')}>
                  <Plus className="h-4 w-4 mr-1.5" /> Issue Credit Note
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader><DialogTitle>Issue Credit Note</DialogTitle><DialogDescription>Reduces the selected invoice balance due</DialogDescription></DialogHeader>
                  <div className="space-y-3 pt-2">
                    <Select value={cnInvoiceId} onValueChange={(v) => setCnInvoiceId(v ?? '')}>
                      <SelectTrigger className="w-full"><SelectValue placeholder="Select invoice" /></SelectTrigger>
                      <SelectContent>{invoices.map((i) => <SelectItem key={i.id} value={i.id}>{i.doc_no} (Due: {i.currency} {i.balance_due})</SelectItem>)}</SelectContent>
                    </Select>
                    <Input type="number" min={1} placeholder="Credit Amount" value={cnAmount} onChange={(e) => setCnAmount(Number(e.target.value || 0))} />
                    <Input placeholder="Reason" value={cnReason} onChange={(e) => setCnReason(e.target.value)} />
                    <Button className="w-full bg-blue-600 text-white" onClick={() => {
                      if (!cnInvoiceId || cnAmount <= 0 || !cnReason.trim()) return
                      addCreditNote({
                        company_id: companies[0]?.id ?? 'comp-001',
                        doc_no: `CN-${new Date().getFullYear().toString().slice(-2)}-${String(Date.now()).slice(-5)}`,
                        invoice_id: cnInvoiceId,
                        amount: cnAmount,
                        reason: cnReason.trim(),
                        approved_by: 'usr-001',
                        created_by: 'usr-001',
                      })
                      toast.success('Credit note issued & invoice balance updated')
                      setCnOpen(false)
                    }}>Post Credit Note</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Credit Note</TableHead><TableHead>Invoice</TableHead><TableHead>Amount</TableHead><TableHead>Reason</TableHead></TableRow></TableHeader>
                <TableBody>
                  {creditNotes.map((cnItem) => (
                    <TableRow key={cnItem.id}>
                      <TableCell className="font-mono text-xs font-medium">{cnItem.doc_no}</TableCell>
                      <TableCell className="font-mono text-xs">{invoices.find((i) => i.id === cnItem.invoice_id)?.doc_no ?? cnItem.invoice_id}</TableCell>
                      <TableCell className="font-semibold text-blue-700">${cnItem.amount.toLocaleString()}</TableCell>
                      <TableCell className="text-xs text-slate-600">{cnItem.reason}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>Delete Invoice?</AlertDialogTitle><AlertDialogDescription>This will permanently delete the invoice record.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteInvoice(deleteId!); toast.success('Invoice deleted'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
