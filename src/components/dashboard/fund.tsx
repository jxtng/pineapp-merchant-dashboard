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
import PurchaseHistory from "@/src/app/(pos)/merchant/purchase/history/page";

function FundWallet() {
  const { purchaseCardData, taxSummary } = useGetMerchantTaxSummary();

  return (
    <article className="flex-col flex gap-10 w-full">
      <TaxAction type="fundWallet" />

      <div className="w-full md:max-w-64">
        <Select
          variant="plain"
          placeholder="Today"
          options={[
            { label: "Today", value: "available" },
            { label: "Yesterday", value: "lowStock" },
            { label: "Last week", value: "outOfStock" },
            { label: "Last month", value: "category" },
          ]}
          name="filter"
          buttonClasses="!py-3.5"
        />
      </div>

      <section className="flex-col flex gap-12">
        <div className="flex font-medium text-lg w-full  justify-between items-start">
          <p className="">Wallet Transaction History</p>
          <Link
            href="/merchant/purchase/history"
            className="underline text-[#008B4D] hover:no-underline"
          >
            View All
          </Link>
        </div>
      </section>

      <PurchaseHistory/>
    </article>
  );
}

export default FundWallet;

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
