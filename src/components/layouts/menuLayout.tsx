import useProductQuesries from "@/src/hooks/dashboardQueries/productQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useSetAtom } from "jotai";
import Link from "next/link";
import { ReactNode, useState, useCallback, useEffect } from "react";
import { PrimaryButton } from "../button/button";
import { MenuCard, MenuCartegoryCard } from "../updateCards.tsx/menuCards";
import SidebarOptions from "./sidebarOptions";

type HeaderProps = {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
  children: ReactNode;
  filterOption: string;
  newMenu?: boolean;
  selected?: Record<string, any> | null;
  setSelected: (x: any | null) => void;
};

export const MenuLayout: React.FC<HeaderProps> = ({
  setFilterOption,
  setSearchKeyword,
  children,
  filterOption,
  newMenu,
  selected,
  setSelected,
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
    setSidebarTitle("Add New Product Category");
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
      <div className="flex w-full items-start lg:items-center gap-x-5 flex-col lg:flex-row mb-5 justify-between">
        <p className="text-[18px] lg:text-[25px] lg:mr-3 leading-[37px] font-semibold">
          Categories
        </p>
      </div>
      <div className="flex mb-8 w-full flex-col gap-6">
        <div className="flex flex-row w-full items-start justify-center">
          <div className="flex flex-wrap w-full gap-3 items-center justify-start">
            <button
              type="button"
              className={`font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm ${
                filterOption === "all"
                  ? "shadow-sm border-[#008B4D] text-[#008B4D]"
                  : "border-gray-50"
              }`}
              onClick={() => setFilterOption("all")}
            >
              All
            </button>

            {categories?.data?.categories?.map((menu: any, index: number) => (
              <button
                type="button"
                className={`font-medium text-base capitalize px-5 py-2.5 transition-all duration-300 border-b-2 rounded-sm ${
                  filterOption === menu?.name
                    ? "shadow-sm border-[#008B4D] text-[#008B4D]"
                    : "border-gray-50"
                }`}
                key={index}
                onClick={() => setFilterOption(menu?.name)}
              >
                {menu?.name}
              </button>
            ))}

            <button
              type="button"
              onClick={handleAddCategory}
              title="Add New Product Category"
              className="rounded-full items-center block bg-[#008B4D] w-[35.66px] h-[35.66px] justify-center font-[800] text-white"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex w-full items-center justify-between gap-3 flex-wrap">
          <input
            placeholder="Search for a product..."
            type="search"
            className="h-[52px] flex-1 lg:flex-initial lg:w-[450px] p-3 rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-green-50/50"
            onChange={(e) => setSearchKeyword(e.target.value)}
          />

          <div className="flex gap-3">
            {newMenu && (
              <>
                <PrimaryButton size="sm" width="w-fit" variant="transparent">
                  <Link href="/admin/service-requests">Service Request</Link>
                </PrimaryButton>

                <PrimaryButton
                  size="sm"
                  width="w-fit"
                  onClick={handleAddProduct}
                >
                  Add New Product Item
                </PrimaryButton>
              </>
            )}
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
