"use client";

import foodIcon from "@/src/assets/dashboardIcons/food.svg";
import { MenuLayout } from "@/src/components/layouts/menuLayout";
import Table from "@/src/components/table/Table";
import useProductQuesries from "@/src/hooks/dashboardQueries/productQuesries";
import { categories } from "@/src/utils/mockdata";
import Image from "next/image";
import { useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
type Props = {};

function Menu({}: Props) {
  const [filterOption, setFilterOption] = useState("Normal Menu");
  const [searchKeyword, setSearchKeyword] = useState("");
  const { allProducts } = useProductQuesries();
  console.log(allProducts.data);
  const filteredOrderCards = allProducts?.data?.product?.filter((list: any) => {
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
  });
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
      Cell: () => <Image src={foodIcon} alt="" />,
    },
    { Header: "Product Name", accessor: "product_Name" },
    { Header: "Item Id", accessor: "id" },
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
