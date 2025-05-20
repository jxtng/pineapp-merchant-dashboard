"use client";
import { type ReactNode, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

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
          ? "border-primary text-primary bg-neutral-50"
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
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as Tab | null;
  const [activeTab, setActiveTab] = useState<Tab>(
    tabParam || "general-overview"
  ); // Update the URL when the tab changes
  const handleTabChange = (tab: Tab) => {
    // Update state first to avoid flickering
    setActiveTab(tab);
    // Then update URL without refreshing the page
    const url = new URL(window.location.href);
    url.searchParams.set("tab", tab);
    window.history.pushState({}, "", url);
  };
  // Sync with URL params on initial load and when URL changes
  useEffect(() => {
    if (tabParam && tabParam !== activeTab) {
      setActiveTab(tabParam);
    }
  }, [tabParam, activeTab]);

  // Listen for popstate events (browser back/forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab") as Tab | null;
      if (tab && tab !== activeTab) {
        setActiveTab(tab);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [activeTab]);

  return (
    <>
      <div className="mx-auto w-fit mb-10">
        <TabButton
          isActive={activeTab === "general-overview"}
          onClick={() => handleTabChange("general-overview")}
        >
          General Overview
        </TabButton>
        <TabButton
          isActive={activeTab === "fund-wallet"}
          onClick={() => handleTabChange("fund-wallet")}
        >
          Fund Wallet
        </TabButton>
        <TabButton
          isActive={activeTab === "pay-purchase-tax"}
          onClick={() => handleTabChange("pay-purchase-tax")}
        >
          Pay Purchase Tax
        </TabButton>
        <TabButton
          isActive={activeTab === "pay-vat"}
          onClick={() => handleTabChange("pay-vat")}
        >
          Pay VAT
        </TabButton>
        <TabButton
          isActive={activeTab === "pay-paye"}
          onClick={() => handleTabChange("pay-paye")}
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
