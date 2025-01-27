"use client";
import { type ReactNode, useState } from "react";

import FundWallet from "@/src/components/dashboard/fundWallet";
import { PayPurchaseTax, PayVatHistory, PayPayeHistory } from "./tax";
import WalletOverview from "@/src/components/dashboard/walletOverview";

const TabButton = ({
  isActive,
  onClick,
  children,
}: {
  isActive: boolean;
  onClick: () => void;
  children: ReactNode;
}) => {
  return (
    <button
      type="button"
      aria-label="tab-button"
      className={`font-medium px-5 py-3.5 text-base capitalize border-b rounded-[10px] transition-colors duration-500 ${
        isActive
          ? "border-mid-green text-mid-green bg-neutral-50"
          : "border-transparent hover:shadow-md"
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

type Tab =
  | "general-overview"
  | "fund-wallet"
  | "pay-purchase-tax"
  | "pay-vat"
  | "pay-paye";

export default function Page() {
  const [activeTab, setActiveTab] = useState<Tab>("general-overview");

  return (
    <>
      <div className="mx-auto w-fit mb-10">
        <TabButton
          isActive={activeTab === "general-overview"}
          onClick={() => setActiveTab("general-overview")}
        >
          General Overview
        </TabButton>
        <TabButton
          isActive={activeTab === "fund-wallet"}
          onClick={() => setActiveTab("fund-wallet")}
        >
          Fund Wallet
        </TabButton>
        <TabButton
          isActive={activeTab === "pay-purchase-tax"}
          onClick={() => setActiveTab("pay-purchase-tax")}
        >
          Pay Purchase Tax
        </TabButton>
        <TabButton
          isActive={activeTab === "pay-vat"}
          onClick={() => setActiveTab("pay-vat")}
        >
          Pay VAT
        </TabButton>
        <TabButton
          isActive={activeTab === "pay-paye"}
          onClick={() => setActiveTab("pay-paye")}
        >
          Pay PAYE
        </TabButton>
      </div>

      {activeTab === "general-overview" && <WalletOverview />}
      {activeTab === "fund-wallet" && <FundWallet />}
      {activeTab === "pay-purchase-tax" && <PayPurchaseTax />}
      {activeTab === "pay-vat" && <PayVatHistory />}
      {activeTab === "pay-paye" && <PayPayeHistory />}
    </>
  );
}
