import { sidebarOptionAtom } from '@/src/store/uiAtoms';
import { useAtom } from 'jotai';
import Image from 'next/image';
import uploadImageIcon from '@/src/assets/dashboardIcons/uploadImageIcon.svg';
import { PrimaryInput } from '@/src/components/inputs/input';
import { stIcons } from '@/src/assets/icons';

const NewStaffCard = () => {
  const [opensideBar, setOpensideBar] = useAtom(sidebarOptionAtom);
  return (
    <div className="flex flex-col gap-5 px-4">
      <div className="w-max text-center">
        <Image src={uploadImageIcon} alt="" className="mb-4" />
        <button className="text-black font-medium">
          <span className="underline">Change Icon</span>
        </button>
      </div>

      <PrimaryInput
        name="full_name"
        placeholder="Product name"
        label="Full Name"
        variant="plain"
      />
      <PrimaryInput
        name="role"
        placeholder="Enter Category name"
        label="Product Category"
        variant="plain"
      />
      <PrimaryInput
        name="phoneNumber"
        placeholder="Enter number of available stock"
        label="Phone Number"
        variant="plain"
      />
      <PrimaryInput
        name="email"
        placeholder="NGN 300 per unit"
        label="Email Address"
        variant="plain"
      />
      <PrimaryInput
        name="email"
        placeholder="300 per portion"
        label="Salary"
        suffix="NGN"
        variant="plain"
      />
      <div className="grid grid-cols-2 gap-5">
        <PrimaryInput
          name="start"
          placeholder="e.g Monday"
          label="Shift Start Day"
          variant="plain"
        />
        <PrimaryInput
          name="end"
          placeholder="e.g Sunday"
          label="Shift End Day"
          suffix="NGN"
          variant="plain"
        />
        <PrimaryInput
          name="startTime"
          placeholder="00:00"
          label="Shift Start Timing"
          suffix={stIcons['clockIcon']()}
          variant="plain"
        />
        <PrimaryInput
          name="startTime"
          placeholder="00:00"
          label="Shift End Timing"
          suffix={stIcons['clockIcon']()}
          variant="plain"
        />
      </div>
      <PrimaryInput
        name="address"
        placeholder="Home Address"
        label="Home Address"
        variant="plain"
      />
      <PrimaryInput
        name="details"
        type="textarea"
        placeholder="Additional Details"
        label="Additional Details"
        variant="plain"
      />

      <div className="flex justify-end items-center gap-4 mt-[20px]">
        <button
          onClick={() => setOpensideBar(!opensideBar)}
          className="text-black font-medium"
        >
          <span className="underline">Cancel</span>
        </button>
        <button className="bg-[#F17B3A] w-fit px-[3.125rem] py-[1.25rem] rounded-[0.625rem] text-white text-base font-medium">
          Save
        </button>
      </div>
    </div>
  );
};

export default NewStaffCard;
