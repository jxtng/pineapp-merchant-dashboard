import squareIcon from "@/src/assets/4squareIcon.svg";
import settingsIcon from "@/src/assets/dashboardIcons/settings2.svg";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useAtom } from "jotai";
import Image from "next/image";
import { ReactNode, useCallback, useEffect, useState } from "react";
import { PrimaryButton } from "../button/button";
import Select from "../select/select";
import { NewCategoryCard } from "../statCards/orderCard";
import {
  InventoryCards,
  InventoryCategoryCards,
} from "../updateCards.tsx/inventoryCards";
import SidebarOptions from "./sidebarOptions";
import { DashboardCard } from "../statCards/dashboardCard";
import useInventoryQueries, {
  useGetInventories,
} from "@/src/hooks/dashboardQueries/inventoryQueries";

type HeaderProps = {
  setFilterOption: (option: any) => void;
  setSearchKeyword: (keyword: string) => void;

  children: ReactNode;
  filterOption: string;
  headerLink?: string[];
  total?: string | number;
  selected?: Record<string, any> | null;
  setSelected: (x: any | null) => void;
  selectedCategory: Record<string, any> | null;
  setSelectedCategory: (x: any | null) => void;
};

export const StockMangerLayout: React.FC<HeaderProps> = ({
  setFilterOption,
  setSearchKeyword,
  children,
  filterOption,
  total,
  selected,
  setSelected,
  selectedCategory,
  setSelectedCategory,
}) => {
  const [openSidebar, setOpenSidebar] = useAtom(sidebarOptionAtom);
  const [sidebarChildren, setSidebarChildren] = useState<ReactNode>(null);
  const [sidebarTitle, setSidebarTitle] = useState("");

  const handleCloseSidebar = useCallback(() => {
    setOpenSidebar(false);
    setSidebarChildren(null);
    setSidebarTitle("");
    setSelected(null);
    setSelectedCategory(null);
  }, [setOpenSidebar, setSelected, setSelectedCategory]);

  useEffect(() => {
    if (!openSidebar) {
      handleCloseSidebar();
    }
  }, [openSidebar, handleCloseSidebar]);

  const { allCategories, inventorySummary } = useInventoryQueries();
  const [categoryItem, setCategoryItem] = useState(allCategories);

  const allInventories = useGetInventories(1);
  const products = allInventories?.data?.inventory;

  const calculateItemsInCategory = (categoryName: string) => {
    return products?.filter((product: any) =>
      product.category.some((cat: any) => cat.name === categoryName)
    ).length;
  };

  const summaryCardValues = [
    {
      title: "In Stock",
      value: inventorySummary.data?.summary?.in_stock || 0,
      icon: "/icons/dinner-table-icon.svg",
      cta: "View Details",
    },
    {
      title: "Low Stock",
      value: inventorySummary.data?.summary?.low_stock || 0,
      icon: "/icons/dinner-table-icon.svg",
      cta: "View Details",
    },
    {
      title: "No Stock",
      value: inventorySummary.data?.summary?.no_stock || 0,
      icon: "/icons/dinner-table-icon.svg",
      cta: "View Details",
    },
    {
      title: "Inventory Value",
      value: inventorySummary.data?.summary?.inventory_value || 0,
      icon: "/icons/cash-icon.svg",
      cta: "View Details",
    },
  ];

  return (
    <div className="w-full font-poppins">
      {/* Summary cards section */}
      <div className="flex gap-7 items-center flex-wrap pt-6 pb-12">
        {summaryCardValues.map(
          (
            values: { title: string; value: number; icon: string; cta: string },
            i: number
          ) => (
            <DashboardCard
              key={i}
              title={values.title}
              value={values.value}
              icon={values.icon}
              cta={values.cta}
            />
          )
        )}
      </div>

      {/* Categories header and Add New Category button */}
      <div className="flex gap-8 flex-wrap my-3 pb-4 w-full justify-between items-center whitespace-nowrap">
        <p className="text-[18px] lg:text-2xl flex gap-4 items-center leading-[37px] whitespace-nowrap font-medium">
          Categories
        </p>

        <div className="w-fit">
          <PrimaryButton
            size="sm"
            onClick={() => {
              setSidebarChildren(<InventoryCategoryCards />);
              setSidebarTitle("Add New Category");
              setOpenSidebar(true);
            }}
            variant="mid-green"
          >
            Add New Category
          </PrimaryButton>
        </div>
      </div>

      {/* Category cards section */}
      <div className="gap-2 overflow-auto no-scrollbar w-full items-start flex flex-wrap">
        <button
          title="Category"
          type="button"
          onClick={() => setFilterOption("All")}
        >
          <NewCategoryCard
            icon={squareIcon}
            desc={`${allCategories?.data?.length || 0} ${
              allCategories?.data?.length === 1 ? "category" : "categories"
            }`}
            status={true}
            name="All category"
            bg="bg-mid-green"
          />
        </button>

        {allCategories?.data?.map((category: any) => {
          const itemCount = calculateItemsInCategory(category.name);
          return (
            <button
              type="button"
              title="Open Category"
              key={category._id}
              onClick={() => setFilterOption(category.name)}
            >
              <NewCategoryCard
                editClick={() => {
                  setSelectedCategory(category);
                  setOpenSidebar(true);
                }}
                icon={category.icon || "/icons/pizza.svg"}
                desc={`Total Items: ${itemCount}`}
                status={true}
                name={category.name}
                cat_id={category._id}
              />
            </button>
          );
        })}
      </div>

      {/* Total Product and Add New Inventory buttons */}
      <div className="flex lg:flex-row flex-col my-8 pt-8 w-full justify-between items-start whitespace-nowrap gap-4">
        <div className="flex flex-row items-start text-[25px] font-poppins font-extrabold gap-2">
          <p className="font-medium uppercase">Total Product:</p>{" "}
          <p className="text-mid-green font-extrabold">{total}</p>
        </div>

        <div className="flex flex-row flex-wrap w-auto justify-end gap-3">
          <div className="w-full lg:w-fit">
            <PrimaryButton
              variant="mid-green"
              onClick={() => {
                setSidebarChildren(<InventoryCards />);
                setSidebarTitle("Add New Product Item");
                setOpenSidebar(true);
              }}
            >
              Add New Inventory
            </PrimaryButton>
          </div>
        </div>
      </div>

      {/* Filter and search section */}
      <div className="flex  lg:mb-[40px]  w-full flex-col lg:flex-row items-center gap-6 justify-between ">
        <div className="flex flex-row w-full  whitespace-nowrap items-start justify-center">
          <div className="flex flex-wrap w-full items-center gap-y-4">
            <button
              type="button"
              className={`font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm ${
                filterOption === "All"
                  ? "shadow-sm border-[#008B4D] text-[#008B4D]"
                  : "border-gray-50"
              }`}
              onClick={() => setFilterOption("All")}
            >
              All
            </button>

            {allCategories?.data?.map((category: any) => (
              <button
                type="button"
                className={`font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm ${
                  filterOption === category.name
                    ? "shadow-sm border-[#008B4D] text-[#008B4D]"
                    : "border-gray-50"
                }`}
                key={category._id}
                onClick={() => {
                  // Reset stock filter when category filter is used
                  const stockFilter = document.querySelector(
                    'select[name="stockFilter"]'
                  ) as HTMLSelectElement;
                  if (stockFilter) stockFilter.value = "All";
                  setFilterOption(category.name);
                }}
              >
                {category.name}
              </button>
            ))}

            <button
              type="button"
              title="Add New Category"
              onClick={() => {
                setSidebarChildren(<InventoryCategoryCards />);
                setSidebarTitle("Add New Category");
                setOpenSidebar(true);
              }}
              className="rounded-full items-center block bg-[#008B4D] w-[35.66px] h-[35.66px] justify-center font-[800] text-white ml-4"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex max-md:items-center gap-2 w-full items-center">
          <div className="flex w-full gap-2 lg:gap-4">
            <input
              placeholder="Search Inventory"
              type="search"
              className="w-full p-3 rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-green-50/50"
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>

          <div className="flex whitespace-nowrap flex-row gap-3">
            <div className="w-full lg:w-fit">
              <Select
                variant="plain"
                value={filterOption}
                placeholder="Filter By Stock"
                options={[
                  { label: "All", value: "All" },
                  { label: "In Stock", value: "available" },
                  { label: "Low Stock", value: "lowStock" },
                  { label: "Out of Stock", value: "outOfStock" },
                ]}
                name="stockFilter"
                buttonClasses="min-w-[175px]"
                onSelect={(option: { label: string; value: string }) => {
                  // Reset category filter when stock filter is used
                  const buttons = document.querySelectorAll(
                    ".category-filter-btn"
                  );
                  buttons.forEach((btn) => {
                    btn.classList.remove(
                      "border-mid-green",
                      "text-mid-green",
                      "bg-neutral-50"
                    );
                  });
                  setFilterOption(option.value);
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {children}

      {/* Sidebar options for editing or adding categories and products */}
      <SidebarOptions
        title={
          selected
            ? "Edit Product"
            : selectedCategory
            ? "Edit Category"
            : sidebarTitle
        }
      >
        {selected ? (
          <InventoryCards data={selected} setSelected={setSelected} />
        ) : selectedCategory ? (
          <InventoryCategoryCards
            data={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        ) : (
          sidebarChildren
        )}
      </SidebarOptions>
    </div>
  );
};
