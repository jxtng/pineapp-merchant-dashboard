"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import DashboardContent from "@/components/dashboard";
import NotPermittedPage from "@/components/NotPermittedPage";
import { useGetProfile } from "@/hooks/dashboardQueries/dashBoardQueries";
import { Spinner } from "@/components/ui/spinner";

export default function DashboardPage() {
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/dashboard");
  const { data, isLoading } = useGetProfile();

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return <Spinner size="lg" />;
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <DashboardContent />;
}
