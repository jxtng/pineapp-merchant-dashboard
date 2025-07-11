"use client";
import { useState } from "react";
import { stIcons } from "@/src/assets/icons";
import { Menu, MenuItem } from "@mui/material";
import { BsThreeDotsVertical } from "react-icons/bs";

export default function TaskPopupMenu({
  onClick,
}: {
  onClick: (x: string) => void;
}) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const options = [
    {
      icon: stIcons["edit"](),
      label: "Edit Task",
      name: "edit",
    },
    {
      icon: stIcons["reactivate"](),
      label: "Update Task Status",
      name: "updateStatus",
    },
    {
      icon: stIcons["delete"](),
      label: "Delete Task",
      name: "delete",
    },
  ];

  return (
    <div>
      <button
        className="h-[1.375rem] w-[1.375rem] text-[#B9C0D4]"
        onClick={(event) => setAnchorEl(event.currentTarget)}
      >
        <BsThreeDotsVertical />
      </button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        className="w-fit min-w-52"
      >
        {options?.map((option) => (
          <MenuItem
            key={option.name}
            className="flex gap-1 items-center"
            onClick={() => {
              onClick(option.name);
              setAnchorEl(null);
            }}
          >
            {option.icon}
            <span className="block data-[focus]:bg-blue-100">
              {option.label}
            </span>
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
