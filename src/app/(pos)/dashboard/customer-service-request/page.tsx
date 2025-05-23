"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import NotPermittedPage from "@/src/components/NotPermittedPage";
import CustomerServiceRequest from "@/src/components/dashboard/serviceRequests/customerServiceRequest";

export default function CustomerServiceRequestPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/service-requests");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <CustomerServiceRequest />;
}
