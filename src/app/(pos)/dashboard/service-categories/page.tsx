"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import ServiceCategoriesContent from "@/src/components/dashboard/serviceCategories/serviceCategoriesContent";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function ServiceCategoriesPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/service-categories");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <ServiceCategoriesContent />;
}
