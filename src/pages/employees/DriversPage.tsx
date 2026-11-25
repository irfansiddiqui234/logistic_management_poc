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
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from '@/components/ui/form'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store'
import { driverSchema, type DriverFormData } from '@/lib/schemas'
import { Plus, Pencil, Trash2, User } from 'lucide-react'
import { toast } from 'sonner'

export function DriversPage() {
  const { companies, branches, users, drivers, vehicles, addDriver, updateDriver, deleteDriver } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<DriverFormData>({
    resolver: zodResolver(driverSchema),
    defaultValues: { company_id: companies[0]?.id ?? '', branch_id: '', user_id: '', license_no: '', license_expiry: '' },
  })

  const watchedCompany = useWatch({ control: form.control, name: 'company_id' })
  const filteredBranches = branches.filter((b) => b.company_id === watchedCompany)
  const filteredUsers = users.filter((u) => u.company_id === watchedCompany)

  function openCreate() {
    setEditTarget(null)
    form.reset({ company_id: companies[0]?.id ?? '', branch_id: '', user_id: '', license_no: '', license_expiry: '' })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const d = drivers.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({ company_id: d.company_id, branch_id: d.branch_id, user_id: d.user_id, license_no: d.license_no, license_expiry: d.license_expiry })
    setDialogOpen(true)
  }

  function onSubmit(data: DriverFormData) {
    if (editTarget) {
      updateDriver(editTarget, data)
      toast.success('Driver record updated')
    } else {
      addDriver({ ...data, created_by: 'usr-001' })
      toast.success('Driver registered')
    }
    setDialogOpen(false)
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Fleet Drivers</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Driver license registry, CDL records, and vehicle assignments</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
            <Plus className="h-4 w-4 mr-1.5" /> Register Driver
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editTarget ? 'Edit Driver Record' : 'Register Driver'}</DialogTitle>
              <DialogDescription>Link an employee to a driver license and branch assignment</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                <FormField control={form.control} name="company_id" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company *</FormLabel>
                    <Select onValueChange={(v) => { field.onChange(v); form.setValue('branch_id', ''); form.setValue('user_id', '') }} value={field.value}>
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
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select branch" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredBranches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  {/* Employee dropdown — real linked data */}
                  <FormField control={form.control} name="user_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Employee *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select employee" /></SelectTrigger></FormControl>
                        <SelectContent>{filteredUsers.map((u) => <SelectItem key={u.id} value={u.id}>{u.full_name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="license_no" render={({ field }) => (
                    <FormItem>
                      <FormLabel>License No. *</FormLabel>
                      <FormControl><Input placeholder="DL-MH04-201800921" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="license_expiry" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Expiry Date *</FormLabel>
                      <FormControl><Input type="date" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="current_vehicle_id" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Assigned Vehicle</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value ?? ''}>
                      <FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Optional — select vehicle" /></SelectTrigger></FormControl>
                      <SelectContent>{vehicles.map((v) => <SelectItem key={v.id} value={v.id}>{v.registration_no} ({v.vehicle_type})</SelectItem>)}</SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save' : 'Register'}</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
      <Separator />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Driver Registry</CardTitle>
          <CardDescription>{drivers.length} registered drivers</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Branch</TableHead>
                <TableHead>License No.</TableHead>
                <TableHead>Expiry</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {drivers.map((d) => {
                const user = users.find((u) => u.id === d.user_id)
                const branch = branches.find((b) => b.id === d.branch_id)
                const isExpired = new Date(d.license_expiry) < new Date()
                return (
                  <TableRow key={d.id}>
                    <TableCell className="font-medium text-slate-900">
                      <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-slate-400" />{user?.full_name ?? d.user_id}</span>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{branch?.name ?? '—'}</TableCell>
                    <TableCell className="font-mono text-xs">{d.license_no}</TableCell>
                    <TableCell><Badge className={isExpired ? 'bg-red-50 text-red-700 border-red-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}>{d.license_expiry}</Badge></TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button size="icon-sm" variant="ghost" onClick={() => openEdit(d.id)}><Pencil className="h-3.5 w-3.5" /></Button>
                        <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => setDeleteId(d.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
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
            <AlertDialogTitle>Delete Driver Record?</AlertDialogTitle>
            <AlertDialogDescription>This will permanently remove the driver record.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteDriver(deleteId!); toast.success('Driver removed'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
