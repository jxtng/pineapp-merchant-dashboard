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
import Access from "./access";

type Props = {};

export default function SettingsContent({}: Props) {
  const [settingsOption, setSettingsOption] = useState("My Profile");
  const reports = [
    { activeicon: profileLight, icon: profileDark, name: "My Profile" },
    {
      activeicon: settingsLight,
      icon: settingsDark,
      name: "Customize Business Look",
    },    {
      activeicon: settingsLight,
      icon: settingsDark,
      name: "Subscribe to logistics",
    },
    { activeicon: settingsLight, icon: settingsDark, name: "Manage Access" },
    { activeicon: logoutIcon, icon: logoutIcon, name: "Logout" },
  ];

  const renderSettings = () => {
    switch (settingsOption) {
      case "My Profile":
        return <Profile />;
      case "Customize Business Look":
        return <Business />;
      case "Subscribe to logistics":
        return <Logistics />;
      case "Manage Access":
        return <Access />;
      default:
        return null;
    }
  };

  return (
    <div>
      <SettingsLayout
        setSettingsOption={setSettingsOption}
        settingsOption={settingsOption}
        settingTab={reports}
      >
        {renderSettings()}
      </SettingsLayout>
    </div>
  );
}
