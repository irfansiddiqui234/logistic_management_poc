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
import { Switch } from '@/components/ui/switch'
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from '@/components/ui/form'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store'
import { userSchema, type UserFormData } from '@/lib/schemas'
import { Users, Plus, Pencil, Trash2, ShieldCheck, Mail, Phone, Building } from 'lucide-react'
import { toast } from 'sonner'
import type { UserType } from '@/data/types'

const USER_TYPES: UserType[] = [
  'SUPER_ADMIN', 'COMPANY_DIRECTOR', 'SALES_MANAGER', 'SALES_EXECUTIVE',
  'INQUIRY_DESK', 'PRICING_OFFICER', 'BOOKING_EXECUTIVE', 'OPERATIONS_MANAGER',
  'DISPATCHER', 'WAREHOUSE_MANAGER', 'WAREHOUSE_STAFF', 'INVENTORY_CONTROLLER',
  'DOCUMENTATION_EXECUTIVE', 'FINANCE_CONTROLLER', 'ACCOUNTANT', 'ANALYST',
  'DRIVER', 'CUSTOMER_PORTAL', 'VENDOR_PORTAL',
]

function userTypeBadge(t: UserType) {
  const colors: Record<string, string> = {
    SUPER_ADMIN: 'bg-red-50 text-red-700 border-red-200',
    COMPANY_DIRECTOR: 'bg-purple-50 text-purple-700 border-purple-200',
    SALES_MANAGER: 'bg-blue-50 text-blue-700 border-blue-200',
    FINANCE_CONTROLLER: 'bg-amber-50 text-amber-700 border-amber-200',
    OPERATIONS_MANAGER: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    WAREHOUSE_MANAGER: 'bg-orange-50 text-orange-700 border-orange-200',
  }
  return colors[t] ?? 'bg-slate-50 text-slate-700 border-slate-200'
}

export function EmployeesPage() {
  const { companies, branches, departments, users, addUser, updateUser, deleteUser } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      company_id: companies[0]?.id ?? '', branch_id: '', department_id: '',
      user_type: 'SALES_EXECUTIVE', full_name: '', email: '', phone: '',
      status: 'active', mfa_enabled: false,
    },
  })

  const watchedCompany = useWatch({ control: form.control, name: 'company_id' })
  const filteredBranches = branches.filter((b) => b.company_id === watchedCompany)
  const watchedBranch = useWatch({ control: form.control, name: 'branch_id' })
  const filteredDepts = departments.filter((d) => d.branch_id === watchedBranch)

  function openCreate() {
    setEditTarget(null)
    form.reset({ company_id: companies[0]?.id ?? '', branch_id: '', department_id: '', user_type: 'SALES_EXECUTIVE', full_name: '', email: '', phone: '', status: 'active', mfa_enabled: false })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const u = users.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({ company_id: u.company_id, branch_id: u.branch_id, department_id: u.department_id ?? '', user_type: u.user_type, full_name: u.full_name, email: u.email, phone: u.phone ?? '', status: u.status, mfa_enabled: u.mfa_enabled })
    setDialogOpen(true)
  }

  function onSubmit(data: UserFormData) {
    if (editTarget) {
      updateUser(editTarget, data)
      toast.success('Employee updated')
    } else {
      addUser({ ...data, created_by: 'usr-001' })
      toast.success('Employee account created')
    }
    setDialogOpen(false)
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Staff Directory & Access Control</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Internal company employees, user types, MFA security status, and branch assignments</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
            <Plus className="h-4 w-4 mr-1.5" /> Add Employee
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{editTarget ? 'Edit Employee' : 'Create Employee Account'}</DialogTitle>
              <DialogDescription>Assign branch, department, role type, and MFA settings</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                {/* Company → Branch → Department cascade */}
                <FormField control={form.control} name="company_id" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company *</FormLabel>
                    <Select onValueChange={(v) => { field.onChange(v); form.setValue('branch_id', ''); form.setValue('department_id', '') }} value={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select company" /></SelectTrigger></FormControl>
                      <SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="branch_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Branch *</FormLabel>
                      <Select onValueChange={(v) => { field.onChange(v); form.setValue('department_id', '') }} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select branch" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredBranches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="department_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Department</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value ?? ''}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Optional" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredDepts.map((d) => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="user_type" render={({ field }) => (
                  <FormItem>
                    <FormLabel>User Type / Role *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                      <SelectContent>{USER_TYPES.map((t) => <SelectItem key={t} value={t}>{t.replace(/_/g, ' ')}</SelectItem>)}</SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="full_name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name *</FormLabel>
                    <FormControl><Input placeholder="Irfan Siddiqui" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email *</FormLabel>
                      <FormControl><Input type="email" placeholder="user@company.com" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="phone" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl><Input placeholder="+91-9820011223" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                  <FormField control={form.control} name="mfa_enabled" render={({ field }) => (
                    <FormItem className="flex items-center gap-3 pt-5">
                      <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                      <FormLabel className="!mt-0">MFA Enabled</FormLabel>
                    </FormItem>
                  )} />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Create Account'}</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
      <Separator />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Employee Roster</CardTitle>
          <CardDescription>{users.length} staff members • {users.filter((u) => u.mfa_enabled).length} with MFA enabled</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role Type</TableHead>
                <TableHead>Branch</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>MFA</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((u) => {
                const branch = branches.find((b) => b.id === u.branch_id)
                const dept = departments.find((d) => d.id === u.department_id)
                return (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium text-slate-900">{u.full_name}</TableCell>
                    <TableCell><Badge className={`text-xs ${userTypeBadge(u.user_type)}`}>{u.user_type.replace(/_/g, ' ')}</Badge></TableCell>
                    <TableCell className="text-sm text-slate-600"><span className="flex items-center gap-1"><Building className="h-3 w-3" />{branch?.name ?? '—'}</span></TableCell>
                    <TableCell className="text-xs text-slate-500">{dept?.name ?? '—'}</TableCell>
                    <TableCell className="text-xs text-slate-600 space-y-0.5">
                      <div className="flex items-center gap-1"><Mail className="h-3 w-3" />{u.email}</div>
                      {u.phone && <div className="flex items-center gap-1"><Phone className="h-3 w-3" />{u.phone}</div>}
                    </TableCell>
                    <TableCell>{u.mfa_enabled ? <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200"><ShieldCheck className="h-3 w-3 mr-1" />On</Badge> : <Badge variant="outline" className="text-slate-500">Off</Badge>}</TableCell>
                    <TableCell><Badge className={u.status === 'active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}>{u.status}</Badge></TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button size="icon-sm" variant="ghost" onClick={() => openEdit(u.id)}><Pencil className="h-3.5 w-3.5" /></Button>
                        <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => setDeleteId(u.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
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
        <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />Active: {users.filter((u) => u.status === 'active').length}</span>
        <span className="flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" />MFA Secured: {users.filter((u) => u.mfa_enabled).length}</span>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Employee?</AlertDialogTitle>
            <AlertDialogDescription>This will permanently remove the employee account and revoke all system access.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteUser(deleteId!); toast.success('Employee removed'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
