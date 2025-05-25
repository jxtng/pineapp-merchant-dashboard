"use client";

import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import SettingsContent from "@/src/components/dashboard/settings/settingsContent";
import NotPermittedPage from "@/src/components/NotPermittedPage";
import { CustomSpinner } from "@/src/components/loading/customSpinner";

export default function SettingsPage() {
  const { hasPermission, isLoadingCurrentUser } = usePermissionRedirect();
  const hasAccess = hasPermission("/settings");

  // Show loading while checking permissions
  if (isLoadingCurrentUser) {
    return <CustomSpinner size="lg" />;
  }

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <SettingsContent />;
}
