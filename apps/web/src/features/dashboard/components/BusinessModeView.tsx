import { lazy, Suspense } from "react";
import { AppLayout } from "@/components/layout/AppLayout";

const BusinessDashboard = lazy(() => import("../BusinessDashboard"));

interface BusinessModeViewProps {
    isMobileMenuOpen?: boolean;
    setIsMobileMenuOpen?: (open: boolean) => void;
    onSignOut?: () => void;
}

export function BusinessModeView(_props: BusinessModeViewProps) {
    return (
        <AppLayout>
            <Suspense fallback={
                <div className="flex items-center justify-center p-20" aria-busy="true" aria-live="polite">
                    <div className="w-10 h-10 border-4 border-violet-600 border-t-transparent rounded-full animate-spin" />
                </div>
            }>
                <BusinessDashboard />
            </Suspense>
        </AppLayout>
    );
}
