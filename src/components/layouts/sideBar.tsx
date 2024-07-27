import Link from 'next/link';
import HomeIcon from '@/src/assets/dashboardIcons/home.svg';
import eInvoice from '@/src/assets/dashboardIcons/e-invoice.svg';
import onBoarded from '@/src/assets/dashboardIcons/onboarded.svg';
import consumption from '@/src/assets/dashboardIcons/consumption.svg';
import paye from '@/src/assets/dashboardIcons/paye.svg';
import logout from '@/src/assets/dashboardIcons/logout.svg';
import Image from 'next/image';
import { classNames } from '@/src/utils/function';
import { usePathname } from 'next/navigation';
import logo from '@/src/assets/logo.png';
import { useAtom } from 'jotai';
import { currentPageAtom } from '@/src/store/uiAtoms';
import { useEffect } from 'react';

const SideBar = () => {
  const pathname = usePathname();
  const [, setCurrentPage] = useAtom(currentPageAtom);
  console.log({ pathname });
  useEffect(() => {
    if (pathname) {
      const pageName =
        sidebarLinks.find((item) => pathname.includes(item.href))?.page || '';
      setCurrentPage(pageName);
    }
  }, [pathname]);
  return (
    <aside className="fixed z-20 top-0 h-screen w-min xxl:w-[10.6875rem] px-2 xxl:px-[1.6875rem] bg-green rounded-tr-[1.875rem]  rounded-br-[1.875rem] text-white overflow-y-auto py-[20%] lg:py-10 xxl:py-20 flex flex-col justify-between gap-4">
      <div className="flex-1 max-h-[90vh] overflow-auto  flex flex-col justify-between gap-6 no-scrollbar">
        <Image
          className="flex h-auto w-auto max-w-[87px] mx-auto"
          src={logo}
          alt="Enugu SIRS"
        />
        <div className="space-y-0.5">
          {sidebarLinks.map((link) => (
            <div
              key={link.title}
              title={link.title}
              className={classNames(
                pathname === link.href ? 'bg-light-green' : '',
                'md:w-full py-3 xxl:py-4 text-center px-2 rounded-lg hover:bg-light-green/80'
              )}
              onClick={() => {}}
            >
              <Link href={link.href}>
                <div className="flex items-center flex-col text-xs xxl:text-base">
                  <Image
                    src={link.icon}
                    alt={link.title}
                    className={`w-[1.8575rem] h-[1.8575rem] `}
                  />
                  <span className="hidden lg:block mt-0.5">{link.title}</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
        <p className="italic text-center text-xs md:text-sm max-w-[7.8125rem]">
          Powered By PineAppTech All Right Reserved
        </p>
      </div>
    </aside>
  );
};

export default SideBar;
const sidebarLinks = [
  {
    title: 'Dashboard',
    href: '/home',
    page: 'Dashboard',
    icon: HomeIcon,
  },
  {
    title: 'e-Invoice',
    href: '#',
    page: 'e-Invoice',
    icon: eInvoice,
  },
  {
    title: 'Onboarded Merchants',
    href: '#',
    page: 'Onboarded Merchants',
    icon: onBoarded,
  },
  {
    title: 'Consumption Tax Wallet',
    href: '#',
    page: 'Wallet',
    icon: consumption,
  },
  {
    title: 'PAYE Wallet',
    href: '#',
    page: 'Wallet',
    icon: paye,
  },
  {
    title: 'Logout',
    href: '#',
    icon: logout,
  },
];
