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
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <Spinner size="xl" className="text-primary" />
      </div>
    );
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <ReportContent />;
}
