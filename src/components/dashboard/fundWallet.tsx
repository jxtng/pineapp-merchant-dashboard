"use client";

import { useState, ChangeEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import dayjs from "dayjs";
import { isEmpty } from "lodash";

import foodIcon from "@/src/assets/dashboardIcons/food.svg";
import { merchantCategories } from "@/src/utils/mockdata";
import { notify, addCommasToNumber } from "@/src/utils/function";

import { useGetInvoices } from "@/src/hooks/dashboardQueries/invoiceQueries";
import { useGetMerchantDetails } from "@/src/hooks/dashboardQueries/useMerchant";
import { useGetAccountByReference } from "@/src/hooks/dashboardQueries/useAccounts";
import { useGetWalletFundingHistory } from "@/src/hooks/dashboardQueries/usePayments";
import useDebounce from "@/src/hooks/useDebounce";
import usePayWithMonify from "@/src/hooks/usePayWithMonify";

import { PrimaryInput } from "../inputs/input";
import Select from "../select/select";
import Pagination from "../table/Pagination";
import Table from "../table/Table";
import Empty from "../Empty";
import Spinner from "../spinner";
import FundWalletModal from "../modals/fundWalletModal";
import PurchaseHistoryCard from "../statCards/purchaseHistoryCard";

function FundWallet() {
  const payWithMonify = usePayWithMonify();

  const { data: merchantDetails } = useGetMerchantDetails();
  const { data } = useGetAccountByReference(
    merchantDetails?.merchant?.account_reference
  );

  const { data: fundWalletHistory, isLoading } = useGetWalletFundingHistory({
    page: 1,
    limit: 50,
  });

  const MONNIFY_API_KEY = process.env.NEXT_PUBLIC_MONNIFY_API_KEY,
    MONNIFY_CONTRACT_CODE = process.env.NEXT_PUBLIC_MONNIFY_CONTRACT_CODE,
    MONNIFY_SUB_ACCOUNT_CODE_1 =
      process.env.NEXT_PUBLIC_MONNIFY_SUB_ACCOUNT_CODE_1,
    MONNIFY_SUB_ACCOUNT_CODE_2 =
      process.env.NEXT_PUBLIC_MONNIFY_SUB_ACCOUNT_CODE_2;

  const handlePay = (amount: number) => {
    payWithMonify({
      amount,
      currency: "NGN",
      reference: String(new Date().getTime()),
      customerFullName: merchantDetails?.merchant?.name,
      customerEmail: merchantDetails?.merchant?.business_email,
      apiKey: MONNIFY_API_KEY,
      contractCode: MONNIFY_CONTRACT_CODE,
      paymentDescription: `Fund Wallet for ${merchantDetails?.merchant?.name}`,
      metadata: {
        fund_wallet: true,
        merchant_id: merchantDetails?.merchant?._id,
      },
      onComplete: (response: any) => {
        if (response.status === "FAILED") {
          notify("Payment failed, please try again later", {
            type: "error",
            duration: 3000,
          });
        }
        if (response.status === "SUCCESS") {
          notify("Payment successful. Status will update shortly", {
            type: "success",
            duration: 6000,
          });
        }
      },
      onClose: () => {},
    });
  };

  return (
    <article className="flex-col flex gap-10 w-full">
      <div className="flex flex-col flex-1 gap-8">
        <div className="space-y-4">
          <p className="text-3xl font-semibold font-manrope">Fund Wallet 👌🏼</p>
          <p className="text-sm font-normal font-poppins text-neutral-500">
            Fund your Pine Business Grow Wallet and easily make your business
            purchase tax fee and also make staff salary from this wallet.
          </p>
        </div>

        <div className="w-full relative flex-col gap-5 bg-gradient-to-br from-green via-green to-mid-green  flex items-start font-manrope justify-between p-6 rounded-[1.25rem] border border-green">
          <div className=" text-white">
            <p className="font-manrope text-sm font-normal ">Wallet Balance</p>
            <p className="text-3xl font-bold">
              ₦ {addCommasToNumber(data?.account?.balance)}
            </p>
          </div>

          <div className="max-w-full w-[26.25rem] mx-auto">
            <FundWalletModal onProceed={handlePay} />
          </div>
        </div>
      </div>

      {/* <div className="w-full md:max-w-64">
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
      </div> */}

      <section className="flex-col flex gap-12">
        <div className="flex font-medium text-lg w-full  justify-between items-start">
          <p className="">Wallet Transaction History</p>
          <Link
            href="/merchant/wallet-and-payment/history"
            className="underline text-[#008B4D] hover:no-underline"
          >
            View All
          </Link>
        </div>
      </section>

      {isLoading ? (
        <div className="py-6">
          <Spinner />
        </div>
      ) : isEmpty(fundWalletHistory?.tax) ? (
        <Empty
          title="No Transactions"
          description="Sorry, there are no transactions yet."
        />
      ) : (
        fundWalletHistory?.map((list: any) => (
          <PurchaseHistoryCard
            date={list.date}
            text2={`₦${addCommasToNumber(list.amount)}`}
            text={`${list.name} - ${dayjs(list.date).format("MMMM DD, YYYY ")}`}
            time={dayjs(list.date).format("hh:mm a")}
            key={list._id}
            status={list.status}
            type="fund"
          />
        ))
      )}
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
