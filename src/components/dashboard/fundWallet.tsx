"use client";

import Link from "next/link";
import dayjs from "dayjs";
import { isEmpty } from "lodash";

import { notify, addCommasToNumber } from "@/src/utils/function";

import { useGetMerchantDetails } from "@/src/hooks/dashboardQueries/useMerchant";
import { useGetAccountByReference } from "@/src/hooks/dashboardQueries/useAccounts";
import { useGetWalletFundingHistory } from "@/src/hooks/dashboardQueries/usePayments";
import usePayWithMonify from "@/src/hooks/usePayWithMonify";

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
    MONNIFY_CONTRACT_CODE = process.env.NEXT_PUBLIC_MONNIFY_CONTRACT_CODE;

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
