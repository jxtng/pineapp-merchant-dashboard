"use client";
import React from "react";
import { notFound, useParams } from "next/navigation";
import { useSingleStaffPerformance } from "@/src/hooks/dashboardQueries/useStaffPerformance";
import { TbLoader2 } from "react-icons/tb";
import PerformanceView from "@/src/components/dashboard/staff/performance/performanceView";
import { useSingleStaff } from "@/src/hooks/dashboardQueries/staffQueries";
import { PrimaryButton } from "@/src/components/button/button";

const ViewPerformance = () => {
  const { reviewId } = useParams();
  const {
    data: review,
    error: reviewError,
    isPending: isReviewPending,
  } = useSingleStaffPerformance(reviewId as string);

  if (isReviewPending) {
    return (
      <div className="absolute inset-0 bg-primary-light/10 flex justify-center items-center">
        <TbLoader2 className="animate-spin size-12 text-primary-light" />
      </div>
    );
  }

  if (reviewError) {
    notFound();
  }

  return <StaffWrapper review={review} />;
};

const StaffWrapper: React.FC<{ review: any }> = ({ review }) => {
  const {
    singleStaff: { data: staff, error: staffError, isPending: isStaffPending },
  } = useSingleStaff(review.staff.staff_id);

  if (isStaffPending) {
    return (
      <div className="absolute inset-0 bg-primary-light/10 flex justify-center items-center">
        <TbLoader2 className="animate-spin size-12 text-primary-light" />
      </div>
    );
  }

  if (staffError) {
    return (
      <div className="absolute inset-0 bg-primary-light/10 flex justify-center items-center flex-col gap-2 text-red-500">
        <div className="text-center">{staffError.message}</div>
        <PrimaryButton
          variant="red"
          width="w-fit"
          onClick={() => window.location.reload()}
        >
          Retry
        </PrimaryButton>
      </div>
    );
  }

  return (
    <div>
      <PerformanceView review={review} staff={staff.staff} />
    </div>
  );
};

export default ViewPerformance;
