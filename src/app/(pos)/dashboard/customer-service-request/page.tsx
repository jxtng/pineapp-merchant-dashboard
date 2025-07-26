"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import NotPermittedPage from "@/components/NotPermittedPage";
import CustomerServiceRequest from "@/components/dashboard/serviceRequests/customerServiceRequest";

export default function CustomerServiceRequestPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/service-requests");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <CustomerServiceRequest />;
}
