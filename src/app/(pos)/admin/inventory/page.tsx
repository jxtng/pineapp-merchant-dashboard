"use client";
import foodIcon from "@/src/assets/dashboardIcons/food.svg";
import { InventoryLayout } from "@/src/components/layouts/inventoryLayout";
import Table from "@/src/components/table/Table";
import { categories, orderCard } from "@/src/utils/mockdata";
import Image from "next/image";
import { useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa";
type Props = {};

function Inventory({}: Props) {
  const [filterOption, setFilterOption] = useState("All");
  const [searchKeyword, setSearchKeyword] = useState("");
  const filteredInventory = orderCard?.filter((list) => {
    const matchesStatus =
      filterOption === "All" ||
      filterOption === "" ||
      list.status === filterOption;

    const matchesSearch =
      list?.name?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
      list?.order?.some((item) =>
        item.item.toLowerCase().includes(searchKeyword.toLowerCase())
      );

    return matchesStatus && matchesSearch;
  });
  const inventoryTabs = ["All", "Food & Breverages", "Linens"];
  const theader = [
    {
      Header: "Product",
      accessor: "",
      Cell: () => <Image src={foodIcon} alt="" />,
    },
    {
      Header: "Product Name",
      accessor: "",
      Cell: (row: any) => (
        <>
          <p className=" font-[700] ">{row.product_Name}</p>
          <p className=" font-[300] ">{row.desc}</p>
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
            data={categories}
            selectableRows
            handleRowSelect={handleRowSelect}
          />

          {/* <Table
            headerClasses={"bg-transparent text-black"}
            headColumns={
              <>
                <th>
                  <input type="checkbox" />
                </th>
                {theader.map((item) => (
                  <Thead key={item} text={item} />
                ))}
              </>
            }
            rows={categories.map((items, i) => (
              <tr
                key={i}
                className={
                  i % 2 === 0
                    ? "bg-[#008B4D]/[4%]"
                    : "border-[1px] mt-[40px] border-[#F77937]/[50%] bg-[#F77937]/[4%]"
                }
              >
                <TCell>
                  <input type="checkbox" />
                </TCell>
                <TCell>
                  <Image src={foodIcon} alt="" />
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[700] leading-[24px]">
                    {items.name}
                  </p>
                  <p className="text-[14px] font-[300] leading-[24px]">
                    {items.desc}
                  </p>
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[400] leading-[24px]">
                    #{items.id}
                  </p>
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[400] leading-[24px]">
                    {items.stock} In Stock
                  </p>
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[400] leading-[24px]">
                    {items.category}
                  </p>
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[400] leading-[24px]">
                    #{items.price}
                  </p>
                </TCell>
                <TCell>
                  <p className="text-[14px] font-[400] leading-[24px]">
                    #{items.revenue}
                  </p>
                </TCell>
                <TCell>
                  {items.availability ? (
                    <p className="text-[14px] text-[#008B4D] font-[400] leading-[24px]">
                      In Stock
                    </p>
                  ) : (
                    <p className="text-[14px] text-red-500 font-[400] leading-[24px]">
                      Out of Stock
                    </p>
                  )}
                </TCell>
                <TCell>
                  <button>
                    <FaPen />
                  </button>
                </TCell>
                <TCell>
                  <button>
                    <FaTrash color="#E70000" />
                  </button>
                </TCell>
              </tr>
            ))}
          /> */}
        </div>
      </InventoryLayout>
    </div>
  );
}

export default Inventory;
