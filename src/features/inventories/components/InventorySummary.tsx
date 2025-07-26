import { DashboardCard } from "@/components/statCards/dashboardCard";
import { useInventorySummary } from "@/hooks/dashboardQueries/inventoryQueries";
import React from "react";
import { FaMoneyBill1Wave } from "react-icons/fa6";
import { LuPackage, LuPackageMinus, LuPackageX } from "react-icons/lu";

export const InventorySummary = () => {
  const inventorySummary = useInventorySummary();

  const summaryCardValues = [
    {
      title: "Total products in stock",
      value: inventorySummary.data?.summary?.in_stock || 0,
      icon: LuPackage,
    },
    {
      title: "Low stock items",
      value: inventorySummary.data?.summary?.low_stock || 0,
      icon: LuPackageMinus,
    },
    {
      title: "Out-of-stock items",
      value: inventorySummary.data?.summary?.no_stock || 0,
      icon: LuPackageX,
    },
    {
      title: "Inventory Value",
      value: inventorySummary.data?.summary?.inventory_value || 0,
      icon: FaMoneyBill1Wave,
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-7">
      {summaryCardValues.map((values, i) => (
        <DashboardCard
          key={i}
          title={values.title}
          value={values.value}
          icon={values.icon}
          cta="VIEW STOCK"
        />
      ))}
    </div>
  );
};
