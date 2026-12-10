import { ReactNode, useState, createContext, useContext } from "react";
import { Outlet } from "react-router-dom";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { OfflineBanner } from "@/components/shared/OfflineBanner";
import { SyncStatusBadge } from "@/components/shared/SyncStatusBadge";
import { Logo } from "@/components/shared/Logo";

// Use a window global to ensure the context singleton is shared across code-split chunks & HMR
declare global {
  interface Window {
    __RUPEEBILL_APP_LAYOUT_CONTEXT__?: React.Context<boolean>;
  }
}

export const AppLayoutContext: React.Context<boolean> =
  (typeof window !== "undefined" && window.__RUPEEBILL_APP_LAYOUT_CONTEXT__) ||
  createContext<boolean>(false);

if (typeof window !== "undefined") {
  window.__RUPEEBILL_APP_LAYOUT_CONTEXT__ = AppLayoutContext;
}

export function useIsInsideAppLayout() {
  return useContext(AppLayoutContext);
}

interface AppLayoutProps {
  children?: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const isNested = useContext(AppLayoutContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If already enclosed by an outer persistent AppLayout shell, render children directly
  // to avoid duplicate sidebar mounting and unnecessary DOM rebuilding.
  if (isNested) {
    return <>{children}</>;
  }

  return (
    <AppLayoutContext.Provider value={true}>
      <div className="h-dvh w-full flex flex-col bg-background overflow-hidden">
        <OfflineBanner />
        <header className="md:hidden flex h-14 shrink-0 items-center justify-between border-b bg-card px-4">
          <div className="flex items-center gap-2 min-w-0">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="-ml-2 shrink-0" aria-label="Open navigation">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[82vw] max-w-80 p-0">
                <AppSidebar onNavigate={() => setMobileMenuOpen(false)} />
              </SheetContent>
            </Sheet>
            <Logo size={28} showText={true} />
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <SyncStatusBadge />
          </div>
        </header>
        <div className="flex-1 min-h-0 flex overflow-hidden">
          <div className="hidden md:block h-full shrink-0">
            <AppSidebar />
          </div>
          <main className="flex-1 min-w-0 h-full overflow-y-auto overflow-x-hidden relative">
            {children || <Outlet />}
          </main>
        </div>
      </div>
    </AppLayoutContext.Provider>
  );
}

