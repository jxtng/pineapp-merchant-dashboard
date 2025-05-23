"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import DashboardContent from "@/src/components/dashboard";
import NotPermittedPage from "@/src/components/NotPermittedPage";
import { useGetProfile } from "@/src/hooks/dashboardQueries/dashBoardQueries";

export default function DashboardPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/dashboard");
  const { data, isLoading } = useGetProfile();

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <DashboardContent />;
}
