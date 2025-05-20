"use client";

import Link from "next/link";
import dayjs from "dayjs";
import { isEmpty } from "lodash";
import { useState } from "react";

import { addCommasToNumber } from "@/src/utils/function";
import { useGetMerchantDetails } from "@/src/hooks/dashboardQueries/useMerchant";
import { useGetAccountByReference } from "@/src/hooks/dashboardQueries/useAccounts";
import { useGetWalletFundingHistory } from "@/src/hooks/dashboardQueries/usePayments";
import { usePayment } from "@/src/hooks/usePayment";
import { toast } from "react-hot-toast";
import { PaymentConfirmationModal } from "@/src/components/modals/PaymentConfirmationModal";

import Empty from "../Empty";
import Spinner from "../spinner";
import FundWalletModal from "../modals/fundWalletModal";
import PurchaseHistoryCard from "../statCards/purchaseHistoryCard";
import PaystackPop from "@paystack/inline-js";

function FundWallet() {
  const payment = usePayment();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [amountToFund, setAmountToFund] = useState<number | null>(null);

  const { data: merchantDetails } = useGetMerchantDetails();
  const { data } = useGetAccountByReference(
    merchantDetails?.merchant?.account_reference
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

    payment.mutate(
      {
        amount: amountToFund,
        type: "FUND_WALLET",
      },
      {
        onSuccess: (response) => {
          setShowConfirmModal(false);
          const accessCode = response?.paymentInfo?.data?.access_code;
          if (accessCode) {
            toast.success("Payment popup will open. Complete your payment.");
            const popup = new PaystackPop();
            // @ts-expect-error: The types do not yet support callbacks as the second argument, but the runtime does
            popup.resumeTransaction(accessCode, {
              onSuccess: (transaction: { reference: string }) => {
                toast.success(
                  "Payment successful! Ref: " + transaction.reference
                );
                refetch();
              },
              onCancel: () => {
                toast("Payment window closed.");
                refetch();
              },
              onError: (error: { message?: string }) => {
                toast.error(error?.message || "Payment failed");
              },
              onLoad: () => {
                toast("Payment popup loaded.");
              },
            } as any);
          } else {
            toast.error("No access code received from payment initialization.");
          }
        },
        onError: (error) => {
          toast.error(error?.message || "Payment failed");
        },
      }
    );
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

        <div className="w-full relative flex-col gap-5 bg-gradient-to-br from-primary via-primary to-primary  flex items-start font-manrope justify-between p-6 rounded-[1.25rem] border border-green">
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

      <section className="flex-col flex gap-12">
        <div className="flex font-medium text-lg w-full  justify-between items-start">
          <p className="">Wallet Transaction History</p>
          <Link
            href="/merchant/wallet-and-payment/history"
            className="underline text-primary hover:no-underline"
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
