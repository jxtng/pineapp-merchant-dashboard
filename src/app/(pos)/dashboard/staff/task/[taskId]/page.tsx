"use client";

import { usePermissionRedirect } from "@/hooks/usePermissionRedirect";
import TaskDetails from "@/components/dashboard/staff/taskDetails";
import NotPermittedPage from "@/components/NotPermittedPage";

export default function TaskDetailsPage() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/staff/tasks");

  if (!hasAccess) {
    return <NotPermittedPage />;
  }

  return <TaskDetails />;
}
