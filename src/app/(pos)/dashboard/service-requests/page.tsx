"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import NotPermittedPage from "@/src/components/NotPermittedPage";
import ServiceRequests from "@/src/components/dashboard/serviceRequests/serviceRequests";

export default function ServiceRequestsPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/service-requests");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <ServiceRequests />;
}
