import { Outlet, useLocation } from 'react-router-dom'
import { SidebarProvider, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/AppSidebar'
import { Separator } from '@/components/ui/separator'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Badge } from '@/components/ui/badge'
import { Bell, Search, RotateCcw, Database } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/store'
import { toast } from 'sonner'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

export function AppLayout() {
  const location = useLocation()
  const resetToDefaults = useAppStore((s) => s.resetToDefaults)

  // Format breadcrumbs from pathname
  const pathParts = location.pathname.split('/').filter(Boolean)
  const currentTitle = pathParts.length > 0
    ? pathParts[pathParts.length - 1].replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
    : 'Dashboard'

  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset className="bg-slate-50/60 min-h-screen flex flex-col min-w-0 overflow-x-hidden">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-4 md:px-6 backdrop-blur transition-[width,height] ease-linear min-w-0">
          <div className="flex items-center gap-3 min-w-0">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">Home</BreadcrumbLink>
                </BreadcrumbItem>
                {pathParts.length > 0 && (
                  <>
                    <BreadcrumbSeparator />
                    {pathParts.slice(0, -1).map((part, index) => (
                      <BreadcrumbItem key={part}>
                        <BreadcrumbLink href={'/' + pathParts.slice(0, index + 1).join('/')}>
                          {part.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                        </BreadcrumbLink>
                      </BreadcrumbItem>
                    ))}
                    <BreadcrumbItem>
                      <BreadcrumbPage>{currentTitle}</BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-64 hidden md:block">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search orders, SKUs, BL..."
                className="pl-9 h-9 bg-slate-50 border-slate-200 text-sm focus-visible:bg-white"
              />
            </div>

            <Button variant="outline" size="icon" className="h-9 w-9 relative">
              <Bell className="h-4 w-4 text-slate-600" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-blue-600"></span>
            </Button>

            <Badge variant="outline" className="font-mono text-[11px] hidden sm:inline-flex items-center gap-1.5 border-emerald-200 bg-emerald-50 text-emerald-700">
              <Database className="h-3 w-3" />
              Auto-Saved
            </Badge>

            <AlertDialog>
              <AlertDialogTrigger className="inline-flex items-center gap-1 text-xs text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-md border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer">
                <RotateCcw className="h-3 w-3" />
                <span className="hidden sm:inline">Reset Demo</span>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Reset All Data to Defaults?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will clear your locally persisted changes and restore the original default dataset across all modules.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      resetToDefaults()
                      toast.success('All data restored to defaults')
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    Reset Data
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </header>

        {/* Dynamic Page Outlet */}
        <div className="flex-1 p-6 md:p-8 min-w-0">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
