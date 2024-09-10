import Image from 'next/image';
import { ReactNode, useState } from 'react';
import LogoutModal from '../modals/logoutModal';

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
    <div className="lg:flex items-start gap-8 justify-start w-full">
      <div className="flex lg:flex-col flex-wrap  items-start justify-center mb-5">
        <div className="flex lg:flex-col flex-wrap lg:rounded-[10px] lg:p-4 lg:w-[319px] lg:bg-[#008B4D]/[4%] lg:border-[#008B4D] lg:border-[1px] whitespace-nowrap mb-3 w-full   gap-3 ">
          {settingTab?.map((setting, index) => (
            <button
              className={`font-[500] items-start text-start whitespace-nowrap flex-row flex gap-2 text-[16px] leading-[24px] ${
                settingsOption === setting.name
                  ? 'bg-[#008B4D] px-4 py-2 rounded-[8px] w-full shadow-sm  text-white'
                  : 'border-[#008B4D] w-full px-4 py-2 rounded-[8px] border-[1px]'
              }`}
              key={index}
              onClick={() =>
                setting.name === 'Logout'
                  ? setIsOpen(true)
                  : setSettingsOption(setting.name)
              }
            >
              <Image
                alt="icon"
                src={
                  settingsOption === setting.name
                    ? setting.activeicon
                    : setting.icon
                }
              />
              {setting.name}
            </button>
          ))}
        </div>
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
