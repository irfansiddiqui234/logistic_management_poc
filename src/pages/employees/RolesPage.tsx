import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { defaultPermissions } from '@/data'
import { useAppStore } from '@/store'
import { roleSchema, type RoleFormData } from '@/lib/schemas'
import { ShieldCheck, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

export function RolesPage() {
  const { companies, roles, users, rolePermissions, userRoles, addRole, deleteRole, toggleRolePermission, assignUserRole, removeUserRole } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [assignOpen, setAssignOpen] = useState(false)
  const [assignUserId, setAssignUserId] = useState(users[0]?.id ?? '')
  const [assignRoleId, setAssignRoleId] = useState(roles[0]?.id ?? '')

  const form = useForm<RoleFormData>({
    resolver: zodResolver(roleSchema),
    defaultValues: { company_id: companies[0]?.id ?? '', name: '', is_system: false },
  })

  function onSubmit(data: RoleFormData) {
    addRole({ ...data, created_by: 'usr-001' })
    toast.success('Role created')
    setDialogOpen(false)
    form.reset({ company_id: companies[0]?.id ?? '', name: '', is_system: false })
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Roles & Permission Governance (RBAC)</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Interactive role-based access matrix — toggle permissions per role</p>
        </div>

        <div className="flex gap-2">
          <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
            <DialogTrigger className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'cursor-pointer')}>
              Assign User Role
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader><DialogTitle>Assign Role to Employee</DialogTitle><DialogDescription>Grant a security role to a staff member</DialogDescription></DialogHeader>
              <div className="space-y-3 pt-2">
                <Select value={assignUserId} onValueChange={(v) => setAssignUserId(v ?? '')}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Select employee" /></SelectTrigger>
                  <SelectContent>{users.map((u) => <SelectItem key={u.id} value={u.id}>{u.full_name} ({u.email})</SelectItem>)}</SelectContent>
                </Select>
                <Select value={assignRoleId} onValueChange={(v) => setAssignRoleId(v ?? '')}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Select role" /></SelectTrigger>
                  <SelectContent>{roles.map((r) => <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>)}</SelectContent>
                </Select>
                <Button className="w-full bg-blue-600 text-white" onClick={() => {
                  if (!assignUserId || !assignRoleId) return
                  const u = users.find((x) => x.id === assignUserId)
                  assignUserRole(assignUserId, assignRoleId, u?.branch_id)
                  toast.success('Role assigned to employee')
                  setAssignOpen(false)
                }}>Assign Role</Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')}>
              <Plus className="h-4 w-4 mr-1.5" /> Add Custom Role
            </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader><DialogTitle>Create RBAC Role</DialogTitle><DialogDescription>Assign role to a legal entity</DialogDescription></DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                <FormField control={form.control} name="company_id" render={({ field }) => (
                  <FormItem><FormLabel>Company *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select company" /></SelectTrigger></FormControl><SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem><FormLabel>Role Name *</FormLabel><FormControl><Input placeholder="Customs Compliance Officer" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="is_system" render={({ field }) => (
                  <FormItem className="flex items-center gap-3"><FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl><FormLabel className="!mt-0">System Defined Role</FormLabel></FormItem>
                )} />
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">Create Role</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {roles.map((role) => {
          const assignedUserCount = userRoles.filter((ur) => ur.role_id === role.id).length
          const roleGrants = rolePermissions.filter((rp) => rp.role_id === role.id)
          const company = companies.find((c) => c.id === role.company_id)

          return (
            <Card key={role.id} className="border-slate-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-blue-50 text-blue-600"><ShieldCheck className="h-4 w-4" /></div>
                  <div className="flex items-center gap-1.5">
                    {role.is_system ? (
                      <Badge variant="secondary" className="text-[10px] uppercase">SYSTEM DEFINED</Badge>
                    ) : (
                      <>
                        <Badge variant="outline" className="text-[10px] uppercase">CUSTOM ROLE</Badge>
                        <Button size="icon-sm" variant="ghost" className="h-6 w-6 text-red-500 hover:text-red-700" onClick={() => { deleteRole(role.id); toast.success('Role deleted') }}>
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
                <CardTitle className="text-base font-semibold mt-3">{role.name}</CardTitle>
                <CardDescription className="text-xs font-mono">{company?.name ?? role.id}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs border-t border-slate-100 pt-3">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Assigned Personnel</span>
                  <span className="font-semibold text-slate-900">{assignedUserCount} Users</span>
                </div>
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] text-muted-foreground block font-medium">Assigned Staff</span>
                  <div className="flex flex-wrap gap-1">
                    {userRoles.filter((ur) => ur.role_id === role.id).map((ur) => {
                      const u = users.find((x) => x.id === ur.user_id)
                      return (
                        <Badge key={ur.id} variant="secondary" className="text-[10px] gap-1">
                          {u?.full_name ?? ur.user_id}
                          <button type="button" className="ml-0.5 text-slate-400 hover:text-red-600 cursor-pointer" onClick={() => { removeUserRole(ur.id); toast.success('Role unassigned') }}>×</button>
                        </Badge>
                      )
                    })}
                  </div>
                </div>
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] text-muted-foreground block font-medium">Granted Scopes ({roleGrants.length})</span>
                  <div className="flex flex-wrap gap-1">
                    {roleGrants.map((rg) => (
                      <Badge key={rg.id} variant="outline" className="text-[10px] font-mono">{rg.permission_code} ({rg.scope})</Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Interactive Permission Matrix */}
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold">Interactive Role-Permission Matrix</CardTitle>
          <CardDescription>Toggle module permissions per role — changes persist automatically</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Permission Code</TableHead>
                <TableHead>Module</TableHead>
                <TableHead>Action</TableHead>
                {roles.map((r) => (
                  <TableHead key={r.id} className="text-center">{r.name}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {defaultPermissions.map((perm) => (
                <TableRow key={perm.code}>
                  <TableCell className="font-mono text-xs font-semibold text-blue-600">{perm.code}</TableCell>
                  <TableCell className="text-xs">{perm.module}</TableCell>
                  <TableCell className="text-xs text-slate-600">{perm.action}</TableCell>
                  {roles.map((r) => {
                    const checked = rolePermissions.some((rp) => rp.role_id === r.id && rp.permission_code === perm.code)
                    return (
                      <TableCell key={r.id} className="text-center">
                        <Checkbox
                          checked={checked}
                          onCheckedChange={() => {
                            toggleRolePermission(r.id, perm.code)
                            toast.success(`${perm.code} ${checked ? 'revoked from' : 'granted to'} ${r.name}`)
                          }}
                        />
                      </TableCell>
                    )
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
