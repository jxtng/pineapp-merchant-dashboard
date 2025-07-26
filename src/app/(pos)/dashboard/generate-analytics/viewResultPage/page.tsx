"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import ViewResultPageComponent from "@/components/dashboard/generativeAI/ViewResult";
import NotPermittedPage from "@/components/NotPermittedPage";

export default function ViewResultPage() {
  const router = useRouter();
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/analytics");

  useEffect(() => {
    if (!hasAccess) {
      router.push("/");
    }
  }, [hasAccess, router]);

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <ViewResultPageComponent />;
}
