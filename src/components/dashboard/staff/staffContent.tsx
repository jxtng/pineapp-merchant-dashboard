"use client";
import settingsIcon from "@/src/assets/dashboardIcons/settings2.svg";
import { PrimaryButton } from "@/src/components/button/button";
import AttendanceView from "@/src/components/dashboard/staff/attendanceView";
import ManagementView from "@/src/components/dashboard/staff/managementView";
import NewStaffCard from "@/src/components/dashboard/staff/newStaffCard";
import SidebarOptions from "@/src/components/layouts/sidebarOptions";
import { useGetStaff } from "@/src/hooks/dashboardQueries/staffQueries";
import useDebounce from "@/src/hooks/useDebounce";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { classNames } from "@/src/utils/function";
import { useSetAtom } from "jotai";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import PrimaryDatePicker from "../../date-picker";

const StaffContent = () => {
  const [page, setPage] = useState<number>(0);
  const [date, setDate] = useState(new Date());
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const [activeView, setActiveView] = useState("staffManagement");
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const router = useRouter();
  const allStaff = useGetStaff(page + 1, debouncedInputValue);

  return (
    <article>
      <div className="w-full max-w-[90%] mx-auto flex sm:h-12 xxl:h-[4.4063rem] rounded-[0.7831rem] overflow-hidden">
        <button
          type="button"
          className={classNames(
            activeView === "staffManagement"
              ? "bg-[#008B4D] text-white"
              : "bg-[#8585851C] text-[#ADAFB5]",
            "flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2"
          )}
          onClick={() => setActiveView("staffManagement")}
        >
          Staff Management
        </button>
        <button
          type="button"
          className={classNames(
            activeView === "staffAttendance"
              ? "bg-[#008B4D] text-white"
              : "bg-[#8585851C] text-[#ADAFB5]",
            "flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2"
          )}
          onClick={() => setActiveView("staffAttendance")}
        >
          Staff Attendance
        </button>
      </div>

      <section>
        <div className="flex max-md:flex-col md:items-center md:justify-between gap-8 mt-10">
          <div className="flex max-md:flex-col flex-1 md:items-center">
            <p className="text-[1.5625rem] flex gap-2 items-center leading-[37px] whitespace-nowrap font-semibold mr-4">
              Total Staffs:{" "}
              <span className="font-extrabold text-green">
                {allStaff?.data?.meta?.total}
              </span>{" "}
              <button type="button" aria-label="Settings">
                <Image src={settingsIcon} alt="" />{" "}
              </button>
            </p>

            <input
              placeholder="Search Staff"
              type="search"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="h-12 w-full md:max-w-[23.0063rem] px-3  rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0] outline-none"
            />
          </div>

          <div
            className={classNames(
              activeView === "staffManagement" ? "max-w-[34.125rem]" : "",
              "flex items-center gap-3 flex-1 "
            )}
          >
            {activeView === "staffManagement" && (
              <PrimaryButton
                variant="transparent"
                className="h-12 whitespace-nowrap"
                onClick={() => router.push("staff/pay-salary")}
              >
                Pay Salary
              </PrimaryButton>
            )}{" "}
            {activeView === "staffAttendance" && (
              <div className="w-full flex justify-end">
                <PrimaryDatePicker
                  className="relative h-12 whitespace-nowrap font-poppins"
                  selected={date}
                  setSelected={setDate}
                />
              </div>
            )}
            <PrimaryButton
              className="h-12 whitespace-nowrap"
              onClick={() => setOpensideBar(true)}
            >
              Add New Staff
            </PrimaryButton>
          </div>
        </div>

        {activeView === "staffManagement" && (
          <ManagementView allStaff={allStaff} page={page} setPage={setPage} />
        )}
        {activeView === "staffAttendance" && (
          <AttendanceView allStaff={allStaff} page={page} setPage={setPage} />
        )}
      </section>

      <SidebarOptions title={"Add New Staff"}>
        <NewStaffCard />
      </SidebarOptions>
    </article>
  );
};

export default StaffContent;
