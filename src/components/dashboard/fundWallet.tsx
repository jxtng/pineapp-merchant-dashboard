"use client";

import Link from "next/link";
import dayjs from "dayjs";
import { isEmpty } from "lodash";
import { useState } from "react";
import { addCommasToNumber } from "@/lib/utils";
import { useGetMerchantDetails } from "@/hooks/dashboardQueries/useMerchant";
import { useGetAccountByReference } from "@/hooks/dashboardQueries/useAccounts";
import { useGetWalletFundingHistory } from "@/hooks/dashboardQueries/usePayments";
import { usePayment } from "@/hooks/usePayment";
import { toast } from "react-hot-toast";
import { PaymentConfirmationModal } from "@/components/modals/PaymentConfirmationModal";
import Empty from "../Empty";
import LegacySpinner from "../spinner";
import FundWalletModal from "../modals/fundWalletModal";
import PurchaseHistoryCard from "../statCards/purchaseHistoryCard";

function FundWallet() {
  const payment = usePayment();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [amountToFund, setAmountToFund] = useState<number | null>(null);

  const { data: merchantDetails } = useGetMerchantDetails();
  const { data } = useGetAccountByReference(
    merchantDetails?.merchant?.account_reference,
  );

  const {
    data: fundWalletHistory,
    isLoading,
    refetch,
  } = useGetWalletFundingHistory({
    page: 1,
    limit: 50,
  });

  const handlePay = (amount: number) => {
    setAmountToFund(amount);
    setShowConfirmModal(true);
  };

  const confirmPayment = () => {
    if (!amountToFund) return;

    payment.mutate({
      amount: amountToFund,
      type: "FUND_WALLET",
    });
  };

  return (
    <article className="flex w-full flex-col gap-10">
      <div className="flex flex-1 flex-col gap-8">
        <div className="space-y-4">
          <p className="text-3xl font-semibold">Fund Wallet 👌🏼</p>
          <p className="font-poppins text-sm font-normal text-neutral-500">
            Fund your Pine Business Grow Wallet and easily make your business
            purchase tax fee and also make staff salary from this wallet.
          </p>
        </div>

        <div className="border-green relative flex w-full flex-col items-start justify-between gap-5 rounded-[1.25rem] border bg-linear-to-br from-primary via-primary to-primary p-6">
          <div className="text-white">
            <p className="text-sm font-normal">Wallet Balance</p>
            <p className="text-3xl font-bold">
              ₦ {addCommasToNumber(data?.account?.balance)}
            </p>
          </div>

          <div className="mx-auto w-105 max-w-full space-y-4">
            <FundWalletModal onProceed={handlePay} />
          </div>
        </div>
      </div>

      <section className="flex flex-col gap-12">
        <div className="flex w-full items-start justify-between text-lg font-medium">
          <p className="">Wallet Transaction History</p>
          <Link
            href="/dashboard/wallet-and-payment/history"
            className="text-primary underline hover:no-underline"
          >
            View All
          </Link>
        </div>
      </section>

      {isLoading ? (
        <div className="py-6">
          <LegacySpinner />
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

      <PaymentConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmPayment}
        amount={amountToFund || undefined}
        loading={payment.isPending}
      />
    </article>
  );
}

export default FundWallet;
