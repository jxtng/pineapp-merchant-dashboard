"use client";
import Empty from "@/src/components/Empty";
import { PrimaryInput } from "@/src/components/inputs/input";
import Select from "@/src/components/select/select";
import Spinner from "@/src/components/spinner";
import PurchaseTaxCard from "@/src/components/statCards/purchaseTaxCard";
import { useGetAccountByReference } from "@/src/hooks/dashboardQueries/useAccounts";
import { useGetMerchantDetails } from "@/src/hooks/dashboardQueries/useMerchant";
import {
  useGetMerchantTax,
  useListMerchantTaxes,
} from "@/src/hooks/dashboardQueries/useMerchantTax";
import useDebounce from "@/src/hooks/useDebounce";
import { addCommasToNumber } from "@/src/utils/function";
import dayjs from "dayjs";
import { isEmpty } from "lodash";
import Link from "next/link";
import { useState } from "react";
import { usePayment } from "@/src/hooks/usePayment";
import { toast } from "react-hot-toast";
import { SuccessfulPaymentModal } from "@/src/components/modals/successfulPaymentModal";
import { PaymentConfirmationModal } from "@/src/components/modals/PaymentConfirmationModal";

export function PayPurchaseTax() {
  const { data: merchantDetails, isLoading: isLoadingDetails } =
    useGetMerchantDetails();
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const { data, isLoading } = useListMerchantTaxes(
    "Purchase Tax",
    page,
    debouncedInputValue
  );

  const { data: accounts, isLoading: isLoadingAccounts } =
    useGetAccountByReference(merchantDetails?.merchant?.account_reference);

  const payment = usePayment();
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState("");
  const [paymentInitiated, setPaymentInitiated] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handlePay = (item: any) => {
    setSelectedItem(item);
    setShowConfirmModal(true);
    setPaymentInitiated(false);
    setPaymentUrl("");
  };

  const confirmPayment = () => {
    if (!selectedItem) return;

    payment.mutate(
      {
        amount: selectedItem.amount,
        type: "TAX",
        tax_id: selectedItem._id,
      },
      {
        onSuccess: (response) => {
          setShowConfirmModal(false);
          const authorizationUrl =
            response?.paymentInfo?.data?.authorization_url;
          if (authorizationUrl) {
            setPaymentUrl(authorizationUrl);
            setShowSuccessModal(true);
          } else {
            toast.success("Payment initiated successfully");
          }
        },
        onError: (error: any) => {
          toast.error(error?.message || "Payment failed");
        },
      }
    );
  };

  return (
    <div>
      <div className="flex items-center w-full flex-col sm:flex-row gap-8 mb-10">
        <div className="flex-grow">
          <PrimaryInput
            name="search"
            type="search"
            size="sm"
            placeholder="Search Purchase Tax"
            bg="bg-[#FFFFF0]"
            value={inputValue}
            onChange={(e: any) => setInputValue(e.target.value)}
          />
        </div>
        <div className="w-full md:max-w-64">
          <Select
            variant="plain"
            placeholder="Filter by"
            options={[
              { label: "Today", value: "today" },
              { label: "Yesterday", value: "yesterday" },
              { label: "Last week", value: "last-week" },
              { label: "Last month", value: "last-month" },
            ]}
            name="filter"
            buttonClasses="!py-3.5 "
          />
        </div>
        <Link
          href="/merchant/wallet-and-payment/purchase-tax-history"
          className="text-mid-green underline underline-offset-1 hover:no-underline transition-colors"
        >
          View Purchase Tax History
        </Link>
      </div>

      {isLoading || isLoadingAccounts || isLoadingDetails ? (
        <div className="py-6">
          <Spinner />
        </div>
      ) : isEmpty(data?.tax) ? (
        <div className="py-6">
          <Empty />
        </div>
      ) : (
        data?.tax?.map((list: any) => (
          <PurchaseTaxCard
            isPaid={list.status === "PAID"}
            date={list.date}
            text2={`₦${addCommasToNumber(list.amount)}`}
            text={`${dayjs(list.date).format("MMMM YYYY:")} ${list.name}`}
            key={list._id}
            callback={() => handlePay(list)}
            cta="Pay Purchase Tax"
          />
        ))
      )}

      <PaymentConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={confirmPayment}
        amount={selectedItem?.amount}
        loading={payment.isPending}
      />

      <SuccessfulPaymentModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        paymentUrl={paymentUrl}
      />
    </div>
  );
}
