import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Separator } from '@/components/ui/separator'
import { useAppStore } from '@/store'
import { History } from 'lucide-react'

const ACTION_BADGE: Record<string, string> = {
  CREATE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  UPDATE: 'bg-blue-50 text-blue-700 border-blue-200',
  DELETE: 'bg-red-50 text-red-700 border-red-200',
  STATUS_CHANGE: 'bg-amber-50 text-amber-700 border-amber-200',
  LOGIN: 'bg-slate-50 text-slate-700 border-slate-200',
  EXPORT: 'bg-purple-50 text-purple-700 border-purple-200',
}

export function AuditLogsPage() {
  const { auditLogs, users } = useAppStore()

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">System Audit Trail</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Live security & activity log capturing every create, update, and delete across modules</p>
      </div>
      <Separator />
      <Card className="border-slate-200">
        <CardHeader>
          <CardTitle className="text-base font-semibold flex items-center gap-2"><History className="h-4 w-4 text-blue-600" />Recent Activity ({auditLogs.length})</CardTitle>
          <CardDescription>Automatically recorded on every persisted mutation</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>Timestamp</TableHead><TableHead>Actor</TableHead><TableHead>Action</TableHead><TableHead>Entity</TableHead><TableHead>Record ID</TableHead><TableHead>Details</TableHead></TableRow></TableHeader>
            <TableBody>
              {auditLogs.map((log) => {
                const actor = users.find((u) => u.id === log.actor_id)
                return (
                  <TableRow key={log.id}>
                    <TableCell className="text-xs text-slate-600">{new Date(log.occurred_at).toLocaleString()}</TableCell>
                    <TableCell className="text-xs font-medium">{actor?.full_name ?? log.actor_id ?? 'System'}</TableCell>
                    <TableCell><Badge className={`text-xs ${ACTION_BADGE[log.action] ?? ''}`}>{log.action}</Badge></TableCell>
                    <TableCell className="font-mono text-xs">{log.entity}</TableCell>
                    <TableCell className="font-mono text-xs text-slate-600">{log.entity_id}</TableCell>
                    <TableCell className="font-mono text-[11px] text-slate-500 max-w-xs truncate">
                      {log.after_json ? JSON.stringify(log.after_json) : '—'}
                    </TableCell>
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
