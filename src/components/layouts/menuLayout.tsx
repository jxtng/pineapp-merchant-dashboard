import useProductQuesries from "@/src/hooks/dashboardQueries/productQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useSetAtom } from "jotai";
import Link from "next/link";
import React, { useState, ReactNode, useCallback, useEffect } from "react";
import { PrimaryButton } from "../button/button";
import { MenuCard, MenuCartegoryCard } from "../updateCards.tsx/menuCards";
import SidebarOptions from "./sidebarOptions";
import Select from "../select/select";

interface HeaderProps {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
  setStockFilter?: (filter: string) => void;
  children?: ReactNode;
  filterOption: string;
  newMenu?: boolean;
  selected?: Record<string, any> | null;
  setSelected: (x: any | null) => void;
  subCategoriesList?: string[];
}

export const MenuLayout: React.FC<HeaderProps> = ({
  setFilterOption,
  setSearchKeyword,
  setStockFilter,
  children,
  filterOption,
  newMenu,
  selected,
  setSelected,
  subCategoriesList,
}) => {
  const { categories } = useProductQuesries();
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const [sidebarChildren, setSidebarChildren] = useState<ReactNode>(null);
  const [sidebarTitle, setSidebarTitle] = useState("");

  const handleCloseSidebar = useCallback(() => {
    setOpensideBar(false);
    setSidebarChildren(null);
    setSidebarTitle("");
    setSelected(null);
  }, [setOpensideBar, setSelected]);

  useEffect(() => {
    const handleClose = () => {
      handleCloseSidebar();
    };

    if (!selected) {
      handleClose();
    }
  }, [selected, handleCloseSidebar]);
  const handleAddCategory = useCallback(() => {
    setSidebarChildren(<MenuCartegoryCard />);
    setSidebarTitle("Add New Parent Category");
    setOpensideBar(true);
  }, [setOpensideBar]);

  const handleAddProduct = useCallback(() => {
    setSelected(null);
    setSidebarChildren(<MenuCard />);
    setSidebarTitle("Add New Product");
    setOpensideBar(true);
  }, [setOpensideBar, setSelected]);
  return (
    <div className="font-manrope">
      {" "}
      <div className="flex w-full items-center gap-x-5 flex-wrap lg:flex-nowrap flex-row mb-5 justify-between">
        <p className="text-lg font-semibold">Sub Categories Filter</p>

        <div className="flex flex-col items-end">
          <button
            type="button"
            onClick={handleAddCategory}
            title="Add New Product Category"
            className="flex items-center gap-2 bg-primary text-white px-3 py-1.5 rounded-md hover:bg-primary/90 transition-colors"
          >
            <span className="font-semibold">+</span>
            <span className="text-sm whitespace-nowrap">
              Add Parent Category
            </span>
          </button>
          <span className="text-xs text-gray-500 mt-1">
            (Required before adding products)
          </span>
        </div>
      </div>
      <div className="flex mb-8 w-full flex-col gap-6">
        <div className="flex flex-row w-full items-start justify-center">
          <div className="flex flex-wrap w-full gap-3 items-center justify-start">
            <button
              type="button"
              className={`font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm ${
                filterOption === "all"
                  ? "shadow-sm border-primary text-primary"
                  : "border-gray-50"
              }`}
              onClick={() => setFilterOption("all")}
            >
              All
            </button>
            {subCategoriesList
              ?.filter((scName) => scName !== "all")
              .map((subCategoryName: string) => (
                <button
                  type="button"
                  className={`font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm ${
                    filterOption === subCategoryName
                      ? "shadow-sm border-primary text-primary"
                      : "border-gray-50"
                  }`}
                  key={subCategoryName}
                  onClick={() => setFilterOption(subCategoryName)}
                >
                  {subCategoryName}
                </button>
              ))}
            {newMenu && (
              <div className="flex gap-3 ml-auto">
                <PrimaryButton
                  size="sm"
                  className="w-fit"
                  variant="transparent"
                >
                  <Link href="/dashboard/service-requests">
                    Service Request
                  </Link>
                </PrimaryButton>

                <PrimaryButton
                  size="sm"
                  className="w-fit"
                  onClick={handleAddProduct}
                >
                  Add New Product Item
                </PrimaryButton>
              </div>
            )}
          </div>
        </div>

        <div className="flex w-full items-center gap-3">
          <div className="flex w-full gap-2 lg:gap-4">
            <input
              placeholder="Search for a product..."
              type="search"
              className="w-full p-3 rounded-[10px] border-primary/[26%] border-[1px] bg-green-50/50"
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>

          <div className="flex whitespace-nowrap flex-row gap-3">
            <div className="w-full lg:w-fit">
              <Select
                variant="coloured"
                placeholder="Filter"
                options={[
                  { label: "All Stock", value: "all" },
                  { label: "In Stock", value: "in_stock" },
                  { label: "Low Stock", value: "low_stock" },
                  { label: "Out of Stock", value: "out_of_stock" },
                ]}
                name="stockFilter"
                buttonClasses="min-w-[175px]"
                onSelect={(option: { label: string; value: string }) => {
                  setStockFilter?.(option.value);
                }}
              />
            </div>
          </div>
        </div>
      </div>
      {children}
      <SidebarOptions title={selected ? "Edit Product" : sidebarTitle}>
        {selected ? (
          <MenuCard data={selected} setSelected={setSelected} />
        ) : (
          sidebarChildren
        )}
      </SidebarOptions>
    </div>
  );
};
