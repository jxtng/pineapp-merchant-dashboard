"use client";

import downloadICon from "@/src/assets/dashboardIcons/download-circle.svg";
import foodIcon from "@/src/assets/dashboardIcons/food.svg";
import { useGetInvoices } from "@/src/hooks/dashboardQueries/invoiceQueries";
import { useGetMerchantTaxSummary } from "@/src/hooks/dashboardQueries/useMerchantTax";
import useDebounce from "@/src/hooks/useDebounce";
import { merchantCategories } from "@/src/utils/mockdata";
import Image from "next/image";
import Link from "next/link";
import { ChangeEvent, useState } from "react";
import { PrimaryInput } from "../inputs/input";
import Select from "../select/select";
import { ChairmanStatCard, TaxAction } from "../statCards/card";
import Pagination from "../table/Pagination";
import Table from "../table/Table";
type Props = {};

function Purchase({}: Props) {
  const { purchaseCardData, taxSummary } = useGetMerchantTaxSummary();

  return (
    <article className="flex-col flex gap-3 w-full">
      <TaxAction />
      <section className="sm:grid-cols-2 w-full   lg:grid-cols-2 gap-8 flex-wrap grid">
        {/* stat card view */}
        {purchaseCardData.map((values, i) => {
          // console.log(values);
          return (
            <ChairmanStatCard
              barColor="green"
              key={i}
              color="bg-[#1C6B33]/[5%]"
              amount={values.amount}
              currency=""
              date={values.date}
              icon={downloadICon}
              styles="w-full h-[180px]"
              uData={values.uData}
              tag={values.tag}
              xLabels={values.xLabels}
              tagColor="text-[#008B4D]"
              amountColor="text-[#000000]"
              dateColor="text-[#fff]"
            />
          );
        })}

        {/* stat card view */}
      </section>
      <section className="flex-col flex gap-12">
        <div className="flex  w-full  justify-between items-start">
          <p className=" underline text-[25px] leading-[37.5px] font-medium text-[#008B4D]">
            Purchase Tax History
          </p>
          <Link
            href="/merchant/purchase/history"
            className=" underline text-[25px] leading-[37.5px] font-medium text-[#008B4D]"
          >
            View All
          </Link>
        </div>{" "}
        <div className="flex  w-full  justify-between items-start">
          <p className=" underline text-[25px] leading-[37.5px] font-medium text-[#008B4D]">
            Staff Salary
          </p>
          <Link
            href="/merchant/purchase/staff"
            className=" underline text-[25px] leading-[37.5px] font-medium text-[#008B4D]"
          >
            View All
          </Link>
        </div>
      </section>
    </article>
  );
}

export default Purchase;

export const PurchaseDetails = () => {
  const [value, setValue] = useState({
    startDate: new Date(),
    endDate: new Date().setMonth(11),
  });
  const [page, setPage] = useState(0);
  const { purchaseCardData, taxSummary } = useGetMerchantTaxSummary();

  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const { data, isLoading } = useGetInvoices(page + 1, debouncedInputValue);

  const theader = [
    {
      Header: "Customer",
      accessor: "customer",
      Cell: () => <Image src={foodIcon} alt="" />,
    },
    {
      Header: "Product Details",
      accessor: "product_Name",
      Cell: (row: any) => (
        <>
          <p className=" font-[700] ">{row.product_Name}</p>
          <p className=" font-[300] ">{row.desc}</p>
        </>
      ),
    },
    {
      Header: "Invoice Id",
      accessor: "id",
      Cell: (row: any) => <p className=" font-[400] ">#{row.id}</p>,
    },
    {
      Header: "Total Sum",
      accessor: "stock",
      Cell: (row: any) => <p className=" font-[400] ">{row.stock} In Stock</p>,
    },
    { Header: "Purchase tax(%)", accessor: "category" },

    {
      Header: " Mode Of payment",
      accessor: "Qrcode",
      Cell: (row: any) => <p className=" font-[400]">{"Qrcode"}</p>,
    },
  ];

  const handleRowSelect = (selectedRows: any[]) => {
    // console.log("Selected rows:", selectedRows);
  };
  const options = [
    { label: "January", value: "January" },
    { label: "Feburary", value: "Feburary" },
    { label: "March", value: "March" },
    { label: "April", value: "April" },
    { label: "May", value: "May" },
    { label: "June", value: "June" },
    { label: "July", value: "July" },
    { label: "August", value: "August" },
    { label: "September", value: "September" },
    { label: "October", value: "October" },
    { label: "November", value: "November" },
    { label: "December", value: "December" },
  ];
  return (
    <div className="mt-[3rem]">
      <div className="flex md:flex-row flex-col items-center justify-between">
        <div>
          <Select
            name="date"
            placeholder="Today"
            options={options}
            icon={true}
          />
        </div>
        <div>
          <Pagination
            page={page}
            setPage={setPage}
            totalPages={Math.ceil(data?.meta?.total / 20)}
          />
        </div>
      </div>
      <div className="my-5 ">
        <p className="text-[25px] text-[#333333] leading-[37.7px] font-medium font-manrope">
          Purchase Tax
        </p>
      </div>
      <section className="flex max-md:flex-col items-center gap-4">
        <div className="flex-1 w-full">
          <PrimaryInput
            variant="plain"
            type="search"
            placeholder="Search"
            name="search"
            value={inputValue}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setInputValue(e.target.value)
            }
            disabled={data?.meta?.total === 0}
          />
        </div>
        <div className="flex max-md:w-full gap-4">
          <Select
            name="purchase filter"
            placeholder="Fiter By"
            options={merchantCategories}
            icon={true}
          />
        </div>
      </section>
      <Table
        headerClasses={"bg-transparent text-black"}
        columns={theader}
        data={data?.orders}
        selectableRows
        handleRowSelect={handleRowSelect}
        loading={isLoading}
      />
    </div>
  );
};
