"use client";

import { MenuLayout } from "@/src/components/layouts/menuLayout";
import DeleteModal from "@/src/components/modals/DeleteModal";
import Table from "@/src/components/table/Table";
import useProductQuesries from "@/src/hooks/dashboardQueries/productQueries";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";
import { useSetAtom } from "jotai";
import Image from "next/image";

import { useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa";

function Menu() {
  const [filterOption, setFilterOption] = useState("all");
  const [searchKeyword, setSearchKeyword] = useState("");
  const { allProducts, deleteProduct } = useProductQuesries();
  const [isOpen, setIsopen] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const setOpensideBar = useSetAtom(sidebarOptionAtom);
  const filteredOrderCards = allProducts?.data?.products?.filter(
    (list: any) => {
      const matchesStatus =
        filterOption === "all" ||
        filterOption === "" ||
        Boolean(
          list.category.find((item: any) => item.name.includes(filterOption))
        );

      const matchesSearch =
        list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        // list?.category?.filter(
        //   (item: any) => item.name.includes(searchKeyword.toLowerCase()) && item
        // ) ||
        list?.order?.some((item: any) =>
          item.item.toLowerCase().includes(searchKeyword.toLowerCase())
        );

      return matchesStatus && matchesSearch;
    }
  );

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
    {
      Header: "Item Id",
      accessor: "_id",
      Cell: (row: any) => (
        <span className="truncate max-w-16 inline-block">{row?._id}</span>
      ),
    },
    { Header: "Stock", accessor: "inventory" },
    {
      Header: "Category",
      accessor: "category",
      Cell: (row: any) => (
        <span>{row?.category?.map((item: any) => item.name)?.join(", ")}</span>
      ),
    },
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
          <button
            type="button"
            title="Edit Product"
            onClick={() => {
              setSelected(row);
              setOpensideBar(true);
              // console.log("Selected row:", row);
            }}
          >
            <FaPen />
          </button>
          <button
            type="button"
            title="Delete Product"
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
  if (deleteProduct?.isSuccess) {
    deleteProduct.reset();
    setTimeout(() => {
      handleClose();
    }, 500);
  }
  return (
    <div>
      <MenuLayout
        newMenu={true}
        setFilterOption={setFilterOption}
        setSearchKeyword={setSearchKeyword}
        filterOption={filterOption}
        selected={selected}
        setSelected={setSelected}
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
      <DeleteModal
        isOpen={isOpen}
        setIsOpen={setIsopen}
        selected={selected}
        handleClose={handleClose}
        handleDelete={() => deleteProduct.mutate(selected?._id)}
        isLoading={deleteProduct?.isPending}
      />
    </div>
  );
}

export default Menu;
