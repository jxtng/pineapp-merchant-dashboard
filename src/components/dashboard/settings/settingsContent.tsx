"use client";

import logoutIcon from "@/src/assets/dashboardIcons/logoutIcon.svg";
import profileLight from "@/src/assets/dashboardIcons/profileIcon.svg";
import profileDark from "@/src/assets/dashboardIcons/profileIconDark.svg";
import settingsDark from "@/src/assets/dashboardIcons/settingsDark.svg";
import settingsLight from "@/src/assets/dashboardIcons/settingsLight.svg";
import SettingsLayout from "@/src/components/layouts/settingsLayout";
import { useState } from "react";
import Business from "./business";
import Logistics from "./logistics";
import Profile from "./profile";
import AddUser from "./addUser";
import Permissions from "./permission";
import NewPermission from "./newPermission";

type Props = {};

export default function SettingsContent({}: Props) {
  const [settingsOption, setSettingsOption] = useState("My Profile");
  const reports = [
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
          <Permissions />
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
  ];

  return (
    <div>
      <SettingsLayout
        setSettingsOption={setSettingsOption}
        settingsOption={settingsOption}
        settingTab={reports}
      >
        {reports.find((report) => report.name === settingsOption)?.component}
      </SettingsLayout>
    </div>
  );
}
