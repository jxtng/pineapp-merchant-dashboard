import useOrderQueries from "@/src/hooks/dashboardQueries/orderQueries";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { FaPen } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";
import { useState } from "react";
import {
  mapToDisplayStatus,
  mapToBackendStatus,
  getDisplayStatusLabel,
  type DisplayStatus,
} from "@/src/utils/orderStatusMapper";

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
  const [isOpen, setIsOpen] = useState(false);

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
      setIsOpen(false);
    } catch (error) {
      console.error("Error updating order status:", error);
    }
  };

  return (
    <Menu>
      <MenuButton
        className="h-[1.375rem] w-[1.375rem] text-neutral-800 hover:text-primary transition-colors duration-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <FaPen className="size-3.5" />
      </MenuButton>
      <MenuItems
        anchor="bottom"
        transition
        className="origin-top transition duration-200 ease-out data-[closed]:scale-95 data-[closed]:opacity-0 bg-white rounded-lg px-2 py-1 shadow-lg space-y-3 min-w-[13.4375rem]"
      >
        {" "}
        <div className="py-2">
          {options?.map((option) => {
            const isCurrentStatus = currentDisplayStatus === option.name;
            return (
              <MenuItem
                key={option.name}
                as="button"
                disabled={isCurrentStatus}
                className={`flex items-center justify-between w-full px-4 py-2 text-sm text-left rounded-lg ${
                  isCurrentStatus
                    ? "bg-gray-50 text-gray-500 cursor-not-allowed"
                    : "text-gray-700 hover:bg-green-50/50 hover:text-primary"
                } transition-colors duration-200`}
                onClick={() => updateOrderStatus(option.name)}
              >
                <span>{option.label}</span>
                {isCurrentStatus && (
                  <FaCheck className="size-3.5 text-primary" />
                )}
              </MenuItem>
            );
          })}
        </div>
      </MenuItems>
    </Menu>
  );
}
