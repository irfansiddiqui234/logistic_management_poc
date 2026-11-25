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
import { warehouseSchema, type WarehouseFormData } from '@/lib/schemas'
import { Warehouse as WarehouseIcon, Plus, Pencil, Trash2, Grid3X3 } from 'lucide-react'
import { toast } from 'sonner'

const TYPE_COLORS: Record<string, string> = {
  BONDED: 'bg-purple-50 text-purple-700 border-purple-200',
  GENERAL: 'bg-blue-50 text-blue-700 border-blue-200',
  COLD: 'bg-cyan-50 text-cyan-700 border-cyan-200',
}

export function WarehousesPage() {
  const {
    companies, branches, warehouses, warehouseZones, warehouseBins,
    addWarehouse, updateWarehouse, deleteWarehouse,
    addWarehouseZone, deleteWarehouseZone, addWarehouseBin, deleteWarehouseBin,
  } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [zoneOpen, setZoneOpen] = useState(false)
  const [binOpen, setBinOpen] = useState(false)
  const [zoneWh, setZoneWh] = useState(warehouses[0]?.id ?? '')
  const [zoneCode, setZoneCode] = useState('')
  const [binZone, setBinZone] = useState(warehouseZones[0]?.id ?? '')
  const [binCode, setBinCode] = useState('')
  const [binCap, setBinCap] = useState(12)
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<WarehouseFormData>({
    resolver: zodResolver(warehouseSchema),
    defaultValues: { company_id: companies[0]?.id ?? '', branch_id: '', name: '', address: '', warehouse_type: 'GENERAL', capacity_m3: 0 },
  })

  const watchedCompany = useWatch({ control: form.control, name: 'company_id' })
  const filteredBranches = branches.filter((b) => b.company_id === watchedCompany)

  function openCreate() {
    setEditTarget(null)
    form.reset({ company_id: companies[0]?.id ?? '', branch_id: '', name: '', address: '', warehouse_type: 'GENERAL', capacity_m3: 0 })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const w = warehouses.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({ company_id: w.company_id, branch_id: w.branch_id, name: w.name, address: w.address, warehouse_type: w.warehouse_type, capacity_m3: w.capacity_m3 })
    setDialogOpen(true)
  }

  function onSubmit(data: WarehouseFormData) {
    if (editTarget) {
      updateWarehouse(editTarget, data)
      toast.success('Warehouse updated')
    } else {
      addWarehouse({ ...data, created_by: 'usr-001' })
      toast.success('Warehouse created')
    }
    setDialogOpen(false)
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Warehouses, Zones & Bins</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Bonded, general, and cold-storage facilities with rack zones and bin capacities</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={zoneOpen} onOpenChange={setZoneOpen}>
            <DialogTrigger className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'cursor-pointer')}>
              <Plus className="h-4 w-4 mr-1.5" /> Add Zone
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
              <DialogHeader><DialogTitle>Add Warehouse Zone</DialogTitle></DialogHeader>
              <div className="space-y-3 pt-2">
                <Select value={zoneWh} onValueChange={(v) => setZoneWh(v ?? '')}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Select warehouse" /></SelectTrigger>
                  <SelectContent>{warehouses.map((w) => <SelectItem key={w.id} value={w.id}>{w.name}</SelectItem>)}</SelectContent>
                </Select>
                <Input placeholder="Zone Code (e.g. ZN-COLD-A)" value={zoneCode} onChange={(e) => setZoneCode(e.target.value)} />
                <Button className="w-full bg-blue-600 text-white" onClick={() => {
                  if (!zoneWh || !zoneCode.trim()) return
                  addWarehouseZone({ warehouse_id: zoneWh, code: zoneCode.trim(), temperature_class: 'AMBIENT' })
                  toast.success('Zone added')
                  setZoneCode('')
                  setZoneOpen(false)
                }}>Save Zone</Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={binOpen} onOpenChange={setBinOpen}>
            <DialogTrigger className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'cursor-pointer')}>
              <Plus className="h-4 w-4 mr-1.5" /> Add Bin
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
              <DialogHeader><DialogTitle>Add Storage Bin</DialogTitle></DialogHeader>
              <div className="space-y-3 pt-2">
                <Select value={binZone} onValueChange={(v) => setBinZone(v ?? '')}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Select zone" /></SelectTrigger>
                  <SelectContent>{warehouseZones.map((z) => <SelectItem key={z.id} value={z.id}>{z.code}</SelectItem>)}</SelectContent>
                </Select>
                <Input placeholder="Bin Code (e.g. B-02-01)" value={binCode} onChange={(e) => setBinCode(e.target.value)} />
                <Input type="number" placeholder="Capacity m³" value={binCap} onChange={(e) => setBinCap(Number(e.target.value || 12))} />
                <Button className="w-full bg-blue-600 text-white" onClick={() => {
                  if (!binZone || !binCode.trim()) return
                  addWarehouseBin({ zone_id: binZone, code: binCode.trim(), capacity_m3: binCap, is_active: true })
                  toast.success('Bin added')
                  setBinCode('')
                  setBinOpen(false)
                }}>Save Bin</Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
              <Plus className="h-4 w-4 mr-1.5" /> Add Warehouse
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader><DialogTitle>{editTarget ? 'Edit Warehouse' : 'Add Warehouse Facility'}</DialogTitle><DialogDescription>Link facility to a company/branch and set type and capacity</DialogDescription></DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                  <FormField control={form.control} name="company_id" render={({ field }) => (
                    <FormItem><FormLabel>Company *</FormLabel><Select onValueChange={(v) => { field.onChange(v); form.setValue('branch_id', '') }} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select company" /></SelectTrigger></FormControl><SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="branch_id" render={({ field }) => (
                    <FormItem><FormLabel>Branch *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select branch" /></SelectTrigger></FormControl><SelectContent>{filteredBranches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="name" render={({ field }) => (
                    <FormItem><FormLabel>Warehouse Name *</FormLabel><FormControl><Input placeholder="Bhiwandi Central Fulfillment Depot" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="address" render={({ field }) => (
                    <FormItem><FormLabel>Address *</FormLabel><FormControl><Input placeholder="National Highway 3, Bhiwandi, Maharashtra" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={form.control} name="warehouse_type" render={({ field }) => (
                      <FormItem><FormLabel>Type *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent><SelectItem value="GENERAL">General</SelectItem><SelectItem value="BONDED">Bonded</SelectItem><SelectItem value="COLD">Cold Storage</SelectItem></SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="capacity_m3" render={({ field }) => (
                      <FormItem><FormLabel>Capacity (m³) *</FormLabel><FormControl><Input type="number" step="1" value={field.value} onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Add Warehouse'}</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Separator />

      <Tabs defaultValue="facilities">
        <TabsList>
          <TabsTrigger value="facilities"><WarehouseIcon className="h-3.5 w-3.5 mr-1.5" />Facilities ({warehouses.length})</TabsTrigger>
          <TabsTrigger value="zones"><Grid3X3 className="h-3.5 w-3.5 mr-1.5" />Zones & Bins ({warehouseZones.length} / {warehouseBins.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="facilities" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Facility Directory</CardTitle><CardDescription>{warehouses.length} warehouses • {warehouses.reduce((s, w) => s + w.capacity_m3, 0).toLocaleString()} m³ total capacity</CardDescription></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Warehouse Name</TableHead><TableHead>Company</TableHead><TableHead>Branch</TableHead><TableHead>Type</TableHead><TableHead>Capacity (m³)</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                <TableBody>
                  {warehouses.map((w) => {
                    const company = companies.find((c) => c.id === w.company_id)
                    const branch = branches.find((b) => b.id === w.branch_id)
                    return (
                      <TableRow key={w.id}>
                        <TableCell className="font-medium text-slate-900"><span className="flex items-center gap-1.5"><WarehouseIcon className="h-3.5 w-3.5 text-slate-400" />{w.name}</span></TableCell>
                        <TableCell className="text-sm text-slate-600">{company?.name ?? '—'}</TableCell>
                        <TableCell className="text-sm text-slate-600">{branch?.name ?? '—'}</TableCell>
                        <TableCell><Badge className={`text-xs ${TYPE_COLORS[w.warehouse_type]}`}>{w.warehouse_type}</Badge></TableCell>
                        <TableCell className="font-mono text-sm">{w.capacity_m3.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button size="icon-sm" variant="ghost" onClick={() => openEdit(w.id)}><Pencil className="h-3.5 w-3.5" /></Button>
                            <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => setDeleteId(w.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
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

        <TabsContent value="zones" className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Storage Zones</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Code</TableHead><TableHead>Warehouse</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
                <TableBody>
                  {warehouseZones.map((z) => (
                    <TableRow key={z.id}>
                      <TableCell className="font-mono text-xs font-medium">{z.code}</TableCell>
                      <TableCell className="text-xs text-slate-600">{warehouses.find((w) => w.id === z.warehouse_id)?.name ?? z.warehouse_id}</TableCell>
                      <TableCell className="text-right"><Button size="icon-sm" variant="ghost" className="text-red-500" onClick={() => deleteWarehouseZone(z.id)}><Trash2 className="h-3.5 w-3.5" /></Button></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Rack Bins</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Bin</TableHead><TableHead>Zone</TableHead><TableHead>Cap (m³)</TableHead><TableHead className="text-right">Action</TableHead></TableRow></TableHeader>
                <TableBody>
                  {warehouseBins.map((b) => (
                    <TableRow key={b.id}>
                      <TableCell className="font-mono text-xs font-medium">{b.code}</TableCell>
                      <TableCell className="font-mono text-xs text-slate-600">{warehouseZones.find((z) => z.id === b.zone_id)?.code ?? b.zone_id}</TableCell>
                      <TableCell className="text-xs">{b.capacity_m3}</TableCell>
                      <TableCell className="text-right"><Button size="icon-sm" variant="ghost" className="text-red-500" onClick={() => deleteWarehouseBin(b.id)}><Trash2 className="h-3.5 w-3.5" /></Button></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>Delete Warehouse?</AlertDialogTitle><AlertDialogDescription>This will permanently remove the facility.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteWarehouse(deleteId!); toast.success('Warehouse removed'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
