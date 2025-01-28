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
import usePayWithMonify from "@/src/hooks/usePayWithMonify";
import { addCommasToNumber, notify } from "@/src/utils/function";
import dayjs from "dayjs";
import { isEmpty } from "lodash";
import Link from "next/link";
import { useState } from "react";

export function PayVatHistory() {
  const { data: merchantDetails, isLoading: isLoadingDetails } =
    useGetMerchantDetails();
  const [page, setPage] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const debouncedInputValue = useDebounce(inputValue, 700);
  const { data, isLoading } = useListMerchantTaxes(
    "VAT",
    page,
    debouncedInputValue
  );
  // const { payTax } = useMerchantTaxMutations();

  const { data: accounts, isLoading: isLoadingAccounts } =
    useGetAccountByReference(merchantDetails?.merchant?.account_reference);

  const payWithMonify = usePayWithMonify();

  const MONNIFY_API_KEY = process.env.NEXT_PUBLIC_MONNIFY_API_KEY,
    MONNIFY_CONTRACT_CODE = process.env.NEXT_PUBLIC_MONNIFY_CONTRACT_CODE,
    MONNIFY_SUB_ACCOUNT_CODE_1 =
      process.env.NEXT_PUBLIC_MONNIFY_SUB_ACCOUNT_CODE_1,
    MONNIFY_SUB_ACCOUNT_CODE_2 =
      process.env.NEXT_PUBLIC_MONNIFY_SUB_ACCOUNT_CODE_2;

  const handlePay = (item: any) => {
    // if (accounts?.account?.balance >= item.amount) {
    payWithMonify({
      amount: item.amount,
      currency: "NGN",
      reference: String(new Date().getTime()),
      customerFullName: merchantDetails?.merchant?.name,
      customerEmail:
        merchantDetails?.merchant?.business_email ?? `${item._id}@merchant.com`,
      apiKey: MONNIFY_API_KEY,
      contractCode: MONNIFY_CONTRACT_CODE,
      paymentDescription: `${item?.sub_total + item?.tax} paid for tax #${
        item._id
      }`,
      metadata: {
        tax_id: item._id,
        merchant_id: item?.merchant,
        payment_description: `${item?.sub_total + item?.tax} paid for tax #${
          item._id
        }`,
      },
      incomeSplitConfig: [
        {
          subAccountCode: MONNIFY_SUB_ACCOUNT_CODE_1,
          feePercentage: 95,
          splitAmount: 0.95 * item.amount,
          feeBearer: true,
        },
        {
          subAccountCode: MONNIFY_SUB_ACCOUNT_CODE_2,
          feePercentage: 5,
          splitAmount: 0.05 * item.amount,
          feeBearer: true,
        },
      ],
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
    // } else {
    // payTax
    //   .mutateAsync({ tax_id: item._id })
    //   .then(() =>
    //     notify(
    //       notify('Payment Sent successfully', {
    //         type: 'success',
    //         duration: 5000,
    //       })
    //     )
    //   )
    //   .catch((error) => {
    //     console.log({ error });
    //     notify(error?.message, { type: 'error', duration: 3000 });
    //   });
    // }
  };

  return (
    <div>
      <div className="flex items-center w-full flex-col sm:flex-row gap-8 mb-10">
        <div className="flex-grow">
          <PrimaryInput
            name="search"
            type="search"
            size="sm"
            placeholder="Search VAT"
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
          href="/merchant/wallet-and-payment/vat-history"
          className="text-mid-green underline underline-offset-1 hover:no-underline transition-colors"
        >
          View VAT History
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
            callback={() => (isLoadingAccounts ? handlePay(list) : null)}
            cta="Pay VAT"
          />
        ))
      )}
    </div>
  );
}
