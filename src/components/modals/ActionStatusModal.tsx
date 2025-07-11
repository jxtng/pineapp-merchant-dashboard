import useOrderQueries from "@/src/hooks/dashboardQueries/orderQueries";
import { FaPen } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";
import { useState } from "react";
import {
  mapToDisplayStatus,
  mapToBackendStatus,
  getDisplayStatusLabel,
  type DisplayStatus,
} from "@/src/utils/orderStatusMapper";
import { Menu, MenuItem } from "@mui/material";

export default function ActionsStatusModal({
  order_id,
  active,
  onClick,
  currentStatus,
}: {
  active: boolean;
  order_id: string;
  onClick?: (x: string) => void;
  currentStatus?: string;
}) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const options = [
    {
      label: "New",
      name: "NEW" as DisplayStatus,
    },
    {
      label: "Preparing",
      name: "PREPARING" as DisplayStatus,
    },
    {
      label: "Ready",
      name: "READY" as DisplayStatus,
    },
    {
      label: "Completed",
      name: "COMPLETED" as DisplayStatus,
    },
    {
      label: "Cancelled",
      name: "CANCELLED" as DisplayStatus,
    },
  ];
  const { updateOrder } = useOrderQueries();

  // Convert current backend status to display status for comparison
  const currentDisplayStatus = mapToDisplayStatus(currentStatus);

  const updateOrderStatus = (displayStatus: DisplayStatus) => {
    if (displayStatus === currentDisplayStatus) return;

    // Convert display status back to backend status for API call
    const backendStatus = mapToBackendStatus(displayStatus);

    const values = {
      status: backendStatus,
      order_id,
    };

    try {
      updateOrder.mutate(values);
      setAnchorEl(null);
    } catch (error) {
      console.error("Error updating order status:", error);
    }
  };

  return (
    <div>
      <button
        className="h-[1.375rem] w-[1.375rem] text-neutral-800 hover:text-primary transition-colors duration-200"
        onClick={(event) => setAnchorEl(event.currentTarget)}
      >
        <FaPen className="size-3.5" />
      </button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        className="w-fit min-w-52"
      >
        {options?.map((option) => {
          const isCurrentStatus = currentDisplayStatus === option.name;
          return (
            <MenuItem
              key={option.name}
              disabled={isCurrentStatus}
              className="flex items-center justify-between"
              onClick={() => {
                updateOrderStatus(option.name);
                setAnchorEl(null);
              }}
            >
              <span>{option.label}</span>
              {isCurrentStatus && <FaCheck className="size-3.5 text-primary" />}
            </MenuItem>
          );
        })}
      </Menu>
    </div>
  );
}
