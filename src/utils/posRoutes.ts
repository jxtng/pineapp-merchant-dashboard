import booking from '@/src/assets/dashboardIcons/booking.svg';
import HomeIcon from '@/src/assets/dashboardIcons/dashboard-fill.svg';
import fileFill from '@/src/assets/dashboardIcons/file.svg';
import foodIcon from '@/src/assets/dashboardIcons/food-menu.svg';
import invoice from '@/src/assets/dashboardIcons/invoice.svg';
import logout from '@/src/assets/dashboardIcons/logout.svg';
import peopleFill from '@/src/assets/dashboardIcons/people-fill.svg';
import readyStock from '@/src/assets/dashboardIcons/ready-stock.svg';
import settingsFill from '@/src/assets/dashboardIcons/settings.svg';
import teaTime from '@/src/assets/dashboardIcons/tea-time.svg';

export const adminSidebarLinksList = [
  {
    title: 'Dashboard',
    href: '/admin',
    page: 'Dashboard',
    icon: HomeIcon,
    divider: true,
  },
  {
    title: 'Menu',
    href: '/admin/menu',
    page: 'Menu',
    icon: foodIcon,
    divider: true,
  },
  {
    title: 'Order/Table',
    href: '/admin/order',
    page: 'Onboarded Merchants',
    icon: teaTime,
    divider: true,
  },
  {
    title: 'Inventory',
    href: '/admin/inventory',
    page: 'Inventory',
    icon: readyStock,
    divider: true,
  },
  {
    title: 'Reservation',
    href: '/admin/reservation',
    page: 'Reservation',
    icon: booking,
    divider: true,
  },
  {
    title: 'Staff',
    href: '/admin/staff',
    page: 'Staff Management',
    icon: peopleFill,
    divider: true,
  },
  {
    title: 'Report',
    href: '/admin/reports',
    icon: fileFill,
    page: 'Report',
    divider: true,
  },
  {
    title: 'Settings',
    href: '/admin/settings',
    icon: settingsFill,
    page: 'Settings',
    divider: false,
  },
  {
    title: 'Logout',
    href: '#',
    icon: logout,
    divider: false,
  },
];

export const merchantSidebarLinksList = [
  {
    title: 'Dashboard',
    href: '/merchant',
    page: 'Dashboard',
    icon: HomeIcon,
    divider: true,
  },
  {
    title: 'Stock Manager',
    href: '/merchant/inventory',
    page: 'SStock Manager',
    icon: foodIcon,
    divider: true,
  },
  {
    title: 'e-Invoice',
    href: '/merchant/e-invoice',
    page: 'e-Invoice',
    icon: invoice,
    divider: true,
  },
  {
    title: 'Purchase Tax',
    href: '/merchant/purchase',
    page: 'Purchase Tax',
    icon: readyStock,
    divider: true,
  },
  {
    title: 'Staff',
    href: '/merchant/staff',
    page: 'Staff',
    icon: peopleFill,
    divider: true,
  },
  {
    title: 'Report',
    href: '/merchant/reports',
    page: 'Report',
    icon: fileFill,
    divider: true,
  },
  {
    title: 'Settings',
    href: '/merchant/settings',
    page: 'Settings',
    icon: settingsFill,
    divider: false,
  },
  {
    title: 'Logout',
    href: '#',
    icon: logout,
    divider: false,
  },
];
