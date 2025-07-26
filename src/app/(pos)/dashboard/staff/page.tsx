"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import StaffContent from "@/components/dashboard/staff/staffContent";
import NotPermittedPage from "@/components/NotPermittedPage";
import { Spinner } from "@/components/ui/spinner";

export default function StaffPage() {
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/staff");

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return <Spinner size="lg" />;
  }
  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <StaffContent />;
}
