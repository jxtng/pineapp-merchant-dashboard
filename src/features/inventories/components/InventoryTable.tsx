"use client";
import Table from "@/components/table/Table";
import toast from "react-hot-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import {
  FaCopy,
  FaEllipsisVertical,
  FaHouseCircleCheck,
  FaHouseCircleXmark,
  FaTrash,
} from "react-icons/fa6";
import Image from "next/image";
import { useInventories } from "@/hooks/dashboardQueries/inventoryQueries";
import { FaEdit } from "react-icons/fa";
import { Inventory, InventoryFilters } from "../schema";
import { DataTable, useDataTable } from "@/components/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";

type InventoryTableProps = {
  inventoryFilters: InventoryFilters;
  setInventoryFilters: React.Dispatch<React.SetStateAction<InventoryFilters>>;
};

export const InventoryTable = ({
  inventoryFilters,
  setInventoryFilters,
}: InventoryTableProps) => {
  console.log(inventoryFilters);
  const inventories = useInventories(inventoryFilters);
  const [inventoryEdit, setInventoryEdit] = useState<Inventory | null>(null);
  const [inventoryDelete, setInventoryDelete] = useState<Inventory | null>(
    null,
  );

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
        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger className="shrink-0">
              <FaEllipsisVertical />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setInventoryEdit(row.original)}>
                <FaEdit /> Edit product item
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => ""}>
                {row.original.availability ? (
                  <FaHouseCircleXmark className="text-red-500" />
                ) : (
                  <FaHouseCircleCheck className="text-primary" />
                )}
                {row.original.availability ? "Deactivate" : "Activate"}
              </DropdownMenuItem>
              <DropdownMenuItem
                data-variant="destructive"
                onClick={() => setInventoryDelete(row.original)}
              >
                <FaTrash className="text-red-500" />
                Delete product item
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="relative size-16 rounded-md border bg-white">
            <Image
              src={row.original.image || "/images/shopping-bag.png"}
              alt={row.original.name}
              className="size-12 rounded-md object-cover"
              fill
            />
          </div>
        </div>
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
      cell: ({ row }) => <p>₦{row.original.price.toLocaleString()}</p>,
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
    <DataTable
      table={table}
      isLoading={inventories.isPending}
      error={inventories.error?.message}
    />
  );

  // return (
  // <Table
  //   headerClasses={"bg-transparent text-neutral-800"}
  //   columns={columnDefs}
  //   data={filteredInventories}
  //   page={page}
  //   setPage={setPage}
  //   totalPages={
  //     Math.ceil(
  //       inventories?.data?.meta?.total / inventories?.data?.meta?.limit,
  //     ) ?? 0
  //   }
  // />
  // );
};
