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
import TaskTrackerView from "./taskTrackerView";
import NewTaskCard from "./newTaskCard";

const StaffContent = () => {
  const [page, setPage] = useState<number>(0);
  const [date, setDate] = useState(new Date());
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const [activeView, setActiveView] = useState<
    "staffManagement" | "taskTracker" | "staffAttendance"
  >("staffManagement");
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const router = useRouter();
  const allStaff = useGetStaff(page + 1, debouncedInputValue);

  return (
    <article>
      <div className="w-full max-w-[90%] mx-auto flex sm:h-12 xxl:h-[4.4063rem] rounded-[0.7831rem] overflow-hidden">
        <button
          type="button"
          className={classNames(
            activeView === "staffManagement" || activeView === "taskTracker"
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

      {(activeView === "staffManagement" || activeView === "taskTracker") && (
        <div className="w-full max-w-screen-sm mx-auto mt-10 flex gap-2 sm:h-12 xxl:h-[4.4063rem] overflow-hidden">
          <button
            type="button"
            className={classNames(
              activeView === "staffManagement"
                ? "border-b-2 border-[#008B4D]"
                : "hover:bg-[#8585851C] text-[#ADAFB5]",
              "flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2 rounded-xl"
            )}
            onClick={() => setActiveView("staffManagement")}
          >
            Staff Information
          </button>
          <button
            type="button"
            className={classNames(
              activeView === "taskTracker"
                ? "border-b-2 border-[#008B4D]"
                : "hover:bg-[#8585851C] text-[#ADAFB5]",
              "flex-1 transition-colors duration-300 ease-linear max-sm:text-xs md:text-lg font-semibold max-sm:py-2 rounded-xl"
            )}
            onClick={() => setActiveView("taskTracker")}
          >
            Task Tracker
          </button>
        </div>
      )}

      <section>
        <div className="flex max-md:flex-col md:items-center md:justify-between gap-8 mt-10">
          <div className="flex max-md:flex-col flex-1 md:items-center justify-between">
            <p className="text-[1.5625rem] flex gap-2 items-center leading-[37px] whitespace-nowrap font-semibold mr-4">
              Total Staffs:{" "}
              <span className="font-extrabold text-green">
                {allStaff?.data?.meta?.total}
              </span>{" "}
              <button type="button" aria-label="Settings">
                <Image src={settingsIcon} alt="" />{" "}
              </button>
            </p>
          </div>

          <div
            className={classNames("flex items-center gap-3 flex-1 justify-end")}
          >
            <input
              placeholder="Search Staff"
              type="search"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="h-12 w-full md:max-w-96 px-3 rounded-[10px] border-[#008B4D]/[26%] border bg-[#FFFFF0] outline-none"
            />

            {activeView === "staffManagement" && (
              <PrimaryButton
                variant="transparent"
                className="h-12 whitespace-nowrap max-w-60"
                onClick={() => router.push("staff/pay-salary")}
              >
                Pay Salary
              </PrimaryButton>
            )}

            {/* {activeView === "staffAttendance" && (
              <div className="w-full flex justify-end">
                <PrimaryDatePicker
                  className="relative h-12 whitespace-nowrap font-poppins"
                  selected={date}
                  setSelected={setDate}
                />
              </div>
            )} */}

            {(activeView === "staffManagement" ||
              activeView === "staffAttendance") && (
              <PrimaryButton
                className="h-12 whitespace-nowrap max-w-60"
                onClick={() => setOpensideBar(true)}
              >
                Add New Staff
              </PrimaryButton>
            )}
            {activeView === "taskTracker" && (
              <PrimaryButton
                className="h-12 whitespace-nowrap max-w-60"
                onClick={() => setOpensideBar(true)}
              >
                Assign New Task
              </PrimaryButton>
            )}
          </div>
        </div>

        {activeView === "staffManagement" && (
          <ManagementView allStaff={allStaff} page={page} setPage={setPage} />
        )}
        {activeView === "taskTracker" && (
          <TaskTrackerView allStaff={allStaff} page={page} setPage={setPage} />
        )}
        {activeView === "staffAttendance" && (
          <AttendanceView allStaff={allStaff} page={page} setPage={setPage} />
        )}
      </section>

      <SidebarOptions
        title={activeView === "taskTracker" ? "Add New Task" : "Add New Staff"}
      >
        {activeView === "taskTracker" ? <NewTaskCard /> : <NewStaffCard />}
      </SidebarOptions>
    </article>
  );
};

export default StaffContent;
