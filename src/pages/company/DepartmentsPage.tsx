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
import { departmentSchema, type DepartmentFormData } from '@/lib/schemas'
import { Layers, Plus, Pencil, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

export function DepartmentsPage() {
  const { companies, branches, departments, users, addDepartment, updateDepartment, deleteDepartment } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<DepartmentFormData>({
    resolver: zodResolver(departmentSchema),
    defaultValues: { company_id: companies[0]?.id ?? '', branch_id: '', name: '' },
  })

  const watchedCompany = useWatch({ control: form.control, name: 'company_id' })
  const filteredBranches = branches.filter((b) => b.company_id === watchedCompany)

  function openCreate() {
    setEditTarget(null)
    form.reset({ company_id: companies[0]?.id ?? '', branch_id: '', name: '' })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const d = departments.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({ company_id: d.company_id, branch_id: d.branch_id, name: d.name })
    setDialogOpen(true)
  }

  function onSubmit(data: DepartmentFormData) {
    if (editTarget) {
      updateDepartment(editTarget, data)
      toast.success('Department updated')
    } else {
      addDepartment({ ...data, created_by: 'usr-001' })
      toast.success('Department created')
    }
    setDialogOpen(false)
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Departments</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Functional units linked to companies and branches</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
            <Plus className="h-4 w-4 mr-1.5" /> Add Department
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editTarget ? 'Edit Department' : 'Create Department'}</DialogTitle>
              <DialogDescription>Link department to a company and branch</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                <FormField control={form.control} name="company_id" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company *</FormLabel>
                    <Select onValueChange={(v) => { field.onChange(v); form.setValue('branch_id', '') }} value={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select company" /></SelectTrigger></FormControl>
                      <SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="branch_id" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Branch *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select branch" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {filteredBranches.length > 0
                          ? filteredBranches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)
                          : <SelectItem value="_none" disabled>Select a company first</SelectItem>}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Department Name *</FormLabel>
                    <FormControl><Input placeholder="Ocean & Air Freight Operations" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Create'}</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
      <Separator />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Department Directory</CardTitle>
          <CardDescription>{departments.length} departments across all branches</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Department</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Branch</TableHead>
                <TableHead>Staff Count</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {departments.map((d) => {
                const company = companies.find((c) => c.id === d.company_id)
                const branch = branches.find((b) => b.id === d.branch_id)
                const staffCount = users.filter((u) => u.department_id === d.id).length
                return (
                  <TableRow key={d.id}>
                    <TableCell className="font-medium text-slate-900">
                      <span className="flex items-center gap-1.5"><Layers className="h-3.5 w-3.5 text-violet-400" />{d.name}</span>
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{company?.name ?? '—'}</TableCell>
                    <TableCell><Badge variant="outline" className="text-xs">{branch?.name ?? '—'}</Badge></TableCell>
                    <TableCell>{staffCount}</TableCell>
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
            <AlertDialogTitle>Delete Department?</AlertDialogTitle>
            <AlertDialogDescription>This will remove the department. Staff members in this department will lose their department assignment.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteDepartment(deleteId!); toast.success('Department removed'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
