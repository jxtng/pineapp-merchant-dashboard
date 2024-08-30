import editIcon from "@/src/assets/dashboardIcons/editIcon.svg";
import logoImg2 from "@/src/assets/dashboardIcons/logo2.svg";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import Image from "next/image";
type Props = {};

export default function Business({}: Props) {
  return (
    <div className="w-full border-[1px] rounded-[10px] md:p-4 p-2 lg:p-8 bg-[#008B4D]/[4%] font-manrope border-[#008B4D]/[40%] items-start">
      <p className="font-[500] text-[18px] md:text-[20px] lg:text-[25px] leading-[35.6px] text-[#333333] ">
        Personal Information
      </p>
      <div className="my-4 w-full flex items-center justify-start gap-4 ">
        <div className="relative w-fit">
          <Image
            src={editIcon}
            alt="profile icon"
            className="absolute bottom-[9px] right-[4px]"
          />
          <Image
            src={logoImg2}
            className="w-[141px] h-[141px]"
            alt="profile icon"
          />
        </div>

        <div>
          <p className="font-[500] text-[18px] md:text-[20px] lg:text-[25px] leading-[35.6px] text-[#333333] ">
            Ntachi Osa
          </p>
          <p className="font-[300] lg:text-base text-sm  leading-[25.6px] text-[#333333] ">
            Edith business name
          </p>
        </div>
      </div>
      <div className=" space-y-4">
        <PrimaryInput
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
          name="address"
          placeholder="123 Street USA, Lion Building Enugu State."
          type="text"
          label="Business Physical Address"
          labelVariant="plain"
        />
        <PrimaryInput
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
          name="email"
          placeholder="ntachiosa@gmail.com"
          label="Business Email Address"
          labelVariant="plain"
        />
        <PrimaryInput
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
          name="webaddress"
          placeholder="www.ntachiosa.com"
          type="text"
          label="Business Website Url"
          labelVariant="plain"
        />
        <div className="grid grid-cols-2 gap-3">
          <PrimaryInput
            name="fbname"
            labelVariant="coloured"
            bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
            type="text"
            label="Facebook Url"
            placeholder="ntachi-osa"
          />

          <PrimaryInput
            name="igname"
            labelVariant="coloured"
            bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
            type="text"
            placeholder="ntachi-osa"
            label="Instagram Url"
          />
          <PrimaryInput
            name="twname"
            labelVariant="coloured"
            bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
            type="text"
            placeholder="ntachi-osa"
            label="Twitter Url"
          />
          <PrimaryInput
            name="tiktokname"
            labelVariant="coloured"
            bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
            type="text"
            label="Tiktok Url"
            placeholder="ntachi-osa"
          />

          <PrimaryInput
            name="password"
            labelVariant="coloured"
            bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
            type="password"
            label="New Password"
          />

          <PrimaryInput
            name="confirm_password"
            labelVariant="coloured"
            bg="border-[#008B4D]/[40%] w-full bg-[#008B4D]/[4%] text-gray  "
            type="password"
            label="Confirm Password"
          />
        </div>
      </div>
      <div className="flex gap-2 items-end my-12 justify-center  md:justify-end w-full">
        <div className="flex gap-3 md:flex-row flex-col  items-center md:items-end w-fit h-auto">
          <button className="underline whitespace-nowrap">
            Discard Changes
          </button>

          <PrimaryButton width="fit lg:h-[2.5rem] h-[2rem]">
            Save Changes
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
