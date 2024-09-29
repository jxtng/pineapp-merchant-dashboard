"use client";
import foodIcon from "@/src/assets/dashboardIcons/food.svg";
import Table from "@/src/components/table/Table";
import useInventoryQueries, {
  useGetInventories,
} from "@/src/hooks/dashboardQueries/inventoryQueries";
import Image from "next/image";
import { useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
import { StockMangerLayout } from "../layouts/stockManagerLayout";
import Spinner from "../spinner";
type Props = {};

function StockManager({}: Props) {
  const [page, setPage] = useState(0);
  const allInventories = useGetInventories(page + 1);
  const products = allInventories?.data?.inventory;
  // console.log(allProducts?.data?.products);
  const [filterOption, setFilterOption] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");
  const [deletingInventory, setDeletingInventory] = useState(null);
  const { deleteInventory } = useInventoryQueries();
  const [selected, setSelected] = useState<any | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const filteredProducts = products?.filter((list: any) => {
    // console.log(list);
    const matchesStatus =
      filterOption === "All" ||
      filterOption === "" ||
      list?.category?.some(
        (cat: any) => cat.name.toLowerCase() === filterOption.toLowerCase()
      );

    const matchesSearch =
      list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      list?.order?.some((item: any) =>
        item.item.toLowerCase().includes(searchKeyword.toLowerCase())
      );

    return matchesStatus && matchesSearch;
  });

  const theader = [
    {
      Header: "Product",
      accessor: "product",
      Cell: (row: any) => (
        <Image src={row?.image ?? foodIcon} width={40} height={40} alt="" />
      ),
    },
    {
      Header: "Product Name",
      accessor: "product_Name",
      Cell: (row: any) => (
        <>
          <p className=" font-[700] ">{row.name}</p>
          <p className=" font-[300] ">{row.description}</p>
        </>
      ),
    },
    {
      Header: "Item Id",
      accessor: "id",
      Cell: (row: any) => (
        <p className="truncate max-w-16 inline-block font-[400]">#{row._id}</p>
      ),
    },
    {
      Header: "Stock",
      accessor: "stock",
      Cell: (row: any) => (
        <p className=" font-[400] ">{row.inventory} In Stock</p>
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
    { Header: "Unit Price", accessor: "price" },
    {
      Header: "Expected Revenue",
      accessor: "revenue",
      Cell: (row: any) => (
        <p className=" font-[400]">#{row.expected_revenue}</p>
      ),
    },
    {
      Header: "Availability",
      accessor: "availability",
      Cell: (row: any) => (
        <>
          {row.availability ? (
            <p className=" text-[#008B4D] font-[400] ">In Stock</p>
          ) : (
            <p className=" text-red-500 font-[400] ">Out of Stock</p>
          )}{" "}
        </>
      ),
    },
    {
      Header: "",
      accessor: "action",
      Cell: (row: any) => (
        <div className="flex gap-4">
          <button>
            <FaPen />
          </button>
          <button
            onClick={() => {
              setDeletingInventory(row._id);
              deleteInventory.mutate(row._id, {
                onSettled: () => {
                  setDeletingInventory(null);
                },
              });
            }}
          >
            {deletingInventory === row._id && deleteInventory.isPending ? (
              <Spinner size="w-6 h-6" color="text-[#E70000]" />
            ) : (
              <FaTrash color="#E70000" />
            )}
          </button>
        </div>
      ),
    },
  ];
  const handleRowSelect = (selectedRows: any[]) => {
    // console.log('Selected rows:', selectedRows);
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
        <div>
          <Table
            headerClasses={"bg-transparent text-black"}
            columns={theader}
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
        </div>
      </StockMangerLayout>
    </div>
  );
}

export default StockManager;
