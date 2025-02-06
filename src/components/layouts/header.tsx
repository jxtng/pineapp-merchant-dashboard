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
import { useGetAllNotification } from "@/src/hooks/dashboardQueries/notificationQueries";
import useUserProfile from "@/src/hooks/dashboardQueries/useSettings";

interface Notification {
  id: string;
  date: string;
  desc: string;
  readStatus: string;
  title: string;
}

const Header = () => {
  const auth: any = useAtomValue(authAtom);
  const { user } = useUserProfile();
  const [currentPage] = useAtom(currentPageAtom);
  const [routeName] = useAtom(routeNameAtom);
  const [openSideBar, setOpenSideBar] = useAtom(sidebarAtom);

  const { data: notifications, isLoading: loading } = useGetAllNotification();

  const unreadCount: number =
    !loading && Array.isArray(notifications)
      ? notifications.filter(
          (notification: Notification) => notification.readStatus === "unread"
        ).length
      : 0;

  return (
    <header
      className={classNames(
        openSideBar ? "pl-16 pr-6" : "pl-24",
        routeName === "super" ? "border-b border-[#00808066]" : "",
        "fixed top-0 w-full bg-white/70 z-10 lg:pl-28 xxl:pl-32 flex justify-between items-center lg:pr-5 py-6 backdrop-blur-lg backdrop-filter"
      )}
    >
      <button
        type="button"
        title="open sidebar"
        onClick={() => setOpenSideBar(!openSideBar)}
        className="absolute items-center lg:hidden top-7 left-6"
      >
        <IoIosMenu className="size-7" />
      </button>

      <h2 className="font-bold flex items-center gap-2 text-2xl">
        {routeName !== "super" && (
          <button
            type="button"
            aria-label="Go back"
            onClick={() => window.history.back()}
            className="p-3 rounded-full bg-[#292C2D] text-white grid place-items-center text-xs"
          >
            <FaAngleLeft />
          </button>
        )}
        {currentPage}
      </h2>

      <div className="flex items-center gap-2 font-medium">
        {routeName !== "super" ? (
          <>
            <div className="relative">
              <div className="absolute -top-0.5 -right-0.5 min-w-2.5 h-2.5 bg-[#008B4D] rounded-full text-[5.95px] text-white grid place-content-center">
                <span className="pt-px">{unreadCount}</span>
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

            <span className="text-3xl text-black font-extralight">|</span>

            <div>
              <div className="h-[2.3219rem] w-[2.3219rem] rounded-full bg-[#F3FCFC] grid place-items-center overflow-hidden">
                <Image
                  src={user?.data?.image || userAvatar}
                  alt="user avatar"
                  width={37}
                  height={37}
                  className={`${
                    user?.data?.image ? "object-cover" : "object-contain"
                  } w-full h-full`}
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <span>{user?.data?.name || auth?.name}</span>
            <div>
              <div className="h-[2.5rem] w-[2.8906rem] rounded-full bg-[#F3FCFC] grid place-items-center overflow-hidden">
                <Image
                  src={user?.data?.image || userAvatar}
                  alt="user avatar"
                  width={46}
                  height={40}
                  className={`${
                    user?.data?.image ? "object-cover" : "object-contain"
                  } w-full h-full`}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
