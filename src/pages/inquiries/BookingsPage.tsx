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
import { bookingSchema, type BookingFormData } from '@/lib/schemas'
import { ClipboardCheck, Plus, Pencil, Trash2, Ship } from 'lucide-react'
import { toast } from 'sonner'

const STATUS_BADGE: Record<string, string> = {
  DRAFT: 'bg-slate-50 text-slate-700 border-slate-200',
  CONFIRMED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  ON_HOLD: 'bg-amber-50 text-amber-700 border-amber-200',
  IN_TRANSIT: 'bg-blue-50 text-blue-700 border-blue-200',
  DELIVERED: 'bg-purple-50 text-purple-700 border-purple-200',
  CANCELLED: 'bg-red-50 text-red-700 border-red-200',
}

export function BookingsPage() {
  const navigate = useNavigate()
  const {
    companies, branches, customers, users, quotations, bookings,
    addBooking, updateBooking, deleteBooking, addShipment,
  } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      company_id: companies[0]?.id ?? '', branch_id: '', doc_no: `BK-${new Date().getFullYear().toString().slice(-2)}-${String(Date.now()).slice(-5)}`,
      quotation_id: '', customer_id: '', shipper_id: '', consignee_id: '',
      service_type: 'FCL', incoterm: 'CIF', etd: '', eta: '',
      status: 'CONFIRMED', booked_by: users[0]?.id ?? '', currency: 'USD', total_value: 0,
    },
  })

  const watchedCompany = useWatch({ control: form.control, name: 'company_id' })
  const filteredBranches = branches.filter((b) => b.company_id === watchedCompany)
  const filteredCustomers = customers.filter((c) => c.company_id === watchedCompany)
  const filteredQuotes = quotations.filter((q) => q.company_id === watchedCompany)
  const filteredUsers = users.filter((u) => u.company_id === watchedCompany)

  function openCreate() {
    setEditTarget(null)
    const compId = companies[0]?.id ?? ''
    form.reset({
      company_id: compId, branch_id: branches.find((b) => b.company_id === compId)?.id ?? '',
      doc_no: `BK-${new Date().getFullYear().toString().slice(-2)}-${String(Date.now()).slice(-5)}`,
      quotation_id: '', customer_id: '', shipper_id: '', consignee_id: '',
      service_type: 'FCL', incoterm: 'CIF', etd: '', eta: '',
      status: 'CONFIRMED', booked_by: users[0]?.id ?? '', currency: 'USD', total_value: 0,
    })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const b = bookings.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({
      company_id: b.company_id, branch_id: b.branch_id, doc_no: b.doc_no,
      quotation_id: b.quotation_id ?? '', customer_id: b.customer_id,
      shipper_id: b.shipper_id, consignee_id: b.consignee_id,
      service_type: b.service_type, incoterm: b.incoterm,
      etd: b.etd ? b.etd.slice(0, 10) : '', eta: b.eta ? b.eta.slice(0, 10) : '',
      status: b.status, booked_by: b.booked_by, currency: b.currency, total_value: b.total_value,
    })
    setDialogOpen(true)
  }

  function onSubmit(data: BookingFormData) {
    if (editTarget) {
      updateBooking(editTarget, data)
      toast.success('Booking updated')
    } else {
      addBooking({ ...data, created_by: 'usr-001' })
      toast.success('Booking created')
    }
    setDialogOpen(false)
  }

  function handleDispatchShipment(bookingId: string) {
    const b = bookings.find((x) => x.id === bookingId)
    if (!b) return
    const mode = b.service_type.includes('AIR') ? 'air' : b.service_type === 'FTL' || b.service_type === 'LTL' ? 'road' : 'sea'
    addShipment({
      company_id: b.company_id,
      branch_id: b.branch_id,
      doc_no: `SHP-${new Date().getFullYear().toString().slice(-2)}-${String(Date.now()).slice(-6)}`,
      booking_id: b.id,
      mode,
      status: 'CREATED',
      current_location: 'Origin Gate — Pending Dispatch',
      eta_revised: b.eta,
      created_by: 'usr-001',
    })
    updateBooking(b.id, { status: 'IN_TRANSIT' })
    toast.success(`Shipment created from ${b.doc_no}`)
    navigate('/shipments')
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Bookings Management</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Confirmed freight bookings linking quotations, shippers, consignees, and shipments</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
            <Plus className="h-4 w-4 mr-1.5" /> New Booking
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editTarget ? 'Edit Booking' : 'Create Freight Booking'}</DialogTitle>
              <DialogDescription>Assign quotation, shipper, consignee, and schedule</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormField control={form.control} name="company_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company *</FormLabel>
                      <Select onValueChange={(v) => { field.onChange(v); form.setValue('branch_id', ''); form.setValue('customer_id', '') }} value={field.value}>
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
                    <FormItem><FormLabel>Booking No. *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="quotation_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Source Quotation</FormLabel>
                      <Select onValueChange={(v) => {
                        field.onChange(v)
                        const q = quotations.find((x) => x.id === v)
                        if (q) {
                          form.setValue('customer_id', q.customer_id)
                          form.setValue('shipper_id', q.customer_id)
                          form.setValue('currency', q.currency)
                          form.setValue('total_value', q.total)
                        }
                      }} value={field.value ?? ''}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Optional quote" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredQuotes.map((q) => <SelectItem key={q.id} value={q.id}>{q.doc_no} ({q.currency} {q.total.toLocaleString()})</SelectItem>)}</SelectContent>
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
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="shipper_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Shipper *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select shipper" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredCustomers.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="consignee_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Consignee *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select consignee" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredCustomers.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  <FormField control={form.control} name="service_type" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Service *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>{['FCL', 'LCL', 'AIR_EXPRESS', 'AIR_FREIGHT', 'FTL', 'LTL', 'WAREHOUSING', 'DOOR_TO_DOOR'].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="incoterm" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Incoterm *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>{['EXW', 'FOB', 'CIF', 'CFR', 'DAP', 'DDP', 'FCA', 'CPT', 'CIP', 'DPU'].map((i) => <SelectItem key={i} value={i}>{i}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="etd" render={({ field }) => (
                    <FormItem><FormLabel>ETD</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="eta" render={({ field }) => (
                    <FormItem><FormLabel>ETA</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  <FormField control={form.control} name="booked_by" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Booked By *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Handler" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredUsers.map((u) => <SelectItem key={u.id} value={u.id}>{u.full_name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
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
                  <FormField control={form.control} name="total_value" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Value *</FormLabel>
                      <FormControl><Input type="number" step="0.01" value={field.value} onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="status" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>{['DRAFT', 'CONFIRMED', 'ON_HOLD', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED'].map((s) => <SelectItem key={s} value={s}>{s.replace(/_/g, ' ')}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Create Booking'}</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
      <Separator />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Booking Register</CardTitle>
          <CardDescription>{bookings.length} bookings • {bookings.filter((b) => b.status === 'CONFIRMED').length} ready for shipment</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking No.</TableHead>
                <TableHead>Shipper → Consignee</TableHead>
                <TableHead>Service / Term</TableHead>
                <TableHead>ETD / ETA</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((b) => {
                const shipper = customers.find((c) => c.id === b.shipper_id)
                const consignee = customers.find((c) => c.id === b.consignee_id)
                return (
                  <TableRow key={b.id}>
                    <TableCell className="font-mono text-xs font-medium">{b.doc_no}</TableCell>
                    <TableCell className="text-xs text-slate-800">{shipper?.name ?? '—'} → {consignee?.name ?? '—'}</TableCell>
                    <TableCell><Badge variant="outline" className="text-xs">{b.service_type} · {b.incoterm}</Badge></TableCell>
                    <TableCell className="text-xs text-slate-600">
                      {b.etd ? new Date(b.etd).toLocaleDateString() : '—'} → {b.eta ? new Date(b.eta).toLocaleDateString() : '—'}
                    </TableCell>
                    <TableCell className="font-semibold text-sm">{b.currency} {b.total_value.toLocaleString()}</TableCell>
                    <TableCell><Badge className={`text-xs ${STATUS_BADGE[b.status]}`}>{b.status.replace(/_/g, ' ')}</Badge></TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button size="xs" variant="outline" onClick={() => handleDispatchShipment(b.id)} className="text-blue-600 border-blue-200 hover:bg-blue-50">
                          <Ship className="h-3.5 w-3.5 mr-1" /> Ship
                        </Button>
                        <Button size="icon-sm" variant="ghost" onClick={() => openEdit(b.id)}><Pencil className="h-3.5 w-3.5" /></Button>
                        <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => setDeleteId(b.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <div className="flex gap-6 text-sm text-muted-foreground px-1">
        <span className="flex items-center gap-1.5"><ClipboardCheck className="h-3.5 w-3.5" />Total Bookings: {bookings.length}</span>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Booking?</AlertDialogTitle>
            <AlertDialogDescription>This will permanently remove the booking record.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteBooking(deleteId!); toast.success('Booking deleted'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
