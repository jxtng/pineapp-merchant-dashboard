"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  useInventoryMutations,
  useInventoryCategories,
} from "@/features/inventories/inventory.api";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { FaEdit } from "react-icons/fa";
import { FaEllipsisVertical } from "react-icons/fa6";
import { CiGrid41 } from "react-icons/ci";
import { HiTrash } from "react-icons/hi2";
import { InventoryCategory } from "../inventory.schema";
import { authAtom } from "@/store/authAtoms";
import { useAtomValue } from "jotai";
import { ConfirmationDialog } from "@/components/modals/DeleteConfirmationModal";

type InventoryCategoryFiltersProps = {
  value: string;
  onValueChange: (value: string) => void;
};
export const InventoryCategoryFilters = ({
  value,
  onValueChange,
}: InventoryCategoryFiltersProps) => {
  const inventoryCategories = useInventoryCategories();
  const auth = useAtomValue(authAtom);

  let categories = inventoryCategories?.data ?? [];

  if (auth?.merchant) {
    categories = [
      {
        _id: "",
        name: "All",
        icon: "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        for: auth?.merchant,
      },
      ...categories,
    ];
  }

  return (
    <div className="flex gap-2 overflow-x-auto">
      {categories.map((category) => (
        <InventoryCategoryFilterCard
          key={category._id + category.name}
          {...category}
          onClick={() => onValueChange(category._id)}
          isActive={value === category._id}
        />
      ))}
    </div>
  );
};

type InventoryCategoryFilterCardProps = InventoryCategory & {
  isActive?: boolean;
  onClick: () => void;
};

export const InventoryCategoryFilterCard = ({
  isActive,
  onClick,
  ...category
}: InventoryCategoryFilterCardProps) => {
  const { deleteCategory } = useInventoryMutations();

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      className={cn(
        "relative flex h-32 w-36 cursor-pointer flex-col rounded-md border border-primary p-2.5",
        isActive ? "bg-primary text-white" : "bg-white text-neutral-800",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        {typeof category.icon === "string" && category.icon ? (
          <div className="relative size-12">
            <Image
              src={category.icon}
              alt="Category Icon"
              className="object-contain"
              fill
            />
          </div>
        ) : (
          <CiGrid41
            className={cn("size-12", isActive ? "text-white" : "text-primary")}
          />
        )}
        {category._id && category._id !== "all" && (
          <DropdownMenu>
            <DropdownMenuTrigger>
              <FaEllipsisVertical className="text-gray-500" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>
                <FaEdit /> Edit
              </DropdownMenuItem>
              <ConfirmationDialog
                title="Are you sure you want to delete this category"
                description={`Category name: ${category.name}`}
                onConfirm={async () => {
                  await new Promise((res) => {
                    deleteCategory.mutate(category._id, { onSuccess: res });
                  });
                }}
              >
                <DropdownMenuItem data-variant="destructive">
                  <HiTrash /> Delete
                </DropdownMenuItem>
              </ConfirmationDialog>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      <p className="mt-auto text-left text-base font-medium capitalize">
        {category.name}
      </p>
    </div>
  );
};
