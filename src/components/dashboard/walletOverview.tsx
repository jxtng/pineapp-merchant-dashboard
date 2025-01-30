"use client";

import { PiHandCoinsFill } from "react-icons/pi";
import { useGetMerchantTaxSummary } from "@/src/hooks/dashboardQueries/useMerchantTax";
import Link from "next/link";
import { TaxAction } from "../statCards/card";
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
