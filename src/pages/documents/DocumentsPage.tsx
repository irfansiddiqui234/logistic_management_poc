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
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store'
import { defaultDocumentTypes } from '@/data/documentation/DocumentType'
import { documentSchema, customsSchema, type DocumentFormData, type CustomsFormData } from '@/lib/schemas'
import { FileText, ShieldAlert, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

const CUSTOMS_BADGE: Record<string, string> = {
  FILED: 'bg-blue-50 text-blue-700 border-blue-200',
  UNDER_REVIEW: 'bg-amber-50 text-amber-700 border-amber-200',
  CLEARED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  HELD: 'bg-red-50 text-red-700 border-red-200',
}

export function DocumentsPage() {
  const {
    companies, users, shipments, bookings, customers, invoices,
    documents, documentLinks, customsDeclarations,
    addDocument, deleteDocument, addCustomsDeclaration, updateCustomsDeclaration, deleteCustomsDeclaration,
  } = useAppStore()
  const [docOpen, setDocOpen] = useState(false)
  const [custOpen, setCustOpen] = useState(false)

  const docForm = useForm<DocumentFormData>({
    resolver: zodResolver(documentSchema),
    defaultValues: {
      company_id: companies[0]?.id ?? '', document_type_id: defaultDocumentTypes[0]?.id ?? '',
      file_name: '', storage_key: 's3://apex-docs/2026/11/', mime_type: 'application/pdf',
      size_bytes: 256000, uploaded_by: users[0]?.id ?? '', entity_type: 'SHIPMENT', entity_id: shipments[0]?.id ?? '',
    },
  })

  const customsForm = useForm<CustomsFormData>({
    resolver: zodResolver(customsSchema),
    defaultValues: {
      company_id: companies[0]?.id ?? '', shipment_id: shipments[0]?.id ?? '',
      declaration_no: `IN-SB-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`,
      country_code: 'IND', status: 'FILED',
    },
  })

  const entityType = useWatch({ control: docForm.control, name: 'entity_type' })
  const entityOptions =
    entityType === 'SHIPMENT' ? shipments.map((s) => ({ id: s.id, label: `${s.doc_no} (${s.master_bl_no ?? 'No BL'})` })) :
    entityType === 'BOOKING' ? bookings.map((b) => ({ id: b.id, label: b.doc_no })) :
    entityType === 'CUSTOMER' ? customers.map((c) => ({ id: c.id, label: c.name })) :
    invoices.map((i) => ({ id: i.id, label: i.doc_no }))

  function onDocSubmit(data: DocumentFormData) {
    const { entity_type, entity_id, ...rest } = data
    addDocument(
      {
        ...rest,
        checksum_sha256: Math.random().toString(36).slice(2) + Date.now().toString(36),
        uploaded_at: new Date().toISOString(),
        created_by: data.uploaded_by,
      },
      { entity_type, entity_id },
    )
    toast.success('Document registered & linked')
    setDocOpen(false)
    docForm.reset()
  }

  function onCustomsSubmit(data: CustomsFormData) {
    addCustomsDeclaration({ ...data, created_by: 'usr-001' })
    toast.success('Customs declaration filed')
    setCustOpen(false)
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Documents & Customs Compliance</h2>
          <p className="text-sm text-muted-foreground mt-0.5">Bills of Lading, Air Waybills, Packing Lists, and Customs Declarations</p>
        </div>
        <div className="flex gap-2">
          <Dialog open={docOpen} onOpenChange={setDocOpen}>
            <DialogTrigger className={cn(buttonVariants({ size: 'sm' }), 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer')}>
              <Plus className="h-4 w-4 mr-1.5" /> Register Document
            </DialogTrigger>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Register Trade Document</DialogTitle>
                <DialogDescription>Attach B/L, AWB, or compliance files to a Shipment, Booking, Customer, or Invoice</DialogDescription>
              </DialogHeader>
              <Form {...docForm}>
                <form onSubmit={docForm.handleSubmit(onDocSubmit)} className="space-y-4 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={docForm.control} name="company_id" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Company *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl>
                          <SelectContent>{companies.map((c) => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={docForm.control} name="document_type_id" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Document Type *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl>
                          <SelectContent>{defaultDocumentTypes.map((dt) => <SelectItem key={dt.id} value={dt.id}>{dt.name}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <FormField control={docForm.control} name="file_name" render={({ field }) => (
                    <FormItem><FormLabel>File Name *</FormLabel><FormControl><Input placeholder="HBL_APEX_BOM_DXB_0422.pdf" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={docForm.control} name="entity_type" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Link To Module *</FormLabel>
                        <Select onValueChange={(v) => { field.onChange(v); docForm.setValue('entity_id', '') }} value={field.value}>
                          <FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl>
                          <SelectContent>
                            <SelectItem value="SHIPMENT">Shipment</SelectItem>
                            <SelectItem value="BOOKING">Booking</SelectItem>
                            <SelectItem value="CUSTOMER">Customer</SelectItem>
                            <SelectItem value="INVOICE">Invoice</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <FormField control={docForm.control} name="entity_id" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Linked Record *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl><SelectTrigger className="w-full"><SelectValue placeholder="Select record" /></SelectTrigger></FormControl>
                          <SelectContent>{entityOptions.map((o) => <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )} />
                  </div>
                  <FormField control={docForm.control} name="uploaded_by" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Uploaded By *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>{users.map((u) => <SelectItem key={u.id} value={u.id}>{u.full_name}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setDocOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">Save Document</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>

          <Dialog open={custOpen} onOpenChange={setCustOpen}>
            <DialogTrigger className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'cursor-pointer')}>
              <Plus className="h-4 w-4 mr-1.5" /> File Customs
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>File Customs Declaration</DialogTitle>
                <DialogDescription>Link declaration to an active shipment</DialogDescription>
              </DialogHeader>
              <Form {...customsForm}>
                <form onSubmit={customsForm.handleSubmit(onCustomsSubmit)} className="space-y-4 pt-2">
                  <FormField control={customsForm.control} name="shipment_id" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Shipment *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>{shipments.map((s) => <SelectItem key={s.id} value={s.id}>{s.doc_no}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FormField control={customsForm.control} name="declaration_no" render={({ field }) => (
                      <FormItem><FormLabel>Declaration No. *</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={customsForm.control} name="country_code" render={({ field }) => (
                      <FormItem><FormLabel>Country *</FormLabel><FormControl><Input maxLength={3} {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                  </div>
                  <FormField control={customsForm.control} name="status" render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status *</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl><SelectTrigger className="w-full"><SelectValue /></SelectTrigger></FormControl>
                        <SelectContent>{['FILED', 'UNDER_REVIEW', 'CLEARED', 'HELD'].map((s) => <SelectItem key={s} value={s}>{s.replace(/_/g, ' ')}</SelectItem>)}</SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )} />
                  <div className="flex justify-end gap-2 pt-2">
                    <Button type="button" variant="outline" onClick={() => setCustOpen(false)}>Cancel</Button>
                    <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">Submit Filing</Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Separator />

      <Tabs defaultValue="documents">
        <TabsList>
          <TabsTrigger value="documents"><FileText className="h-3.5 w-3.5 mr-1.5" />Trade Documents ({documents.length})</TabsTrigger>
          <TabsTrigger value="customs"><ShieldAlert className="h-3.5 w-3.5 mr-1.5" />Customs Declarations ({customsDeclarations.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Document Vault</CardTitle>
              <CardDescription>Trade documents linked to shipments, bookings, customers, and invoices</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>File Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Linked Entity</TableHead>
                    <TableHead>Uploaded By</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {documents.map((doc) => {
                    const dt = defaultDocumentTypes.find((t) => t.id === doc.document_type_id)
                    const link = documentLinks.find((l) => l.document_id === doc.id)
                    const uploader = users.find((u) => u.id === doc.uploaded_by)
                    return (
                      <TableRow key={doc.id}>
                        <TableCell className="font-mono text-xs font-medium text-blue-700">{doc.file_name}</TableCell>
                        <TableCell><Badge variant="outline" className="text-xs">{dt?.name ?? doc.document_type_id}</Badge></TableCell>
                        <TableCell className="text-xs text-slate-600">{link ? `${link.entity_type}: ${link.entity_id}` : '—'}</TableCell>
                        <TableCell className="text-xs text-slate-600">{uploader?.full_name ?? '—'}</TableCell>
                        <TableCell className="text-xs text-slate-600">{new Date(doc.uploaded_at).toLocaleDateString()}</TableCell>
                        <TableCell className="text-right">
                          <Button size="icon-sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => { deleteDocument(doc.id); toast.success('Document removed') }}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customs" className="mt-4">
          <Card className="border-slate-200">
            <CardHeader>
              <CardTitle className="text-base font-semibold">Customs Clearances</CardTitle>
              <CardDescription>Import/export declarations linked to shipments</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Declaration No.</TableHead>
                    <TableHead>Shipment</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customsDeclarations.map((cd) => {
                    const shp = shipments.find((s) => s.id === cd.shipment_id)
                    return (
                      <TableRow key={cd.id}>
                        <TableCell className="font-mono text-xs font-medium">{cd.declaration_no}</TableCell>
                        <TableCell className="font-mono text-xs">{shp?.doc_no ?? cd.shipment_id}</TableCell>
                        <TableCell><Badge variant="outline" className="font-mono text-xs">{cd.country_code}</Badge></TableCell>
                        <TableCell><Badge className={`text-xs ${CUSTOMS_BADGE[cd.status]}`}>{cd.status.replace(/_/g, ' ')}</Badge></TableCell>
                        <TableCell className="text-right space-x-1">
                          {cd.status !== 'CLEARED' && (
                            <Button size="xs" variant="outline" onClick={() => { updateCustomsDeclaration(cd.id, { status: 'CLEARED', cleared_at: new Date().toISOString() }); toast.success('Marked Cleared') }}>
                              Clear
                            </Button>
                          )}
                          <Button size="icon-sm" variant="ghost" className="text-red-500" onClick={() => { deleteCustomsDeclaration(cd.id); toast.success('Declaration deleted') }}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
