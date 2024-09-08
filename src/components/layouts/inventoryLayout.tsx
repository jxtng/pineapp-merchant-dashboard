import chicken from "@/src/assets/dashboardIcons/chicken.svg";
import pizza from "@/src/assets/dashboardIcons/pizza.svg";
import settingsIcon from "@/src/assets/dashboardIcons/settings2.svg";
import useInventoryQueries from "@/src/hooks/dashboardQueries/inventoryQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useAtom } from "jotai";
import Image from "next/image";
import { ReactNode, useState } from "react";
import { PrimaryButton } from "../button/button";
import Select from "../select/select";
import { NewCartegoryCard } from "../statCards/orderCard";
import {
  InventoryCards,
  InventoryCategoryCards,
  InventorySettingsCards,
} from "../updateCards.tsx/inventoryCards";
import SidebarOptions from "./sidebarOptions";
type HeaderProps = {
  setFilterOption: (option: string) => void;
  setSearchKeyword: (keyword: string) => void;
  children: ReactNode;
  filterOption: string;
  headerLink?: string[];
};

export const InventoryLayout: React.FC<HeaderProps> = ({
  setFilterOption,
  setSearchKeyword,
  children,
  filterOption,
  headerLink,
}) => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [sidebarChildren, setSidebarChildren] = useState<ReactNode>(null);
  const [sidebarTitle, setSidebarTitle] = useState("");
  const { allCategories } = useInventoryQueries();

  return (
    <div className="w-full  font-manrope">
      <div className="flex lg:flex-row flex-col my-3 w-full justify-between items-start whitespace-nowrap">
        <p className="text-[18px] lg:text-[25px] flex gap-2 items-center leading-[37px] whitespace-nowrap font-[500]">
          Categories <Image src={settingsIcon} alt="" />
        </p>
        <div className="w-full lg:w-fit">
          <PrimaryButton
            size="sm"
            onClick={() => {
              setSidebarChildren(<InventoryCategoryCards />);
              setSidebarTitle("Add New Category");
              setOpensideBar(true);
            }}
            variant="green"
          >
            Add New Categories
          </PrimaryButton>
        </div>
      </div>
      <div className="flex gap-2 overflow-auto no-scrollbar w-full items-start">
        {allCategories?.data?.categories?.map(({ items, i }: any) => (
          <NewCartegoryCard
            key={i}
            icon={items.icon}
            desc={items.desc}
            status={items.status}
            name={items.name}
          />
        ))}
      </div>

      <div className="flex lg:flex-row flex-col my-3 w-full justify-between items-start whitespace-nowrap">
        <p className="text-[25px] flex gap-2 items-center leading-[37px] whitespace-nowrap font-[500]">
          Total Products: <span className="font-[800] text-green">150</span>{" "}
          <button
            onClick={() => {
              setSidebarChildren(<InventorySettingsCards />);
              setSidebarTitle("Inventory Settings");
              setOpensideBar(true);
            }}
          >
            <Image src={settingsIcon} alt="" />{" "}
          </button>
        </p>
        <div className="w-full lg:w-fit">
          <PrimaryButton
            variant="green"
            onClick={() => {
              setSidebarChildren(<InventoryCards />);
              setSidebarTitle("Add New Menu Items");
              setOpensideBar(true);
            }}
          >
            Add New Inventory
          </PrimaryButton>
        </div>
      </div>
      <div className="flex  lg:mb-[40px]  w-full flex-col lg:flex-row items-center gap-6 justify-between ">
        <div className="flex flex-row w-full whitespace-nowrap items-start justify-center">
          <div className="flex flex-wrap w-full gap-3 items-center">
            {headerLink?.map((menu: string, index) => (
              <button
                className={`font-[500] text-[16px] leading-[24px] ${
                  filterOption === menu
                    ? "border-b-[1px] px-4 pb-[4px] rounded-[10px]   shadow-sm border-[#008B4D] text-[#008B4D]"
                    : ""
                }`}
                key={index}
                onClick={() => setFilterOption(menu)}
              >
                {menu}
              </button>
            ))}
            <button className="rounded-full items-center block bg-green w-[35.66px] h-[35.66px] justify-center font-[800] text-white">
              +
            </button>
          </div>
        </div>
        <div className="flex w-full gap-2 lg:gap-4 my-5">
          <input
            placeholder="Search a name or Order"
            type="search"
            className="h-[52px] w-[80%] px-3  rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0]"
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
          <Select
            options={fiterValue}
            variant="coloured"
            placeholder="Filter"
            name=""
            size="sm"
          />
        </div>
        <div className="flex whitespace-nowrap flex-row gap-3"></div>
      </div>
      {children}
      <SidebarOptions title={sidebarTitle}>{sidebarChildren}</SidebarOptions>
    </div>
  );
};

const fiterValue = [
  { label: "Restaurants", value: "Restaurants" },
  { label: "Pharmacy", value: "Pharmacy" },
  { label: "Super Markets", value: "Super Markets" },
];

const categories = [
  { icon: chicken, desc: "20", name: "Chicken", status: false },

  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: false },
  { icon: pizza, desc: "20", name: "pizza", status: true },
  { icon: pizza, desc: "20", name: "pizza", status: false },
];
