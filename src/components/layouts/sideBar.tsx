"use client";
import logout from "@/src/assets/dashboardIcons/logout.svg";
import { businessNameAtom, currentPageAtom } from "@/src/store/uiAtoms";
import { sidebarAtom } from "@/src/store/uiAtoms";
import { classNames } from "@/src/utils/function";

import Link from "next/link";
import Image from "next/image";
import { useAtom, useSetAtom } from "jotai";
import { IoIosClose } from "react-icons/io";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import LogoutModal from "../modals/logoutModal";
import { useMerchantProfile } from "@/src/hooks/dashboardQueries/useSettings";
import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";
import { dashboardRoutes } from "@/src/utils/posRoutes";

interface SidebarProps {
  rangeNumber?: number;
}

const SideBar: React.FC<SidebarProps> = ({ rangeNumber }) => {
  const pathname = usePathname();
  const sideBarRef = useRef<HTMLDivElement | null>(null);
  const [currentPage, setCurrentPage] = useAtom(currentPageAtom);
  const [sidebarLinks, setSidebarLinks] = useState(dashboardRoutes);
  const [isOpen, setIsOpen] = useState(false);
  const { merchantDetails } = useMerchantProfile();
  const { permissions } = usePermissionRedirect();
  const [openSideBar, setOpenSideBar] = useAtom(sidebarAtom);
  const setBusinessName = useSetAtom(businessNameAtom);

  // Set the business name from merchant details
  useEffect(() => {
    if (merchantDetails?.data?.merchant?.name) {
      setBusinessName(merchantDetails?.data?.merchant?.name);
    }
  }, [merchantDetails?.data?.merchant?.name, setBusinessName]);

  // Filter routes based on permissions and set current page
  useEffect(() => {
    if (permissions) {
      const filteredRoutes = dashboardRoutes.filter(
        (route) => permissions[route.permission as keyof typeof permissions]
      );
      setSidebarLinks(filteredRoutes);
    }
  }, [permissions]);

  // Set the current page based on the path
  useEffect(() => {
    if (pathname) {
      const currentRoute = sidebarLinks.find((item) =>
        pathname.startsWith(item.href)
      );
      if (currentRoute?.page && currentRoute.page !== currentPage) {
        setCurrentPage(currentRoute.page);
      }
    }
  }, [pathname, sidebarLinks, setCurrentPage, currentPage]);

  // Get merchant initials for logo placeholder
  const getInitials = (name?: string) => {
    if (!name) return "M";
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <>
      {/* Sidebar overlay - only shown when sidebar is visible on mobile */}
      {!openSideBar && (
        <div
          className="lg:hidden fixed inset-0 bg-neutral-800/30 z-40 backdrop-blur-sm"
          onClick={() => setOpenSideBar(true)}
        />
      )}

      {/* Sidebar container - floating design */}
      <aside
        className={`bg-primary fixed z-50 transition-all duration-500 shadow-xl lg:shadow-none lg:translate-x-0 top-0 h-screen w-[220px] sm:w-[240px] lg:w-min px-2 text-white overflow-y-auto py-5 flex flex-col justify-between gap-4 rounded-r-xl ${
          openSideBar
            ? "transform -translate-x-full"
            : "transform translate-x-0"
        }`}
        ref={sideBarRef}
      >
        {/* Header area with close button positioned at top-right */}
        <div className="relative mb-6">
          <button
            type="button"
            title="Close Sidebar"
            onClick={() => setOpenSideBar(!openSideBar)}
            className="absolute -right-1 -top-1 lg:hidden z-30 bg-white/20 rounded-full p-1"
          >
            <IoIosClose className="size-6 text-white" />
          </button>

          {/* Company logo or initials */}
          <Link href="/" title="Home" className="mt-4">
            {!merchantDetails?.data?.merchant?.image ? (
              <div className="mx-auto size-[80px] rounded-full bg-white text-primary flex items-center justify-center font-bold text-xl">
                {getInitials(merchantDetails?.data?.merchant?.name)}
              </div>
            ) : (
              <Image
                className="flex size-20 mx-auto rounded-full object-cover"
                width={87}
                height={87}
                src={merchantDetails?.data?.merchant?.image}
                alt="Company Logo"
              />
            )}
            <p className="text-center mt-2 font-medium text-sm">
              {merchantDetails?.data?.merchant?.name}
            </p>
          </Link>
        </div>

        {/* Sidebar content */}
        <div className="flex-1 overflow-auto flex flex-col justify-between gap-6 no-scrollbar">
          {/* Sidebar links */}
          <div className="space-y-4 lg:space-y-2">
            {sidebarLinks.map((item, index) => (
              <div className="space-y-2" key={item.title}>
                <div
                  className={classNames(
                    pathname.startsWith(item.href)
                      ? "bg-white/30"
                      : "hover:bg-primary-light/80",
                    "w-full py-2 xxl:py-2.5 text-center px-2 rounded-lg transition-colors duration-300"
                  )}
                  onClick={() => {
                    if (item.title === "Logout") {
                      setIsOpen(true);
                    }
                    if (window.innerWidth < 1024) {
                      setOpenSideBar(true);
                    }
                  }}
                >
                  <Link href={item.href}>
                    <div className="flex items-center lg:flex-col flex-row gap-3 lg:gap-1 text-sm xxl:text-base">
                      <div
                        className={`rounded-full size-8 relative p-2 bg-white`}
                      >
                        {rangeNumber && (
                          <div className="absolute top-0 left-[80%] rounded-full w-6 h-6 bg-red-500 items-center text-center text-white">
                            {rangeNumber}
                          </div>
                        )}
                        <Image
                          src={item.icon}
                          alt={item.title}
                          className="size-5"
                          width={20}
                          height={20}
                        />
                      </div>
                      <span className="mt-0.5 text-left lg:text-center text-sm">
                        {item.title}
                      </span>
                    </div>
                  </Link>
                </div>
                {item.divider && <hr className="border-white/10" />}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {/* Logout button */}
            <div className="space-y-2">
              <button
                type="button"
                title="Logout"
                className="w-full py-2 xxl:py-2.5 text-center px-2 rounded-lg transition-colors duration-300 hover:bg-primary-light/80"
                onClick={() => setIsOpen(true)}
              >
                <div className="flex items-center lg:flex-col flex-row gap-3 lg:gap-2 text-sm xxl:text-base">
                  <Image src={logout} alt="Logout" className="size-6" />
                  <span className="mt-0.5 text-sm">Logout</span>
                </div>
              </button>
            </div>

            {/* Footer text */}
            <p className="uppercase text-left lg:text-center text-xs">
              Powered By <br className="hidden lg:block" />
              <span className="font-bold">PineAppTech</span>
            </p>
          </div>
        </div>
      </aside>

      {/* Logout modal */}
      <LogoutModal isOpen={isOpen} closeModal={() => setIsOpen(false)} />
    </>
  );
};

export default SideBar;
