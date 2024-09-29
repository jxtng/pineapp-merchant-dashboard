"use client";
import Table from "@/src/components/table/Table";

import useInventoryQueries, {
  useGetInventories,
} from "@/src/hooks/dashboardQueries/inventoryQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useSetAtom } from "jotai";
import Image from "next/image";
import { useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
import { StockMangerLayout } from "../layouts/stockManagerLayout";
import DeleteModal from "../modals/DeleteModal";
type Props = {};

function Inventory({}: Props) {
  const [page, setPage] = useState(0);
  const allInventories = useGetInventories(page + 1);
  const { deleteInventory } = useInventoryQueries();
  const products = allInventories?.data?.inventory;
  const [isOpen, setIsopen] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const [filterOption, setFilterOption] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");

  // console.log(filterOption);
  const filteredProducts = products?.filter((list: any) => {
    const matchesStatus =
      filterOption === "All" ||
      filterOption === "" ||
      list.availability === filterOption;
    Boolean(
      list.category.find((item: any) => item.name.includes(filterOption))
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
      accessor: "image",
      Cell: (row: any) => {
        return (
          <Image
            src={row.image}
            alt="Profile"
            width={27}
            height={27}
            className="object-cover "
          />
        );
      },
    },
    {
      Header: "Product Name",
      accessor: "name",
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
      accessor: "",
      Cell: (row: any) => <p className=" font-[400] ">{row.stock} In Stock</p>,
    },
    {
      Header: "Category",
      accessor: "category",
      Cell: (row: any) => (
        <p className=" font-[400] ">
          {row?.category?.map((item: any) => item.name)?.join(", ")}
        </p>
      ),
    },
    { Header: "Unit Price", accessor: "price" },
    {
      Header: "Expected Revenue",
      accessor: "expected_revenue",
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
          <button
            onClick={() => {
              setSelected(row);
              setOpensideBar(true);
              // console.log("Selected row:", row);
            }}
          >
            <FaPen />
          </button>
          <button
            onClick={() => {
              setSelected(row);
              setIsopen(true);
            }}
          >
            <FaTrash color="#E70000" />
          </button>
        </div>
      ),
    },
  ];
  const handleRowSelect = (selectedRows: any[]) => {
    // console.log("Selected rows:", selectedRows);
  };
  const handleClose = () => {
    setSelected(null);
    setIsopen(false);
  };
  // console.log(allProducts?.data.products);
  if (deleteInventory?.isSuccess) {
    deleteInventory.reset();
    setTimeout(() => {
      handleClose();
    }, 500);
  }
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
          />
        </div>
      </StockMangerLayout>
      <DeleteModal
        isOpen={isOpen}
        setIsOpen={setIsopen}
        selected={selected}
        handleClose={handleClose}
        handleDelete={() => deleteInventory.mutate(selected?._id)}
        isLoading={deleteInventory?.isPending}
      />
    </div>
  );
}

export default Inventory;
