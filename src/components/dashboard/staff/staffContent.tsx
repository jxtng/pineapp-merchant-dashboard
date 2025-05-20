"use client";
import settingsIcon from "@/src/assets/dashboardIcons/settings2.svg";
import { PrimaryButton } from "@/src/components/button/button";
import AttendanceView from "@/src/components/dashboard/staff/attendanceView";
import ManagementView from "@/src/components/dashboard/staff/managementView";
import NewStaffCard from "@/src/components/dashboard/staff/newStaffCard";
import TaskTrackerView from "@/src/components/dashboard/staff/taskTrackerView";
import NewTaskCard from "@/src/components/dashboard/staff/newTaskCard";
import SidebarOptions from "@/src/components/layouts/sidebarOptions";
import { useGetStaff } from "@/src/hooks/dashboardQueries/staffQueries";
import useDebounce from "@/src/hooks/useDebounce";
import { routeNameAtom, sidebarOptionAtom } from "@/src/store/uiAtoms";
import { authAtom } from "@/src/store/authAtoms";
import { classNames } from "@/src/utils/function";
import { useAtomValue } from "jotai";
import { useSetAtom } from "jotai";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

const StaffContent = () => {
  const [page, setPage] = useState<number>(0);
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as
    | "staffManagement"
    | "taskTracker"
    | "staffAttendance"
    | null;

  const [activeView, setActiveView] = useState<
    "staffManagement" | "taskTracker" | "staffAttendance"
  >(tabParam || "staffManagement");

  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const allStaff = useGetStaff(page + 1, debouncedInputValue);
  const auth = useAtomValue(authAtom);
  const routeName = useAtomValue(routeNameAtom);
  const isAdmin = routeName === "admin";

  // Update URL when tab changes
  const handleTabChange = (
    tab: "staffManagement" | "taskTracker" | "staffAttendance"
  ) => {
    // Update state first to avoid flickering
    setActiveView(tab);
    // Then update URL without refreshing the page
    const url = new URL(window.location.href);
    url.searchParams.set("tab", tab);
    window.history.pushState({}, "", url);
  };

  // Sync with URL params on initial load and when URL changes
  useEffect(() => {
    if (tabParam && tabParam !== activeView) {
      setActiveView(tabParam);
    }
  }, [tabParam, activeView]);

  // Listen for popstate events (browser back/forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab") as
        | "staffManagement"
        | "taskTracker"
        | "staffAttendance"
        | null;
      if (tab && tab !== activeView) {
        setActiveView(tab);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [activeView]);
  return (
    <article>
      {isAdmin && (
        <div className="w-full max-w-[90%] mx-auto bg-neutral-100 p-1.5 rounded-xl shadow-sm">
          <div className="grid grid-cols-3 relative">
            <button
              type="button"
              className={classNames(
                "relative py-3 px-2 transition-all duration-300 rounded-lg",
                activeView === "staffManagement"
                  ? "bg-primary text-white font-semibold"
                  : "bg-transparent text-neutral-600 hover:bg-neutral-200/50"
              )}
              onClick={() => handleTabChange("staffManagement")}
            >
              <span className="flex items-center justify-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                </svg>
                <span className="max-sm:text-xs md:text-base">
                  Staff Management
                </span>
              </span>
            </button>
            <button
              type="button"
              className={classNames(
                "relative py-3 px-2 transition-all duration-300 rounded-lg",
                activeView === "taskTracker"
                  ? "bg-primary text-white font-semibold"
                  : "bg-transparent text-neutral-600 hover:bg-neutral-200/50"
              )}
              onClick={() => handleTabChange("taskTracker")}
            >
              <span className="flex items-center justify-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="max-sm:text-xs md:text-base">
                  Task Tracker
                </span>
              </span>
            </button>
            <button
              type="button"
              className={classNames(
                "relative py-3 px-2 transition-all duration-300 rounded-lg",
                activeView === "staffAttendance"
                  ? "bg-primary text-white font-semibold"
                  : "bg-transparent text-neutral-600 hover:bg-neutral-200/50"
              )}
              onClick={() => handleTabChange("staffAttendance")}
            >
              <span className="flex items-center justify-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="max-sm:text-xs md:text-base">
                  Staff Attendance
                </span>
              </span>
            </button>
          </div>
        </div>
      )}

      <section>
        <div className="flex max-md:flex-col md:items-center md:justify-between gap-8 mt-10">
          <div className="flex max-md:flex-col flex-1 md:items-center justify-between">
            <p className="text-[1.5625rem] flex gap-2 items-center leading-[37px] whitespace-nowrap font-semibold mr-4">
              Total Staffs:{" "}
              <span className="font-extrabold text-green">
                {allStaff?.data?.meta?.total}
              </span>
            </p>
          </div>

          <div
            className={classNames("flex items-center gap-3 flex-1 justify-end")}
          >
            <input
              placeholder="Search for Staff"
              type="search"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="h-12 w-full md:max-w-lg px-3 rounded-[10px] border-primary/[26%] border bg-green-50/50 outline-none"
            />

            {isAdmin &&
              (activeView === "staffManagement" ||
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
          <TaskTrackerView search={debouncedInputValue} />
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
