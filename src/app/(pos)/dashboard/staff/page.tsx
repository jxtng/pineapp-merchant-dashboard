"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import StaffContent from "@/src/components/dashboard/staff/staffContent";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function StaffPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/staff");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <StaffContent />;
}
