import useOrderQueries from "@/src/hooks/dashboardQueries/orderQueries";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { FaPen } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa";
import { useState } from "react";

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
      label: "Open",
      name: "OPEN",
    },
    {
      label: "Preparing",
      name: "PREPARING",
    },
    {
      label: "Ready",
      name: "READY",
    },
    {
      label: "Completed",
      name: "COMPLETED",
    },
    {
      label: "Cancelled",
      name: "CANCELED",
    },
    {
      label: "Closed",
      name: "CLOSED",
    },
    // no paid option in the list because it's updated from the backend
  ];

  const { updateOrder } = useOrderQueries();
  const [isOpen, setIsOpen] = useState(false);

  const updateOrderStatus = (status: string) => {
    if (status === currentStatus) return;

    const values = {
      status,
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
        <div className="py-2">
          {options?.map((option) => {
            const isCurrentStatus = currentStatus === option.name;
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
