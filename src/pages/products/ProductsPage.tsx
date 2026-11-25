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
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store'
import { itemSchema, type ItemFormData } from '@/lib/schemas'
import { Package, Plus, Pencil, Trash2, AlertTriangle, DollarSign } from 'lucide-react'
import { toast } from 'sonner'
import { defaultItemCategories } from '@/data/inventory/ItemCategory'

export function ProductsPage() {
  const { companies, items, addItem, updateItem, deleteItem } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<ItemFormData>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      company_id: companies[0]?.id ?? '', sku: '', name: '', category_id: '',
      uom_code: 'PAL', hs_code: '', valuation_method: 'FIFO', standard_cost: 0, reorder_point: 0,
    },
  })

  function openCreate() {
    setEditTarget(null)
    form.reset({ company_id: companies[0]?.id ?? '', sku: '', name: '', category_id: '', uom_code: 'PAL', hs_code: '', valuation_method: 'FIFO', standard_cost: 0, reorder_point: 0 })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const item = items.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({ company_id: item.company_id, sku: item.sku, name: item.name, category_id: item.category_id ?? '', uom_code: item.uom_code, hs_code: item.hs_code ?? '', valuation_method: item.valuation_method, standard_cost: item.standard_cost, reorder_point: item.reorder_point })
    setDialogOpen(true)
  }

  function onSubmit(data: ItemFormData) {
    if (editTarget) {
      updateItem(editTarget, data)
      toast.success('SKU updated')
    } else {
      addItem({ ...data, created_by: 'usr-001' })
      toast.success('SKU created')
    }
    setDialogOpen(false)
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Product & Cargo SKU Catalog</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Inventory master records, units of measure, HS codes, standard costs, and reorder levels</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
            <Plus className="h-4 w-4 mr-1.5" /> Add New SKU
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>{editTarget ? 'Edit SKU' : 'Create New SKU / Cargo Item'}</DialogTitle>
              <DialogDescription>Define product master with HS classification and cost baseline</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                {/* Company linked */}
                <FormField control={form.control} name="company_id" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl><SelectTrigger><SelectValue placeholder="Select company" /></SelectTrigger></FormControl>
                      <SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="sku" render={({ field }) => (
                    <FormItem>
                      <FormLabel>SKU Code *</FormLabel>
                      <FormControl><Input placeholder="SKU-STL-COIL-40HC" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  {/* Category linked dropdown */}
                  <FormField control={form.control} name="category_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value ?? ''}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger></FormControl>
                        <SelectContent>{defaultItemCategories.map((cat) => <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Name *</FormLabel>
                    <FormControl><Input placeholder="Hot Rolled Steel Coil 40ft High Cube Unit" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FormField control={form.control} name="uom_code" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Unit of Measure *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          {['PAL', 'KG', 'TON', 'CBM', 'PCS', 'CTN', 'TEU', 'BOX', 'LTR'].map((u) => (
                            <SelectItem key={u} value={u}>{u}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="hs_code" render={({ field }) => (
                    <FormItem>
                      <FormLabel>HS Code</FormLabel>
                      <FormControl><Input placeholder="7208.38.00" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <FormField control={form.control} name="valuation_method" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Valuation *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>
                          <SelectItem value="FIFO">FIFO</SelectItem>
                          <SelectItem value="AVERAGE">Average</SelectItem>
                          <SelectItem value="STANDARD">Standard</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="standard_cost" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Std Cost (USD)</FormLabel>
                      <FormControl><Input type="number" step="0.01" value={field.value ?? 0} onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <FormField control={form.control} name="reorder_point" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Reorder Qty</FormLabel>
                      <FormControl><Input type="number" value={field.value ?? 0} onChange={(e) => field.onChange(e.target.value === '' ? 0 : Number(e.target.value))} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )} />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Create SKU'}</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>
      <Separator />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold">SKU Master List</CardTitle>
          <CardDescription>{items.length} products registered</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>UOM</TableHead>
                <TableHead>HS Code</TableHead>
                <TableHead>Valuation</TableHead>
                <TableHead>Std Cost</TableHead>
                <TableHead>Reorder</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => {
                const cat = defaultItemCategories.find((c) => c.id === item.category_id)
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-mono text-xs text-slate-700">{item.sku}</TableCell>
                    <TableCell className="font-medium text-slate-900 max-w-xs truncate">{item.name}</TableCell>
                    <TableCell className="text-xs text-slate-600">{cat?.name ?? '—'}</TableCell>
                    <TableCell><Badge variant="outline" className="font-mono text-xs">{item.uom_code}</Badge></TableCell>
                    <TableCell className="font-mono text-xs">{item.hs_code ?? '—'}</TableCell>
                    <TableCell><Badge variant="outline" className="text-xs">{item.valuation_method}</Badge></TableCell>
                    <TableCell className="text-sm">
                      {item.standard_cost != null ? <span className="flex items-center gap-0.5"><DollarSign className="h-3 w-3 text-slate-400" />{item.standard_cost.toLocaleString()}</span> : '—'}
                    </TableCell>
                    <TableCell>
                      {item.reorder_point != null && item.reorder_point > 0
                        ? <Badge className="bg-amber-50 text-amber-700 border-amber-200"><AlertTriangle className="h-3 w-3 mr-1" />{item.reorder_point}</Badge>
                        : '—'}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button size="icon-sm" variant="ghost" onClick={() => openEdit(item.id)}><Pencil className="h-3.5 w-3.5" /></Button>
                        <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => setDeleteId(item.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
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
        <span className="flex items-center gap-1.5"><Package className="h-3.5 w-3.5" />Total SKUs: {items.length}</span>
        <span>Avg Cost: ${items.reduce((s, i) => s + (i.standard_cost ?? 0), 0) / (items.length || 1) | 0}</span>
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete SKU?</AlertDialogTitle>
            <AlertDialogDescription>This will permanently remove the product master record. Existing stock balances and movements referencing this SKU may be affected.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteItem(deleteId!); toast.success('SKU removed'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
