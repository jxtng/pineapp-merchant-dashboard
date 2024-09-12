"use client";
import { InventoryLayout } from "@/src/components/layouts/inventoryLayout";
import Table from "@/src/components/table/Table";
import useProductQuesries from "@/src/hooks/dashboardQueries/productQueries";

import Image from "next/image";
import { useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
type Props = {};

function Inventory({}: Props) {
  const { allProducts } = useProductQuesries();
  const products = allProducts?.data?.products;
  // console.log(allProducts?.data?.products);
  const [filterOption, setFilterOption] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");
  const filteredProducts = products?.filter((list: any) => {
    const matchesStatus =
      filterOption === "All" ||
      filterOption === "" ||
      list.status === filterOption;

    const matchesSearch =
      list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      list?.order?.some((item: any) =>
        item.item.toLowerCase().includes(searchKeyword.toLowerCase())
      );

    return matchesStatus && matchesSearch;
  });

  console.log(filteredProducts);
  const inventoryTabs = ["All", "Food & Breverages", "Linens"];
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
            className="object-cover h-full w-auto mx-auto"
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
      Cell: (row: any) => <p className=" font-[400] ">#{row.id}</p>,
    },
    {
      Header: "Stock",
      accessor: "",
      Cell: (row: any) => <p className=" font-[400] ">{row.stock} In Stock</p>,
    },
    { Header: "Category", accessor: "category" },
    { Header: "Unit Price", accessor: "price" },
    {
      Header: "Expected Revenue",
      accessor: "",
      Cell: (row: any) => <p className=" font-[400]">#{row.revenue}</p>,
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
      accessor: "",
      Cell: (row: any) => (
        <div className="flex gap-4">
          <button>
            <FaPen />
          </button>
          <button>
            <FaTrash color="#E70000" />
          </button>
        </div>
      ),
    },
  ];
  const handleRowSelect = (selectedRows: any[]) => {
    console.log("Selected rows:", selectedRows);
  };
  return (
    <div>
      <InventoryLayout
        headerLink={inventoryTabs}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        filterOption={filterOption}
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
      </InventoryLayout>
    </div>
  );
}

export default Inventory;
