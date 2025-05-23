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
      <TaxAction />

      <section className="flex gap-8 flex-wrap">
        {/* stat card view */}
        {purchaseCardData.map((values, i) => {
          return (
            <DashboardCard
              title={values.tag}
              value={values.amount}
              key={i}
              cta={""}
              graphColor="green"
              maxWidth="572px"
            />
          );
        })}
      </section>

      <section className="space-y-6 mt-10 text-lg font-medium">
        <div className="flex w-full justify-between items-start">
          <p className="">Purchase Tax Transaction History</p>
          <Link
            href="/dashboard/wallet-and-payment/?tab=pay-purchase-tax"
            className="text-primary underline hover:no-underline hover:text-primary transition-colors"
          >
            View All
          </Link>
        </div>

        <div className="flex w-full justify-between items-start">
          <p className="">VAT Transaction History</p>
          <Link
            href="/dashboard/wallet-and-payment/?tab=pay-vat"
            className="text-primary underline hover:no-underline hover:text-primary transition-colors"
          >
            View All
          </Link>
        </div>

        <div className="flex  w-full  justify-between items-start">
          <p className="">PAYE History</p>
          <Link
            href="/dashboard/wallet-and-payment/?tab=pay-paye"
            className="text-primary underline hover:no-underline hover:text-primary transition-colors"
          >
            View All
          </Link>
        </div>
      </section>
    </article>
  );
}

export default WalletOverview;
