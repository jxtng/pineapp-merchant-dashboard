"use client";
import { Inventory } from "../inventory.schema";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import {
  FaArrowRightArrowLeft,
  FaCopy,
  FaEllipsisVertical,
  FaHouseCircleCheck,
  FaHouseCircleXmark,
  FaRotate,
  FaTrash,
} from "react-icons/fa6";
import Image from "next/image";
import { FaEdit } from "react-icons/fa";
import { useInventoryMutations } from "../inventory.api";
import { toast } from "sonner";

export type InventoryTableActions =
  | {
      inventory: Inventory;
      action: "transfer" | "restock" | "edit" | "delete" | "toggleAvailability";
    }
  | { inventory: null; action: null };

export const InventoryTableActions = ({
  inventory,
  selectedAction,
  setSelectedAction,
}: {
  inventory: Inventory;
  selectedAction: InventoryTableActions;
  setSelectedAction: React.Dispatch<
    React.SetStateAction<InventoryTableActions>
  >;
}) => {
  const { updateInventory } = useInventoryMutations();

  const handleAction = (action: InventoryTableActions["action"]) => {
    if (!action) {
      return setSelectedAction({ action, inventory: null });
    }

    if (action === "toggleAvailability") {
      toast.promise(
        updateInventory.mutateAsync({
          ...inventory,
          category: inventory.category.map((cat) => cat._id),
          availability: !inventory.availability,
        }),
        { loading: "Updating inventory status..." },
      );
      return;
    }

    setSelectedAction({ inventory, action });
  };

  return (
    <div className="flex gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger className="shrink-0">
          <FaEllipsisVertical />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => handleAction("transfer")}>
            <FaArrowRightArrowLeft /> Transfer inventory item
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => handleAction("restock")}>
            <FaRotate /> Restock inventory item
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => handleAction("edit")}>
            <FaEdit /> Edit product item
          </DropdownMenuItem>

          <DropdownMenuItem onClick={() => handleAction("toggleAvailability")}>
            {inventory.availability ? (
              <FaHouseCircleXmark className="text-red-500" />
            ) : (
              <FaHouseCircleCheck className="text-primary" />
            )}
            {inventory.availability ? "Deactivate" : "Activate"}
          </DropdownMenuItem>

          <DropdownMenuItem
            data-variant="destructive"
            onClick={() => handleAction("delete")}
          >
            <FaTrash className="text-red-500" />
            Delete product item
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="relative size-16 rounded-md border bg-white">
        <Image
          src={inventory.image || "/images/shopping-bag.png"}
          alt={inventory.name}
          className="size-12 rounded-md object-cover"
          fill
        />
      </div>
    </div>
  );
};
