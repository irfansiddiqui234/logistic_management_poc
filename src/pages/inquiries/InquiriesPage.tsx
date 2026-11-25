import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from '@/components/ui/form'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store'
import { inquirySchema, type InquiryFormData } from '@/lib/schemas'
import { FileSearch, Plus, Pencil, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import type { InquiryStatus } from '@/data/types'

const STATUS_COLORS: Record<InquiryStatus, string> = {
  NEW: 'bg-blue-50 text-blue-700 border-blue-200',
  ASSIGNED: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  IN_PROGRESS: 'bg-amber-50 text-amber-700 border-amber-200',
  QUOTED: 'bg-purple-50 text-purple-700 border-purple-200',
  WON: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  LOST: 'bg-red-50 text-red-700 border-red-200',
  CLOSED: 'bg-slate-50 text-slate-700 border-slate-200',
}

const PRIORITY_COLORS: Record<string, string> = {
  LOW: 'bg-slate-50 text-slate-600',
  NORMAL: 'bg-blue-50 text-blue-600',
  HIGH: 'bg-orange-50 text-orange-700',
  URGENT: 'bg-red-50 text-red-700',
}

export function InquiriesPage() {
  const { companies, branches, customers, users, inquiries, addInquiry, updateInquiry, deleteInquiry } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      company_id: companies[0]?.id ?? '', branch_id: '', doc_no: `INQ-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`,
      source: 'EMAIL', customer_id: '', contact_name: '', contact_email: '', contact_phone: '',
      service_type: 'FCL', origin_port_code: '', destination_port_code: '', cargo_summary: '',
      status: 'NEW', priority: 'NORMAL', received_at: new Date().toISOString().slice(0, 10), assigned_to: '',
    },
  })

  const watchedCompany = useWatch({ control: form.control, name: 'company_id' })
  const filteredBranches = branches.filter((b) => b.company_id === watchedCompany)
  const filteredCustomers = customers.filter((c) => c.company_id === watchedCompany)
  const filteredUsers = users.filter((u) => u.company_id === watchedCompany)

  function openCreate() {
    setEditTarget(null)
    form.reset({
      company_id: companies[0]?.id ?? '', branch_id: branches.find((b) => b.company_id === companies[0]?.id)?.id ?? '',
      doc_no: `INQ-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`,
      source: 'EMAIL', customer_id: '', contact_name: '', contact_email: '', contact_phone: '',
      service_type: 'FCL', origin_port_code: '', destination_port_code: '', cargo_summary: '',
      status: 'NEW', priority: 'NORMAL', received_at: new Date().toISOString().slice(0, 10), assigned_to: '',
    })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const inq = inquiries.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({
      company_id: inq.company_id, branch_id: inq.branch_id, doc_no: inq.doc_no,
      source: inq.source, customer_id: inq.customer_id ?? '', contact_name: inq.contact_name ?? '',
      contact_email: inq.contact_email ?? '', contact_phone: inq.contact_phone ?? '',
      service_type: inq.service_type, origin_port_code: inq.origin_port_code ?? '',
      destination_port_code: inq.destination_port_code ?? '', cargo_summary: inq.cargo_summary,
      status: inq.status, priority: inq.priority,
      received_at: inq.received_at.slice(0, 10), assigned_to: inq.assigned_to ?? '',
      incoterm: inq.incoterm,
    })
    setDialogOpen(true)
  }

  function onSubmit(data: InquiryFormData) {
    if (editTarget) {
      updateInquiry(editTarget, data)
      toast.success('Inquiry updated')
    } else {
      addInquiry({ ...data, created_by: 'usr-001' })
      toast.success('Inquiry created')
    }
    setDialogOpen(false)
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Inquiries & RFQs</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Ocean/Air freight requests, cargo specifications, and booking conversions</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
            <Plus className="h-4 w-4 mr-1.5" /> New Inquiry
          </DialogTrigger>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editTarget ? 'Edit Inquiry' : 'New Freight Inquiry / RFQ'}</DialogTitle>
              <DialogDescription>Link customer, assign handler, and define cargo scope</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormField control={form.control} name="company_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company *</FormLabel>
                      <Select onValueChange={(v) => { field.onChange(v); form.setValue('branch_id', ''); form.setValue('customer_id', ''); form.setValue('assigned_to', '') }} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                        <SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="branch_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Branch *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredBranches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="doc_no" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Doc No. *</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Customer — real data dropdown */}
                  <FormField control={form.control} name="customer_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Customer</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value ?? ''}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select customer" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredCustomers.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="source" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Source *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          {['WEB', 'EMAIL', 'PHONE', 'WHATSAPP', 'WALK_IN'].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="contact_name" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Name *</FormLabel>
                      <FormControl><Input placeholder="Vikram Singhania" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="contact_email" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Email *</FormLabel>
                      <FormControl><Input type="email" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormField control={form.control} name="service_type" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Service *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          {['FCL', 'LCL', 'AIR_EXPRESS', 'AIR_FREIGHT', 'FTL', 'LTL', 'WAREHOUSING', 'DOOR_TO_DOOR'].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="priority" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Priority *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          {['LOW', 'NORMAL', 'HIGH', 'URGENT'].map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="status" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          {['NEW', 'ASSIGNED', 'IN_PROGRESS', 'QUOTED', 'WON', 'LOST', 'CLOSED'].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="origin_port_code" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Origin Port</FormLabel>
                      <FormControl><Input placeholder="INBOM" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="destination_port_code" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Destination Port</FormLabel>
                      <FormControl><Input placeholder="AEJEA" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                {/* Assigned user — real employee dropdown */}
                <FormField control={form.control} name="assigned_to" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Assigned To</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value ?? ''}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Assign handler" /></SelectTrigger></FormControl>
                      <SelectContent>{filteredUsers.map((u) => <SelectItem key={u.id} value={u.id}>{u.full_name} — {u.user_type.replace(/_/g, ' ')}</SelectItem>)}</SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="cargo_summary" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cargo Summary *</FormLabel>
                    <FormControl><Textarea placeholder="4 x 40ft High Cube containers of Hot Rolled Steel Coils" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Create Inquiry'}</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
      <Separator />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Inquiry Register</CardTitle>
          <CardDescription>{inquiries.length} total • {inquiries.filter((i) => i.status === 'NEW' || i.status === 'IN_PROGRESS').length} active</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Doc No.</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Handler</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inquiries.map((inq) => {
                const customer = customers.find((c) => c.id === inq.customer_id)
                const handler = users.find((u) => u.id === inq.assigned_to)
                return (
                  <TableRow key={inq.id}>
                    <TableCell className="font-mono text-xs font-medium">{inq.doc_no}</TableCell>
                    <TableCell className="text-sm text-slate-900">{customer?.name ?? inq.contact_name ?? '—'}</TableCell>
                    <TableCell><Badge variant="outline" className="text-xs">{inq.service_type}</Badge></TableCell>
                    <TableCell className="text-xs text-slate-600">{inq.origin_port_code ?? '—'} → {inq.destination_port_code ?? '—'}</TableCell>
                    <TableCell><Badge className={`text-xs ${PRIORITY_COLORS[inq.priority]}`}>{inq.priority}</Badge></TableCell>
                    <TableCell><Badge className={`text-xs ${STATUS_COLORS[inq.status]}`}>{inq.status}</Badge></TableCell>
                    <TableCell className="text-xs text-slate-600">{handler?.full_name ?? '—'}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button size="icon-sm" variant="ghost" onClick={() => openEdit(inq.id)}><Pencil className="h-3.5 w-3.5" /></Button>
                        <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => setDeleteId(inq.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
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
        <span className="flex items-center gap-1.5"><FileSearch className="h-3.5 w-3.5" />Total: {inquiries.length}</span>
        <span>Won: {inquiries.filter((i) => i.status === 'WON').length} | Lost: {inquiries.filter((i) => i.status === 'LOST').length}</span>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Inquiry?</AlertDialogTitle>
            <AlertDialogDescription>This will permanently remove the inquiry record.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteInquiry(deleteId!); toast.success('Inquiry deleted'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
