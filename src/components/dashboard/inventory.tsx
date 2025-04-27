"use client";

import Table from "@/src/components/table/Table";
import useInventoryQueries, {
  useGetInventories,
} from "@/src/hooks/dashboardQueries/inventoryQueries";

import Image from "next/image";
import { useState } from "react";
import { useSetAtom } from "jotai";
import { FaPen } from "react-icons/fa";
import { HiTrash } from "react-icons/hi2";
import { TbHomeCheck, TbHomeX } from "react-icons/tb";
import ActionDropdown from "../dropdown/actionDropdown";
import { sidebarOptionAtom } from "@/src/store/uiAtoms";

import DeleteModal from "../modals/DeleteModal";
import { StockMangerLayout } from "../layouts/stockManagerLayout";

function Inventory() {
  const { deleteInventory, updateInventory, setInventory_id } =
    useInventoryQueries();
  const setOpenSideBar = useSetAtom(sidebarOptionAtom);

  const [page, setPage] = useState(0);
  const allInventories = useGetInventories(page + 1);
  const [isOpen, setIsopen] = useState(false);
  const [selected, setSelected] = useState<any | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<any | null>(null);
  const [filterOption, setFilterOption] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");

  const products = allInventories?.data?.inventory;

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

  const header = [
    {
      Header: "Product",
      accessor: "image",
      Cell: (row: any) => {
        return (
          <Image
            src={
              row?.image && row.image !== ""
                ? row.image
                : "/images/shopping-bag.png"
            }
            alt="Profile"
            width={27}
            height={27}
            className="object-cover rounded-md"
          />
        );
      },
    },
    {
      Header: "Product Details",
      accessor: "name",
      Cell: (row: any) => (
        <>
          <p className=" font-[600] ">{row.name}</p>
          <p className=" font-[300] ">{row.description}</p>
        </>
      ),
    },
    {
      Header: "Item Id",
      accessor: "id",
      Cell: (row: any) => <p>{row._id}</p>,
    },
    {
      Header: "Stock",
      accessor: "",
      Cell: (row: any) => <p className=" font-[400] ">{row.inventory}</p>,
    },
    {
      Header: "Category",
      accessor: "category",
      Cell: (row: any) => (
        <p className=" font-[400] ">
          {row?.category?.map((item: any) => item.name)?.join(", ") || "None"}
        </p>
      ),
    },
    { Header: "Unit Price", accessor: "price" },
    {
      Header: "Expected Revenue",
      accessor: "expected_revenue",
      Cell: (row: any) => (
        <p className=" font-[400]">₦{row.expected_revenue.toLocaleString()}</p>
      ),
    },
    {
      Header: "Availability",
      accessor: "availability",
      Cell: (row: any) => (
        <>
          {row.inventory === 0 ? (
            <p className="text-red-500 font-[400]">Out of Stock</p>
          ) : row.inventory <= 10 ? (
            <p className="text-[#FF7043] font-[400]">Low Stock</p>
          ) : (
            <p
              className={`font-[400] ${
                row.availability ? "text-[#008B4D]" : "text-red-500"
              }`}
            >
              {row.availability ? "In Stock" : "Unavailable"}
            </p>
          )}{" "}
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
                <TbHomeCheck className="text-[#008B4D]" />
              ),
              onClick: () => {
                setInventory_id(row._id);
                const updatedInventory = {
                  ...row,
                  id: row._id,
                  category: row.category.map((cat: any) => cat._id),
                  availability: !row.availability,
                };
                updateInventory.mutate(updatedInventory);
              },
            },
            {
              label: "Delete Product Item",
              icon: <HiTrash className="text-red-500" />,
              onClick: () => {
                setSelected(row);
                setIsopen(true);
              },
            },
          ]}
        />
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
            columns={header}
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
