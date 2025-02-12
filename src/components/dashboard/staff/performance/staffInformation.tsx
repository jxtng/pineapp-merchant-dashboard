"use client";
import React, { useState } from "react";
import { stIcons } from "@/src/assets/icons";
import { useSearchParams } from "next/navigation";
import {
  useGetStaff,
  useSingleStaff,
} from "@/src/hooks/dashboardQueries/staffQueries";
import { PrimaryInput } from "@/src/components/inputs/input";
import useDebounce from "@/src/hooks/useDebounce";
import { TbLoader2 } from "react-icons/tb";
import { classNames } from "@/src/utils/function";

const StaffInformation: React.FC<{
  onStaffIdChange: (staffId: string) => void;
}> = ({ onStaffIdChange }) => {
  const [selectedStaff, setSelectedStaff] = useState<any>(null);

  const searchParams = useSearchParams();
  const { singleStaff } = useSingleStaff(searchParams.get("staff_id") ?? "");

  const [searchTerm, setSearchTerm] = useState("");
  const delayedSearchTerm = useDebounce(searchTerm, 1500);
  const {
    data: staffsData,
    isPending: isStaffsPending,
    isFetching: isStaffsFetching,
    error: staffsError,
  } = useGetStaff(1, delayedSearchTerm);

  const staffDetails = {
    id: selectedStaff?.staff_id,
    name: selectedStaff?.user.name,
    department: selectedStaff?.department,
    role: selectedStaff?.role,
    "employment date":
      selectedStaff?.employment_date &&
      new Date(selectedStaff.employment_date).toLocaleDateString(),
  };

  if (!selectedStaff && singleStaff.data?.staff) {
    setSelectedStaff(singleStaff.data.staff);
    onStaffIdChange(singleStaff.data.staff.staff_id);
  }

  if (searchParams.get("staff_id") && singleStaff.isPending) {
    return (
      <div className="overview-card bg-light-green/20 rounded-2xl p-6 mb-4">
        <TbLoader2 className="animate-spin size-8 mx-auto text-neutral-700" />
      </div>
    );
  }

  if (singleStaff.error) {
    return (
      <div className="overview-card bg-red-500/40 rounded-2xl p-6 mb-4 flex justify-center items-center text-center">
        {singleStaff.error.message}
      </div>
    );
  }

  if (!selectedStaff) {
    return (
      <div className="overview-card bg-light-green/20 rounded-2xl p-6 mb-4">
        <h1 className=" flex gap-2 items-center justify-center font-extrabold text-xl text-secondary mb-4">
          Search/Select staff
        </h1>

        <PrimaryInput
          name="search"
          value={searchTerm}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearchTerm(e.target.value)
          }
        />

        <div
          className={classNames(
            "p-2 my-2 border rounded-lg",
            staffsError ? "border-red-500" : "border-neutral-700"
          )}
        >
          {(isStaffsPending || isStaffsFetching) && (
            <TbLoader2 className="animate-spin size-8 mx-auto text-neutral-700 py-1" />
          )}
          {staffsError && (
            <div className="text-center text-red-500 text-sm">
              {staffsError.message}
            </div>
          )}
          {staffsData && (
            <div className="results space-y-2">
              {staffsData.staffs.map((staff: any) => (
                <div
                  className="staff grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] justify-between gap-4 flex-wrap p-2 bg-white/90 rounded-lg hover:bg-light-green/20 cursor-pointer transition-colors duration-300"
                  key={staff._id}
                  onClick={() => {
                    setSelectedStaff(staff);
                    onStaffIdChange(staff.staff_id);
                  }}
                >
                  <div className="staff-id">
                    ID: <span className="font-bold">{staff.staff_id}</span>
                  </div>
                  <div className="staff-name">
                    Name: <span className="font-bold">{staff.user.name}</span>
                  </div>
                  <div className="staff-role">
                    Role: <span className="font-bold">{staff.role}</span>
                  </div>
                  <button className="select-staff px-2 py-1 text-sm border rounded-md border-light-green hover:bg-light-green/40 transition-colors duration-300">
                    Select Staff
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="overview-card bg-light-green/20 rounded-2xl p-6 mb-4">
      <h1 className=" flex gap-2 items-center justify-center font-extrabold text-xl text-secondary mb-4">
        {stIcons["bulb"]()}
        Staff Information
      </h1>

      <div className="flex gap-2 items-center justify-center flex-wrap">
        {Object.entries(staffDetails).map(([key, value]) => (
          <div
            className="info py-2 px-12 rounded border border-gray-300 bg-gray-100 text-sm text-medium"
            key={key}
          >
            <span className="capitalize">{key}</span> : {value}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffInformation;
