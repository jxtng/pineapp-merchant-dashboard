import { PrimaryButton } from "@/src/components/button/button";
import { PrimaryInput } from "@/src/components/inputs/input";
import Toggle from "@/src/components/toggle/toggle";
import React from "react";
import { FaPen, FaTrash } from "react-icons/fa6";

type Props = {};

export default function Access({}: Props) {
  const [toggle, setToggle] = React.useState(true);
  const handleNameToggleChange = () => {
    setToggle(!toggle);
  };
  return (
    <div className="w-full space-y-8">
      <div className="w-full border-[1px] space-y-4 rounded-[10px] p-8 bg-[#008B4D]/[4%] font-manrope border-[#008B4D]/[40%] items-start">
        <div className="w-full border-b-[1px] border-[#008B4D] pb-4">
          <div className="flex w-full items-center">
            <div className="flex md:flex-row flex-col items-start md:justify-between flex-1 w-full ">
              <div className="col">
                <p className="lg:text-[25px] text-base md:text-[20px] leading-[37.5px] font-[500] text-[#333333] ">
                  Clinton .R. Sherazi
                  {/* <Toggle onChange={handleNameToggleChange} checked={toggle} /> */}
                </p>
                <p className="font-[300] lg:text-base text-sm leading-[24px] text-[#333333]">
                  clintonrsherazi@gmail.com
                </p>
              </div>
              <p className="bg-[#008B4D]/[69%] text-white lg:text-base text-sm rounded-[5px] py-[7px] px-[15px] text-center  font-[300]">
                Admin
              </p>
            </div>
            <div className="flex flex-1 w-full gap-4 justify-end items-start">
              <button>
                <FaPen />
              </button>

              <button>
                <FaTrash color="#E70000" />
              </button>
            </div>
          </div>
          <div className="flex w-full flex-wrap justify-between my-5 ">
            <Toggle
              onChange={handleNameToggleChange}
              label="Dashboard"
              checked={toggle}
            />

            <Toggle
              onChange={handleNameToggleChange}
              label="Reports"
              checked={toggle}
            />

            <Toggle
              onChange={handleNameToggleChange}
              label="Inventory"
              checked={toggle}
            />

            <Toggle
              onChange={handleNameToggleChange}
              label="Orders"
              checked={toggle}
            />
            <Toggle
              onChange={handleNameToggleChange}
              label="Customers"
              checked={toggle}
            />
            <Toggle
              onChange={handleNameToggleChange}
              label="Settings"
              checked={toggle}
            />
          </div>
        </div>
        <div className="w-full border-b-[1px] border-[#5E5E5E] pb-4">
          <div className="flex w-full items-center">
            <div className="flex md:flex-row flex-col items-start md:justify-between flex-1 w-full ">
              <div className="col">
                <p className="lg:text-[25px] text-base md:text-[20px] leading-[37.5px] font-[500] text-[#333333] ">
                  Anees Ansari
                  {/* <Toggle onChange={handleNameToggleChange} checked={toggle} /> */}
                </p>
                <p className="font-[300] lg:text-base text-sm leading-[24px] text-[#333333]">
                  aneesansari@gmail.com
                </p>
              </div>
              <p className="bg-[#008B4D]/[69%] text-white text-[16px] rounded-[5px] py-[7px] px-[15px] text-center  font-[300]">
                Sub Admin
              </p>
            </div>
            <div className="flex flex-1 w-full gap-4 justify-end items-start">
              <button>
                <FaPen />
              </button>

              <button>
                <FaTrash color="#E70000" />
              </button>
            </div>
          </div>
          <div className="flex w-full flex-wrap justify-between my-5 ">
            <Toggle
              onChange={handleNameToggleChange}
              label="Dashboard"
              checked={toggle}
            />

            <Toggle
              onChange={handleNameToggleChange}
              label="Reports"
              checked={toggle}
            />

            <Toggle
              onChange={handleNameToggleChange}
              label="Inventory"
              checked={toggle}
            />

            <Toggle
              onChange={handleNameToggleChange}
              label="Orders"
              checked={toggle}
            />
            <Toggle
              onChange={handleNameToggleChange}
              label="Customers"
              checked={toggle}
            />
            <Toggle
              onChange={handleNameToggleChange}
              label="Settings"
              checked={toggle}
            />
          </div>
        </div>
      </div>

      <div className="w-full border-[1px] rounded-[10px] md:p-4 p-2 lg:p-8 bg-[#008B4D]/[4%] font-manrope border-[#008B4D]/[40%] items-start">
        <p className="text-base md:text-lg lg:text-[25px] leading-[37.5px] font-[500] text-[#333333] my-5">
          Add new user
          {/* <Toggle onChange={handleNameToggleChange} checked={toggle} /> */}
        </p>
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
          name="role"
          placeholder="John Doe"
          type="text"
          label="Role"
          labelVariant="plain"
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
        <div className="flex items-end my-12  justify-end w-full">
          <PrimaryButton width="w-full lg:h-[2.5rem] h-[2rem]">
            Save Changes
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
