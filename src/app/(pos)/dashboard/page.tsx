"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import DashboardContent from "@/src/components/dashboard";
import NotPermittedPage from "@/src/components/NotPermittedPage";
import { useGetProfile } from "@/src/hooks/dashboardQueries/dashBoardQueries";
import { CustomSpinner } from "@/src/components/loading/customSpinner";

export default function DashboardPage() {
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/dashboard");
  const { data, isLoading } = useGetProfile();

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return <CustomSpinner size="lg" />;
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <DashboardContent />;
}
