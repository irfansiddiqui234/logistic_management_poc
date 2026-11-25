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
import { shipmentSchema, vehicleSchema, type ShipmentFormData, type VehicleFormData } from '@/lib/schemas'
import { Ship, Plus, Pencil, Trash2, Plane, TruckIcon, CheckCircle2, MapPin } from 'lucide-react'
import { toast } from 'sonner'
import type { TransportMode } from '@/data/types'

const MODE_ICON: Record<TransportMode, React.ReactNode> = {
  sea: <Ship className="h-3.5 w-3.5" />,
  air: <Plane className="h-3.5 w-3.5" />,
  road: <TruckIcon className="h-3.5 w-3.5" />,
  rail: <TruckIcon className="h-3.5 w-3.5" />,
}

const STATUS_COLORS: Record<string, string> = {
  CREATED: 'bg-slate-50 text-slate-700',
  PICKED_UP: 'bg-blue-50 text-blue-700',
  IN_TRANSIT: 'bg-amber-50 text-amber-700',
  AT_PORT: 'bg-indigo-50 text-indigo-700',
  CUSTOMS: 'bg-orange-50 text-orange-700',
  OUT_FOR_DELIVERY: 'bg-purple-50 text-purple-700',
  DELIVERED: 'bg-emerald-50 text-emerald-700',
  EXCEPTION: 'bg-red-50 text-red-700',
}

export function ShipmentsPage() {
  const {
    companies, branches, bookings, shipments, vehicles, shipmentEvents, deliveryProofs,
    addShipment, updateShipment, deleteShipment,
    addVehicle, deleteVehicle, addShipmentEvent, addDeliveryProof,
  } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [vehOpen, setVehOpen] = useState(false)
  const [podTarget, setPodTarget] = useState<string | null>(null)
  const [receiverName, setReceiverName] = useState('')
  const [eventLocation, setEventLocation] = useState('')
  const [editTarget, setEditTarget] = useState<string | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const form = useForm<ShipmentFormData>({
    resolver: zodResolver(shipmentSchema),
    defaultValues: {
      company_id: companies[0]?.id ?? '', branch_id: '', doc_no: `SHP-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
      booking_id: bookings[0]?.id ?? '', mode: 'sea', master_bl_no: '', house_bl_no: '', awb_no: '', status: 'CREATED', current_location: '',
    },
  })

  const vehForm = useForm<VehicleFormData>({
    resolver: zodResolver(vehicleSchema),
    defaultValues: { company_id: companies[0]?.id ?? '', branch_id: branches[0]?.id ?? '', registration_no: '', vehicle_type: '40-Ton Multi-Axle Trailer', capacity_kg: 40000, ownership: 'OWNED', is_active: true },
  })

  const watchedCompany = useWatch({ control: form.control, name: 'company_id' })
  const filteredBranches = branches.filter((b) => b.company_id === watchedCompany)

  function openCreate() {
    setEditTarget(null)
    form.reset({
      company_id: companies[0]?.id ?? '', branch_id: branches[0]?.id ?? '',
      doc_no: `SHP-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
      booking_id: bookings[0]?.id ?? '', mode: 'sea', master_bl_no: '', house_bl_no: '', awb_no: '', status: 'CREATED', current_location: '',
    })
    setDialogOpen(true)
  }

  function openEdit(id: string) {
    const s = shipments.find((x) => x.id === id)!
    setEditTarget(id)
    form.reset({ company_id: s.company_id, branch_id: s.branch_id, doc_no: s.doc_no, booking_id: s.booking_id, mode: s.mode, master_bl_no: s.master_bl_no ?? '', house_bl_no: s.house_bl_no ?? '', awb_no: s.awb_no ?? '', status: s.status, current_location: s.current_location ?? '', eta_revised: s.eta_revised ?? '' })
    setDialogOpen(true)
  }

  function onSubmit(data: ShipmentFormData) {
    if (editTarget) {
      updateShipment(editTarget, data)
      toast.success('Shipment updated')
    } else {
      addShipment({ ...data, created_by: 'usr-001' })
      toast.success('Shipment created')
    }
    setDialogOpen(false)
  }

  function handleRecordPod() {
    if (!podTarget || !receiverName.trim()) return
    if (eventLocation.trim()) {
      addShipmentEvent({
        shipment_id: podTarget,
        event_code: 'DELIVERED',
        source: 'DRIVER_APP',
        location_name: eventLocation.trim(),
        occurred_at: new Date().toISOString(),
      })
    }
    addDeliveryProof({
      shipment_id: podTarget,
      shipment_leg_id: `sleg-${podTarget}`,
      received_by_name: receiverName.trim(),
      received_at: new Date().toISOString(),
    })
    toast.success('Delivery Proof (POD) recorded — Shipment marked DELIVERED')
    setPodTarget(null)
    setReceiverName('')
    setEventLocation('')
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Shipment Tracker & Delivery</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Multimodal tracking, fleet vehicles, milestone events, and Proof of Delivery (POD)</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={vehOpen} onOpenChange={setVehOpen}>
            <DialogTrigger className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'cursor-pointer')}>
              <TruckIcon className="h-4 w-4 mr-1.5" /> Add Vehicle
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader><DialogTitle>Register Fleet Vehicle</DialogTitle><DialogDescription>Add truck/trailer to fleet</DialogDescription></DialogHeader>
              <Form {...vehForm}>
                <form onSubmit={vehForm.handleSubmit((d) => { addVehicle({ ...d, created_by: 'usr-001' }); toast.success('Vehicle added'); setVehOpen(false); vehForm.reset() })} className="space-y-4 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={vehForm.control} name="registration_no" render={({ field }) => (
                      <FormItem><FormLabel>Registration No. *</FormLabel><FormControl><Input placeholder="MH-04-GP-8890" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={vehForm.control} name="ownership" render={({ field }) => (
                      <FormItem><FormLabel>Ownership *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent><SelectItem value="OWNED">Owned</SelectItem><SelectItem value="HIRED">Hired</SelectItem></SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={vehForm.control} name="vehicle_type" render={({ field }) => (
                    <FormItem><FormLabel>Vehicle Type *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={vehForm.control} name="capacity_kg" render={({ field }) => (
                    <FormItem><FormLabel>Capacity (kg) *</FormLabel><FormControl><Input type="number" value={field.value} onChange={(e) => field.onChange(Number(e.target.value || 0))} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setVehOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">Save Vehicle</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')} onClick={openCreate}>
              <Plus className="h-4 w-4 mr-1.5" /> New Shipment
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>{editTarget ? 'Edit Shipment' : 'Create Shipment Record'}</DialogTitle>
                <DialogDescription>Link to a live booking, set transport mode, and assign B/L or AWB numbers</DialogDescription>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={form.control} name="company_id" render={({ field }) => (
                      <FormItem><FormLabel>Company *</FormLabel><Select onValueChange={(v) => { field.onChange(v); form.setValue('branch_id', '') }} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select" /></SelectTrigger></FormControl><SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="branch_id" render={({ field }) => (
                      <FormItem><FormLabel>Branch *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select" /></SelectTrigger></FormControl><SelectContent>{filteredBranches.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={form.control} name="doc_no" render={({ field }) => (
                      <FormItem><FormLabel>Shipment No. *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="booking_id" render={({ field }) => (
                      <FormItem><FormLabel>Booking Ref. *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select booking" /></SelectTrigger></FormControl><SelectContent>{bookings.map((bk) => <SelectItem key={bk.id} value={bk.id}>{bk.doc_no} ({bk.service_type})</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={form.control} name="mode" render={({ field }) => (
                      <FormItem><FormLabel>Transport Mode *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent><SelectItem value="sea">Sea (Ocean)</SelectItem><SelectItem value="air">Air Freight</SelectItem><SelectItem value="road">Road</SelectItem><SelectItem value="rail">Rail</SelectItem></SelectContent></Select><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="status" render={({ field }) => (
                      <FormItem><FormLabel>Status *</FormLabel><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl><SelectContent>{['CREATED', 'PICKED_UP', 'IN_TRANSIT', 'AT_PORT', 'CUSTOMS', 'OUT_FOR_DELIVERY', 'DELIVERED', 'EXCEPTION'].map((s) => <SelectItem key={s} value={s}>{s.replace(/_/g, ' ')}</SelectItem>)}</SelectContent></Select><FormMessage /></FormItem>
                    )} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={form.control} name="master_bl_no" render={({ field }) => (
                      <FormItem><FormLabel>Master B/L</FormLabel><FormControl><Input placeholder="MAEU982173641" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={form.control} name="house_bl_no" render={({ field }) => (
                      <FormItem><FormLabel>House B/L</FormLabel><FormControl><Input placeholder="APEX-BOM-DXB-0422" {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={form.control} name="current_location" render={({ field }) => (
                    <FormItem><FormLabel>Current Location</FormLabel><FormControl><Input placeholder="En route to JNPT Port Terminal 4" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">{editTarget ? 'Save Changes' : 'Create Shipment'}</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Separator />

      <Tabs defaultValue="shipments">
        <TabsList>
          <TabsTrigger value="shipments"><Ship className="h-3.5 w-3.5 mr-1.5" />Shipments ({shipments.length})</TabsTrigger>
          <TabsTrigger value="events"><MapPin className="h-3.5 w-3.5 mr-1.5" />Events & POD ({shipmentEvents.length + deliveryProofs.length})</TabsTrigger>
          <TabsTrigger value="vehicles"><TruckIcon className="h-3.5 w-3.5 mr-1.5" />Fleet Vehicles ({vehicles.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="shipments" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Active & Recent Shipments</CardTitle><CardDescription>{shipments.length} shipments</CardDescription></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Shipment No.</TableHead><TableHead>Mode</TableHead><TableHead>Master B/L</TableHead><TableHead>Current Location</TableHead><TableHead>Status</TableHead><TableHead>ETA</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                <TableBody>
                  {shipments.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell className="font-mono text-xs font-medium">{s.doc_no}</TableCell>
                      <TableCell><span className="flex items-center gap-1 text-slate-600">{MODE_ICON[s.mode]}{s.mode.toUpperCase()}</span></TableCell>
                      <TableCell className="font-mono text-xs">{s.master_bl_no ?? '—'}</TableCell>
                      <TableCell className="text-xs text-slate-600 max-w-xs truncate">{s.current_location ?? '—'}</TableCell>
                      <TableCell><Badge className={`text-xs ${STATUS_COLORS[s.status]}`}>{s.status.replace(/_/g, ' ')}</Badge></TableCell>
                      <TableCell className="text-xs text-slate-600">{s.eta_revised ? new Date(s.eta_revised).toLocaleDateString() : '—'}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          {s.status !== 'DELIVERED' && (
                            <Button size="xs" variant="outline" className="text-emerald-700 border-emerald-200 hover:bg-emerald-50" onClick={() => setPodTarget(s.id)}>
                              <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> POD
                            </Button>
                          )}
                          <Button size="icon-sm" variant="ghost" onClick={() => openEdit(s.id)}><Pencil className="h-3.5 w-3.5" /></Button>
                          <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => setDeleteId(s.id)}><Trash2 className="h-3.5 w-3.5" /></Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="events" className="mt-4 space-y-4">
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Proof of Delivery (POD) Records</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>POD ID</TableHead><TableHead>Received By</TableHead><TableHead>Received At</TableHead></TableRow></TableHeader>
                <TableBody>
                  {deliveryProofs.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-mono text-xs">{p.id}</TableCell>
                      <TableCell className="text-sm font-medium">{p.received_by_name}</TableCell>
                      <TableCell className="text-xs text-slate-600">{new Date(p.received_at).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Tracking Events Log</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Event</TableHead><TableHead>Shipment</TableHead><TableHead>Location</TableHead><TableHead>Source</TableHead><TableHead>Time</TableHead></TableRow></TableHeader>
                <TableBody>
                  {shipmentEvents.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell><Badge variant="outline" className="font-mono text-xs">{e.event_code}</Badge></TableCell>
                      <TableCell className="font-mono text-xs">{shipments.find((s) => s.id === e.shipment_id)?.doc_no ?? e.shipment_id}</TableCell>
                      <TableCell className="text-xs">{e.location_name ?? '—'}</TableCell>
                      <TableCell className="text-xs text-slate-500">{e.source}</TableCell>
                      <TableCell className="text-xs text-slate-600">{new Date(e.occurred_at).toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vehicles" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader><CardTitle className="text-base font-semibold">Fleet Vehicles</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader><TableRow><TableHead>Reg. No</TableHead><TableHead>Vehicle Type</TableHead><TableHead>Capacity (kg)</TableHead><TableHead>Ownership</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
                <TableBody>
                  {vehicles.map((v) => (
                    <TableRow key={v.id}>
                      <TableCell className="font-mono text-xs font-medium">{v.registration_no}</TableCell>
                      <TableCell className="text-sm">{v.vehicle_type}</TableCell>
                      <TableCell className="font-mono text-xs">{v.capacity_kg.toLocaleString()}</TableCell>
                      <TableCell><Badge variant="outline" className="text-xs">{v.ownership}</Badge></TableCell>
                      <TableCell className="text-right"><Button size="icon-sm" variant="ghost" className="text-red-500" onClick={() => { deleteVehicle(v.id); toast.success('Vehicle removed') }}><Trash2 className="h-3.5 w-3.5" /></Button></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* POD Dialog */}
      <Dialog open={!!podTarget} onOpenChange={() => setPodTarget(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>Record Delivery Proof (POD)</DialogTitle><DialogDescription>Confirm cargo handover and mark shipment as Delivered</DialogDescription></DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Received By Name *</label>
              <Input placeholder="Ganesh Surve (Consignee Rep)" value={receiverName} onChange={(e) => setReceiverName(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Delivery Location</label>
              <Input placeholder="Jebel Ali Terminal 2" value={eventLocation} onChange={(e) => setEventLocation(e.target.value)} />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setPodTarget(null)}>Cancel</Button>
              <Button onClick={handleRecordPod} className="bg-emerald-600 hover:bg-emerald-700 text-white">Confirm Delivery</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader><AlertDialogTitle>Delete Shipment?</AlertDialogTitle><AlertDialogDescription>This will permanently remove the shipment record.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { deleteShipment(deleteId!); toast.success('Shipment removed'); setDeleteId(null) }} className="bg-red-600 hover:bg-red-700 text-white">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
