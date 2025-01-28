import logoImg from "@/src/assets/logo.png";
import logout from "@/src/assets/dashboardIcons/logout.svg";
import eInvoice from "@/src/assets/dashboardIcons/food-menu.svg";
import HomeIcon from "@/src/assets/dashboardIcons/dashboard-fill.svg";
import onBoarded from "@/src/assets/dashboardIcons/material-symbols.svg";
import {
  default as consumption,
  default as payee,
} from "@/src/assets/dashboardIcons/wallet-fill.svg";

import {
  businessNameAtom,
  currentPageAtom,
  routeNameAtom,
} from "@/src/store/uiAtoms";
import {
  adminSidebarLinksList,
  merchantSidebarLinksList,
} from "@/src/utils/posRoutes";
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

interface SidebarLink {
  title: string;
  href: string;
  page?: string;
  icon: any;
  divider: boolean;
}

interface SidebarProps {
  rangeNumber?: number | string;
}

const SideBar: React.FC<SidebarProps> = ({ rangeNumber }) => {
  const pathname = usePathname();
  const sideBarRef = useRef<HTMLDivElement | null>(null);
  const [currentPage, setCurrentPage] = useAtom(currentPageAtom);
  const [routeName, setRouteName] = useAtom<string>(routeNameAtom);
  const [sidebarLinks, setSidebarLinks] = useState<SidebarLink[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const { merchantDetails } = useMerchantProfile();

  // Set route name and sidebar links based on the current path
  useEffect(() => {
    if (pathname) {
      const allPaths = pathname.split("/");
      const route = allPaths.length > 1 ? allPaths[1] : allPaths[0];
      const routeFixedName =
        route === "admin"
          ? "admin"
          : route === "merchant"
          ? "merchant"
          : "super";
      setRouteName(routeFixedName);

      const links = routeFixedName.includes("admin")
        ? adminSidebarLinksList
        : routeFixedName.includes("merchant")
        ? merchantSidebarLinksList
        : sidebarLinksList;

      setSidebarLinks(links);
    }
  }, [pathname, setRouteName]);

  // Set the current page based on the path and route name
  useEffect(() => {
    if (pathname) {
      let pageName = "";
      if (routeName === "admin" || routeName === "merchant") {
        const allPaths = pathname.split("/");
        const route = allPaths.length > 2 ? allPaths[2] : allPaths[1];
        pageName =
          sidebarLinks.find((item) => item.href.includes(route))?.page || "";
      } else {
        pageName =
          sidebarLinks.find((item) => pathname.includes(item.href))?.page || "";
      }

      if (pageName && currentPage !== pageName) {
        setCurrentPage(pageName);
      }
    }
  }, [pathname, sidebarLinks, setCurrentPage, routeName, currentPage]);

  const [openSideBar, setOpenSideBar] = useAtom(sidebarAtom);
  const setBusinessName = useSetAtom(businessNameAtom);
  const handleLogout = async () => {};

  // Set the business name from merchant details
  useEffect(() => {
    if (merchantDetails?.data?.merchant?.name)
      setBusinessName(merchantDetails?.data?.merchant?.name);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [merchantDetails?.data?.merchant?.name]);

  return (
    <>
      {/* Sidebar container */}
      <aside
        className={`fixed z-20 transition-transform duration-700 lg:translate-x-0 top-0 h-screen w-min px-2 bg-mid-green text-white overflow-y-auto py-5 flex flex-col justify-between gap-4 ${
          openSideBar
            ? "transform -translate-x-full"
            : "transform translate-x-0"
        } ${
          routeName === "admin" || routeName === "merchant"
            ? "rounded-br-none rounded-tr-none "
            : "rounded-br-[30px] rounded-tr-[30px] "
        }`}
        ref={sideBarRef}
      >
        {/* Close button for mobile view */}
        <button
          type="button"
          title="Close Sidebar"
          onClick={() => setOpenSideBar(!openSideBar)}
          className="absolute left-1/2 lg:hidden top-5 -translate-x-1/2"
        >
          <IoIosClose className="size-8" />
        </button>

        {/* Sidebar content */}
        <div className="flex-1 overflow-auto flex flex-col justify-between gap-6 no-scrollbar">
          {(routeName === "admin" || routeName === "merchant") &&
          !merchantDetails?.data?.merchant?.image ? (
            <div className="font-bold text-center py-4s">
              {merchantDetails?.data?.merchant?.name}
            </div>
          ) : (
            <Image
              className="flex h-auto w-auto max-w-[87px] mx-auto rounded-full"
              width={87}
              height={87}
              src={
                routeName === "admin" || routeName === "merchant"
                  ? merchantDetails?.data?.merchant?.image ?? ""
                  : logoImg
              }
              alt=""
            />
          )}

          {/* Sidebar links */}
          <div className="space-y-2 pt-10 lg:pt-0">
            {sidebarLinks
              .filter((link) => link.title !== "Logout")
              .map((link, index) => (
                <div className="space-y-2" key={link.title}>
                  <div
                    title={link.title}
                    className={classNames(
                      currentPage === link.page
                        ? "bg-white/30"
                        : "hover:bg-light-green/80",
                      "md:w-full py-2 xxl:py-2.5 text-center px-2 rounded-lg transition-colors duration-300"
                    )}
                    onClick={() =>
                      link.title === "Logout" ? setIsOpen(true) : {}
                    }
                  >
                    <Link href={link.href}>
                      <div className="flex items-center flex-col gap-1 text-xs xxl:text-sm">
                        <div
                          className={`rounded-full size-8 relative p-2 ${
                            index !== sidebarLinks?.length - 1 && "bg-white"
                          }`}
                        >
                          {rangeNumber && (
                            <div className="absolute top-0 left-[80%] rounded-full w-6 h-6 bg-red-500 items-center text-center text-white">
                              {rangeNumber}
                            </div>
                          )}
                          <Image
                            src={link.icon}
                            alt={link.title}
                            className="w-auto h-auto"
                          />
                        </div>

                        <span className="hidden lg:block mt-0.5">
                          {link.title}
                        </span>
                      </div>
                    </Link>
                  </div>

                  {link.divider && index !== sidebarLinks.length - 1 && (
                    <div className="h-px w-2/3 mx-auto bg-white/20" />
                  )}
                </div>
              ))}
          </div>

          <div className="space-y-3">
            {/* Logout button */}
            <div className="space-y-2">
              <button
                type="button"
                title="Logout"
                className="md:w-full py-2 xxl:py-2.5 text-center px-2 rounded-lg transition-colors duration-300 hover:bg-light-green/80"
                onClick={() => setIsOpen(true)}
              >
                <div className="flex items-center flex-col gap-2 text-xs xxl:text-sm">
                  <Image src={logout} alt="Logout" className="size-6" />
                  <span className="hidden lg:block mt-0.5">Logout</span>
                </div>
              </button>
            </div>

            {/* Footer text */}
            <p className="uppercase text-center text-[0.625rem] hidden lg:block">
              Powered By <br />
              <span className="font-bold">PineAppTech</span>
            </p>
          </div>
        </div>
      </aside>

      {/* Logout modal */}
      <LogoutModal
        isOpen={isOpen}
        closeModal={() => setIsOpen((prev) => !prev)}
      />
    </>
  );
};

export default SideBar;

// List of sidebar links
const sidebarLinksList: SidebarLink[] = [
  {
    title: "Dashboard",
    href: "/home",
    page: "Dashboard",
    icon: HomeIcon,
    divider: false,
  },
  {
    title: "Merchant Category",
    href: "/merchant-category",
    page: "Merchant Category",
    icon: eInvoice,
    divider: false,
  },
  {
    title: "Onboarded Merchants",
    href: "/onboarded-merchants",
    page: "Onboarded Merchants",
    icon: onBoarded,
    divider: false,
  },
  {
    title: "Purchase Tax Report",
    href: "/purchase-tax",
    page: "Report",
    icon: consumption,
    divider: false,
  },
  {
    title: "PAYEE Report",
    href: "/paye-wallet",
    page: "PAYE Report",
    icon: payee,
    divider: false,
  },
  {
    title: "VAT Report",
    href: "/vat-report",
    page: "VAT Report",
    icon: payee,
    divider: false,
  },
  { title: "Logout", href: "#", icon: logout, divider: false },
];
