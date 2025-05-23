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
import { IoMdClose } from "react-icons/io";
import { CgSearch } from "react-icons/cg";

const StaffInformation: React.FC<{
  mode: "create" | "update";
  currentStaff: any;
  setCurrentStaff: React.SetStateAction<any>;
}> = ({ mode, currentStaff, setCurrentStaff }) => {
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
    ID: currentStaff?.staff_id,
    Name: currentStaff?.user?.name,
    Department: currentStaff?.department,
    Role: currentStaff?.role,
    "Employment Date":
      currentStaff?.employment_date &&
      new Date(currentStaff.employment_date).toLocaleDateString(),
  };

  if (!currentStaff && singleStaff.data?.staff) {
    setCurrentStaff(singleStaff.data.staff);
  }

  if (searchParams.get("staff_id") && singleStaff.isPending) {
    return (
      <div className="overview-card bg-primary-light/20 rounded-2xl p-6 mb-4">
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

  if (!currentStaff) {
    return (
      <div className="overview-card bg-primary-light/20 rounded-2xl p-6 mb-4">
        <h1 className=" flex gap-2 items-center justify-center font-extrabold text-xl text-secondary mb-4">
          Search/Select staff
        </h1>

        <div className="relative border focus-within:border-2 border-primary-light rounded-md">
          <CgSearch className="absolute top-1/2 -translate-y-1/2 size-6 ml-2" />
          <input
            type="search"
            className="size-full p-4 outline-none bg-transparent pl-10"
            name="search-staff"
            value={searchTerm}
            placeholder="Search..."
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchTerm(e.target.value)
            }
          />
        </div>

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
                  className="staff grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] justify-between gap-4 flex-wrap p-2 bg-white/90 rounded-lg hover:bg-primary-light/20 cursor-pointer transition-colors duration-300"
                  key={staff._id}
                  onClick={() => setCurrentStaff(staff)}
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
                  <button className="select-staff px-2 py-1 text-sm border rounded-md border-primary-light hover:bg-primary-light/40 transition-colors duration-300">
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
    <div className="overview-card relative bg-primary-light/20 rounded-2xl p-6 mb-4">
      {mode === "create" && (
        <button
          title="Clear"
          className="clear-button absolute right-6 border border-current rounded p-2 w-fit hover:bg-neutral-100 transition-colors duration-300"
          onClick={() => setCurrentStaff(null)}
        >
          <IoMdClose />
        </button>
      )}

      <h1 className=" flex gap-2 items-center justify-center font-extrabold text-xl text-secondary mb-4">
        {stIcons["bulb"]()}
        Staff Information
      </h1>

      <div className="flex gap-2 items-center justify-center flex-wrap">
        {Object.entries(staffDetails).map(([label, value]) => (
          <div
            className="info py-2 px-12 rounded border border-gray-300 bg-gray-100 text-sm text-medium"
            key={label}
          >
            {label} : {value}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffInformation;
