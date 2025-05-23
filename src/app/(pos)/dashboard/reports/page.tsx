"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ReportContent from "@/src/components/dashboard/reportsContent";
import NotPermittedPage from "@/src/components/NotPermittedPage";

export default function ReportsPage() {
  const router = useRouter();
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/reports");

  useEffect(() => {
    if (!hasAccess) {
      router.push("/");
    }
  }, [hasAccess, router]);

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <ReportContent />;
}
