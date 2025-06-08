import Image from "next/image";
import { ReactNode, useState } from "react";
import LogoutModal from "../modals/logoutModal";

type Props = {
  children: ReactNode;
  setSettingsOption: (option: string) => void;
  settingTab?: any[];
  settingsOption?: string;
};

function SettingsLayout({
  children,
  settingsOption,
  setSettingsOption,
  settingTab,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="flex flex-col items-start gap-8 justify-start w-full">
      <div className="flex flex-wrap sm:justify-center rounded-xl p-4 bg-primary/5 border-primary border-px whitespace-nowrap mb-3 w-full gap-3 ">
        {settingTab?.map((setting, index) => (
          <button
            type="button"
            className={`font-medium items-center whitespace-nowrap flex gap-2 text-sm rounded-lg border-primary px-4 py-2 border ${
              settingsOption === setting.id && "bg-primary  text-white"
            }`}
            key={index}
            onClick={() =>
              setting.id === "logout"
                ? setIsOpen(true)
                : setSettingsOption(setting.id)
            }
          >
            <setting.icon className="text-xl" />
            {setting.label}
          </button>
        ))}
      </div>

      {children}
      <LogoutModal
        isOpen={isOpen}
        closeModal={() => setIsOpen((prev) => !prev)}
      />
    </div>
  );
}

export default SettingsLayout;
