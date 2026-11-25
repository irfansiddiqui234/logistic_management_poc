import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store'
import { Boxes, ArrowRightLeft, History, SlidersHorizontal } from 'lucide-react'
import { toast } from 'sonner'

export function StockPage() {
  const { items, warehouses, warehouseBins, stockBalances, stockMovements, adjustStock, transferStock } = useAppStore()
  const [adjOpen, setAdjOpen] = useState(false)
  const [trfOpen, setTrfOpen] = useState(false)

  const [adjItem, setAdjItem] = useState(items[0]?.id ?? '')
  const [adjWh, setAdjWh] = useState(warehouses[0]?.id ?? '')
  const [adjDelta, setAdjDelta] = useState(5)
  const [adjReason, setAdjReason] = useState('Inbound receipt / physical count adjustment')

  const [trfItem, setTrfItem] = useState(items[0]?.id ?? '')
  const [trfFrom, setTrfFrom] = useState(warehouses[0]?.id ?? '')
  const [trfTo, setTrfTo] = useState(warehouses[1]?.id ?? warehouses[0]?.id ?? '')
  const [trfQty, setTrfQty] = useState(2)

  function handleAdjust() {
    if (!adjItem || !adjWh || !adjReason.trim()) return
    adjustStock({ company_id: 'comp-001', item_id: adjItem, warehouse_id: adjWh, delta: adjDelta, reason: adjReason.trim() })
    toast.success('Stock balance adjusted & logged')
    setAdjOpen(false)
  }

  function handleTransfer() {
    if (!trfItem || !trfFrom || !trfTo || trfFrom === trfTo || trfQty <= 0) {
      toast.error('Select two different warehouses and a positive quantity')
      return
    }
    transferStock({ company_id: 'comp-001', item_id: trfItem, from_warehouse_id: trfFrom, to_warehouse_id: trfTo, quantity: trfQty })
    toast.success('Stock transferred between warehouses')
    setTrfOpen(false)
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Stock Balances & Inventory Ledger</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Real-time on-hand, reserved, and available stock with adjustments and inter-warehouse transfers</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={adjOpen} onOpenChange={setAdjOpen}>
            <DialogTrigger className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'cursor-pointer')}>
              <SlidersHorizontal className="h-4 w-4 mr-1.5" /> Adjust Stock
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader><DialogTitle>Stock Adjustment</DialogTitle><DialogDescription>Increase (+) or decrease (-) on-hand quantity</DialogDescription></DialogHeader>
              <div className="space-y-3 pt-2">
                <Select value={adjItem} onValueChange={(v) => setAdjItem(v ?? '')}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Select SKU" /></SelectTrigger>
                  <SelectContent>{items.map((i) => <SelectItem key={i.id} value={i.id}>{i.sku} — {i.name}</SelectItem>)}</SelectContent>
                </Select>
                <Select value={adjWh} onValueChange={(v) => setAdjWh(v ?? '')}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Select warehouse" /></SelectTrigger>
                  <SelectContent>{warehouses.map((w) => <SelectItem key={w.id} value={w.id}>{w.name}</SelectItem>)}</SelectContent>
                </Select>
                <Input type="number" placeholder="Quantity delta (e.g. 5 or -2)" value={adjDelta} onChange={(e) => setAdjDelta(Number(e.target.value || 0))} />
                <Input placeholder="Reason" value={adjReason} onChange={(e) => setAdjReason(e.target.value)} />
                <Button className="w-full bg-blue-600 text-white" onClick={handleAdjust}>Apply Adjustment</Button>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={trfOpen} onOpenChange={setTrfOpen}>
            <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')}>
              <ArrowRightLeft className="h-4 w-4 mr-1.5" /> Transfer Stock
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader><DialogTitle>Inter-Warehouse Transfer</DialogTitle><DialogDescription>Move inventory from one warehouse to another</DialogDescription></DialogHeader>
              <div className="space-y-3 pt-2">
                <Select value={trfItem} onValueChange={(v) => setTrfItem(v ?? '')}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="Select SKU" /></SelectTrigger>
                  <SelectContent>{items.map((i) => <SelectItem key={i.id} value={i.id}>{i.sku} — {i.name}</SelectItem>)}</SelectContent>
                </Select>
                <Select value={trfFrom} onValueChange={(v) => setTrfFrom(v ?? '')}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="From warehouse" /></SelectTrigger>
                  <SelectContent>{warehouses.map((w) => <SelectItem key={w.id} value={w.id}>From: {w.name}</SelectItem>)}</SelectContent>
                </Select>
                <Select value={trfTo} onValueChange={(v) => setTrfTo(v ?? '')}>
                  <SelectTrigger className="w-full"><SelectValue placeholder="To warehouse" /></SelectTrigger>
                  <SelectContent>{warehouses.map((w) => <SelectItem key={w.id} value={w.id}>To: {w.name}</SelectItem>)}</SelectContent>
                </Select>
                <Input type="number" min={1} placeholder="Quantity" value={trfQty} onChange={(e) => setTrfQty(Number(e.target.value || 0))} />
                <Button className="w-full bg-blue-600 text-white" onClick={handleTransfer}>Execute Transfer</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Separator />

      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2"><Boxes className="h-4 w-4 text-blue-600" />Current On-Hand Stock Balances</CardTitle>
          <CardDescription>Live quantities segmented by warehouse facility, bin rack, and manufacturer lot number</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>SKU Item</TableHead><TableHead>Warehouse</TableHead><TableHead>Bin</TableHead><TableHead>Lot / Batch No</TableHead><TableHead className="text-right">On Hand</TableHead><TableHead className="text-right">Reserved</TableHead><TableHead className="text-right">Available for Dispatch</TableHead></TableRow></TableHeader>
            <TableBody>
              {stockBalances.map((sb) => {
                const item = items.find((i) => i.id === sb.item_id)
                const wh = warehouses.find((w) => w.id === sb.warehouse_id)
                const bin = warehouseBins.find((b) => b.id === sb.bin_id)
                return (
                  <TableRow key={sb.id}>
                    <TableCell><div className="font-semibold text-slate-900">{item?.name ?? sb.item_id}</div><span className="font-mono text-xs text-blue-600">{item?.sku}</span></TableCell>
                    <TableCell className="text-xs text-slate-600">{wh?.name ?? sb.warehouse_id}</TableCell>
                    <TableCell className="font-mono text-xs font-semibold">{bin?.code || 'General'}</TableCell>
                    <TableCell className="font-mono text-xs text-slate-700 font-medium">{sb.lot_no}</TableCell>
                    <TableCell className="font-mono text-right font-bold text-slate-900">{sb.quantity_on_hand} {item?.uom_code}</TableCell>
                    <TableCell className="font-mono text-right text-amber-600 font-medium">{sb.quantity_reserved} {item?.uom_code}</TableCell>
                    <TableCell className="font-mono text-right font-bold text-emerald-600">{sb.quantity_available} {item?.uom_code}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2"><History className="h-4 w-4 text-blue-600" />Stock Movement History (Audit Trail)</CardTitle>
          <CardDescription>Transaction logs for receipts, dispatches, adjustments, and transfers</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>Movement ID</TableHead><TableHead>Type</TableHead><TableHead>SKU Item</TableHead><TableHead>Quantity</TableHead><TableHead>Reference</TableHead><TableHead>Timestamp</TableHead></TableRow></TableHeader>
            <TableBody>
              {stockMovements.map((sm) => {
                const item = items.find((i) => i.id === sm.item_id)
                return (
                  <TableRow key={sm.id}>
                    <TableCell className="font-mono text-xs font-bold text-slate-900">{sm.id}</TableCell>
                    <TableCell><Badge className="bg-blue-100 text-blue-800 border-0 text-[11px]">{sm.movement_type}</Badge></TableCell>
                    <TableCell className="text-xs font-medium text-slate-900">{item?.name ?? sm.item_id}</TableCell>
                    <TableCell className="font-mono text-xs font-bold text-slate-900">{sm.quantity} {item?.uom_code}</TableCell>
                    <TableCell className="font-mono text-xs text-slate-600">{sm.reference_type} ({sm.reference_id})</TableCell>
                    <TableCell className="text-xs text-slate-500">{new Date(sm.moved_at).toLocaleString()}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
