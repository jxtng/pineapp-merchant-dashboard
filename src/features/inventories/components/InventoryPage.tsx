"use client";
import { useState } from "react";
import { InventoryTable } from "./InventoryTable";
import { InventorySummary } from "./InventorySummary";
import { Button } from "@/components/ui/button";
import {
  FaList,
  FaUpload,
  FaDownload,
  FaPlus,
  FaFilter,
} from "react-icons/fa6";
import { InventoryForm } from "./InventoryForm";
import { TransferLogsDialog } from "./TransferLogs";
import { InventoryCategoryForm } from "./InventoryCategoryForm";
import { InventoryCategoryFilters } from "./InventoryCategoryFilters";
import { InventoryFilters } from "../inventory.schema";
import { Input } from "@/components/ui/input";
import { FaSearch } from "react-icons/fa";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import z from "zod";
import useDebounce from "@/hooks/useDebounce";

function Inventory() {
  const [inventoryFilters, setInventoryFilters] = useState<InventoryFilters>({
    category: "",
    query: "",
    page: 1,
  });

  const debouncedQuery = useDebounce(inventoryFilters.query ?? "", 800);

  return (
    <div className="space-y-4">
      <InventorySummary />

      {/* Quick actions */}
      <div className="flex gap-2 *:h-16 *:grow">
        <TransferLogsDialog>
          <Button variant="primary-outline">
            <FaList /> Transfer Logs
          </Button>
        </TransferLogsDialog>
        <Button variant="primary-outline">
          <FaUpload />
          Export Products
        </Button>
        <Button variant="primary-outline">
          <FaDownload />
          Import Products
        </Button>
        <InventoryForm>
          <Button>
            <FaPlus /> Add Inventory Item
          </Button>
        </InventoryForm>
      </div>

      <div className="mt-8 flex w-full flex-wrap items-end gap-4 whitespace-nowrap">
        <p className="flex items-center gap-4 text-[18px] leading-[37px] font-medium whitespace-nowrap lg:text-2xl">
          Categories
        </p>

        <InventoryCategoryForm>
          <Button size="icon" className="rounded-full">
            <FaPlus />
          </Button>
        </InventoryCategoryForm>
      </div>

      {/* Categories filter */}
      <InventoryCategoryFilters
        value={inventoryFilters.category ?? ""}
        onValueChange={(value) => {
          setInventoryFilters((pif) => ({
            ...pif,
            category: value,
          }));
        }}
      />

      {/* Search and stock filters */}
      <div className="mt-12 flex gap-4">
        <Input
          placeholder="Search..."
          type="search"
          classNames={{ root: "grow w-full" }}
          icon={FaSearch}
          onChange={(e) => {
            setInventoryFilters((pif) => ({
              ...pif,
              query: e.target.value,
            }));
          }}
        />
        <Select
          value={String(inventoryFilters.availability ?? "") || undefined}
          onValueChange={(value) => {
            setInventoryFilters((pif) => ({
              ...pif,
              availability: z.stringbool().parse(value),
            }));
          }}
        >
          <SelectTrigger className="w-fit grow-0">
            {/* <FaFilter /> */}
            <SelectValue placeholder="Filter By Availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="true">Available</SelectItem>
            <SelectItem value="false">Not Available</SelectItem>
          </SelectContent>
        </Select>
        {/* <Select>
        <SelectTrigger>
          <FaFilter />
          <SelectValue placeholder="Filter By Product Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Product Type</SelectItem>
          <SelectItem value="available">For Sale</SelectItem>
          <SelectItem value="lowStock">For Storehouse</SelectItem>
        </SelectContent>
      </Select> */}
      </div>

      <InventoryTable
        inventoryFilters={{ ...inventoryFilters, query: debouncedQuery }}
        setInventoryFilters={setInventoryFilters}
      />
    </div>
  );
}

export default Inventory;
