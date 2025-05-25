"use client";
import Image from "next/image";
import { useState } from "react";
import { FaPen } from "react-icons/fa";
import { HiTrash } from "react-icons/hi2";
import { TbHomeCheck, TbHomeX } from "react-icons/tb";
import { useSetAtom } from "jotai";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { FiCopy } from "react-icons/fi";

import Table from "@/src/components/table/Table";

import Spinner from "../spinner";
import { StockMangerLayout } from "../layouts/stockManagerLayout";
import useInventoryQueries, {
  useGetInventories,
} from "@/src/hooks/dashboardQueries/inventoryQueries";
import ActionDropdown from "../dropdown/actionDropdown";
import toast from "react-hot-toast";

function StockManager() {
  const setOpenSideBar = useSetAtom(sidebarOptionAtom);
  // State hooks
  const [page, setPage] = useState(0);
  const [filterOption, setFilterOption] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [deletingInventory, setDeletingInventory] = useState(null);
  const [selected, setSelected] = useState<any | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [isOpen, setIsopen] = useState(false);

  // Fetching inventory data
  const allInventories = useGetInventories(page + 1);
  const products = allInventories?.data?.inventory;
  const { deleteInventory, updateInventory, setInventory_id } =
    useInventoryQueries();

  // Filtering products based on filterOption and searchKeyword
  const filteredProducts = products?.filter((list: any) => {
    const matchesStatus =
      filterOption === "All" ||
      filterOption === "" ||
      (filterOption === "available" &&
        list.inventory > 10 &&
        list.availability) ||
      (filterOption === "lowStock" &&
        list.inventory <= 10 &&
        list.inventory > 0) ||
      (filterOption === "outOfStock" && list.inventory === 0) ||
      list.category.some((cat: any) => cat.name === filterOption);

    const matchesSearch =
      searchKeyword === "" ||
      list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      list?.description?.toLowerCase().includes(searchKeyword.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  // Table headers configuration
  const header = [
    {
      Header: "Product",
      accessor: "product",
      Cell: (row: any) => (
        <div className="p-4 rounded-md bg-white">
          <Image
            src={
              row?.image && row.image !== ""
                ? row.image
                : "/images/shopping-bag.png"
            }
            width={28}
            height={28}
            alt=""
            className="rounded-md object-cover"
          />
        </div>
      ),
    },
    {
      Header: "Product Details",
      accessor: "product_Name",
      Cell: (row: any) => (
        <div className="space-y-2">
          <p className="font-medium">{row.name}</p>
          <p className="font-light min-w-52 text-wrap w-full line-clamp-2 text-sm">
            {row.description}
          </p>
        </div>
      ),
    },
    {
      Header: "Item ID",
      accessor: "id",
      Cell: (row: any) => (
        <div className="group relative flex items-center gap-2">
          <p className="truncate max-w-16 inline-block">{row._id}</p>
          <button
            onClick={() => {
              navigator.clipboard.writeText(row._id);
              toast.success("ID copied to clipboard!");
            }}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
            title="Copy ID to clipboard"
          >
            <FiCopy className="text-gray-500 hover:text-primary" />
          </button>
        </div>
      ),
    },
    {
      Header: "Category",
      accessor: "category",
      Cell: (row: any) => (
        <p className="truncate max-w-[15rem]">
          {row?.category?.length > 0
            ? row.category.map((item: any) => item.name).join(", ")
            : "None"}
        </p>
      ),
    },
    {
      Header: "Stock Quantity",
      accessor: "stock",
      Cell: (row: any) => <p>{row.inventory}</p>,
    },
    {
      Header: "Unit Price",
      accessor: "price",
      Cell: (row: any) => <p>₦{row.price.toLocaleString()}</p>,
    },
    {
      Header: "Expected Revenue",
      accessor: "revenue",
      Cell: (row: any) => (
        <p className="font-normal">₦{row.expected_revenue.toLocaleString()}</p>
      ),
    },
    {
      Header: "Availability",
      accessor: "availability",
      Cell: (row: any) => (
        <>
          {row.inventory === 0 ? (
            <p className="text-red-500 font-normal">Out of Stock</p>
          ) : row.inventory <= 10 ? (
            <p className="text-[#FF7043] font-normal">Low Stock</p>
          ) : (
            <p
              className={`font-normal ${
                row.availability ? "text-primary" : "text-red-500"
              }`}
            >
              {row.availability ? "In Stock" : "Unavailable"}
            </p>
          )}
        </>
      ),
    },
    {
      Header: "Actions",
      accessor: "action",
      Cell: (row: any) => (
        <ActionDropdown
          options={[
            {
              label: "Edit Product Item",
              icon: <FaPen />,
              onClick: () => {
                setSelected(row);
                setOpenSideBar(true);
              },
            },
            {
              label: row.availability ? "Deactivate" : "Activate",
              icon: row.availability ? (
                <TbHomeX className="text-red-500" />
              ) : (
                <TbHomeCheck className="text-primary" />
              ),
              onClick: () => {
                setInventory_id(row._id);
                const updatedInventory = {
                  ...row,
                  id: row._id,
                  category: row.category.map((cat: any) => cat._id),
                  availability: !row.availability,
                };

                updateInventory.mutate(updatedInventory, {
                  onSuccess: () => {
                    toast.success(
                      `Product ${
                        row.availability ? "deactivated" : "activated"
                      } successfully`
                    );
                  },
                  onError: (error) => {
                    toast.error("Failed to update product status");
                  },
                });
              },
            },
            {
              label: "Delete Product Item",
              icon:
                deletingInventory === row._id && deleteInventory.isPending ? (
                  <Spinner size="size-6" color="text-red-500" />
                ) : (
                  <HiTrash className="text-red-500" />
                ),
              onClick: () => {
                if (
                  window.confirm(
                    "Are you sure you want to delete this product?"
                  )
                ) {
                  setDeletingInventory(row._id);
                  deleteInventory.mutate(row._id, {
                    onSuccess: () => {
                      toast.success("Product deleted successfully");
                    },
                    onError: () => {
                      toast.error("Failed to delete product");
                    },
                    onSettled: () => {
                      setDeletingInventory(null);
                    },
                  });
                }
              },
            },
          ]}
        />
      ),
    },
  ];

  // Handle row selection in the table
  const handleRowSelect = (selectedRows: any[]) => {
    console.log("Selected rows:", selectedRows);
  };

  return (
    <div>
      <StockMangerLayout
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        filterOption={filterOption}
        total={products?.length}
        selected={selected}
        setSelected={setSelected}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      >
        {/* Inventory Table */}
        <Table
          headerClasses={"bg-transparent text-neutral-800"}
          columns={header}
          data={filteredProducts}
          selectableRows
          handleRowSelect={handleRowSelect}
          page={page}
          setPage={setPage}
          totalPages={
            Math.ceil(
              allInventories?.data?.meta?.total /
                allInventories?.data?.meta?.limit
            ) ?? 0
          }
        />
      </StockMangerLayout>
    </div>
  );
}

export default StockManager;
