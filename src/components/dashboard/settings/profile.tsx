import editIcon from "@/src/assets/dashboardIcons/editIcon.svg";
import profileImage from "@/src/assets/dashboardIcons/profileImage.png";
import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import Image from "next/image";
type Props = {};

function Profile({}: Props) {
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
            src={profileImage}
            className="w-[141px] h-[141px]"
            alt="profile icon"
          />
        </div>

        <div>
          <p className="font-[500] text-[18px] md:text-[20px] lg:text-[25px] leading-[35.6px] text-[#333333] ">
            John Doe
          </p>
          <p className="font-[300] lg:text-base text-sm leading-[25.6px] text-[#333333] ">
            manager
          </p>
        </div>
      </div>
      <div className=" space-y-4 w-full">
        <PrimaryInput
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
          name="Fname"
          placeholder="John Doe"
          type="text"
          label="First Name"
          labelVariant="plain"
        />
        <PrimaryInput
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
          name="email"
          placeholder="JohnDoe@johnDoe.doe"
          type="email"
          label="Email"
          labelVariant="plain"
        />
        <PrimaryInput
          bg="border-[#008B4D]/[40%] bg-[#008B4D]/[4%] text-gray  "
          name="address"
          placeholder="123 Street USA, Chicago"
          type="text"
          label="Address"
          labelVariant="plain"
        />
        <div className="grid grid-cols-2 gap-3">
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

export default Profile;
