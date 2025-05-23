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
import walletIcon from "@/src/assets/dashboardIcons/wallet-fill.svg";

// Unified dashboard routes list
export const dashboardRoutes = [
  {
    title: "Dashboard",
    href: "/dashboard",
    page: "Dashboard",
    icon: HomeIcon,
    permission: "dashboard",
    divider: true,
  },
  {
    title: "Products",
    href: "/dashboard/products",
    page: "Products",
    icon: foodIcon,
    permission: "products",
    divider: true,
  },
  {
    title: "Orders",
    href: "/dashboard/order",
    page: "Orders",
    icon: teaTime,
    permission: "pos",
    divider: true,
  },
  {
    title: "Inventory",
    href: "/dashboard/inventory",
    page: "Inventory",
    icon: readyStock,
    permission: "inventory",
    divider: true,
  },
  {
    title: "E-Invoice",
    href: "/dashboard/e-invoice",
    page: "E-Invoice",
    icon: invoice,
    permission: "invoices",
    divider: true,
  },
  {
    title: "Reservations",
    href: "/dashboard/reservation",
    page: "Reservations",
    icon: booking,
    permission: "reservation",
    divider: true,
  },
  {
    title: "Staff",
    href: "/dashboard/staff",
    page: "Staff Management",
    icon: peopleFill,
    permission: "staff",
    divider: true,
  },
  {
    title: "Wallet & Payments",
    href: "/dashboard/wallet-and-payment",
    page: "Wallet and Payments",
    icon: walletIcon,
    permission: "wallet",
    divider: true,
  },
  {
    title: "Reports",
    href: "/dashboard/reports",
    page: "Reports",
    icon: fileFill,
    permission: "reports",
    divider: true,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    page: "Settings",
    icon: settingsFill,
    permission: "settings",
    divider: false,
  },
];
