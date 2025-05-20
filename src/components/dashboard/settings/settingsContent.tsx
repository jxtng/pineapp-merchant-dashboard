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
import AddUser from "./addUser";
import Permissions from "./permission";
import NewPermission from "./newPermission";

type Props = {};

export default function SettingsContent({}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [settingsOption, setSettingsOption] = useState(
    tabParam || "My Profile"
  );

  // Wrap reports array in useMemo to prevent recreation on each render
  const reports = useMemo(
    () => [
      {
        activeicon: profileLight,
        icon: profileDark,
        name: "My Profile",
        component: <Profile />,
      },
      {
        activeicon: settingsLight,
        icon: settingsDark,
        name: "Customize Business Look",

        component: <Business />,
      },
      {
        activeicon: settingsLight,
        icon: settingsDark,
        name: "Subscribe to logistics",
        component: <Logistics />,
      },
      {
        activeicon: settingsLight,
        icon: settingsDark,
        name: "Permission Control",
        component: (
          <div className="w-full space-y-8 container mx-auto">
            {/* <Permissions /> */}
            <NewPermission />
          </div>
        ),
      },
      {
        activeicon: settingsLight,
        icon: settingsDark,
        name: "User Access",
        component: <AddUser />,
      },
      {
        activeicon: logoutIcon,
        icon: logoutIcon,
        name: "Logout",
        component: null,
      },
    ],
    []
  ); // Function to handle tab changes
  const handleTabChange = (tab: string) => {
    // Update state first to avoid flickering
    setSettingsOption(tab);
    // Then update URL without refreshing the page
    const url = new URL(window.location.href);
    url.searchParams.set("tab", encodeURIComponent(tab));
    window.history.pushState({}, "", url);
  };

  // Sync with URL params on changes
  useEffect(() => {
    if (
      tabParam &&
      tabParam !== settingsOption &&
      reports.some((report) => report.name === tabParam)
    ) {
      setSettingsOption(tabParam);
    }
  }, [tabParam, settingsOption, reports]);

  // Listen for popstate events (browser back/forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (
        tab &&
        tab !== settingsOption &&
        reports.some((report) => report.name === tab)
      ) {
        setSettingsOption(tab);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [settingsOption, reports]);
  return (
    <div>
      <SettingsLayout
        setSettingsOption={handleTabChange}
        settingsOption={settingsOption}
        settingTab={reports}
      >
        {reports.find((report) => report.name === settingsOption)?.component}
      </SettingsLayout>
    </div>
  );
}
