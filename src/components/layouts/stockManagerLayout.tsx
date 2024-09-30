import squareIcon from "@/src/assets/4squareIcon.svg";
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
} from "../updateCards.tsx/inventoryCards";
import SidebarOptions from "./sidebarOptions";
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
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  const [sidebarChildren, setSidebarChildren] = useState<ReactNode>(null);
  const [sidebarTitle, setSidebarTitle] = useState("");
  const { allCategories } = useInventoryQueries();
  const [categorieItems, setCategoryItem] = useState(allCategories);
  // console.log(allCategories?.data);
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
            Add New Category
          </PrimaryButton>
        </div>
      </div>
      <div className=" gap-2 overflow-auto no-scrollbar w-full items-start flex flex-wrap">
        <button onClick={() => setFilterOption("All")}>
          {" "}
          <NewCartegoryCard
            icon={squareIcon}
            desc={`${total} Items`}
            status={true}
            name="All"
            bg="bg-[#008B4D]"
          />
        </button>

        {allCategories?.data?.map((category: any) => {
          console.log(category);

          return (
            <button
              key={category._id}
              onClick={() => setFilterOption(category.name)}
            >
              <NewCartegoryCard
                editClick={() => {
                  setSelectedCategory(category);
                  setOpensideBar(true);
                }}
                icon={category.icon}
                desc={`${category.length} items`}
                status={true}
                name={category.name}
                cat_id={category._id}
              />
            </button>
          );
        })}
      </div>

      <div className="flex lg:flex-row flex-col my-8 w-full justify-between items-start whitespace-nowrap">
        <div className="flex flex-row items-start text-[25px] font-poppins font-extrabold gap-2  ">
          <p className="font-bold">Total Product</p>:
          <p className="text-green mx-3">{total}</p>
        </div>
        <div className="flex flex-row w-auto justify-end gap-3">
          <div className="w-full lg:w-fit">
            <PrimaryButton
              variant="transparent"
              // onClick={() => {
              //   setSidebarChildren(<InventoryCards />);
              //   setSidebarTitle("Add New Stock Items");
              //   setOpensideBar(true);
              // }}
            >
              Upload Inventory
            </PrimaryButton>
          </div>
          <div className="w-full lg:w-fit">
            <PrimaryButton
              variant="green"
              onClick={() => {
                setSidebarChildren(<InventoryCards />);
                setSidebarTitle("Add New Inventory");
                setOpensideBar(true);
              }}
            >
              Add New Inventory
            </PrimaryButton>
          </div>
        </div>
      </div>
      <div className="flex  lg:mb-[40px]  w-full flex-col lg:flex-row items-center gap-6 justify-between ">
        <div className="flex flex-row w-full  whitespace-nowrap items-start justify-center">
          <div className="flex flex-wrap w-full gap-3 items-center">
            <button
              className={`font-[500] text-base capitalize ${
                filterOption === "All"
                  ? "border-b-[1px] px-4 pb-[4px] rounded-[10px]   shadow-sm border-[#008B4D] text-[#008B4D]"
                  : ""
              }`}
              onClick={() => setFilterOption("All")}
            >
              All
            </button>
            {allCategories?.data?.map((category: any) => (
              <button
                className={`font-[500] text-base capitalize ${
                  filterOption === category.name
                    ? "border-b-[1px] px-4 pb-[4px] rounded-[10px]   shadow-sm border-[#008B4D] text-[#008B4D]"
                    : ""
                }`}
                key={category._id}
                onClick={() => setFilterOption(category.name)}
              >
                {category.name}
              </button>
            ))}
            <button
              onClick={() => {
                setSidebarChildren(<InventoryCategoryCards />);
                setSidebarTitle("Add New Category");
                setOpensideBar(true);
              }}
              className="rounded-full items-center block bg-green w-[35.66px] h-[35.66px] justify-center font-[800] text-white"
            >
              +
            </button>
          </div>
        </div>
        <div className="flex max-md:items-center gap-2 w-full">
          <div className="flex w-full gap-2 lg:gap-4">
            <input
              placeholder="Search a name or Order"
              type="search"
              className="h-[52px] w-full px-3  rounded-[10px] border-[#008B4D]/[26%] border-[1px] bg-[#FFFFF0]"
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>
          <div className="flex whitespace-nowrap flex-row gap-3">
            <div className="w-full lg:w-fit">
              <Select
                variant="plain"
                value={filterOption}
                placeholder="Filter By"
                options={[
                  { label: "InStock", value: true },
                  { label: "Out of Stock", value: false },
                ]}
                name="filter"
                onSelect={(option: { label: string; value: boolean }) => {
                  setFilterOption(option.value);
                }}
              />
            </div>
          </div>
        </div>
      </div>
      {children}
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
