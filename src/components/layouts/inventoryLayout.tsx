import settingsIcon from "@/src/assets/dashboardIcons/settings2.svg";
import useInventoryQueries from "@/src/hooks/dashboardQueries/inventoryQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useAtom } from "jotai";
import Image from "next/image";
import { ReactNode, useState } from "react";
import { PrimaryButton } from "../button/button";
import Select from "../select/select";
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
        <div className="w-full flex gap-3 lg:w-fit">
          <PrimaryButton
            size="sm"
            variant="transparent"
            onClick={() => {
              setSidebarChildren(<InventoryCategoryCards />);
              setSidebarTitle("Add New Category");
              setOpensideBar(true);
            }}
          >
            Upload Inventory
          </PrimaryButton>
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
        <div className="flex w-full gap-2 lg:gap-4 my-5">
          <input
            placeholder="Search for a product..."
            type="search"
            className="h-[54px] w-[80%] px-3  rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-green-50/50"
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
  { label: "All", value: "All" },
  { label: "In Stock", value: "available" },
  { label: "Low Stock", value: "lowStock" },
  { label: "Out of Stock", value: "outOfStock" },
];
