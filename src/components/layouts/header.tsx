import hamburgerClose from "@/src/assets/dashboardIcons/hamburgerClose.svg";
import hamburgerOpen from "@/src/assets/dashboardIcons/hamburgerOpen.svg";
import userAvatar from "@/src/assets/dashboardIcons/user.svg";
import { currentPageAtom, sidebarAtom } from "@/src/store/uiAtoms";
import { useAtom } from "jotai";
import Image from "next/image";
const Header = () => {
  const [currentPage] = useAtom(currentPageAtom);
  const [opensideBar, setOpenSideBar] = useAtom(sidebarAtom);
  return (
    <header
      className={`fixed top-0 w-full h-[5rem] border-b border-[#00808066] bg-white z-10 ${
        opensideBar
          ? "pl-[3rem] pr-[0.rem]  "
          : "pl-[6.25rem] pr-[0.5rem] md:pl-[7.5rem] "
      }  lg:pl-[7.5rem] xxl:pl-[12rem] flex justify-between items-center lg:pr-[1.25rem]`}
    >
      <button
        onClick={() => setOpenSideBar(!opensideBar)}
        className="absolute items-center lg:hidden top-6 left-2"
      >
        <Image
          alt="toggle"
          className="h-[1.8575rem] w-[1.8575rem]"
          src={opensideBar ? hamburgerOpen : hamburgerClose}
        />
      </button>
      <h2 className="font-bold">{currentPage}</h2>
      <div className="flex items-center gap-2 font-medium">
        <span className={`${opensideBar ? "block" : "hidden"}`}>
          Edwin Amah
        </span>
        <div>
          <div className="h-[2.5rem] w-[2.8906rem] rounded-full bg-[#F3FCFC] grid place-items-center">
            <Image src={userAvatar} alt="user avatar" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
