"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import DashboardContent from "@/components/dashboard";
import NotPermittedPage from "@/components/NotPermittedPage";
import { Spinner } from "@/components/ui/spinner";

export default function DashboardPage() {
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/dashboard");

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <Spinner size="xl" className="text-primary" />
      </div>
    );
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <DashboardContent />;
}
