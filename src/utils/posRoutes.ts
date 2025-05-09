import booking from "@/src/assets/dashboardIcons/booking.svg";
import HomeIcon from "@/src/assets/dashboardIcons/dashboard-fill.svg";
import foodIcon from "@/src/assets/dashboardIcons/food-menu.svg";
import invoice from "@/src/assets/dashboardIcons/invoice.svg";
import logout from "@/src/assets/dashboardIcons/logout.svg";
import peopleFill from "@/src/assets/dashboardIcons/people-fill.svg";
import readyStock from "@/src/assets/dashboardIcons/ready-stock.svg";
import settingsFill from "@/src/assets/dashboardIcons/settings.svg";
import teaTime from "@/src/assets/dashboardIcons/tea-time.svg";
import fileFill from "@/src/assets/dashboardIcons/file.svg";

export const adminSidebarLinksList = [
  {
    title: "Dashboard",
    href: "/admin",
    page: "Dashboard",
    icon: HomeIcon,
    divider: true,
  },
  {
    title: "Products",
    href: "/admin/products",
    page: "Products lists",
    icon: foodIcon,
    divider: true,
  },
  {
    title: "Order",
    href: "/admin/order",
    page: "POS/Order Manager",
    icon: teaTime,
    divider: true,
  },
  {
    title: "Inventory",
    href: "/admin/inventory",
    page: "Inventory",
    icon: readyStock,
    divider: true,
  },
  {
    title: "E-Invoice",
    href: "/admin/e-invoice",
    page: "E-Invoice",
    icon: invoice,
    divider: true,
  },
  {
    title: "Reservations",
    href: "/admin/reservation",
    page: "Reservations",
    icon: booking,
    divider: true,
  },
  {
    title: "Staffs",
    href: "/admin/staff",
    page: "Staff Management",
    icon: peopleFill,
    divider: true,
  },
  {
    title: "Reports",
    href: "/admin/reports",
    icon: fileFill,
    page: "Reports",
    divider: true,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: settingsFill,
    page: "Settings",
    divider: false,
  },
  {
    title: "Logout",
    href: "#",
    icon: logout,
    divider: false,
  },
];

export const merchantSidebarLinksList = [
  {
    title: "Dashboard",
    href: "/merchant",
    page: "Dashboard",
    icon: HomeIcon,
    divider: true,
  },
  {
    title: "Inventory",
    href: "/merchant/inventory",
    page: "Inventory",
    icon: foodIcon,
    divider: true,
  },
  {
    title: "Order",
    href: "/merchant/order",
    page: "POS/Order Manager",
    icon: teaTime,
    divider: true,
  },
  {
    title: "E-Invoice",
    href: "/merchant/e-invoice",
    page: "E-Invoice",
    icon: invoice,
    divider: true,
  },
  {
    title: "Payments",
    href: "/merchant/wallet-and-payment",
    page: "Wallet and Payment",
    icon: readyStock,
    divider: true,
  },
  {
    title: "Staffs",
    href: "/merchant/staff",
    page: "Staff Management",
    icon: peopleFill,
    divider: true,
  },
  {
    title: "Reports",
    href: "/merchant/reports",
    page: "Reports",
    icon: fileFill,
    divider: true,
  },
  {
    title: "Settings",
    href: "/merchant/settings",
    page: "Settings",
    icon: settingsFill,
    divider: false,
  },
  {
    title: "Logout",
    href: "#",
    icon: logout,
    divider: false,
  },
];
