import { stIcons } from "@/src/assets/icons";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { BsThreeDotsVertical } from "react-icons/bs";

export default function ActionsPopupModal({
  active,
  onClick,
}: {
  active: boolean;
  onClick: (x: string) => void;
}) {
  const options = [
    active
      ? {
          icon: stIcons["dismiss"](),
          label: "Dismiss/Sack Staff",
          name: "dismiss",
        }
      : {
          icon: stIcons["reactivate"](),
          label: "Reactivate Staff",
          name: "reactivate",
        },
    {
      icon: stIcons["edit"](),
      label: "Edit Staff Profile",
      name: "edit",
    },
    {
      icon: stIcons["delete"](),
      label: "Delete Staff Profile",
      name: "delete",
    },
  ];

  return (
    <Menu>
      <MenuButton className="h-[1.375rem] w-[1.375rem] text-[#B9C0D4]">
        <BsThreeDotsVertical />
      </MenuButton>
      <MenuItems
        anchor="bottom"
        transition
        className="origin-top transition duration-200 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 bg-white rounded-lg px-4 py-3 space-y-3 min-w-[13.4375rem] pb-[1.375rem]"
      >
        {options?.map((option) => (
          <MenuItem
            key={option.name}
            as={"button"}
            className={
              "flex gap-1 py-1 items-center text-sm border-b-[1.5px] border-[#008B4D17] w-full"
            }
            onClick={() => onClick(option.name)}
          >
            {option.icon}
            <span className="block data-[focus]:bg-blue-100">
              {option.label}
            </span>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}
