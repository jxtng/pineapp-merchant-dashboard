"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PrimaryButton } from "@/src/components/button/button";
import { usePermissionRedirect } from "@/src/hooks/usePermissionRedirect";

export function PayPurchaseTax() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/wallet/purchase-tax");
  const router = useRouter();

  if (!hasAccess) {
    return (
      <div className="text-center p-8">
        <h2 className="text-xl font-semibold mb-4">Access Required</h2>
        <p>You do not have permission to access purchase tax features.</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">Purchase Tax Management</h2>
      <div className="flex gap-4 mb-8">
        <PrimaryButton
          onClick={() =>
            router.push("/dashboard/wallet-and-payment/purchase-tax-history")
          }
        >
          View Purchase Tax History
        </PrimaryButton>
      </div>
      {/* Add purchase tax payment form and other features */}
    </div>
  );
}

export function PayVatHistory() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/wallet/vat");
  const router = useRouter();

  if (!hasAccess) {
    return (
      <div className="text-center p-8">
        <h2 className="text-xl font-semibold mb-4">Access Required</h2>
        <p>You do not have permission to access VAT features.</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">VAT Management</h2>
      <div className="flex gap-4 mb-8">
        <PrimaryButton
          onClick={() =>
            router.push("/dashboard/wallet-and-payment/vat-history")
          }
        >
          View VAT History
        </PrimaryButton>
      </div>
      {/* Add VAT payment form and other features */}
    </div>
  );
}

export function PayPayeHistory() {
  const { hasPermission } = usePermissionRedirect();
  const hasAccess = hasPermission("/wallet/paye");
  const router = useRouter();

  if (!hasAccess) {
    return (
      <div className="text-center p-8">
        <h2 className="text-xl font-semibold mb-4">Access Required</h2>
        <p>You do not have permission to access PAYE features.</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h2 className="text-2xl font-semibold mb-6">PAYE Management</h2>
      <div className="flex gap-4 mb-8">
        <PrimaryButton
          onClick={() =>
            router.push("/dashboard/wallet-and-payment/paye-history")
          }
        >
          View PAYE History
        </PrimaryButton>
      </div>
      {/* Add PAYE payment form and other features */}
    </div>
  );
}
