import bell from "@/src/assets/bell.svg";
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
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaRegUser } from "react-icons/fa";
import { HiUsers } from "react-icons/hi2";
import { FaChartPie, FaArrowUpRightFromSquare } from "react-icons/fa6";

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
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const { data: notifications, isLoading: loading } = useGetAllNotification();

  const unreadCount: number =
    !loading && Array.isArray(notifications)
      ? notifications.filter(
          (notification: Notification) => notification.readStatus === "unread"
        ).length
      : 0;

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const isStaging =
    typeof window !== "undefined" && window.location.href.includes("staging");
  const hrUrl = isStaging
    ? "https://staging-hr.pinebusinessgrow.com"
    : "https://hr.pinebusinessgrow.com";
  const accountingUrl = isStaging
    ? "https://staging-accounting.pinebusinessgrow.com"
    : "https://accounting.pinebusinessgrow.com";

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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
              <div className="absolute -top-0.5 -right-0.5 min-w-4 h-4 bg-[#008B4D] rounded-full text-[0.5rem] text-white grid place-content-center">
                <span className="pt-px">{unreadCount}</span>
              </div>

              <Link
                href={
                  routeName !== "admin"
                    ? "/merchant/notifications"
                    : "/admin/notifications"
                }
              >
                <Image src={bell} alt="notifications" className="size-8" />
              </Link>
            </div>

            <span className="text-3xl text-black font-extralight">|</span>

            <div className="relative" ref={dropdownRef}>
              <div
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="h-[2.3219rem] w-[2.3219rem] rounded-full bg-[#F3FCFC] grid place-items-center overflow-hidden cursor-pointer hover:bg-[#E5F5F5] transition-colors"
              >
                {user?.data?.image ? (
                  <Image
                    src={user.data.image}
                    alt="user avatar"
                    width={37}
                    height={37}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <div className="w-full h-full bg-[#008B4D] flex items-center justify-center text-white text-lg font-bold">
                    {(user?.data?.name || auth?.name)
                      ?.split(" ")
                      .map((word: string) => word[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                )}
              </div>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute right-0 mt-2 w-[280px] bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-input-green/50 overflow-hidden z-50"
                  >
                    <div className="px-4 py-3 border-b border-input-green/30">
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="font-semibold text-gray-900 text-lg"
                      >
                        {user?.data?.name || auth?.name}
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-sm text-gray-500 mt-0.5"
                      >
                        {user?.data?.email || auth?.email}
                      </motion.p>
                    </div>

                    <div className="py-2">
                      <motion.a
                        href={hrUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between w-full px-4 py-3 hover:bg-input-green/10 group transition-colors"
                        whileHover={{ x: 4 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-orange/10 grid place-items-center group-hover:bg-orange/20 transition-colors">
                            <HiUsers className="text-xl text-orange" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-900">
                              HR Dashboard
                            </span>
                            <span className="text-xs text-gray-500">
                              Manage HR operations
                            </span>
                          </div>
                        </div>
                        <motion.div
                          className="text-gray-400 group-hover:text-orange transition-colors"
                          whileHover={{ scale: 1.1 }}
                        >
                          <FaArrowUpRightFromSquare />
                        </motion.div>
                      </motion.a>

                      <motion.a
                        href={accountingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between w-full px-4 py-3 hover:bg-input-green/10 group transition-colors"
                        whileHover={{ x: 4 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-yellowOrange/10 grid place-items-center group-hover:bg-yellowOrange/20 transition-colors">
                            <FaChartPie className="text-xl text-yellowOrange" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-900">
                              Accounting
                            </span>
                            <span className="text-xs text-gray-500">
                              Access financial tools
                            </span>
                          </div>
                        </div>
                        <motion.div
                          className="text-gray-400 group-hover:text-yellowOrange transition-colors"
                          whileHover={{ scale: 1.1 }}
                        >
                          <FaArrowUpRightFromSquare />
                        </motion.div>
                      </motion.a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        ) : (
          <>
            <span>{user?.data?.name || auth?.name}</span>
            <div>
              <div className="h-[2.5rem] w-[2.8906rem] rounded-full bg-[#F3FCFC] grid place-items-center overflow-hidden">
                {user?.data?.image ? (
                  <Image
                    src={user.data.image}
                    alt="user avatar"
                    width={46}
                    height={40}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <div className="w-full h-full bg-[#008B4D] flex items-center justify-center text-white text-lg font-bold">
                    {(user?.data?.name || auth?.name)
                      ?.split(" ")
                      .map((word: string) => word[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
