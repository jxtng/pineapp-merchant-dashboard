"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import ServiceCategoriesContent from "@/components/dashboard/serviceCategories/serviceCategoriesContent";
import NotPermittedPage from "@/components/NotPermittedPage";

export default function ServiceCategoriesPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/service-categories");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <ServiceCategoriesContent />;
}
