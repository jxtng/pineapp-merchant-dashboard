import HomeIcon from '@/src/assets/dashboardIcons/dashboard-fill.svg';
import eInvoice from '@/src/assets/dashboardIcons/food-menu.svg';
import logout from '@/src/assets/dashboardIcons/logout.svg';
import onBoarded from '@/src/assets/dashboardIcons/material-symbols.svg';
import {
  default as consumption,
  default as paye,
} from '@/src/assets/dashboardIcons/wallet-fill.svg';
import logoImg from '@/src/assets/logo.png';
import {
  businessNameAtom,
  currentPageAtom,
  routeNameAtom,
} from '@/src/store/uiAtoms';
import { classNames } from '@/src/utils/function';
import {
  adminSidebarLinksList,
  merchantSidebarLinksList,
} from '@/src/utils/posRoutes';
import { useAtom, useSetAtom } from 'jotai';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { useMerchantProfile } from '@/src/hooks/dashboardQueries/useSettings';
import { sidebarAtom } from '@/src/store/uiAtoms';
import { IoIosClose } from 'react-icons/io';
import LogoutModal from '../modals/logoutModal';
interface SidebarLink {
  title: string;
  href: string;
  page?: string;
  icon: any;
  divider: boolean;
}
interface SidebaProps {
  rangeNumber?: number | string;
}

const SideBar: React.FC<SidebaProps> = ({ rangeNumber }) => {
  const pathname = usePathname();
  const sideBarRef = useRef<HTMLDivElement | null>(null);
  const [currentPage, setCurrentPage] = useAtom(currentPageAtom);
  const [routeName, setRouteName] = useAtom<string>(routeNameAtom);
  const [sidebarLinks, setSidebarLinks] = useState<SidebarLink[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const { merchantDetails } = useMerchantProfile();
  useEffect(() => {
    if (pathname) {
      const allPaths = pathname.split('/');
      const route = allPaths.length > 1 ? allPaths[1] : allPaths[0];
      const routeFixedName =
        route === 'admin'
          ? 'admin'
          : route === 'merchant'
          ? 'merchant'
          : 'super';
      setRouteName(routeFixedName);

      const links = routeFixedName.includes('admin')
        ? adminSidebarLinksList
        : routeFixedName.includes('merchant')
        ? merchantSidebarLinksList
        : sidebarLinksList;

      setSidebarLinks(links);
    }
  }, [pathname, setRouteName]);

  useEffect(() => {
    if (pathname) {
      let pageName = '';
      if (routeName === 'admin' || routeName === 'merchant') {
        const allPaths = pathname.split('/');
        const route = allPaths.length > 2 ? allPaths[2] : allPaths[1];
        pageName =
          sidebarLinks.find((item) => item.href.includes(route))?.page || '';
      } else {
        pageName =
          sidebarLinks.find((item) => pathname.includes(item.href))?.page || '';
      }

      setCurrentPage(pageName);
    }
  }, [pathname, sidebarLinks, setCurrentPage, routeName]);

  // state for sidebar open and close
  const [opensideBar, setOpenSideBar] = useAtom(sidebarAtom);
  const setBusinessName = useSetAtom(businessNameAtom);
  const handleLogout = async () => {};
  useEffect(() => {
    if (merchantDetails?.data?.merchant?.name)
      setBusinessName(merchantDetails?.data?.merchant?.name);
  }, [merchantDetails?.data?.merchant?.name]);
  return (
    <>
      <aside
        className={`fixed z-20
      transition-transform duration-700  lg:translate-x-0
      ${opensideBar ? 'transform -translate-x-full' : 'transform translate-x-0'}
      top-0 h-screen w-min xxl:w-[10.6875rem] px-2 xxl:px-[1.6875rem] bg-green  ${
        routeName === 'admin' || routeName === 'merchant'
          ? 'rounded-br-[0rem] rounded-tr-[0rem] '
          : 'rounded-br-[1.875rem] rounded-tr-[1.875rem] '
      } text-white overflow-y-auto py-[20%] lg:py-10 xxl:py-20 flex flex-col justify-between gap-4`}
        ref={sideBarRef}
      >
        <button
          onClick={() => setOpenSideBar(!opensideBar)}
          className="absolute left-1/2 lg:hidden top-5 -translate-x-1/2"
        >
          <IoIosClose className="h-[1.8575rem] w-[1.8575rem]" />
        </button>
        <div className="flex-1 max-h-[90vh] overflow-auto flex flex-col justify-between gap-6 no-scrollbar">
          {merchantDetails?.data?.merchant?.image || routeName === 'super' ? (
            <Image
              className="flex h-auto w-auto max-w-[87px] mx-auto rounded-full"
              width={87}
              height={87}
              src={
                routeName === 'admin' || routeName === 'merchant'
                  ? merchantDetails?.data?.merchant?.image ?? ''
                  : logoImg
              }
              alt=""
            />
          ) : (
            <span className="text-sm font-bold">
              {merchantDetails?.data?.merchant?.name}
            </span>
          )}
          <div className="space-y-0.5">
            {sidebarLinks.map((link, index) => (
              <div
                key={link.title}
                title={link.title}
                className={classNames(
                  currentPage === link.page ? 'bg-light-green' : '',
                  'md:w-full py-3 xxl:py-4 text-center px-2 rounded-lg hover:bg-light-green/80'
                )}
                onClick={() => (link.title === 'Logout' ? setIsOpen(true) : {})}
              >
                <Link href={link.href}>
                  <div className="flex items-center flex-col text-xs xxl:text-base">
                    <div
                      className={`rounded-full w-[1.8575rem] h-[1.8575rem] relative ${
                        index !== sidebarLinks?.length - 1 && 'bg-[#fff]'
                      } w-auto h-auto p-2`}
                    >
                      {rangeNumber && (
                        <div className="absolute top-0 left-[80%] rounded-full w-6 h-6 bg-red-500 items-center text-center text-[#fff]">
                          {rangeNumber}
                        </div>
                      )}
                      <Image
                        src={link.icon}
                        alt={link.title}
                        className="w-auto h-auto"
                      />
                    </div>
                    <span className="hidden lg:block mt-0.5">{link.title}</span>
                  </div>
                </Link>
                {link.divider &&
                  index !== sidebarLinks.length - 1 &&
                  currentPage !== link.page && (
                    <div className="h-[1px] mt-3 w-full bg-[#FFFFFF]" />
                  )}
              </div>
            ))}
          </div>
          <p className="italic text-center text-xs md:text-sm max-w-[7.8125rem]">
            Powered By PineAppTech All Right Reserved
          </p>
        </div>
      </aside>
      <LogoutModal
        isOpen={isOpen}
        closeModal={() => setIsOpen((prev) => !prev)}
      />
    </>
  );
};

export default SideBar;

const sidebarLinksList: SidebarLink[] = [
  {
    title: 'Dashboard',
    href: '/home',
    page: 'Dashboard',
    icon: HomeIcon,
    divider: false,
  },
  {
    title: 'Merchant Category',
    href: '/merchant-category',
    page: 'Merchant Category',
    icon: eInvoice,
    divider: false,
  },
  {
    title: 'Onboarded Merchants',
    href: '/onboarded-merchants',
    page: 'Onboarded Merchants',
    icon: onBoarded,
    divider: false,
  },
  {
    title: 'Purchase Tax Report',
    href: '/purchase-tax',
    page: 'Report',
    icon: consumption,
    divider: false,
  },
  {
    title: 'PAYE Report',
    href: '/paye-wallet',
    page: 'PAYE Report',
    icon: paye,
    divider: false,
  },
  {
    title: 'VAT Report',
    href: '/vat-report',
    page: 'VAT Report',
    icon: paye,
    divider: false,
  },
  { title: 'Logout', href: '#', icon: logout, divider: false },
];
