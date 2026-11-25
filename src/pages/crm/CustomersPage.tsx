import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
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
import { defaultSalesStages } from '@/data/crm/SalesStage'
import { customerSchema, leadSchema, opportunitySchema, type CustomerFormData, type LeadFormData, type OpportunityFormData } from '@/lib/schemas'
import { Users, Plus, Pencil, Trash2, DollarSign, UserPlus, TrendingUp, Target } from 'lucide-react'
import { toast } from 'sonner'

const TYPE_BADGE: Record<string, string> = {
  SHIPPER: 'bg-blue-50 text-blue-700 border-blue-200',
  CONSIGNEE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  BOTH: 'bg-violet-50 text-violet-700 border-violet-200',
}

export function CustomersPage() {
  const {
    companies, branches, users, customers, leads, opportunities,
    addCustomer, updateCustomer, deleteCustomer,
    addLead, deleteLead, convertLeadToCustomer,
    addOpportunity, deleteOpportunity,
  } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [leadOpen, setLeadOpen] = useState(false)
  const [oppOpen, setOppOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<CustomerFormData>({
    resolver: zodResolver(customerSchema),
    defaultValues: { company_id: companies[0]?.id ?? '', name: '', customer_type: 'SHIPPER', tax_id: '', credit_limit: 0, credit_currency: 'USD', payment_terms_days: 30, owner_user_id: '', status: 'active' },
  })

  const leadForm = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: { company_id: companies[0]?.id ?? '', branch_id: branches[0]?.id ?? '', company_name: '', contact_name: '', email: '', phone: '', source: 'WEB', status: 'NEW', score: 70, assigned_to: users[0]?.id ?? '' },
  })

  const oppForm = useForm<OpportunityFormData>({
    resolver: zodResolver(opportunitySchema),
    defaultValues: { company_id: companies[0]?.id ?? '', branch_id: branches[0]?.id ?? '', customer_id: customers[0]?.id ?? '', stage_id: defaultSalesStages[0]?.id ?? '', title: '', expected_value: 50000, currency: 'USD', probability: 50, expected_close_date: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10), owner_user_id: users[0]?.id ?? '' },
  })

  const watchedCompany = useWatch({ control: form.control, name: 'company_id' })
  const filteredUsers = users.filter((u) => u.company_id === watchedCompany)

  function openCreate() {
    setEditTarget(null)
    form.reset({ company_id: companies[0]?.id ?? '', name: '', customer_type: 'SHIPPER', tax_id: '', credit_limit: 0, credit_currency: 'USD', payment_terms_days: 30, owner_user_id: '', status: 'active' })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const c = customers.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({ company_id: c.company_id, name: c.name, customer_type: c.customer_type, tax_id: c.tax_id ?? '', credit_limit: c.credit_limit, credit_currency: c.credit_currency, payment_terms_days: c.payment_terms_days, owner_user_id: c.owner_user_id ?? '', status: c.status })
    setDialogOpen(true)
  }

  function onSubmit(data: CustomerFormData) {
    if (editTarget) {
      updateCustomer(editTarget, data)
      toast.success('Customer updated')
    } else {
      addCustomer({ ...data, created_by: 'usr-001' })
      toast.success('Customer registered')
    }
    setDialogOpen(false)
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">CRM & Sales Pipeline</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Manage Leads, Sales Opportunities, and Customer Accounts</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Dialog open={leadOpen} onOpenChange={setLeadOpen}>
            <DialogTrigger className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'cursor-pointer')}>
              <UserPlus className="h-4 w-4 mr-1.5" /> Add Lead
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader><DialogTitle>Create Sales Lead</DialogTitle><DialogDescription>Capture inbound or outbound prospect</DialogDescription></DialogHeader>
              <Form {...leadForm}>
                <form onSubmit={leadForm.handleSubmit((d) => { addLead({ ...d, created_by: 'usr-001' }); toast.success('Lead added'); setLeadOpen(false); leadForm.reset() })} className="space-y-4 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={leadForm.control} name="company_id" render={({ field }) => (
                      <FormItem><FormLabel>Company *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={leadForm.control} name="branch_id" render={({ field }) => (
                      <FormItem><FormLabel>Branch *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{branches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={leadForm.control} name="company_name" render={({ field }) => (
                    <FormItem><FormLabel>Prospect Company *</FormLabel><FormControl><Input placeholder="Mahindra Heavy Engineering" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={leadForm.control} name="contact_name" render={({ field }) => (
                      <FormItem><FormLabel>Contact Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={leadForm.control} name="email" render={({ field }) => (
                      <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <FormField control={leadForm.control} name="source" render={({ field }) => (
                      <FormItem><FormLabel>Source *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{['REFERRAL', 'WEB', 'EVENT', 'COLD_OUTREACH', 'PARTNER'].map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={leadForm.control} name="score" render={({ field }) => (
                      <FormItem><FormLabel>Score</FormLabel><FormControl><Input type="number" value={field.value} onChange={(e) => field.onChange(Number(e.target.value || 0))} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={leadForm.control} name="assigned_to" render={({ field }) => (
                      <FormItem><FormLabel>Owner</FormLabel><Select onValueChange={field.onChange} value={field.value ?? ''}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{users.map((u) => <SelectItem key={u.id} value={u.id}>{u.full_name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setLeadOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">Save Lead</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>

          <Dialog open={oppOpen} onOpenChange={setOppOpen}>
            <DialogTrigger className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'cursor-pointer')}>
              <Target className="h-4 w-4 mr-1.5" /> Add Opportunity
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader><DialogTitle>New Sales Opportunity</DialogTitle><DialogDescription>Track deal value, stage, and close date</DialogDescription></DialogHeader>
              <Form {...oppForm}>
                <form onSubmit={oppForm.handleSubmit((d) => { addOpportunity({ ...d, created_by: 'usr-001' }); toast.success('Opportunity created'); setOppOpen(false); oppForm.reset() })} className="space-y-4 pt-2">
                  <FormField control={oppForm.control} name="title" render={({ field }) => (
                    <FormItem><FormLabel>Deal Title *</FormLabel><FormControl><Input placeholder="Annual Ocean Freight Contract" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={oppForm.control} name="customer_id" render={({ field }) => (
                      <FormItem><FormLabel>Customer *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{customers.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={oppForm.control} name="stage_id" render={({ field }) => (
                      <FormItem><FormLabel>Sales Stage *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{defaultSalesStages.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <FormField control={oppForm.control} name="expected_value" render={({ field }) => (
                      <FormItem><FormLabel>Value *</FormLabel><FormControl><Input type="number" value={field.value} onChange={(e) => field.onChange(Number(e.target.value || 0))} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={oppForm.control} name="probability" render={({ field }) => (
                      <FormItem><FormLabel>Prob % *</FormLabel><FormControl><Input type="number" value={field.value} onChange={(e) => field.onChange(Number(e.target.value || 0))} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={oppForm.control} name="expected_close_date" render={({ field }) => (
                      <FormItem><FormLabel>Close Date *</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setOppOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">Create Deal</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
              <Plus className="h-4 w-4 mr-1.5" /> Add Customer
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>{editTarget ? 'Edit Customer' : 'Register New Customer'}</DialogTitle>
                <DialogDescription>Set up shipper/consignee profile with credit and payment terms</DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                  <FormField control={form.control} name="company_id" render={({ field }) => (
                    <FormItem><FormLabel>Company *</FormLabel><Select onValueChange={(v) => { field.onChange(v); form.setValue('owner_user_id', '') }} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select company" /></SelectTrigger></FormControl><SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem><FormLabel>Customer Name *</FormLabel><FormControl><Input placeholder="Tata Steel International Ltd." {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="customer_type" render={({ field }) => (
                      <FormItem><FormLabel>Type *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent><SelectItem value="SHIPPER">Shipper</SelectItem><SelectItem value="CONSIGNEE">Consignee</SelectItem><SelectItem value="BOTH">Both</SelectItem></SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="tax_id" render={({ field }) => (
                    <FormItem><FormLabel>Tax ID / GST</FormLabel><FormControl><Input placeholder="27AABCT3518Q1ZV" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <FormField control={form.control} name="credit_limit" render={({ field }) => (
                      <FormItem><FormLabel>Credit Limit *</FormLabel><FormControl><Input type="number" step="1000" value={field.value} onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="credit_currency" render={({ field }) => (
                      <FormItem><FormLabel>Currency *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{['USD', 'EUR', 'SGD', 'INR', 'AED'].map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="payment_terms_days" render={({ field }) => (
                      <FormItem><FormLabel>Terms (Days) *</FormLabel><FormControl><Input type="number" value={field.value} onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="owner_user_id" render={({ field }) => (
                    <FormItem><FormLabel>Account Manager</FormLabel><Select onValueChange={field.onChange} value={field.value ?? ''}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Assign account manager" /></SelectTrigger></FormControl><SelectContent>{filteredUsers.map((u) => <SelectItem key={u.id} value={u.id}>{u.full_name} ({u.user_type.replace(/_/g, ' ')})</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="status" render={({ field }) => (
                    <FormItem><FormLabel>Status *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent><SelectItem value="active">Active</SelectItem><SelectItem value="inactive">Inactive</SelectItem><SelectItem value="suspended">Suspended</SelectItem></SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Register'}</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Separator />

      <Tabs defaultValue="customers">
        <TabsList>
          <TabsTrigger value="customers"><Users className="h-3.5 w-3.5 mr-1.5" />Customers ({customers.length})</TabsTrigger>
          <TabsTrigger value="leads"><UserPlus className="h-3.5 w-3.5 mr-1.5" />Leads ({leads.length})</TabsTrigger>
          <TabsTrigger value="opportunities"><TrendingUp className="h-3.5 w-3.5 mr-1.5" />Opportunities ({opportunities.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="customers" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Customer Master</CardTitle><CardDescription>{customers.length} accounts • {customers.filter((c) => c.status === 'active').length} active</CardDescription></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Type</TableHead><TableHead>Tax ID</TableHead><TableHead>Credit Limit</TableHead><TableHead>Terms</TableHead><TableHead>Manager</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                <TableBody>
                  {customers.map((cust) => {
                    const manager = users.find((u) => u.id === cust.owner_user_id)
                    return (
                      <TableRow key={cust.id}>
                        <TableCell className="font-medium text-slate-900">{cust.name}</TableCell>
                        <TableCell><Badge className={`text-xs ${TYPE_BADGE[cust.customer_type]}`}>{cust.customer_type}</Badge></TableCell>
                        <TableCell className="font-mono text-xs text-slate-600">{cust.tax_id ?? '—'}</TableCell>
                        <TableCell className="text-sm"><span className="flex items-center gap-0.5"><DollarSign className="h-3 w-3 text-slate-400" />{cust.credit_limit.toLocaleString()} {cust.credit_currency}</span></TableCell>
                        <TableCell className="text-sm">{cust.payment_terms_days}d</TableCell>
                        <TableCell className="text-sm text-slate-600">{manager?.full_name ?? '—'}</TableCell>
                        <TableCell><Badge className={cust.status === 'active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}>{cust.status}</Badge></TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button size="icon-sm" variant="ghost" onClick={() => openEdit(cust.id)}><Pencil className="h-3.5 w-3.5" /></Button>
                            <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => setDeleteId(cust.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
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

        <TabsContent value="leads" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Sales Leads</CardTitle><CardDescription>Qualify prospects and convert directly to Customers</CardDescription></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Company</TableHead><TableHead>Contact</TableHead><TableHead>Source</TableHead><TableHead>Score</TableHead><TableHead>Owner</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                <TableBody>
                  {leads.map((l) => {
                    const owner = users.find((u) => u.id === l.assigned_to)
                    return (
                      <TableRow key={l.id}>
                        <TableCell className="font-medium text-slate-900">{l.company_name}</TableCell>
                        <TableCell className="text-xs text-slate-600">{l.contact_name ?? '—'} {l.email ? `(${l.email})` : ''}</TableCell>
                        <TableCell><Badge variant="outline" className="text-xs">{l.source}</Badge></TableCell>
                        <TableCell className="font-mono text-xs font-semibold">{l.score}/100</TableCell>
                        <TableCell className="text-xs text-slate-600">{owner?.full_name ?? '—'}</TableCell>
                        <TableCell><Badge className={l.status === 'CONVERTED' ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}>{l.status}</Badge></TableCell>
                        <TableCell className="text-right space-x-1">
                          {l.status !== 'CONVERTED' && (
                            <Button size="xs" variant="outline" className="text-emerald-700 border-emerald-200 hover:bg-emerald-50" onClick={() => { convertLeadToCustomer(l.id); toast.success(`${l.company_name} converted to Customer`) }}>
                              Convert
                            </Button>
                          )}
                          <Button size="icon-sm" variant="ghost" className="text-red-500" onClick={() => { deleteLead(l.id); toast.success('Lead deleted') }}><Trash2 className="h-3.5 w-3.5" /></Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="opportunities" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Sales Opportunities</CardTitle><CardDescription>Total pipeline: ${opportunities.reduce((s, o) => s + o.expected_value, 0).toLocaleString()}</CardDescription></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Deal Title</TableHead><TableHead>Customer</TableHead><TableHead>Stage</TableHead><TableHead>Value</TableHead><TableHead>Prob.</TableHead><TableHead>Close Date</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                <TableBody>
                  {opportunities.map((o) => {
                    const cust = customers.find((c) => c.id === o.customer_id)
                    const stage = defaultSalesStages.find((s) => s.id === o.stage_id)
                    return (
                      <TableRow key={o.id}>
                        <TableCell className="font-medium text-slate-900">{o.title}</TableCell>
                        <TableCell className="text-xs text-slate-600">{cust?.name ?? '—'}</TableCell>
                        <TableCell><Badge variant="outline" className="text-xs">{stage?.name ?? o.stage_id}</Badge></TableCell>
                        <TableCell className="font-semibold text-sm">{o.currency} {o.expected_value.toLocaleString()}</TableCell>
                        <TableCell className="font-mono text-xs">{o.probability}%</TableCell>
                        <TableCell className="text-xs text-slate-600">{o.expected_close_date}</TableCell>
                        <TableCell className="text-right">
                          <Button size="icon-sm" variant="ghost" className="text-red-500" onClick={() => { deleteOpportunity(o.id); toast.success('Opportunity deleted') }}><Trash2 className="h-3.5 w-3.5" /></Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>Delete Customer?</AlertDialogTitle><AlertDialogDescription>This will permanently remove the customer account.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteCustomer(deleteId!); toast.success('Customer removed'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
