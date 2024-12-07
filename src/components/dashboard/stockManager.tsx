"use client";
import Image from "next/image";
import { useState } from "react";
import { FaPen } from "react-icons/fa";
import { HiTrash } from "react-icons/hi2";
import { TbHomeCheck, TbHomeX } from "react-icons/tb";

import Table from "@/src/components/table/Table";

import Spinner from "../spinner";
import { StockMangerLayout } from "../layouts/stockManagerLayout";
import useInventoryQueries, {
  useGetInventories,
} from "@/src/hooks/dashboardQueries/inventoryQueries";
import { inventoryTableMock } from "@/src/mocks";
import ActionDropdown from "../dropdown/actionDropdown";
import { IoTrashOutline } from "react-icons/io5";

function StockManager() {
  // State hooks
  const [page, setPage] = useState(0);
  const [filterOption, setFilterOption] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [deletingInventory, setDeletingInventory] = useState(null);
  const [selected, setSelected] = useState<any | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);

  // Fetching inventory data
  // const allInventories = useGetInventories(page + 1);
  // const products = allInventories?.data?.inventory;
  const { deleteInventory } = useInventoryQueries();

  // Use mock data for testing
  const products = inventoryTableMock;

  // Filtering products based on filterOption and searchKeyword
  const filteredProducts = products?.filter((list: any) => {
    const matchesStatus =
      filterOption === "All" ||
      filterOption === "" ||
      list?.category?.some(
        (cat: any) => cat.name.toLowerCase() === filterOption.toLowerCase()
      );

    const matchesSearch =
      list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      list?.order?.some((order: any) =>
        order.item.toLowerCase().includes(searchKeyword.toLowerCase())
      );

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
            src={row?.image ?? "/images/shopping-bag.jpg"}
            width={28}
            height={28}
            alt=""
          />
        </div>
      ),
    },
    {
      Header: "Product Name",
      accessor: "product_Name",
      Cell: (row: any) => (
        <div className="space-y-2">
          <p>{row.name}</p>
          <p className="font-light min-w-52 text-wrap w-full">
            {row.description}
          </p>
        </div>
      ),
    },
    {
      Header: "Item ID",
      accessor: "id",
      Cell: (row: any) => (
        <p className="truncate max-w-16 inline-block">#{row._id}</p>
      ),
    },
    {
      Header: "Category",
      accessor: "category",
      Cell: (row: any) => (
        <p className="truncate max-w-[15rem]">
          {row?.category?.map((item: any) => item.name)?.join(", ")}
        </p>
      ),
    },
    {
      Header: "Stock Quantity",
      accessor: "stock",
      Cell: (row: any) => <p>{row.inventory}</p>,
    },
    {
      Header: "Reorder/Restock Level",
      accessor: "reorder",
      Cell: (row: any) => <p>#{row.reorder}</p>,
    },
    { Header: "Unit Price", accessor: "price" },
    {
      Header: "Expected Revenue",
      accessor: "revenue",
      Cell: (row: any) => (
        <p className="font-normal">#{row.expected_revenue}</p>
      ),
    },
    {
      Header: "Availability",
      accessor: "availability",
      Cell: (row: any) => (
        <>
          {row.availability ? (
            <p className=" text-[#008B4D] font-normal ">In Stock</p>
          ) : (
            <p className=" text-red-500 font-normal ">Out of Stock</p>
          )}{" "}
        </>
      ),
    },
    {
      Header: "",
      accessor: "action",
      Cell: (row: any) => (
        <ActionDropdown
          options={[
            {
              label: "Edit Product Item",
              icon: <FaPen />,
              onClick: () => {
                // Handle edit action
              },
            },
            {
              label: row.availability ? "Deactivate" : "Activate",
              icon: row.availability ? (
                <TbHomeX className="text-red-500" />
              ) : (
                <TbHomeCheck className="text-mid-green" />
              ),
              onClick: () => {
                // Handle activate/deactivate action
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
                setDeletingInventory(row._id);
                deleteInventory.mutate(row._id, {
                  onSettled: () => {
                    setDeletingInventory(null);
                  },
                });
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
      {/* Stock Manager Layout */}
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
          headerClasses={"bg-transparent text-black"}
          columns={header}
          data={filteredProducts}
          selectableRows
          handleRowSelect={handleRowSelect}
          page={page}
          setPage={setPage}
          totalPages={Math.ceil(products?.length / 10) ?? 0} // Use mock data for testing
          // totalPages={Math.ceil(allInventories?.data?.meta?.total / allInventories?.data?.meta?.limit) ?? 0} // Uncomment for actual data
        />
      </StockMangerLayout>
    </div>
  );
}

export default StockManager;
