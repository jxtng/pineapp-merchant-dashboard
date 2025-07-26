"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ReportContent from "@/components/dashboard/reportsContent";
import NotPermittedPage from "@/components/NotPermittedPage";
import { Spinner } from "@/components/ui/spinner";

export default function ReportsPage() {
  const router = useRouter();
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/reports");

  useEffect(() => {
    if (!isLoadingCurrentUser && !hasAccess) {
      router.push("/");
    }
  }, [hasAccess, isLoadingCurrentUser, router]);

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return <Spinner size="lg" />;
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <ReportContent />;
}
