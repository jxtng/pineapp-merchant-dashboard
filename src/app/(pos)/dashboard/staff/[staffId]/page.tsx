"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import StaffDetails from "@/src/components/dashboard/staff/staffDetails";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function StaffDetailsPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/staff");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <StaffDetails />;
}
