import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store'
import { defaultChargeCodes } from '@/data/inquiry/ChargeCode'
import { quotationSchema, type QuotationFormData } from '@/lib/schemas'
import { FileCheck, Plus, Pencil, Trash2, ArrowRightCircle, DollarSign } from 'lucide-react'
import { toast } from 'sonner'

const STATUS_BADGE: Record<string, string> = {
  DRAFT: 'bg-slate-50 text-slate-700 border-slate-200',
  PENDING_APPROVAL: 'bg-amber-50 text-amber-700 border-amber-200',
  APPROVED: 'bg-blue-50 text-blue-700 border-blue-200',
  SENT: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  ACCEPTED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  REJECTED: 'bg-red-50 text-red-700 border-red-200',
  EXPIRED: 'bg-slate-100 text-slate-500 border-slate-200',
}

export function QuotationsPage() {
  const navigate = useNavigate()
  const {
    companies, branches, customers, inquiries, opportunities, quotations, quotationLines,
    addQuotation, updateQuotation, deleteQuotation, addBooking,
  } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [draftLines, setDraftLines] = useState<Array<{ line_no: number; charge_code: string; description: string; unit: string; quantity: number; unit_rate: number; amount: number }>>([])
  const [lineCode, setLineCode] = useState(defaultChargeCodes[0]?.code ?? 'BAS-FRT')
  const [lineQty, setLineQty] = useState(1)
  const [lineRate, setLineRate] = useState(1000)

  const form = useForm<QuotationFormData>({
    resolver: zodResolver(quotationSchema),
    defaultValues: {
      company_id: companies[0]?.id ?? '', branch_id: '', doc_no: `QT-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`,
      inquiry_id: '', customer_id: '', opportunity_id: '',
      valid_from: new Date().toISOString().slice(0, 10),
      valid_to: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
      currency: 'USD', fx_rate: 1, subtotal: 0, tax_total: 0, total: 0, margin_percent: 15, status: 'DRAFT',
    },
  })

  const watchedCompany = useWatch({ control: form.control, name: 'company_id' })
  const filteredBranches = branches.filter((b) => b.company_id === watchedCompany)
  const filteredCustomers = customers.filter((c) => c.company_id === watchedCompany)
  const filteredInquiries = inquiries.filter((i) => i.company_id === watchedCompany)
  const watchedCustomer = useWatch({ control: form.control, name: 'customer_id' })
  const filteredOpps = opportunities.filter((o) => !watchedCustomer || o.customer_id === watchedCustomer)

  function openCreate() {
    setEditTarget(null)
    setDraftLines([])
    const compId = companies[0]?.id ?? ''
    form.reset({
      company_id: compId, branch_id: branches.find((b) => b.company_id === compId)?.id ?? '',
      doc_no: `QT-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`,
      inquiry_id: '', customer_id: '', opportunity_id: '',
      valid_from: new Date().toISOString().slice(0, 10),
      valid_to: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
      currency: 'USD', fx_rate: 1, subtotal: 0, tax_total: 0, total: 0, margin_percent: 15, status: 'DRAFT',
    })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const q = quotations.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({
      company_id: q.company_id, branch_id: q.branch_id, doc_no: q.doc_no,
      inquiry_id: q.inquiry_id ?? '', customer_id: q.customer_id, opportunity_id: q.opportunity_id ?? '',
      valid_from: q.valid_from, valid_to: q.valid_to, currency: q.currency, fx_rate: q.fx_rate,
      subtotal: q.subtotal, tax_total: q.tax_total, total: q.total, margin_percent: q.margin_percent, status: q.status,
    })
    setDialogOpen(true)
  }

  function onSubmit(data: QuotationFormData) {
    if (editTarget) {
      updateQuotation(editTarget, data)
      toast.success('Quotation updated')
    } else {
      addQuotation({ ...data, created_by: 'usr-001' }, draftLines)
      toast.success('Quotation created')
    }
    setDialogOpen(false)
  }

  function addDraftLine() {
    const cc = defaultChargeCodes.find((c) => c.code === lineCode)
    const amount = lineQty * lineRate
    const next = [...draftLines, { line_no: draftLines.length + 1, charge_code: lineCode, description: cc?.description ?? lineCode, unit: 'UNIT', quantity: lineQty, unit_rate: lineRate, amount }]
    setDraftLines(next)
    const newSub = next.reduce((s, l) => s + l.amount, 0)
    form.setValue('subtotal', newSub)
    form.setValue('total', newSub + form.getValues('tax_total'))
  }

  function handleConvertToBooking(quotId: string) {
    const q = quotations.find((x) => x.id === quotId)
    if (!q) return
    const inq = inquiries.find((i) => i.id === q.inquiry_id)
    addBooking({
      company_id: q.company_id,
      branch_id: q.branch_id,
      doc_no: `BK-${new Date().getFullYear().toString().slice(-2)}-${String(Date.now()).slice(-5)}`,
      quotation_id: q.id,
      customer_id: q.customer_id,
      shipper_id: q.customer_id,
      consignee_id: customers.find((c) => c.id !== q.customer_id)?.id ?? q.customer_id,
      service_type: inq?.service_type ?? 'FCL',
      incoterm: inq?.incoterm ?? 'CIF',
      status: 'CONFIRMED',
      booked_by: 'usr-001',
      currency: q.currency,
      total_value: q.total,
      created_by: 'usr-001',
    })
    updateQuotation(q.id, { status: 'ACCEPTED' })
    toast.success(`Converted ${q.doc_no} into a Confirmed Booking`)
    navigate('/bookings')
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total Quotes</CardTitle>
            <FileCheck className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold text-slate-900">{quotations.length}</p></CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Quoted Pipeline</CardTitle>
            <DollarSign className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold text-slate-900">${quotations.reduce((s, q) => s + q.total, 0).toLocaleString()}</p></CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Avg Margin</CardTitle>
            <FileCheck className="h-4 w-4 text-violet-500" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-slate-900">
              {quotations.length ? (quotations.reduce((s, q) => s + q.margin_percent, 0) / quotations.length).toFixed(1) : '0.0'}%
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Quotation Management</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Freight pricing quotes linked to inquiries, opportunities, and bookings</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
            <Plus className="h-4 w-4 mr-1.5" /> New Quotation
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editTarget ? 'Edit Quotation' : 'Create Freight Quotation'}</DialogTitle>
              <DialogDescription>Link to an Inquiry, Customer, and Opportunity with pricing & margin</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormField control={form.control} name="company_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company *</FormLabel>
                      <Select onValueChange={(v) => { field.onChange(v); form.setValue('branch_id', ''); form.setValue('customer_id', ''); form.setValue('inquiry_id', '') }} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                        <SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="branch_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Branch *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredBranches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="doc_no" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quote No. *</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormField control={form.control} name="inquiry_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Source Inquiry</FormLabel>
                      <Select onValueChange={(v) => {
                        field.onChange(v)
                        const inq = inquiries.find((i) => i.id === v)
                        if (inq?.customer_id) form.setValue('customer_id', inq.customer_id)
                      }} value={field.value ?? ''}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Optional" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredInquiries.map((i) => <SelectItem key={i.id} value={i.id}>{i.doc_no} ({i.service_type})</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="customer_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Customer *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select customer" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredCustomers.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="opportunity_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Opportunity</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value ?? ''}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Optional" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredOpps.map((o) => <SelectItem key={o.id} value={o.id}>{o.title}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  <FormField control={form.control} name="valid_from" render={({ field }) => (
                    <FormItem><FormLabel>Valid From *</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="valid_to" render={({ field }) => (
                    <FormItem><FormLabel>Valid To *</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="currency" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Currency *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>{['USD', 'EUR', 'SGD', 'INR', 'AED'].map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="margin_percent" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Margin % *</FormLabel>
                      <FormControl><Input type="number" step="0.1" value={field.value} onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  <FormField control={form.control} name="subtotal" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subtotal *</FormLabel>
                      <FormControl><Input type="number" step="0.01" value={field.value} onChange={(e) => {
                        const sub = e.target.value === '' ? 0 : Number(e.target.value)
                        field.onChange(sub)
                        form.setValue('total', sub + form.getValues('tax_total'))
                      }} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="tax_total" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tax *</FormLabel>
                      <FormControl><Input type="number" step="0.01" value={field.value} onChange={(e) => {
                        const tax = e.target.value === '' ? 0 : Number(e.target.value)
                        field.onChange(tax)
                        form.setValue('total', form.getValues('subtotal') + tax)
                      }} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="total" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Total *</FormLabel>
                      <FormControl><Input type="number" step="0.01" value={field.value} onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="status" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          {['DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'SENT', 'ACCEPTED', 'REJECTED', 'EXPIRED'].map((s) => (
                            <SelectItem key={s} value={s}>{s.replace(/_/g, ' ')}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                {!editTarget && (
                  <div className="rounded-lg border border-slate-200 p-3 space-y-2 bg-slate-50/50">
                    <div className="text-xs font-semibold text-slate-700">Charge Lines ({draftLines.length})</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                      <Select value={lineCode} onValueChange={(v) => setLineCode(v ?? 'BAS-FRT')}>
                        <SelectTrigger className="w-full h-8 text-xs"><SelectValue /></SelectTrigger>
                        <SelectContent>{defaultChargeCodes.map((c) => <SelectItem key={c.code} value={c.code}>{c.code} — {c.description}</SelectItem>)}</SelectContent>
                      </Select>
                      <Input className="h-8 text-xs" type="number" min={1} placeholder="Qty" value={lineQty} onChange={(e) => setLineQty(Number(e.target.value || 1))} />
                      <Input className="h-8 text-xs" type="number" min={0} placeholder="Rate" value={lineRate} onChange={(e) => setLineRate(Number(e.target.value || 0))} />
                      <Button type="button" size="sm" variant="outline" className="h-8 text-xs" onClick={addDraftLine}>+ Add Line</Button>
                    </div>
                    {draftLines.length > 0 && (
                      <div className="space-y-1 text-xs">
                        {draftLines.map((l, idx) => (
                          <div key={idx} className="flex justify-between items-center bg-white px-2 py-1 rounded border border-slate-100">
                            <span>{l.charge_code} ({l.quantity} × ${l.unit_rate})</span>
                            <span className="font-mono font-semibold">${l.amount.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Create Quote'}</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
      <Separator />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Quotation Register</CardTitle>
          <CardDescription>{quotations.length} commercial quotes • {quotationLines.length} charge lines</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Quote No.</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Inquiry</TableHead>
                <TableHead>Valid Until</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Margin</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {quotations.map((q) => {
                const customer = customers.find((c) => c.id === q.customer_id)
                const inquiry = inquiries.find((i) => i.id === q.inquiry_id)
                return (
                  <TableRow key={q.id}>
                    <TableCell className="font-mono text-xs font-medium">{q.doc_no}</TableCell>
                    <TableCell className="text-sm text-slate-900">{customer?.name ?? '—'}</TableCell>
                    <TableCell className="font-mono text-xs text-slate-600">{inquiry?.doc_no ?? '—'}</TableCell>
                    <TableCell className="text-xs text-slate-600">{q.valid_to}</TableCell>
                    <TableCell className="font-semibold text-sm">{q.currency} {q.total.toLocaleString()}</TableCell>
                    <TableCell className="text-xs font-mono text-emerald-700">{q.margin_percent}%</TableCell>
                    <TableCell><Badge className={`text-xs ${STATUS_BADGE[q.status]}`}>{q.status.replace(/_/g, ' ')}</Badge></TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button size="xs" variant="outline" title="Convert to Booking" onClick={() => handleConvertToBooking(q.id)} className="text-blue-600 border-blue-200 hover:bg-blue-50">
                          <ArrowRightCircle className="h-3.5 w-3.5 mr-1" /> Book
                        </Button>
                        <Button size="icon-sm" variant="ghost" onClick={() => openEdit(q.id)}><Pencil className="h-3.5 w-3.5" /></Button>
                        <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => setDeleteId(q.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Quotation?</AlertDialogTitle>
            <AlertDialogDescription>This will permanently remove the quotation and its charge lines.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteQuotation(deleteId!); toast.success('Quotation deleted'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
