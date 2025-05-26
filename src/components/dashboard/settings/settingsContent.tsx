"use client";

import logoutIcon from "@/src/assets/dashboardIcons/logoutIcon.svg";
import profileLight from "@/src/assets/dashboardIcons/profileIcon.svg";
import profileDark from "@/src/assets/dashboardIcons/profileIconDark.svg";
import settingsDark from "@/src/assets/dashboardIcons/settingsDark.svg";
import settingsLight from "@/src/assets/dashboardIcons/settingsLight.svg";
import SettingsLayout from "@/src/components/layouts/settingsLayout";
import { useState, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Business from "./business";
import Logistics from "./logistics";
import Profile from "./profile";
import RolesManagement from "./roles/RolesManagement";
import CreateUserAccess from "./createUserAccess/CreateUserAccess";

type Props = {};

export default function SettingsContent({}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");

  // Map URL-friendly IDs to display names
  const tabNameMap = useMemo(
    () => ({
      profile: "My Profile",
      business: "Customize Business Look",
      logistics: "Subscribe to logistics",
      roles: "Role Management",
      users: "Create User Access",
      logout: "Logout",
    }),
    []
  );

  // Get initial tab state, converting from display name to ID if needed
  const getInitialTab = () => {
    if (!tabParam) return "profile";
    // Handle both ID and display name in URL for backwards compatibility
    return (
      Object.entries(tabNameMap).find(
        ([id, name]) => id === tabParam || name === tabParam
      )?.[0] || "profile"
    );
  };

  const [settingsOption, setSettingsOption] = useState(getInitialTab());

  // Wrap reports array in useMemo to prevent recreation on each render
  const reports = useMemo(
    () => [
      {
        activeicon: profileLight,
        icon: profileDark,
        id: "profile",
        name: tabNameMap.profile,
        component: <Profile />,
      },
      {
        activeicon: settingsLight,
        icon: settingsDark,
        id: "business",
        name: tabNameMap.business,
        component: <Business />,
      },
      {
        activeicon: settingsLight,
        icon: settingsDark,
        id: "logistics",
        name: tabNameMap.logistics,
        component: <Logistics />,
      },
      {
        activeicon: settingsLight,
        icon: settingsDark,
        id: "roles",
        name: tabNameMap.roles,
        component: <RolesManagement />,
      },
      {
        activeicon: settingsLight,
        icon: settingsDark,
        id: "users",
        name: tabNameMap.users,
        component: <CreateUserAccess />,
      },
      {
        activeicon: logoutIcon,
        icon: logoutIcon,
        id: "logout",
        name: tabNameMap.logout,
        component: null,
      },
    ],
    [tabNameMap]
  );

  // Function to handle tab changes
  const handleTabChange = (tab: string) => {
    // Find the report by display name
    const report = reports.find((r) => r.name === tab);
    if (!report) return;

    // Use the URL-friendly ID for the URL
    setSettingsOption(report.id);

    // Update URL without refreshing the page
    const url = new URL(window.location.href);
    url.searchParams.set("tab", report.id);
    window.history.pushState({}, "", url);
  };

  // Sync with URL params on changes
  useEffect(() => {
    if (tabParam && tabParam !== settingsOption) {
      const report = reports.find(
        (r) => r.id === tabParam || r.name === tabParam
      );
      if (report) {
        setSettingsOption(report.id);
      }
    }
  }, [tabParam, settingsOption, reports]);

  // Listen for popstate events (browser back/forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (tab && tab !== settingsOption) {
        const report = reports.find((r) => r.id === tab || r.name === tab);
        if (report) {
          setSettingsOption(report.id);
        }
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [settingsOption, reports]);

  // Find the current report using the ID
  const currentReport = reports.find((report) => report.id === settingsOption);

  return (
    <div>
      <SettingsLayout
        setSettingsOption={handleTabChange}
        settingsOption={currentReport?.name || reports[0].name}
        settingTab={reports}
      >
        {currentReport?.component}
      </SettingsLayout>
    </div>
  );
}
