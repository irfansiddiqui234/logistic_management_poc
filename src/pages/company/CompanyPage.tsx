import { useState } from 'react'
import { useForm } from 'react-hook-form'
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
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from '@/components/ui/form'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store'
import { companySchema, type CompanyFormData } from '@/lib/schemas'
import { Building2, Plus, Pencil, Trash2, Calendar, DollarSign, Globe, CheckCircle2 } from 'lucide-react'
import { toast } from 'sonner'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'

export function CompanyPage() {
  const { companies, branches, departments, addCompany, updateCompany, deleteCompany } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<CompanyFormData>({
    resolver: zodResolver(companySchema),
    defaultValues: { name: '', tax_id: '', base_currency: 'USD', fiscal_year_start: '', status: 'active' },
  })

  function openCreate() {
    setEditTarget(null)
    form.reset({ name: '', tax_id: '', base_currency: 'USD', fiscal_year_start: '', status: 'active' })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const c = companies.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({ name: c.name, tax_id: c.tax_id, base_currency: c.base_currency, fiscal_year_start: c.fiscal_year_start, status: c.status })
    setDialogOpen(true)
  }

  function onSubmit(data: CompanyFormData) {
    if (editTarget) {
      updateCompany(editTarget, data)
      toast.success('Company updated successfully')
    } else {
      addCompany({ ...data, created_by: 'usr-001' })
      toast.success('Company registered successfully')
    }
    setDialogOpen(false)
  }

  function confirmDelete() {
    if (!deleteId) return
    deleteCompany(deleteId)
    toast.success('Company removed')
    setDeleteId(null)
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Legal Entities</CardTitle>
            <Building2 className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold text-slate-900">{companies.length}</p></CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Branches</CardTitle>
            <Globe className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold text-slate-900">{branches.length}</p></CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Departments</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-violet-500" />
          </CardHeader>
          <CardContent><p className="text-2xl font-bold text-slate-900">{departments.length}</p></CardContent>
        </Card>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Company Management</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Manage multi-tenant corporate entities, base currencies, and fiscal year configurations</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
            <Plus className="h-4 w-4 mr-1.5" /> Add Company Entity
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{editTarget ? 'Edit Company' : 'Register New Legal Entity'}</DialogTitle>
              <DialogDescription>Configure multi-tenant organizational record with tax and currency baseline</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Legal Entity Name *</FormLabel>
                    <FormControl><Input placeholder="Apex Global Logistics Inc." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="tax_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tax / EIN ID *</FormLabel>
                      <FormControl><Input placeholder="US-EIN-123456789" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="base_currency" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Base Currency *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="USD" /></SelectTrigger></FormControl>
                        <SelectContent>
                          {['USD', 'EUR', 'GBP', 'SGD', 'INR', 'AED', 'CNY', 'JPY', 'AUD'].map((c) => (
                            <SelectItem key={c} value={c}>{c}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="fiscal_year_start" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fiscal Year Start *</FormLabel>
                      <FormControl><Input type="date" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="status" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="inactive">Inactive</SelectItem>
                          <SelectItem value="suspended">Suspended</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Register Entity'}</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <Separator />

      {/* Table */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Registered Legal Entities</CardTitle>
          <CardDescription>Multi-tenant company registry with fiscal and tax configuration</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company Name</TableHead>
                <TableHead>Tax ID</TableHead>
                <TableHead>Currency</TableHead>
                <TableHead>Fiscal Start</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Branches</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {companies.map((c) => (
                <TableRow key={c.id}>
                  <TableCell className="font-medium text-slate-900">{c.name}</TableCell>
                  <TableCell className="font-mono text-xs text-slate-600">{c.tax_id}</TableCell>
                  <TableCell><Badge variant="outline" className="font-mono">{c.base_currency}</Badge></TableCell>
                  <TableCell className="text-slate-600 text-sm">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{c.fiscal_year_start}</span>
                  </TableCell>
                  <TableCell>
                    <Badge className={c.status === 'active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}>
                      {c.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{branches.filter((b) => b.company_id === c.id).length}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button size="icon-sm" variant="ghost" onClick={() => openEdit(c.id)}><Pencil className="h-3.5 w-3.5" /></Button>
                      <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => setDeleteId(c.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Stats footer */}
      <div className="flex gap-6 text-sm text-muted-foreground px-1">
        <span className="flex items-center gap-1.5"><DollarSign className="h-3.5 w-3.5" />Currencies: {[...new Set(companies.map((c) => c.base_currency))].join(', ')}</span>
        <span>Active: {companies.filter((c) => c.status === 'active').length} / {companies.length}</span>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Company?</AlertDialogTitle>
            <AlertDialogDescription>This will permanently remove the company and may affect linked branches, departments, and users.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
