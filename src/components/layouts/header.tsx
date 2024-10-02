import Avatar from "@/src/assets/avatar.png";
import bell from "@/src/assets/bell.svg";
import userAvatar from "@/src/assets/dashboardIcons/user.svg";
import { authAtom } from "@/src/store/authAtoms";
import {
  currentPageAtom,
  routeNameAtom,
  sidebarAtom,
} from "@/src/store/uiAtoms";
import { classNames } from "@/src/utils/function";
import { useAtom, useAtomValue } from "jotai";
import Image from "next/image";
import Link from "next/link";
import { FaAngleLeft } from "react-icons/fa6";
import { IoIosMenu } from "react-icons/io";
const Header = () => {
  const auth: any = useAtomValue(authAtom);
  const [currentPage] = useAtom(currentPageAtom);
  const [routeName] = useAtom(routeNameAtom);
  const [opensideBar, setOpenSideBar] = useAtom(sidebarAtom);
  console.log({ auth });
  return (
    <header
      className={classNames(
        opensideBar
          ? "pl-[3rem] pr-[0.rem]"
          : "pl-[6.25rem] pr-[0.5rem] md:pl-[7.5rem]",
        routeName === "super" ? "border-b border-[#00808066]" : "",
        "fixed top-0 w-full h-[5rem] bg-white z-10  lg:pl-[7.5rem] xxl:pl-[12rem] flex justify-between items-center lg:pr-[1.25rem]"
      )}
    >
      <button
        onClick={() => setOpenSideBar(!opensideBar)}
        className="absolute items-center lg:hidden top-6 left-2"
      >
        <IoIosMenu className="h-[1.8575rem] w-[1.8575rem]" />
      </button>
      <h2 className="font-bold flex items-center gap-2">
        {routeName !== "super" && (
          <div className="h-[2.2287rem] w-[2.2287rem] rounded-full bg-[#292C2D] text-white grid place-items-center">
            <FaAngleLeft />
          </div>
        )}
        {currentPage}
      </h2>
      <div className="flex items-center gap-2 font-medium">
        {routeName !== "super" ? (
          <>
            <div className="relative">
              <div className="absolute -top-0.5 -right-0.5 min-w-[0.65rem] h-[0.65rem] bg-[#008B4D] rounded-full text-[0.3713rem]  text-white grid place-items-center">
                <span>01</span>
              </div>
              <Link
                href={
                  routeName !== "admin"
                    ? "/merchant/notifications"
                    : "/admin/notifications"
                }
              >
                <Image src={bell} alt="notifications" />
              </Link>
            </div>
            <span className="text-4xl font-extralight">|</span>
            <div>
              <div className="h-[2.3219rem] w-[2.3219rem] rounded-full bg-[#F3FCFC] grid place-items-center">
                <Image src={Avatar} alt="user avatar" />
              </div>
            </div>
          </>
        ) : (
          <>
            <span>{auth?.name}</span>
            <div>
              <div className="h-[2.5rem] w-[2.8906rem] rounded-full bg-[#F3FCFC] grid place-items-center">
                <Image src={userAvatar} alt="user avatar" />
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
