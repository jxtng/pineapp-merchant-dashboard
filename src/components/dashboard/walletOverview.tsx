"use client";

import { PiHandCoinsFill } from "react-icons/pi";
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
import { TaxAction } from "../statCards/card";
import Pagination from "../table/Pagination";
import Table from "../table/Table";
import { DashboardCard } from "../statCards/dashboardCard";

function WalletOverview() {
  const { purchaseCardData, taxSummary } = useGetMerchantTaxSummary();

  return (
    <article className="flex-col flex gap-6 w-full">
      {/* <div className="w-full md:max-w-64">
        <Select
          variant="plain"
          placeholder="Today"
          options={[
            { label: "Today", value: "today" },
            { label: "Yesterday", value: "yesterday" },
            { label: "Last week", value: "last week" },
            { label: "Last month", value: "last month" },
          ]}
          name="filter"
          buttonClasses="!py-3.5"
        />
      </div> */}

      <TaxAction />

      <section className="flex gap-8 flex-wrap">
        {/* stat card view */}
        {purchaseCardData.map((values, i) => {
          return (
            <DashboardCard
              title={values.tag}
              value={values.amount}
              key={i}
              cta={
                values.status === "pending" && (
                  <button
                    type="button"
                    className="flex items-center gap-1 bg-light-green/10 rounded-md py-1.5 px-5 md:px-10 text-xs whitespace-nowrap"
                  >
                    <PiHandCoinsFill className="text-mid-green" />
                    Pay Now
                  </button>
                )
              }
              graphColor="green"
              status={values.status as "pending" | "paid"}
              maxWidth="572px"
            />
          );
        })}
      </section>

      <section className="space-y-6 mt-10 text-lg font-medium">
        <div className="flex w-full justify-between items-start">
          <p className="">Purchase Tax Transaction History</p>
          <Link
            href="/merchant/wallet-and-payment/purchase-tax-history"
            className="text-mid-green underline hover:no-underline hover:text-green transition-colors"
          >
            View All
          </Link>
        </div>

        <div className="flex w-full justify-between items-start">
          <p className="">VAT Transaction History</p>
          <Link
            href="/merchant/wallet-and-payment/vat-history"
            className="text-mid-green underline hover:no-underline hover:text-green transition-colors"
          >
            View All
          </Link>
        </div>

        <div className="flex  w-full  justify-between items-start">
          <p className="">PAYE History</p>
          <Link
            href="/merchant/wallet-and-payment/staff"
            className="text-mid-green underline hover:no-underline hover:text-green transition-colors"
          >
            View All
          </Link>
        </div>
      </section>
    </article>
  );
}

export default WalletOverview;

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
