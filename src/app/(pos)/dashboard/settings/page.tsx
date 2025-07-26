"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import SettingsContent from "@/components/dashboard/settings/settingsContent";
import NotPermittedPage from "@/components/NotPermittedPage";
import { Spinner } from "@/components/ui/spinner";

export default function SettingsPage() {
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/settings");

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return <Spinner size="lg" />;
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <SettingsContent />;
}
