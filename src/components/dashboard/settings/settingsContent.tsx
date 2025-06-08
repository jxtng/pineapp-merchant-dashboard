"use client";

import SettingsLayout from "@/src/components/layouts/settingsLayout";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Business from "./business";
import Logistics, { SubscribedLogistics } from "./logistics";
import Profile from "./profile";
import RolesManagement from "./roles/RolesManagement";
import CreateUserAccess from "./createUserAccess/CreateUserAccess";
import { MdFeed, MdSettings } from "react-icons/md";
import { CgOrganisation, CgProfile } from "react-icons/cg";
import { IoLogOutOutline } from "react-icons/io5";

interface Tab {
  icon: React.FC;
  id: string;
  label: string;
  component: React.ReactNode;
}

const tabs: Tab[] = [
  {
    icon: CgProfile,
    id: "profile",
    label: "My Profile",
    component: <Profile />,
  },
  {
    icon: MdSettings,
    id: "business",
    label: "Customize Business Look",
    component: <Business />,
  },
  {
    icon: CgOrganisation,
    id: "logistics",
    label: "View all logistics",
    component: <Logistics />,
  },
  {
    icon: MdFeed,
    id: "subscribedLogistics",
    label: "View subscribed logistics",
    component: <SubscribedLogistics />,
  },
  {
    icon: MdSettings,
    id: "roles",
    label: "Role Management",
    component: <RolesManagement />,
  },
  {
    icon: MdSettings,
    id: "users",
    label: "Create User Access",
    component: <CreateUserAccess />,
  },
  {
    icon: IoLogOutOutline,
    id: "logout",
    label: "Logout",
    component: null,
  },
];
export default function SettingsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") ?? "profile";

  const [settingsOption, setSettingsOption] = useState(tabParam);

  // Function to handle tab changes
  const handleTabChange = (tab: string) => {
    // Find the report by display name
    const report = tabs.find((r) => r.id === tab);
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
      const report = tabs.find((r) => r.id === tabParam || r.id === tabParam);
      if (report) {
        setSettingsOption(report.id);
      }
    }
  }, [tabParam, settingsOption, tabs]);

  // Listen for popstate events (browser back/forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (tab && tab !== settingsOption) {
        const report = tabs.find((r) => r.id === tab || r.id === tab);
        if (report) {
          setSettingsOption(report.id);
        }
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [settingsOption, tabs]);

  // Find the current report using the ID
  const currentReport = tabs.find((report) => report.id === settingsOption);

  return (
    <div>
      <SettingsLayout
        setSettingsOption={handleTabChange}
        settingsOption={currentReport?.id || tabs[0].id}
        settingTab={tabs}
      >
        {currentReport?.component}
      </SettingsLayout>
    </div>
  );
}
