"use client";
import toast from "react-hot-toast";
import {
  useInventories,
  useInventoryMutations,
} from "@/features/inventories/inventory.api";
import { Inventory, InventoryFilters } from "../inventory.schema";
import { DataTable, useDataTable } from "@/components/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import { InventoryTableActions } from "./InventoryTableActions";
import { FaCopy } from "react-icons/fa6";
import { TransferInventoryForm } from "./TransferInventoryForm";
import { RestockInventoryForm } from "./RestockInventoryForm";
import { InventoryForm } from "./InventoryForm";
import DeleteConfirmationModal, {
  ConfirmationDialog,
} from "@/components/modals/DeleteConfirmationModal";

type InventoryTableProps = {
  inventoryFilters: InventoryFilters;
  setInventoryFilters: React.Dispatch<React.SetStateAction<InventoryFilters>>;
};

export const InventoryTable = ({
  inventoryFilters,
  setInventoryFilters,
}: InventoryTableProps) => {
  const inventories = useInventories(inventoryFilters);
  const [selectedAction, setSelectedAction] = useState<InventoryTableActions>({
    inventory: null,
    action: null,
  });
  const { deleteInventory } = useInventoryMutations();

  const columns: ColumnDef<Inventory>[] = [
    {
      header: () => {
        const total =
          (inventories.data?.meta.total || 0) *
          (inventories.data?.meta.limit || 0);
        return (
          <div>
            <div className="text-xs">Total Inventories</div>
            <div className="text-lg">{`~ ${total.toLocaleString()}`}</div>
          </div>
        );
      },

      id: "actions",
      cell: ({ row }) => (
        <InventoryTableActions
          selectedAction={selectedAction}
          setSelectedAction={setSelectedAction}
          inventory={row.original}
        />
      ),
    },
    {
      header: "Product Details",
      accessorKey: "name",
      cell: ({ row }) => (
        <div className="space-y-2">
          <p className="font-medium">{row.original.name}</p>
          <p className="line-clamp-2 w-full min-w-52 text-sm font-light text-wrap">
            {row.original.description}
          </p>
        </div>
      ),
    },
    {
      header: "Item ID",
      accessorKey: "_id",
      cell: ({ row }) => (
        <div className="group relative flex items-center gap-2">
          <p className="inline-block max-w-16 truncate">{row.original._id}</p>
          <button
            onClick={() => {
              navigator.clipboard.writeText(row.original._id);
              toast.success("ID copied to clipboard!");
            }}
            className="opacity-0 transition-opacity group-hover:opacity-100"
            title="Copy ID to clipboard"
          >
            <FaCopy className="text-gray-500 hover:text-primary" />
          </button>
        </div>
      ),
    },
    {
      header: "Category",
      accessorKey: "category",
      cell: ({ row }) => (
        <p className="max-w-60 truncate">
          {row.original.category?.length > 0
            ? row.original.category.map((item) => item.name).join(", ")
            : "None"}
        </p>
      ),
    },
    {
      header: "Stock Quantity",
      accessorKey: "inventory",
      // cell: ({ row }) => <p>{row.original.inventory}</p>,
    },
    {
      header: "Unit Price",
      accessorKey: "price",
      cell: ({ row }) => <p>₦{row.original.cost_price.toLocaleString()}</p>,
    },
    {
      header: "Expected Revenue",
      accessorKey: "revenue",
      cell: ({ row }) => (
        <p className="font-normal">
          ₦{row.original.expected_revenue.toLocaleString()}
        </p>
      ),
    },
    {
      header: "Availability",
      accessorKey: "availability",
      cell: ({ row }) => (
        <>
          {row.original.inventory === 0 ? (
            <p className="font-normal text-red-500">Out of Stock</p>
          ) : row.original.inventory <= 10 ? (
            <p className="font-normal text-[#FF7043]">Low Stock</p>
          ) : (
            <p
              className={`font-normal ${
                row.original.availability ? "text-primary" : "text-red-500"
              }`}
            >
              {row.original.availability ? "In Stock" : "Unavailable"}
            </p>
          )}
        </>
      ),
    },
  ];

  const table = useDataTable({
    data: inventories.data?.inventory ?? [],
    columns,
  });

  return (
    <>
      <DataTable
        table={table}
        isLoading={inventories.isPending}
        error={inventories.error?.message}
      />

      {selectedAction.action === "transfer" && (
        <TransferInventoryForm
          open={selectedAction.action === "transfer"}
          onOpenChange={() => {
            setSelectedAction({ action: null, inventory: null });
          }}
          data={selectedAction.inventory}
        />
      )}

      {selectedAction.action === "restock" && (
        <RestockInventoryForm
          open={selectedAction.action === "restock"}
          onOpenChange={() => {
            setSelectedAction({ action: null, inventory: null });
          }}
          data={selectedAction.inventory}
        />
      )}

      {selectedAction.action === "edit" && (
        <InventoryForm
          open={selectedAction.action === "edit"}
          onOpenChange={() => {
            setSelectedAction({ action: null, inventory: null });
          }}
          data={selectedAction.inventory}
        />
      )}

      {selectedAction.action === "delete" && (
        <ConfirmationDialog
          open={selectedAction.action === "delete"}
          onOpenChange={() => {
            setSelectedAction({ action: null, inventory: null });
          }}
          onConfirm={async () => {
            await new Promise((res) => {
              deleteInventory.mutate(selectedAction.inventory._id, {
                onSuccess: res,
              });
            });
          }}
        />
      )}
    </>
  );
};
