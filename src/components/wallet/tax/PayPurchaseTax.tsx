"use client";
import Empty from "@/components/Empty";
import { PrimaryInput } from "@/components/inputs/input";
import Select from "@/components/select/select";
import LegacySpinner from "@/components/spinner";
import PurchaseTaxCard from "@/components/statCards/purchaseTaxCard";
import { useGetAccountByReference } from "@/hooks/dashboardQueries/useAccounts";
import { useGetMerchantDetails } from "@/hooks/dashboardQueries/useMerchant";
import { useListMerchantTaxes } from "@/hooks/dashboardQueries/useMerchantTax";
import useDebounce from "@/hooks/useDebounce";
import { addCommasToNumber } from "@/lib/utils";
import dayjs from "dayjs";
import { isEmpty } from "lodash";
import Link from "next/link";
import { useState } from "react";
import { usePayment } from "@/hooks/usePayment";
import { toast } from "react-hot-toast";
import { PaymentConfirmationModal } from "@/components/modals/PaymentConfirmationModal";

export function PayPurchaseTax() {
  const {
    data: merchantDetails,
    isLoading: isLoadingDetails,
    refetch,
  } = useGetMerchantDetails();
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const { data, isLoading } = useListMerchantTaxes(
    "Purchase Tax",
    page,
    debouncedInputValue,
  );

  const { data: accounts, isLoading: isLoadingAccounts } =
    useGetAccountByReference(merchantDetails?.merchant?.account_reference);

  const payment = usePayment();
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handlePay = (item: any) => {
    setSelectedItem(item);
    setShowConfirmModal(true);
  };

  const confirmPayment = () => {
    if (!selectedItem) return;

    payment.mutate({
      amount: selectedItem.amount,
      type: "TAX",
      tax_id: selectedItem._id,
    });
  };

  return (
    <div>
      <div className="mb-10 flex w-full flex-col items-center gap-8 sm:flex-row">
        <div className="grow">
          <PrimaryInput
            name="search"
            type="search"
            size="sm"
            placeholder="Search Purchase Tax"
            bg="bg-green-50/50"
            value={inputValue}
            onChange={(e: any) => setInputValue(e.target.value)}
          />
        </div>
        {/* <div className="w-full md:max-w-64">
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
            buttonClasses="py-3.5! "
          />
        </div> */}
        <Link
          href="/merchant/wallet-and-payment/purchase-tax-history"
          className="text-primary underline underline-offset-1 transition-colors hover:no-underline"
        >
          View Purchase Tax History
        </Link>
      </div>

      {isLoading || isLoadingAccounts || isLoadingDetails ? (
        <div className="py-6">
          <LegacySpinner />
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
    </div>
  );
}
