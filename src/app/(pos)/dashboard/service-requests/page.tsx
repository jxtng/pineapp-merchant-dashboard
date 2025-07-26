"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import NotPermittedPage from "@/components/NotPermittedPage";
import ServiceRequests from "@/components/dashboard/serviceRequests/serviceRequests";

export default function ServiceRequestsPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/service-requests");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <ServiceRequests />;
}
