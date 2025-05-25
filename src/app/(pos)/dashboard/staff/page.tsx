"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import StaffContent from "@/src/components/dashboard/staff/staffContent";
import NotPermittedPage from "@/src/components/NotPermittedPage";
import { CustomSpinner } from "@/src/components/loading/customSpinner";

export default function StaffPage() {
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/staff");

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return <CustomSpinner size="lg" />;
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <StaffContent />;
}
