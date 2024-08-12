import uploadImageIcon from "@/src/assets/dashboardIcons/uploadImageIcon.svg";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useAtom } from "jotai";
import Image from "next/image";
import { PrimaryInput } from "../inputs/input";

type Props = {};

export const MenuCard = (props: Props) => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  return (
    <div className="flex flex-col gap-2">
      <Image src={uploadImageIcon} alt="" className="mb-4" />
      <PrimaryInput
        name="prouct_name"
        placeholder="Product name"
        label="Product Name"
      />
      <PrimaryInput
        name="prouct_desc"
        placeholder="Enter Category name"
        label="Product Description"
      />
      <PrimaryInput
        name="prouct_category"
        placeholder="Enter Category name"
        label="Product Category"
      />
      <PrimaryInput
        name="stock_available"
        placeholder="Enter number of available stock"
        label="Number of stock available(Quantity)"
      />
      <PrimaryInput
        name="prouct_price"
        placeholder="NGN     300 per unit"
        label="Price per unit"
      />

      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <button
          onClick={() => setOpensideBar(!opensideBar)}
          className="text-black text-[16px] font-[500] leading-[24px]"
        >
          Cancel
        </button>
        <button className="bg-[#F17B3A] w-fit px-[50px] py-[20px] rounded-[10px] text-white text-[16px] font-[500] leading-[24px]">
          Save
        </button>
      </div>
    </div>
  );
};
