"use client";
import React from "react";
import PerformanceForm from "@/src/components/dashboard/staff/performance/performanceForm";
import {
  notFound,
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { useSingleStaffPerformance } from "@/src/hooks/dashboardQueries/useStaffPerformance";
import { TbLoader2 } from "react-icons/tb";

const NewPerformance = () => {
  const { reviewId } = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const {
    data: review,
    error,
    isPending,
  } = useSingleStaffPerformance(reviewId as string);

  if (isPending) {
    return (
      <div className="absolute inset-0 bg-primary-light/10 flex justify-center items-center">
        <TbLoader2 className="animate-spin size-12 text-primary-light" />
      </div>
    );
  }

  if (error) {
    notFound();
  }

  const resolvedPathname = `${pathname}?staff_id=${review.staff.staff_id}`;

  if (review && resolvedPathname !== `${pathname}?${searchParams.toString()}`) {
    router.push(resolvedPathname);
  }

  return (
    <div>
      <PerformanceForm data={review} />
    </div>
  );
};

export default NewPerformance;
