"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ReportContent from "@/src/components/dashboard/reportsContent";
import NotPermittedPage from "@/src/components/NotPermittedPage";
import { CustomSpinner } from "@/src/components/loading/customSpinner";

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
    return <CustomSpinner size="lg" />;
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <ReportContent />;
}
