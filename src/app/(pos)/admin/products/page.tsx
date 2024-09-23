"use client";

import { MenuLayout } from "@/src/components/layouts/menuLayout";
import Spinner from "@/src/components/spinner";
import Table from "@/src/components/table/Table";
import useProductQuesries from "@/src/hooks/dashboardQueries/productQueries";
import Image from "next/image";

import { useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa";

function Menu() {
  const [filterOption, setFilterOption] = useState("Normal Menu");
  const [searchKeyword, setSearchKeyword] = useState("");
  const { allProducts, deleteProduct } = useProductQuesries();
  const [deletingProductId, setDeletingProductId] = useState(null);
  const filteredOrderCards = allProducts?.data?.products?.filter(
    (list: any) => {
      const matchesStatus =
        filterOption === "Normal Menu" ||
        filterOption === "" ||
        list.status === filterOption;

      const matchesSearch =
        list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        list?.order?.some((item: any) =>
          item.item.toLowerCase().includes(searchKeyword.toLowerCase())
        );

      return matchesStatus && matchesSearch;
    }
  );

  const menuTabs = [
    "Normal Menu",
    "Special Deal",
    "New Year Special",
    "Dersert and Drinks",
  ];

  const theader = [
    {
      Header: "Product",
      accessor: "product",
      Cell: (row: any) => (
        <Image
          src={row.image}
          alt="Profile"
          width={27}
          height={27}
          className=""
        />
      ),
    },
    { Header: "Product Name", accessor: "name" },
    { Header: "Item Id", accessor: "_id" },
    { Header: "Stock", accessor: "stock" },
    { Header: "Category", accessor: "category" },
    { Header: "Price", accessor: "price" },
    {
      Header: "Availability",
      accessor: "availability",
      Cell: (row: any) => (
        <>
          {row.availability ? (
            <p className=" text-[#008B4D]">In Stock</p>
          ) : (
            <p className=" text-red-500">Out of Stock</p>
          )}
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
          <button
            onClick={() => {
              setDeletingProductId(row._id);
              deleteProduct.mutate(row._id, {
                onSettled: () => {
                  setDeletingProductId(null);
                },
              });
            }}
          >
            {deletingProductId === row._id && deleteProduct.isPending ? (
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
    // console.log("Selected rows:", selectedRows);
  };

  // console.log(allProducts?.data.products);
  return (
    <div>
      <MenuLayout
        newMenu={true}
        headerLink={menuTabs}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        filterOption={filterOption}
      >
        <div>
          <Table
            headerClasses={"bg-transparent text-black"}
            columns={theader}
            data={filteredOrderCards}
            selectableRows
            handleRowSelect={handleRowSelect}
          />
        </div>
      </MenuLayout>
    </div>
  );
}

export default Menu;
