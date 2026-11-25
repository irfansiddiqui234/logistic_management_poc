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
import { branchSchema, type BranchFormData } from '@/lib/schemas'
import { GitBranch, Plus, Pencil, Trash2, MapPin, Clock, Building } from 'lucide-react'
import { toast } from 'sonner'

const TIMEZONES = [
  'Asia/Kolkata', 'Asia/Dubai', 'Asia/Singapore', 'Asia/Shanghai', 'Europe/London',
  'Europe/Amsterdam', 'America/New_York', 'America/Los_Angeles', 'Australia/Sydney',
]

export function BranchesPage() {
  const { companies, branches, users, addBranch, updateBranch, deleteBranch } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<BranchFormData>({
    resolver: zodResolver(branchSchema),
    defaultValues: { company_id: '', name: '', address: '', country_code: '', is_hq: false, timezone: '' },
  })

  function openCreate() {
    setEditTarget(null)
    form.reset({ company_id: companies[0]?.id ?? '', name: '', address: '', country_code: '', is_hq: false, timezone: '' })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const b = branches.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({ company_id: b.company_id, name: b.name, address: b.address, country_code: b.country_code, is_hq: b.is_hq, timezone: b.timezone })
    setDialogOpen(true)
  }

  function onSubmit(data: BranchFormData) {
    if (editTarget) {
      updateBranch(editTarget, data)
      toast.success('Branch updated')
    } else {
      addBranch({ ...data, created_by: 'usr-001' })
      toast.success('Branch added')
    }
    setDialogOpen(false)
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Branch Network</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Regional offices, port gateways, and headquarters locations</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
            <Plus className="h-4 w-4 mr-1.5" /> Add Branch
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{editTarget ? 'Edit Branch' : 'Add Branch Site'}</DialogTitle>
              <DialogDescription>Link to a company and assign address, country code, and operational timezone</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                {/* Company dropdown — real data */}
                <FormField control={form.control} name="company_id" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select company" /></SelectTrigger></FormControl>
                      <SelectContent>
                        {companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Branch Name *</FormLabel>
                    <FormControl><Input placeholder="Mumbai Central Gateway (HQ)" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="address" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Address *</FormLabel>
                    <FormControl><Input placeholder="Building, Street, City, ZIP" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="country_code" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country Code *</FormLabel>
                      <FormControl><Input placeholder="IND" maxLength={3} {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="timezone" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Timezone *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select timezone" /></SelectTrigger></FormControl>
                        <SelectContent>{TIMEZONES.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="is_hq" render={({ field }) => (
                  <FormItem className="flex items-center gap-3">
                    <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                    <FormLabel className="!mt-0">Mark as Headquarters</FormLabel>
                  </FormItem>
                )} />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Add Branch'}</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
      <Separator />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Branch Directory</CardTitle>
          <CardDescription>{branches.length} locations across {[...new Set(branches.map((b) => b.country_code))].length} countries</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Branch Name</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>Timezone</TableHead>
                <TableHead>HQ</TableHead>
                <TableHead>Staff</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {branches.map((b) => {
                const company = companies.find((c) => c.id === b.company_id)
                const staffCount = users.filter((u) => u.branch_id === b.id).length
                return (
                  <TableRow key={b.id}>
                    <TableCell className="font-medium text-slate-900">
                      <span className="flex items-center gap-1.5"><Building className="h-3.5 w-3.5 text-slate-400" />{b.name}</span>
                    </TableCell>
                    <TableCell className="text-slate-600 text-sm">{company?.name ?? '—'}</TableCell>
                    <TableCell><Badge variant="outline" className="font-mono text-xs">{b.country_code}</Badge></TableCell>
                    <TableCell className="text-sm text-slate-600"><span className="flex items-center gap-1"><Clock className="h-3 w-3" />{b.timezone}</span></TableCell>
                    <TableCell>{b.is_hq ? <Badge className="bg-blue-50 text-blue-700 border-blue-200">HQ</Badge> : '—'}</TableCell>
                    <TableCell className="text-sm">{staffCount}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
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
        <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />Countries: {[...new Set(branches.map((b) => b.country_code))].join(', ')}</span>
        <span className="flex items-center gap-1.5"><GitBranch className="h-3.5 w-3.5" />{branches.filter((b) => b.is_hq).length} HQ sites</span>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Branch?</AlertDialogTitle>
            <AlertDialogDescription>This will permanently remove the branch. Linked employees and warehouses will lose their branch assignment.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteBranch(deleteId!); toast.success('Branch removed'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
