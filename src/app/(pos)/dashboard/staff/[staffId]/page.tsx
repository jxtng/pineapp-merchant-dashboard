"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import StaffDetails from "@/components/dashboard/staff/staffDetails";
import NotPermittedPage from "@/components/NotPermittedPage";

export default function StaffDetailsPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/staff");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <StaffDetails />;
}
