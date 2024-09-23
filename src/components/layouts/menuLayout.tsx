import useProductQuesries from "@/src/hooks/dashboardQueries/productQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useAtom } from "jotai";
import { ReactNode, useState } from "react";
import { PrimaryButton } from "../button/button";
import { MenuCard, MenuCartegoryCard } from "../updateCards.tsx/menuCards";
import SidebarOptions from "./sidebarOptions";

type HeaderProps = {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
  children: ReactNode;
  filterOption: string;
  headerLink?: string[];
  newMenu?: boolean;
};

export const MenuLayout: React.FC<HeaderProps> = ({
  setFilterOption,
  setSearchKeyword,
  children,
  filterOption,
  headerLink,
  newMenu,
}) => {
  const { categories } = useProductQuesries();
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [sidebarChildren, setSidebarChildren] = useState<ReactNode>(null);
  const [sidebarTitle, setSidebarTitle] = useState("");
  console.log(categories.data);
  return (
    <div className="font-manrope">
      <div className="flex w-full items-start lg:items-center gap-x-5 flex-col lg:flex-row my-5">
        <p className="text-[18px] lg:text-[25px] lg:mr-3 leading-[37px] font-[500]">
          Categories
        </p>
        <input
          placeholder="Search a name or Order"
          type="search"
          className="h-[40px] lg:h-[52px] w-full  lg:w-[409px] px-3 rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0]"
          onChange={(e) => setSearchKeyword(e.target.value)}
        />
      </div>
      <div className="flex mb-[40px] gap-y-5 w-full flex-col lg:flex-row items-center justify-between ">
        <div className="flex flex-row w-full items-start justify-center">
          <div className="flex flex-wrap w-full gap-3 items-center justify-start">
            {categories?.data?.products?.map((menu: string, index: number) => (
              <button
                className={`font-[500] text-[16px] leading-[24px] ${
                  filterOption === menu
                    ? "border-b-[1px] px-4 pb-[4px] rounded-[10px]  shadow-sm border-[#008B4D] text-[#008B4D]"
                    : ""
                }`}
                key={index}
                onClick={() => setFilterOption(menu)}
              >
                {menu}
              </button>
            ))}
            <button
              onClick={() => {
                setSidebarChildren(<MenuCartegoryCard />);
                setSidebarTitle("Add New Product Category");
                setOpensideBar(true);
              }}
              className="text-3xl font-bold rounded-full text-white bg-[#008B4D] items-center justify-center flex h-[35.5px] w-[35.5px]"
            >
              +
            </button>
          </div>
        </div>
        <div className="flex w-full lg:w-fit whitespace-nowrap  flex-row gap-3">
          {newMenu && (
            <PrimaryButton
              size="sm"
              width="w-fit"
              onClick={() => {
                setSidebarChildren(<MenuCard />);
                setSidebarTitle("Add New Product");
                setOpensideBar(true);
              }}
            >
              Add Menu Item
            </PrimaryButton>
          )}
        </div>
      </div>
      {children}
      <SidebarOptions title={sidebarTitle}>{sidebarChildren}</SidebarOptions>
    </div>
  );
};
