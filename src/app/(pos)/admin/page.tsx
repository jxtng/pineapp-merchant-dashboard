'use client';

import DashboardContent from '@/src/components/dashboard';
import { useGetProfile } from '@/src/hooks/dashboardQueries/dashBoardQueries';
export default function AdminHome() {
  const { data, isLoading } = useGetProfile();
  console.log({ data, isLoading });

  return (
    <>
      <DashboardContent />
    </>
  );
}
